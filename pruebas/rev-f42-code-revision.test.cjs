// FASE 4.2 §3 (P0 CLÍNICO) — REVISIÓN DE REPETICIONES del ROM de brazos.
// CONTRATO (nuevo; la base a783c4c NO lo cumple → los [DIF] fallan ahí):
//   · cada repetición nace PENDIENTE DE REVISIÓN con una SUGERENCIA geométrica (aceptar/revisar/excluir/reclasificar)
//     derivada de la trayectoria real del brazo (plano frontal vs anterior, mano en la cabeza, mano a la espalda,
//     orientación del tronco) — razones normalizadas al tronco, NUNCA tiempos de un video concreto;
//   · estados: pendiente · aceptada · excluida · reclasificada · corregida; con motivo, procedencia y autor;
//   · la MEDIA AUTOMÁTICA se conserva intacta; la MEDIA REVISADA solo promedia aceptadas/corregidas;
//     sin aceptadas → revisada=null ('sin-aceptadas'); con pendientes → 'pendiente' (sin valor clínico revisado);
//   · tramo editable del video: las repeticiones fuera quedan excluidas (procedencia fisio-tramo), reversible;
//   · segmentos del video por orientación/actividad; guardado persiste sesion.revision + medidas[].revisada +
//     imagenes[].rev; la firma del PDF cambia con la revisión; el comparador bloquea lo no revisado.
// Diferencial: node pruebas/rev-f42-code-revision.test.cjs                         (candidato: verde)
//              node pruebas/rev-f42-code-revision.test.cjs scratchpad/f42/medidor.BASE_028577d.js (base: [DIF] fallan)
// Sin red, sin pacientes reales, sin MediaPipe (landmarks y ángulos SINTÉTICOS).
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function mkCtx(log){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},appendChild(){},remove(){},addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[],dataset:{},getContext:()=>new Proxy({measureText:()=>({width:40}),canvas:{width:640,height:360}},{get:(o,k)=>k in o?o[k]:(()=>{})}),toDataURL:()=>'data:image/jpeg;base64,AAAA',width:0,height:0});
  const win={};
  const cx={window:win,document:{getElementById:()=>null,createElement:el,head:{appendChild(){}},body:{appendChild(){},removeChild(){}},querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:()=>{},cancelAnimationFrame:()=>{},Blob,atob,
    toast:(m)=>{ log&&log.push(String(m)); }, showToast:()=>{}, confirm:()=>true, currentUser:{name:'Fisio Ficticio'},
    Image:function(){ const im=this; im.naturalWidth=640; im.naturalHeight=360; Object.defineProperty(im,'src',{set(){ setTimeout(()=>im.onload&&im.onload(),0); }}); },
    URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}}, localStorage:{getItem:()=>'dev_test_1',setItem(){}},
    fbAuth:{currentUser:{uid:'UID_TEST_1'}}, currentPatient:null, renderExpediente:()=>{}, _flushGuardadoLocalPts:()=>Promise.resolve(true), _syncBiomecanicaFS:()=>Promise.resolve(true), _borradorBiomecanicaServidor:()=>Promise.resolve(true) };
  win.saveDB=async()=>({ok:true,guardados:1}); cx.saveDB=win.saveDB;
  win.fbStorage={ ref:(p)=>({ put:()=>({ snapshot:{ref:{getDownloadURL:()=>Promise.resolve('https://stub/'+p)}}, on:(ev,pr,er,done)=>setTimeout(done,0) }) }) }; cx.fbStorage=win.fbStorage;
  const idb=new Map(); win.idbGet=(k)=>Promise.resolve(idb.has(k)?idb.get(k):undefined); win.idbSet=(k,v)=>{ if(v==='') idb.delete(k); else idb.set(k,v); return Promise.resolve(true); };
  vm.createContext(cx); vm.runInContext(source,cx); return cx;
}
// ── Landmarks SINTÉTICOS (imagen cuadrada, ar=1). Frontal: lm11 (izq del paciente) a la DERECHA de la imagen. ──
function body(opts){
  opts=opts||{}; const L=new Array(33).fill(null).map(()=>({x:0.5,y:0.9,z:0,visibility:1}));
  const back=!!opts.espalda, perfil=!!opts.perfil, sw=perfil?0.06:0.20, sy=0.35, hy=0.65;
  const xL=back?0.5-sw/2:0.5+sw/2, xR=back?0.5+sw/2:0.5-sw/2;
  L[0]={x:0.5,y:0.22,z:(back?0.3:-0.3),visibility:1}; L[7]={x:xL,y:0.22,z:0,visibility:1}; L[8]={x:xR,y:0.22,z:0,visibility:1};
  L[11]={x:xL,y:sy,z:0,visibility:1}; L[12]={x:xR,y:sy,z:0,visibility:1}; L[23]={x:back?0.5-0.07:0.5+0.07,y:hy,z:0,visibility:1}; L[24]={x:back?0.5+0.07:0.5-0.07,y:hy,z:0,visibility:1};
  // brazos: por defecto colgando
  function arm(side,spec){ const S=side==='izq'?L[11]:L[12], sign=side==='izq'?(back?-1:1):(back?1:-1), UA=0.16, FA=0.15;
    let E,Wd; spec=spec||{tipo:'colgando'};
    if(spec.tipo==='colgando'){ E={x:S.x+sign*0.01,y:S.y+UA}; Wd={x:E.x,y:E.y+FA}; }
    else if(spec.tipo==='lateral'){ const th=spec.theta*Math.PI/180; E={x:S.x+sign*UA*Math.sin(th),y:S.y+UA*Math.cos(th)}; Wd={x:E.x+sign*FA*Math.sin(th),y:E.y+FA*Math.cos(th)}; }
    else if(spec.tipo==='anterior'){ const th=spec.theta*Math.PI/180; const len=Math.max(0.02,Math.abs(Math.cos(th)))*UA; E={x:S.x+sign*0.015,y:S.y+len*(th<=90?1:-1)}; Wd={x:E.x+sign*0.01,y:E.y+(th<=90?1:-1)*Math.max(0.02,Math.abs(Math.cos(th)))*FA}; }
    else if(spec.tipo==='cabeza'){ E={x:S.x+sign*UA*0.75,y:S.y-UA*0.6}; Wd={x:L[0].x+sign*0.03,y:L[0].y+0.04}; }   // codo afuera, mano en la nuca
    else if(spec.tipo==='espalda'){ E={x:S.x+sign*UA*0.4,y:S.y+UA*0.85}; Wd={x:0.5+sign*0.03,y:hy-0.02}; }            // mano detrás, a la altura lumbar
    if(side==='izq'){ L[13]={x:E.x,y:E.y,z:0,visibility:1}; L[15]={x:Wd.x,y:Wd.y,z:0,visibility:1}; } else { L[14]={x:E.x,y:E.y,z:0,visibility:1}; L[16]={x:Wd.x,y:Wd.y,z:0,visibility:1}; }
  }
  arm('izq',opts.izq); arm('der',opts.der);
  return L;
}
// Secuencia: una repetición del brazo `lado` con trayectoria `tipo` hasta `pico`, alimentando al acumulador con el
// ángulo del motor bajo la clave `key` (la clave puede ser "equivocada" a propósito, como pasa en el motor real).
function rep(A,acc,ctr,key,lado,tipo,pico,frames){
  frames=frames||24;
  for(let k=0;k<=frames;k++){ const th=pico*Math.sin(Math.PI*k/frames); ctr.f++; const spec={tipo:tipo,theta:th};
    const lm=body(Object.assign({},{[lado]:spec},ctr.pose||{})); const ang={}; if(th>=12) ang[key]={ok:true,val:th};
    A.acumular(acc, ang, {t:ctr.f/12, lm:lm}); }
  for(let g=0;g<12;g++){ ctr.f++; A.acumular(acc,{},{t:ctr.f/12,lm:body(ctr.pose||{})}); }
}
function repEstatica(A,acc,ctr,key,val,poseSpec,frames){ frames=frames||20; for(let k=0;k<=frames;k++){ ctr.f++; const ang={}; ang[key]={ok:true,val:val}; A.acumular(acc,ang,{t:ctr.f/12,lm:body(poseSpec)}); } for(let g=0;g<12;g++){ ctr.f++; A.acumular(acc,{},{t:ctr.f/12,lm:body({})}); } }
let pass=0,fail=0;
const chk=(name,fn)=>Promise.resolve().then(fn).then(()=>{pass++;console.log('PASS',name);},e=>{fail++;console.log('FAIL',name,'—',e.message);});

(async()=>{
  const cx=mkCtx(); const A=cx.window.__BIO_TEST; const esBase=!A.romClasificarRep;
  A.setAspect(1,1);
  await chk('[DIF] rasgos/orientación de un cuadro: frontal, espaldas, perfil (geometría, no visibilidad)',()=>{
    if(esBase) throw new Error('base sin _romRasgosCuadro');
    assert.equal(A.romRasgosCuadro(body({}),1).orient,'frontal');
    assert.equal(A.romRasgosCuadro(body({espalda:true}),1).orient,'espalda');
    assert.equal(A.romRasgosCuadro(body({perfil:true}),1).orient,'perfil');
    const r=A.romRasgosCuadro(body({izq:{tipo:'cabeza'}}),1); assert.ok(r.brazos.izq.manoCabeza<0.85&&r.brazos.izq.flex>80&&r.brazos.izq.arriba,'mano en la nuca: cerca de la cabeza, codo flexionado, muñeca arriba '+JSON.stringify(r.brazos.izq));
  });
  // ── Escenario MIXTO (como un video real): abducción correcta + elevación anterior mal ruteada a abducción +
  //    flexión mal ruteada que en realidad fue abducción + manos a la nuca + giro de tronco + codo tras la espalda.
  const acc=A.nuevoAcumulador(), ctr={f:0};
  rep(A,acc,ctr,'hombro_abd_der','der','anterior',165);          // rep 1 abd der = en realidad elevación ANTERIOR
  rep(A,acc,ctr,'hombro_abd_izq','izq','lateral',150);           // rep 1 abd izq = abducción real
  rep(A,acc,ctr,'hombro_abd_der','der','lateral',170);           // rep 2 abd der = abducción real
  rep(A,acc,ctr,'hombro_flex_izq','izq','lateral',168);          // flex izq = en realidad ABDUCCIÓN
  ctr.pose={perfil:true}; repEstatica(A,acc,ctr,'cuello_lat_izq',50,{perfil:true}); ctr.pose=null;   // cuello durante un giro
  ctr.pose={espalda:true,der:{tipo:'espalda'}}; repEstatica(A,acc,ctr,'codo_flex_der',95,{espalda:true,der:{tipo:'espalda'}}); ctr.pose=null;   // codo incidental (mano a la espalda)
  repEstatica(A,acc,ctr,'hombro_abd_izq',135,{izq:{tipo:'cabeza'},der:{tipo:'cabeza'}});   // rep 2 abd izq = manos en la nuca
  repEstatica(A,acc,ctr,'hombro_abd_der',136,{izq:{tipo:'cabeza'},der:{tipo:'cabeza'}});   // rep 3 abd der = manos en la nuca
  const med=A.finalizarMedidas(acc); const by={}; med.forEach(m=>by[m.key]=m);
  let ev;
  await chk('[DIF] picos con ventana de repetición (iIni/iFin) y clasificación geométrica con sugerencia por repetición',async()=>{
    if(esBase) throw new Error('base sin clasificador');
    assert.equal(by.hombro_abd_der.reps,3,'3 reps de abd der'); assert.ok(by.hombro_abd_der.picos.every(p=>p.iIni!=null&&p.iFin!=null&&p.iIni<=p.i&&p.i<=p.iFin),'ventana por repetición');
    ev=await A.romPrepararEvidencias(acc, med, {fuente:'camara'}, null);
    const d=ev.hombro_abd_der, i=ev.hombro_abd_izq, f=ev.hombro_flex_izq, c=ev.cuello_lat_izq, k=ev.codo_flex_der;
    assert.equal(d[0].tarea.tipo,'elevacion-anterior'); assert.equal(d[0].rev.sugerencia,'reclasificar'); assert.equal(d[0].tarea.hacia,'hombro_flex_der');
    assert.equal(d[1].tarea.tipo,'coherente'); assert.equal(d[1].rev.sugerencia,'aceptar');
    assert.equal(d[2].tarea.tipo,'funcional-cabeza'); assert.equal(d[2].rev.sugerencia,'excluir');
    assert.equal(i[0].tarea.tipo,'coherente'); assert.equal(i[1].tarea.tipo,'funcional-cabeza');
    assert.equal(f[0].tarea.tipo,'abduccion'); assert.equal(f[0].rev.sugerencia,'reclasificar'); assert.equal(f[0].tarea.hacia,'hombro_abd_izq');
    assert.equal(c[0].tarea.tipo,'orientacion'); assert.equal(c[0].rev.sugerencia,'excluir');
    assert.equal(k[0].tarea.tipo,'codo-incidental'); assert.equal(k[0].rev.sugerencia,'revisar');
    [].concat(d,i,f,c,k).forEach(e=>{ assert.equal(e.rev.estado,'pendiente','TODAS nacen pendientes'); assert.equal(e.rev.procedencia,'auto'); assert.ok(e.rev.motivoAuto&&e.rev.motivoAuto.length>10,'motivo automático legible'); });
  });
  await chk('[DIF] sin revisar: media automática intacta, revisada NULA y estado pendiente (no hay valor clínico)',()=>{
    if(esBase) throw new Error('base sin revisión');
    const m=by.hombro_abd_der; assert.equal(m.media,Math.round((165+170+136)/3),'media automática = media de los 3 picos (se conserva)');
    assert.equal(m.revision.estado,'pendiente'); assert.equal(m.revisada,null); assert.equal(m.revision.nPendientes,3);
    const rv=A.romRevisionSesion(); assert.equal(rv.estado,'pendiente'); assert.equal(rv.reps.length,8); assert.ok(rv.segmentos.length>=3,'segmentos detectados: '+rv.segmentos.length);
    assert.ok(rv.segmentos.some(s=>s.orient==='espalda')&&rv.segmentos.some(s=>s.orient==='perfil')&&rv.segmentos.some(s=>s.orient==='frontal'&&s.act==='brazos elevados'),JSON.stringify(rv.segmentos.map(s=>s.etq)));
  });
  await chk('[DIF] aceptar las coherentes: solo las sugeridas como aceptar; las señaladas siguen pendientes; la revisada excluye artefactos',()=>{
    if(esBase) throw new Error('base');
    // F4.2.1 §3/§4 (contrato más estricto, documentado): las medidas sintéticas son de BAJA confianza (visPct<25).
    // El lote NO acepta repeticiones de una medición de baja confianza: requieren confirmación individual con motivo.
    assert.equal(by.hombro_abd_der.confiable,false,'fixture: baja confianza');
    A.romRevAceptarCoherentes();
    assert.equal(ev.hombro_abd_der[1].rev.estado,'pendiente','lote: baja confianza → sigue pendiente');
    // aceptar sin motivo una repetición de baja confianza → se niega (sin prompt en el arnés = fail-closed)
    A.romRevEstado('hombro_abd_der',1,'aceptada',{}); assert.equal(ev.hombro_abd_der[1].rev.estado,'pendiente','sin motivo no se acepta');
    // confirmación individual fundamentada → aceptada y sellada como tal
    A.romRevEstado('hombro_abd_der',1,'aceptada',{motivo:'vista de frente, brazo sube lateral en plano frontal, verificado en el video'});
    assert.equal(ev.hombro_abd_der[1].rev.estado,'aceptada'); assert.equal(ev.hombro_abd_der[1].rev.confirmacionIndividual,true); assert.equal(ev.hombro_abd_der[1].rev.bajaConfianza,true);
    // con confianza favorable, el lote SÍ acepta la coherente y deja pendientes las señaladas
    by.hombro_abd_izq.confiable=true; A.romRevAceptarCoherentes();
    assert.equal(ev.hombro_abd_izq[0].rev.estado,'aceptada','lote con confianza favorable'); assert.equal(ev.hombro_abd_izq[0].rev.procedencia,'fisio-lote');
    assert.equal(ev.hombro_abd_izq[1].rev.estado,'pendiente','manos a la nuca sigue pendiente');
    const m=by.hombro_abd_der; assert.equal(ev.hombro_abd_der[0].rev.estado,'pendiente'); assert.equal(ev.hombro_abd_der[2].rev.estado,'pendiente');
    assert.equal(m.revision.estado,'pendiente','aún hay pendientes → sin resultado revisado'); assert.equal(m.revisada,null);
    assert.equal(by.hombro_abd_izq.revision.estado,'pendiente'); assert.equal(by.cuello_lat_izq.revision.estado,'pendiente');
  });
  await chk('[DIF] excluir + reclasificar con motivo/autor/procedencia: la revisada promedia SOLO aceptadas; la automática no cambia',()=>{
    if(esBase) throw new Error('base');
    A.romRevEstado('hombro_abd_der',2,'excluida',{motivo:'manos en la nuca'});
    A.romRevEstado('hombro_abd_der',0,'reclasificada',{hacia:'hombro_flex_der'});
    const m=by.hombro_abd_der; assert.equal(m.revision.estado,'revisada'); assert.equal(JSON.stringify(m.revisada.reps),'[2]'); assert.equal(m.revisada.media,170); assert.equal(m.revisada.n,1);
    assert.equal(m.media,Math.round((165+170+136)/3),'automática intacta');
    const e0=ev.hombro_abd_der[0]; assert.equal(e0.rev.estado,'reclasificada'); assert.equal(e0.rev.hacia,'hombro_flex_der'); assert.equal(e0.rev.por,'Fisio Ficticio'); assert.equal(e0.rev.procedencia,'fisio'); assert.ok(e0.rev.en);
    assert.equal(ev.hombro_abd_der[2].rev.motivo,'manos en la nuca');
  });
  await chk('[DIF] sin repeticiones aceptadas → NO se emite resultado clínico revisado (revisada=null, sin-aceptadas)',()=>{
    if(esBase) throw new Error('base');
    A.romRevEstado('hombro_abd_izq',0,'excluida',{motivo:'prueba'}); A.romRevEstado('hombro_abd_izq',1,'reclasificada',{hacia:'funcional'});
    const m=by.hombro_abd_izq; assert.equal(m.revision.estado,'sin-aceptadas'); assert.equal(m.revisada,null); assert.ok(m.media!=null,'la automática sigue registrada');
    assert.equal(A.romRevEstado('hombro_abd_izq',0,'reclasificada',{}),undefined); assert.equal(ev.hombro_abd_izq[0].rev.estado,'excluida','reclasificar SIN destino no cambia el estado');
  });
  await chk('[DIF] corrección manual = estado corregida (conserva el automático) y la revisada usa el valor corregido; quitarla → aceptada',()=>{
    if(esBase) throw new Error('base');
    const e=ev.hombro_abd_der[1]; e.manual={val:160,pxPts:null,por:'Fisio Ficticio',en:'x',gradoAutoConservado:e.gradoAuto};
    A.romRevAplicar(e,'corregida',{procedencia:'fisio'}); A.romRecalcRevisada('hombro_abd_der');
    assert.equal(by.hombro_abd_der.revisada.media,160); assert.equal(e.gradoAuto,170,'automático conservado');
    e.manual=null; A.romRevAplicar(e,'aceptada',{procedencia:'fisio'}); A.romRecalcRevisada('hombro_abd_der'); assert.equal(by.hombro_abd_der.revisada.media,170);
  });
  await chk('[DIF] tramo del video: fuera del tramo = excluida (procedencia fisio-tramo), reversible al ampliar',()=>{
    if(esBase) throw new Error('base');
    const t2=ev.hombro_abd_der[1].t; A.romTramo(t2-1, t2+1);
    assert.equal(ev.hombro_abd_der[0].rev.estado,'excluida'); assert.equal(ev.hombro_abd_der[0].rev.procedencia,'fisio-tramo'); assert.equal(ev.hombro_abd_der[1].rev.estado,'aceptada');
    assert.equal(ev.codo_flex_der[0].rev.estado,'excluida'); assert.equal(by.hombro_abd_der.revision.estado,'revisada');
    A.romTramo(NaN,NaN);
    assert.equal(ev.hombro_abd_der[0].rev.estado,'reclasificada','al quitar el tramo recupera su estado previo'); assert.equal(ev.codo_flex_der[0].rev.estado,'pendiente');
  });
  await chk('[DIF] UI del resumen: acciones por repetición, lote, tramos; celda muestra revisada y automática aparte',()=>{
    if(esBase) throw new Error('base');
    const h=A.romEvHTML(med);
    assert.match(h,/Revisión de repeticiones/); assert.match(h,/Tramos del video/); assert.match(h,/✓ Aceptar/); assert.match(h,/✕ Excluir/); assert.match(h,/Reclasificar…/); assert.match(h,/Tarea funcional/);
    assert.match(h,/pendiente.? de revisión/); assert.match(h,/revisada <b>170°<\/b> \(1 aceptada\)/); assert.match(h,/automática 157°/);
    const cel=A.fmtMedida(by.hombro_abd_der,'#0f0','#999'); assert.match(cel,/170°/); assert.match(cel,/revisada/); assert.match(cel,/automática 157°/);
    const cel2=A.fmtMedida(by.hombro_abd_izq,'#0f0','#999'); assert.match(cel2,/sin repeticiones aceptadas/); assert.doesNotMatch(cel2,/<b style="color:#0f0">/,'sin valor clínico en verde');
  });
  await chk('[DIF] guardado persiste revisión por repetición, medias revisadas, estados en imágenes y reps sin imagen; firma cambia; comparador bloquea pendiente',async()=>{
    if(esBase) throw new Error('base');
    const pac={id:'pFIC_REV',name:'ZZ PRUEBA REV',biomecanica:[],valoracion:{},historialCambios:[]}; cx.currentPatient=pac; A.setSello('pFIC_REV','ZZ PRUEBA REV');
    cx.window.__BIO_FR.BIO._romMedidas=med; cx.window.__BIO_FR.BIO._romEv=ev; cx.window.__BIO_FR.BIO.pendingVideo=null;
    await A.guardarSesion(med,{fuente:'camara',duracionSeg:30,calidad:{framesValidos:200}});
    assert.equal(pac.biomecanica.length,1); const s=pac.biomecanica[0];
    assert.ok(s.revision&&s.revision.reps.length===8,'sesion.revision con 8 repeticiones'); assert.equal(s.revision.estado,'pendiente'); assert.equal(s.revision.version,'f42-rev1');
    const md=s.medidas.find(m=>m.key==='hombro_abd_der'); assert.equal(md.revisada.media,170); assert.equal(md.revision.estado,'revisada'); assert.equal(md.media,157);
    const rr=s.revision.reps.find(r=>r.key==='hombro_abd_der'&&r.rep===1); assert.equal(rr.estado,'reclasificada'); assert.equal(rr.hacia,'hombro_flex_der'); assert.equal(rr.valorUsado,null);
    assert.ok((s.repeticionesSinImagen||[]).length===8&&s.repeticionesSinImagen.every(x=>x.rev&&x.rev.estado),'reps sin imagen (cámara sin snapshot) llevan su estado');
    const f1=A.reporteFirma(s,pac); const s2=JSON.parse(JSON.stringify(s)); s2.revision.reps[0].estado='aceptada'; assert.notEqual(A.reporteFirma(s2,pac),f1,'cambiar un estado de repetición invalida el PDF');
    const rows=A.cmpExtraer(s); const rAbdDer=rows.find(r=>r.k==='hombro_abd_der'), rAbdIzq=rows.find(r=>r.k==='hombro_abd_izq');
    assert.equal(rAbdDer.num,170,'el comparador usa la media REVISADA'); assert.equal(rAbdDer.revisada,true); assert.equal(rAbdDer.comparabilidad.requiereRevision,(A.romConfEstado(md)!=='ok'),'revisada: solo la confianza del motor puede seguir bloqueando (aquí visibilidad baja sintética)'); assert.ok(!rAbdDer.revisionPendiente);
    assert.equal(rAbdIzq.revisionPendiente,true); assert.equal(rAbdIzq.comparabilidad.requiereRevision,true,'sin aceptadas → bloqueado'); assert.match(rAbdIzq.disp,/sin repeticiones aceptadas/);
    const bl=A.cmpTablaHTML?null:null; void bl;
  });
  await chk('[conserva] una sesión ROM antigua sin revisión conserva su contrato (sin bloqueo nuevo, celda como antes)',()=>{
    const m={key:'hombro_abd_izq',grupo:'Hombro',mov:'Abducción',lado:'Izq',media:150,mejor:155,reps:3,de:4,confiable:true,muestras:40,visPct:60,min:0,max:155};
    const cel=A.fmtMedida(m,'#0f0','#999'); assert.match(cel,/150°/); assert.doesNotMatch(cel,/revisada|pendiente/);
    const rows=A.cmpExtraer({tipo:'rom',medidas:[Object.assign({traza:{tipoRom:'activo',fuente:'video',plano:'frontal'}},m)]}); assert.equal(rows[0].num,150); assert.equal(rows[0].comparabilidad.requiereRevision,false);
  });
  console.log(`\nRESULTADO: ${pass} PASS / ${fail} FAIL`); process.exit(fail?1:0);
})();
