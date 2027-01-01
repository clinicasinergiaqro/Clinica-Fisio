// Batería de integración contra el Emulator Suite (app REAL + Firestore/Auth/Storage emulados,
// reglas de producción). Cubre: sincronización/persistencia, cross-device, duplicados (notaId),
// expediente antiguo (compat), lateralidad persistida (el fix), reglas que rechazan lo prohibido.
const path = require('path');
const { startStatic, startStub, fsSet, fsGet, fsList, bootApp } = require('./harness.cjs');
const { chromium } = require('playwright');

const results = [];
const rec = (name, pass, detail) => { results.push({ name, pass, detail }); console.log((pass?'PASS ':'FAIL ')+name+' :: '+detail); };

(async () => {
  const stat = await startStatic(path.join(__dirname, 'dist'), 8233);
  const stub = await startStub(8899);
  const browser = await chromium.launch({ args: ['--no-sandbox'] });

  // SEMBRAR (admin) ANTES del boot, para que el índice FST inicial ya los incluya.
  const latId = 'mig_pac_lat_' + Date.now();
  const oldId = 'mig_pac_old_' + Date.now();
  await fsSet('pacientes', latId, { name:'ZZ LATERALIDAD', creadoPor:'MIGRACION', eliminado:false,
    motivo:{ zonaPrincipal:'tobillo_pie', lado:'derecho', padecimiento:'dolor al correr',
             zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' } },
    motivoHC:{ zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' }, relato:'inicio insidioso', padecimiento:'dolor al correr' },
    dx:'Tendinopatía aquilea' });
  await fsSet('pacientes', oldId, { name:'ZZ ANTIGUO', creadoPor:'MIGRACION', eliminado:false,
    motivo:{ zonaPrincipal:'rodilla', lado:'izquierdo', padecimiento:'gonalgia' }, dx:'Gonartrosis' });

  const ctxA = await browser.newContext();
  const A = await ctxA.newPage();
  const errsA = await bootApp(A, 'lftaranda@gmail.com');

  // ---- S1: persistencia + reglas (create + update permitido) ----
  const pid = 'mig_pac_integ_' + Date.now();
  try {
    const w = await A.evaluate(async (id) => {
      const db = firebase.firestore();
      await db.collection('pacientes').doc(id).set({
        name:'ZZ INTEG', creadoPor:'MIGRACION', eliminado:false,
        motivo:{ zonaPrincipal:'tobillo_pie', lado:'derecho', padecimiento:'dolor al correr',
                 zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' } },
        motivoHC:{ zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' }, relato:'inicio insidioso' },
        dx:'Tendinopatía', updatedAt: Date.now()
      });
      // update con clave PERMITIDA (pacienteClinicoUpdateOK)
      await db.collection('pacientes').doc(id).update({ dx:'Tendinopatía aquilea', updatedAt: Date.now() });
      return 'ok';
    }, pid);
    const back = await fsGet('pacientes', pid);
    rec('S1 persistencia (create+update permitido)', w==='ok' && back && back.dx==='Tendinopatía aquilea', 'dx='+(back&&back.dx));
  } catch(e){ rec('S1 persistencia', false, 'excepción '+e.message); }

  // ---- S4: las reglas RECHAZAN una clave prohibida (prueba de aislamiento/seguridad) ----
  try {
    const r = await A.evaluate(async (id) => {
      try { await firebase.firestore().collection('pacientes').doc(id).update({ hackField:'x' }); return 'PERMITIO(mal)'; }
      catch(e){ return 'RECHAZADO:'+(e.code||e.message); }
    }, pid);
    rec('S4 reglas rechazan clave prohibida', /RECHAZADO/.test(r) && /permission-denied/.test(r), r);
  } catch(e){ rec('S4 reglas', false, 'excepción '+e.message); }

  // ---- S3: duplicados por notaId (set del MISMO id dos veces = 1 doc) ----
  try {
    await A.evaluate(async (id) => {
      const db = firebase.firestore();
      const ses = db.collection('pacientes').doc(id).collection('sesiones').doc('s1');
      await ses.set({ id:'s1', num:1, s:'dolor', o:'edema', a:'tendinopatía', p:'carga', evaI:6, evaF:4, createdAt:Date.now(), updatedAt:Date.now() });
      await ses.set({ id:'s1', num:1, s:'dolor leve', o:'edema', a:'tendinopatía', p:'carga', evaI:6, evaF:3, updatedAt:Date.now() }, { merge:true });
    }, pid);
    const sess = await fsList('pacientes/'+pid+'/sesiones');
    const one = sess.length===1 && sess[0] && sess[0].s==='dolor leve' && sess[0].evaF===3;
    rec('S3 duplicados notaId (1 doc, editado)', one, 'count='+sess.length+' s='+(sess[0]&&sess[0].s));
  } catch(e){ rec('S3 duplicados', false, 'excepción '+e.message); }

  // ---- S2: cross-device — un 2º equipo (contexto nuevo) ve lo que escribió A ----
  try {
    const ctxB = await browser.newContext();
    const B = await ctxB.newPage();
    await bootApp(B, 'lftaranda@gmail.com');
    const seen = await B.evaluate(async (id) => {
      const snap = await firebase.firestore().collection('pacientes').doc(id).collection('sesiones').doc('s1').get({ source:'server' });
      return snap.exists ? (snap.data().s + '|eva' + snap.data().evaF) : 'NO';
    }, pid);
    rec('S2 cross-device (equipo B ve la nota de A)', seen==='dolor leve|eva3', 'B vio: '+seen);
    await ctxB.close();
  } catch(e){ rec('S2 cross-device', false, 'excepción '+e.message); }

  // ---- S6: lateralidad end-to-end sobre paciente ACTIVO (el caso REAL que Carlos editó) ----
  // Nota: el bloque "Historia híbrida" solo se muestra con motivoHC completo (zonaPrincipal/desdeCuando),
  // que es justo lo que tiene un alta/edición activa. Los migrados por diseño no traen motivoHC.
  try {
    const actId = 'p_activo_lat_' + Date.now();
    const out = await A.evaluate(async (id) => {
      const o = {};
      const px = { id, name:'ZZ ACTIVO LAT', date:new Date().toISOString().slice(0,10),
        motivo:{ zonaPrincipal:'tobillo_pie', lado:'derecho', padecimiento:'dolor de tobillo al correr', dxMedico:'Tendinopatía aquilea',
                 zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' } },
        motivoHC:{ zonaPrincipal:'tobillo_pie', lado:'derecho', desdeCuando:'hace 3 meses', relato:'inicio insidioso',
                   zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' } },
        dx:'Tendinopatía aquilea', dxFuncional:{ limitaciones:'correr' }, valoracion:{}, soap:[] };
      try { if (Array.isArray(patientsDB)) { const i=patientsDB.findIndex(p=>p&&p.id===id); if(i>=0) patientsDB[i]=px; else patientsDB.push(px); } } catch(_){}
      try { openExpediente(id); } catch(e){ o.openErr=String(e&&e.message||e); }
      await new Promise(r=>setTimeout(r,400));
      try { if (typeof renderExpediente==='function') renderExpediente('historia'); } catch(e){ o.rendErr=String(e&&e.message||e); }
      await new Promise(r=>setTimeout(r,250));
      o.cpid = currentPatient && currentPatient.id;
      const cont = document.querySelector('#content-expediente');
      o.historiaText = cont ? cont.innerText : '(sin #content-expediente)';
      try { o.rcRegionLado = _rcRegionLado(currentPatient); } catch(e){ o.rcRegionLado='ERR:'+e.message; }
      try { o.reporte = _valReporteClinico(currentPatient); } catch(e){ o.reporte='ERR:'+e.message; }
      return o;
    }, actId);
    const otras = ((out.historiaText||'').match(/Otras zonas\s*\n?\s*([^\n]*)/i)||[,''])[1]||'';
    const histOK = out.cpid===actId && /Hombro/i.test(otras) && /Izquierd/i.test(otras);
    const rcOK = /tobillo/i.test(out.rcRegionLado||'') && /hombro izquierd/i.test(out.rcRegionLado||'');
    const repOK = /hombro izquierd/i.test(out.reporte||'');
    rec('S6 lateralidad: Historia "Otras zonas: Hombro · Izquierdo"', histOK, 'otras="'+otras.trim().slice(0,40)+'" cpid='+out.cpid);
    rec('S6 lateralidad: _rcRegionLado', rcOK, out.rcRegionLado);
    rec('S6 lateralidad: _valReporteClinico', repOK, (out.reporte||'').replace(/\s+/g,' ').match(/Regi[^•]*/i)?.[0]?.slice(0,70) || '(sin región)');
    if (out.openErr || out.rendErr) console.log('   (debug open/render:', out.openErr||'-', '/', out.rendErr||'-', ')');
  } catch(e){ rec('S6 lateralidad', false, 'excepción '+e.message); }

  // ---- S5: expediente ANTIGUO (sin campos Master V2) renderiza sin crash ----
  try {
    const o2 = await A.evaluate(async (id) => {
      const out = { errs: [] };
      const h = (e)=>out.errs.push(String(e&&e.message||e)); window.addEventListener('error', h);
      try { await FST_abrirPacienteDesdeLista(id); } catch(e){ out.abrirErr=String(e&&e.message||e); }
      await new Promise(r=>setTimeout(r,700));
      out.cpid = currentPatient && currentPatient.id;
      out.name = currentPatient && currentPatient.name;
      for (const tab of ['historia','valoracion','soap']) {
        try { if (typeof renderExpediente==='function') renderExpediente(tab); } catch(e){ out.errs.push('tab '+tab+': '+e.message); }
      }
      await new Promise(r=>setTimeout(r,200));
      try { out.rc = _rcRegionLado(currentPatient); } catch(e){ out.rc='ERR:'+e.message; }
      try { out.rep = (_valReporteClinico(currentPatient)||'').length; } catch(e){ out.rep='ERR:'+e.message; }
      return out;
    }, oldId);
    const ok = o2.cpid===oldId && (!o2.errs || o2.errs.length===0) && o2.name==='ZZ ANTIGUO' && typeof o2.rep==='number';
    rec('S5 expediente antiguo (compat, 3 tabs sin crash)', ok, 'id='+o2.cpid+' name='+o2.name+' errs='+((o2.errs||[]).length)+' repLen='+o2.rep);
  } catch(e){ rec('S5 expediente antiguo', false, 'excepción '+e.message); }

  await ctxA.close();
  await browser.close(); stat.close(); stub.server.close();

  const nPass = results.filter(r=>r.pass).length;
  console.log('\n==== INTEG: '+nPass+'/'+results.length+' PASS ====');
  process.exit(nPass===results.length ? 0 : 1);
})().catch(e => { console.log('INTEG FAIL (excepción global)', (e&&e.stack)||e); process.exit(2); });
