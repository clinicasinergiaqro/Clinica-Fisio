// REV01 — Regresiones de Code para las correcciones P0/P1 de la orden master senior.
// Sin navegador, sin datos de pacientes reales, sin Firebase. Carga el módulo REAL en vm
// y ejercita los contratos por los hooks de prueba (__BIO_TEST / __BIO_GONIO / __BIO_FR).
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');

function mkCtx(opts={}){
  const el=()=>({ style:{}, classList:{add(){},remove(){},toggle(){}}, textContent:'', innerHTML:'', value:'',
    disabled:false, addEventListener(){}, removeEventListener(){}, appendChild(){}, setAttribute(){}, getAttribute(){return null;},
    querySelector(){return null;}, querySelectorAll(){return [];}, getContext(){return null;}, remove(){} });
  const win={};
  const cx={ window:win, navigator:{}, console, setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame:()=>{}, cancelAnimationFrame:()=>{},
    document:{ getElementById:()=>el(), createElement:()=>el(), querySelector:()=>null, querySelectorAll:()=>[],
      addEventListener(){}, head:{appendChild(){}}, body:{appendChild(){},removeChild(){}} },
    confirm: opts.confirm || (()=>false),   // fail-closed por defecto
    atob: global.atob, Blob: global.Blob,   // en el navegador existen; el contexto vm no los trae
    currentPatient: opts.currentPatient ?? null };
  win.saveDB = opts.saveDB || (async()=>({ok:true,guardados:1}));
  cx.saveDB = win.saveDB;
  if(opts.fbStorage){ win.fbStorage=opts.fbStorage; cx.fbStorage=opts.fbStorage; }
  vm.createContext(cx);
  vm.runInContext(source,cx);
  return cx;
}
let pass=0,fail=0;
const chk=(name,fn)=>{ return Promise.resolve().then(fn).then(()=>{pass++;console.log('PASS',name);},e=>{fail++;console.log('FAIL',name,'—',e.message);}); };
const medida=(o={})=>({ key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:110,ref:145,lim:130,normTxt:'0–145°',
  estadoAnatomico:'validada-auto', traza:{ fuente:'foto', protocolo:null, extremoRango:'confirmado' }, ...o });

(async()=>{
  // ───────────────────────────── P0.01 — IDENTIDAD CLÍNICA (sello de paciente) ─────────────────────────────
  {
    const cx=mkCtx({ currentPatient:{ id:'pA', name:'Paciente Ficticio A', biomecanica:[] } });
    const T=cx.window.__BIO_TEST;
    await chk('P0.01 sellar toma el paciente activo', ()=>{ const s=T.bioSellar(); assert.equal(s.id,'pA'); assert.equal(T.bioSelloRoto(),false); });
    await chk('P0.01 cambio A→B rompe el sello', ()=>{ cx.currentPatient={ id:'pB', name:'Paciente Ficticio B', biomecanica:[] }; assert.equal(T.bioSelloRoto(),true); assert.equal(T.bioPacConSello('x'),null); });
    await chk('P0.01 volver a A restablece', ()=>{ cx.currentPatient={ id:'pA', name:'Paciente Ficticio A', biomecanica:[] }; assert.equal(T.bioSelloRoto(),false); assert.equal(T.bioPacConSello('x').id,'pA'); });
    await chk('P0.01 sin sello + sin paciente → null (honesto)', ()=>{ T.setSello(null); cx.currentPatient=null; assert.equal(T.bioPacConSello('x'),null); });
    await chk('P0.01 compat sin sello (hooks D7) conserva comportamiento', ()=>{ T.setSello(null); cx.currentPatient={id:'pX',name:'X'}; assert.equal(T.bioPacConSello('x').id,'pX'); });
  }
  {
    // E2E: guardado de goniometría con el expediente CAMBIADO → cero mutación cruzada.
    const pacA={ id:'pA', name:'Paciente Ficticio A', biomecanica:[], valoracion:{rom:''} };
    const pacB={ id:'pB', name:'Paciente Ficticio B', biomecanica:[], valoracion:{rom:''} };
    let saves=0;
    const cx=mkCtx({ currentPatient:pacA, saveDB:async()=>{saves++;return {ok:true,guardados:1};} });
    const T=cx.window.__BIO_TEST;
    T.setSello('pA','Paciente Ficticio A');
    T.setAccGonio({ cod_flex_der: medida() });
    cx.currentPatient=pacB;   // el fisio cambió de expediente a mitad
    await chk('P0.01 guardarSesionGonio con A→B: no escribe en NINGUNO', async()=>{
      await T.guardarSesionGonio();
      assert.equal(pacA.biomecanica.length,0); assert.equal(pacB.biomecanica.length,0);
      assert.equal(pacA.valoracion.rom,''); assert.equal(pacB.valoracion.rom,''); assert.equal(saves,0);
    });
    await chk('P0.01 el borrador en memoria se CONSERVA tras el bloqueo', ()=>{
      assert.ok(cx.window.__BIO_FR.BIO.accG && cx.window.__BIO_FR.BIO.accG.medidas.cod_flex_der);
    });
    cx.currentPatient=pacA;   // de vuelta al expediente correcto
    await chk('P0.01 de vuelta en A: el MISMO borrador se guarda en A', async()=>{
      await T.guardarSesionGonio();
      assert.equal(pacA.biomecanica.length,1); assert.equal(pacB.biomecanica.length,0);
      assert.equal(pacA.biomecanica[0].tipo,'goniometria'); assert.ok(saves>=1);
    });
  }
  {
    // Defensa en profundidad: _persistirSesion jamás escribe a un expediente distinto del sellado.
    const pacB={ id:'pB', name:'B', biomecanica:[] };
    const cx=mkCtx({ currentPatient:pacB });
    const T=cx.window.__BIO_TEST;
    T.setSello('pA','A');
    await chk('P0.01 _persistirSesion bloquea expediente ≠ sello', async()=>{
      const r=await T.persistirSesion(pacB,{id:'bm_x',tipo:'goniometria',medidas:[],calidad:{}},null,'x');
      assert.equal(r,false); assert.equal(pacB.biomecanica.length,0);
    });
    await chk('P0.01 _persistirSesion con sello correcto SÍ escribe', async()=>{
      T.setSello('pB','B');
      await T.persistirSesion(pacB,{id:'bm_y',tipo:'goniometria',fecha:'01/01/2026',horaCreacion:'10:00',medidas:[],calidad:{}},null,'x');
      assert.equal(pacB.biomecanica.length,1);
    });
  }
  // ───────────────────────────── P0.02 — GUARDADO TRANSACCIONAL DE EVIDENCIA ─────────────────────────────
  const cvStub=(tag)=>({ toBlob(cb){ try{ cb(new Blob(['jpg-'+tag],{type:'image/jpeg'})); }catch(e){ cb(null); } },
    toDataURL(){ return 'data:image/jpeg;base64,'+Buffer.from('px-'+tag).toString('base64'); } });
  const fbOk=()=>({ ref:(p)=>({ put:()=>({ on:(ev,prog,err,done)=>setTimeout(done,0), snapshot:{ ref:{ getDownloadURL:()=>Promise.resolve('https://storage.fake/'+p) } } }) }) });
  const fbFail=()=>({ ref:()=>({ put:()=>({ on:(ev,prog,err)=>setTimeout(()=>err(new Error('storage caído (simulado)')),0) }) }) });
  {
    const cx=mkCtx({ currentPatient:{id:'pA',name:'A',biomecanica:[]}, fbStorage:fbOk() });
    const T=cx.window.__BIO_TEST;
    await chk('P0.02 Storage OK → estado sincronizada con URL (anotada + original)', async()=>{
      const out=await T.subirImagenesGonio({id:'pA'},{ imgs:{ cod_flex_der:{ canvas:cvStub('a'), orig:cvStub('o'), key:'cod_flex_der', etq:'Codo Flexión', grado:110 } } },null);
      assert.equal(out.length,1); assert.equal(out[0].estado,'sincronizada');
      assert.match(out[0].url,/^https:\/\/storage\.fake\//); assert.match(out[0].urlOrig,/_orig\.jpg$/);
    });
  }
  {
    const idb={};
    const cx=mkCtx({ currentPatient:{id:'pA',name:'A',biomecanica:[]}, fbStorage:fbFail() });
    cx.window.idbSet=async(k,v)=>{ idb[k]=v; return true; }; cx.window.idbGet=async(k)=>idb[k];
    const T=cx.window.__BIO_TEST;
    let out;
    await chk('P0.02 Storage caído + IDB → pendiente-subida DURABLE, sin base64 en el doc', async()=>{
      out=await T.subirImagenesGonio({id:'pA'},{ imgs:{ k1:{ canvas:cvStub('b'), key:'k1', etq:'x', grado:90 } } },null);
      assert.equal(out.length,1); assert.equal(out[0].estado,'pendiente-subida');
      assert.ok(out[0].idbKey && idb[out[0].idbKey].startsWith('data:image/'));
      assert.ok(!JSON.stringify(out[0]).includes('data:image/'));   // NUNCA base64 al documento
    });
    await chk('P0.02 evidenciaEstado refleja la pendiente', ()=>{
      assert.equal(T.evidenciaEstado({imagenes:out}),'pendiente-subida');
      assert.equal(T.evidenciaEstado({imagenes:[]}),'sin-evidencia');
      assert.equal(T.evidenciaEstado({imagenes:[],sinImagenAutorizada:true}),'sin-imagen-autorizada');
      assert.equal(T.evidenciaEstado({imagenes:[{estado:'sincronizada'}]}),'sincronizada');
      assert.equal(T.evidenciaEstado({imagenes:[{estado:'error-subida'}]}),'error-subida');
    });
    // Reintento: ahora Storage "vuelve" → la pendiente sube, se limpia IDB y se sincroniza.
    const pac={ id:'pA', name:'A', biomecanica:[{ id:'bm_1', tipo:'goniometria', eliminado:false, imagenes:out, evidenciaEstado:'pendiente-subida' }] };
    cx.currentPatient=pac;
    let saves=0; cx.window.saveDB=async()=>{saves++;return {ok:true,guardados:1};}; cx.saveDB=cx.window.saveDB;
    cx.window.fbStorage=fbOk(); cx.fbStorage=cx.window.fbStorage;
    await chk('P0.02 reintento sube la pendiente, limpia IDB y persiste', async()=>{
      const cambio=await T.evidenciaReintentar();
      assert.equal(cambio,true);
      const im=pac.biomecanica[0].imagenes[0];
      assert.equal(im.estado,'sincronizada'); assert.ok(im.url); assert.ok(!im.idbKey);
      assert.equal(pac.biomecanica[0].evidenciaEstado,'sincronizada'); assert.ok(saves>=1);
    });
    await chk('P0.02 reintento es idempotente (sin pendientes → sin escrituras)', async()=>{
      const s0=saves; const cambio=await T.evidenciaReintentar();
      assert.equal(cambio,false); assert.equal(saves,s0);
    });
  }
  {
    // Copia local desaparecida (p.ej. iOS desalojó IDB) → estado honesto 'error-subida', jamás un falso éxito.
    const cx=mkCtx({ currentPatient:null, fbStorage:fbOk() });
    cx.window.idbGet=async()=>undefined; cx.window.idbSet=async()=>true;
    // [REV02 P0.04 — contrato MÁS ESTRICTO, documentado] La copia local ausente solo es 'error-subida'
    // en el equipo de ORIGEN de la evidencia (im.dev); desde cualquier otro equipo la evidencia sigue
    // 'pendiente-subida' (vive donde se midió y se subirá desde ahí; nunca se declara perdida de lejos).
    const pac={ id:'pA', name:'A', biomecanica:[{ id:'bm_2', tipo:'goniometria', eliminado:false,
      imagenes:[{ key:'k', etq:'x', estado:'pendiente-subida', idbKey:'__bio_ev_x' }] }] };
    cx.currentPatient=pac;
    const T=cx.window.__BIO_TEST;
    await chk('P0.02 copia perdida en el equipo de ORIGEN → error-subida (honesto), no falso éxito', async()=>{
      pac.biomecanica[0].imagenes[0].dev=T.devId();   // este equipo ES el de origen
      await T.evidenciaReintentar();
      const im=pac.biomecanica[0].imagenes[0];
      assert.equal(im.estado,'error-subida'); assert.ok(!im.url);
      assert.equal(pac.biomecanica[0].evidenciaEstado,'error-subida');
    });
    await chk('P0.04 copia en OTRO equipo → sigue pendiente (jamás se marca perdida de lejos)', async()=>{
      const pac2={ id:'pA', name:'A', biomecanica:[{ id:'bm_3', tipo:'goniometria', eliminado:false,
        imagenes:[{ key:'k', etq:'x', estado:'pendiente-subida', idbKey:'__bio_ev_lejana', dev:'otro_equipo' }] }] };
      cx.currentPatient=pac2;
      await T.evidenciaReintentar();
      const im=pac2.biomecanica[0].imagenes[0];
      assert.notEqual(im.estado,'error-subida');
      assert.equal(_bioPeor(im),'pendiente-subida');
      assert.ok(/equipo donde se midió/.test(im.nota||''));
      cx.currentPatient=pac;
    });
    function _bioPeor(im){ return T.peorEstado(im); }
  }
  {
    // Ni Storage ni IDB: guardar exige AUTORIZACIÓN EXPRESA de "sin imagen"; sin ella NO se guarda.
    const mk=(confirmVal)=>{
      const pac={ id:'pA', name:'A', biomecanica:[], valoracion:{rom:''} };
      const cx=mkCtx({ currentPatient:pac, confirm:()=>confirmVal });
      const T=cx.window.__BIO_TEST;
      T.setSello('pA','A');
      T.setAccGonio({ cod_flex_der: medida() });
      cx.window.__BIO_FR.BIO.accG.imgs={ cod_flex_der:{ canvas:cvStub('z'), key:'cod_flex_der', etq:'Codo', grado:110 } };
      return {pac,T};
    };
    await chk('P0.02 evidencia imposible + fisio NO autoriza → no se guarda nada', async()=>{
      const {pac,T}=mk(false); await T.guardarSesionGonio();
      assert.equal(pac.biomecanica.length,0);
    });
    await chk('P0.02 evidencia imposible + autorización expresa → sin-imagen-autorizada', async()=>{
      const {pac,T}=mk(true); await T.guardarSesionGonio();
      assert.equal(pac.biomecanica.length,1);
      assert.equal(pac.biomecanica[0].sinImagenAutorizada,true);
      assert.equal(pac.biomecanica[0].evidenciaEstado,'sin-imagen-autorizada');
    });
  }
  // ───────────────────────────── P0.03 — HOST V4: motor, plano, límites ─────────────────────────────
  {
    // inyección de prueba idéntica a la de la suite de ChatGPT (no agrega exports de producción)
    const cxh=mkCtx({});
    const srcInj=source.replace(/\}\)\(\);\s*$/, 'window.__rev01h={host:_v4ComprobarRegistro};})();');
    vm.runInContext(srcInj,cxh);
    const host=cxh.window.__rev01h.host;
    const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'EVIDENCIAS','A_export_mediciones.json'))).measurements[0];
    const rec=()=>structuredClone(fixture);
    await chk('P0.03 registro LEGADO 4.0.x sin plano se sigue leyendo (compat)', ()=>{ assert.equal(host(rec()).ok,true); });
    await chk('P0.03 motor desconocido → rechazo', ()=>{ const r=rec(); r.engine='motor-ajeno-1.0'; assert.equal(host(r).reason,'MOTOR_DESCONOCIDO'); });
    await chk('P0.03 motor ausente → rechazo', ()=>{ const r=rec(); delete r.engine; assert.equal(host(r).reason,'MOTOR_DESCONOCIDO'); });
    await chk('P0.03 motor 4.1+ SIN plano confirmado → rechazo', ()=>{ const r=rec(); r.engine='sinergia-fotogonio-4.1.0'; assert.equal(host(r).reason,'PLANO_NO_CONFIRMADO'); });
    await chk('P0.03 motor 4.1+ CON plano confirmado → aceptado', ()=>{ const r=rec(); r.engine='sinergia-fotogonio-4.1.0'; r.evidence.planeConfirmed=true; assert.equal(host(r).ok,true); });
    await chk('P0.03 dimensiones fuera de límite → rechazo', ()=>{ const r=rec(); r.image={width:20000,height:1300}; assert.equal(host(r).reason,'DIMENSIONES_FUERA_DE_LIMITE'); });
  }
  {
    // Motor V4 (geometry.js): el plano confirmado viaja en el registro; sin él NO lanza (compat suite verbatim) pero queda NO confirmado.
    const CORE=require('../biomecanica-v4/geometry.js');
    const pts={A:{x:50,y:250},B:{x:210,y:250},C:{x:210,y:90}};
    await chk('P0.03 geometry 4.1 emite plane.confirmed + evidence.planeConfirmed', ()=>{
      const r=CORE.provenance({image:{width:900,height:1300},points:pts,movement:'elbow-flexion',side:'derecho',protocol:'2d-ejes-manuales',manualReviewed:true,planeConfirmed:true});
      assert.equal(r.engine,'sinergia-fotogonio-4.1.0'); assert.equal(r.plane.confirmed,true); assert.equal(r.evidence.planeConfirmed,true);
    });
    await chk('P0.03 geometry sin planeConfirmed NO lanza (compat) y queda NO confirmado', ()=>{
      const r=CORE.provenance({image:{width:900,height:1300},points:pts,movement:'elbow-flexion',side:'derecho',protocol:'2d-ejes-manuales',manualReviewed:true});
      assert.equal(r.plane.confirmed,false); assert.equal(r.evidence.planeConfirmed,false);
    });
  }
  // ───────────────────────────── P0.04 — COMPARADOR: matriz de comparabilidad ─────────────────────────────
  {
    const cx=mkCtx({});
    const T=cx.window.__BIO_TEST;
    const ses=(med)=>({tipo:'goniometria',calidad:{algoVersion:'x'},medidas:[med]});
    const cmp=(a,b)=>T.cmpTablaHTML(ses(a),ses(b));
    await chk('P0.04 ROM activo vs pasivo → No directamente comparables', ()=>{
      const h=cmp(medida({grado:90,traza:{extremoRango:'confirmado',tipoRom:'activo'}}), medida({grado:110,traza:{extremoRango:'confirmado',tipoRom:'pasivo'}}));
      assert.match(h,/No directamente comparables/); assert.doesNotMatch(h,/cmp-up/);
    });
    await chk('P0.04 mismo tipo de ROM no bloquea', ()=>{
      // F3.2 #5 (contrato endurecido): para COLOREAR, la goniometría (ángulo planar 2D) exige además plano
      // confirmado; por eso las fixtures plenamente documentadas llevan plano:'sagital-2d'+planoConfirmado:true.
      // La intención del caso ("mismo tipo de ROM NO bloquea") sigue en doesNotMatch(/No directamente comparables/).
      const h=cmp(medida({grado:90,traza:{extremoRango:'confirmado',tipoRom:'activo',plano:'sagital-2d',planoConfirmado:true}}), medida({grado:110,traza:{extremoRango:'confirmado',tipoRom:'activo',plano:'sagital-2d',planoConfirmado:true}}));
      assert.doesNotMatch(h,/No directamente comparables/); assert.match(h,/cmp-up/);
    });
    await chk('P0.04 medición LEGADA sin metadatos → Δ descriptivo gris, no verde/rojo', ()=>{
      const legacy=medida({grado:90}); delete legacy.traza;   // sesión antigua: sin traza
      const h=cmp(legacy, medida({grado:120,traza:{extremoRango:'confirmado'}}));
      assert.match(h,/Comparabilidad no determinada/); assert.doesNotMatch(h,/cmp-up/); assert.match(h,/\+30/);   // el Δ SÍ se muestra (descriptivo)
    });
    await chk('P0.04 Δ coloreado lleva la aclaración "no demuestra mejoría"', ()=>{
      const h=cmp(medida({grado:90}), medida({grado:120}));
      assert.match(h,/no demuestra por sí solo mejoría/);
    });
  }
  // ───────────────────────── P1.05 — etiquetas clínicas · P1.06 — ROM granular no destructivo ─────────────────────────
  {
    const cx=mkCtx({});
    const T=cx.window.__BIO_TEST;
    await chk('P1.05 etiquetas: cuadro elegido / posición estática / ROM activo-pasivo / plano', ()=>{
      const et=(t)=>JSON.stringify(Array.from(T.gonioEtiquetasExtra(medida({traza:t}))));   // arrays de otro realm → comparar por valor
      assert.equal(et({cuadro:'actual'}),'["cuadro elegido, no pico"]');
      assert.equal(et({fuente:'foto'}),'["posición estática"]');
      assert.equal(et({tipoRom:'pasivo'}),'["ROM pasivo"]');
      assert.equal(et({plano:'sagital-2d',planoConfirmado:false}),'["plano no confirmado"]');
      assert.equal(et({cuadro:'pico'}),'[]');   // el pico NO lleva etiqueta extra
    });
    await chk('P1.05 selector tipo de ROM se sella sin perturbar la selección', ()=>{
      cx.window.BIO_gonioSel('tiporom','pasivo');
      assert.equal(cx.window.__BIO_FR.BIO.accG.sel.tipoRom,'pasivo');
      cx.window.BIO_gonioSel('tiporom','');
      assert.equal(cx.window.__BIO_FR.BIO.accG.sel.tipoRom,null);
    });
    const romPrevio=[
      'Flexión de codo limitada por dolor desde el alta (texto del fisioterapeuta).',
      'Goniometría cámara 2D (12/11/2026, cribado ±5–10°, no validado contra goniómetro físico): codo flexión derecha 100°; rodilla flexión derecha 95°.',
      'Goniometría revisada V4 [mun_flex:der] (20/11/2026, …): Muñeca Flexión derecha: 40°.',
      'Goniometría cámara 2D [cod_flex:der] (01/12/2026, estimación angular 2D pendiente de validación clínica formal, no validado contra goniómetro físico): Codo Flexión derecha: 110°.',
      'Goniometría cámara 2D [rod_flex:izq] (01/12/2026, estimación angular 2D pendiente de validación clínica formal, no validado contra goniómetro físico): Rodilla Flexión izquierda: 88°.'
    ].join('\n');
    // [REV02 P0.06 — contrato MÁS ESTRICTO, documentado] El tipo de ROM entra a la IDENTIDAD de la
    // línea: [cod_flex:der:activo] y [cod_flex:der:pasivo] coexisten, y una línea histórica SIN tipo
    // declarado ([cod_flex:der]) es OTRA medición que se CONSERVA (independencia de datos históricos).
    await chk('P1.06/P0.06 el tipo de ROM identifica la línea; histórico sin tipo se conserva', ()=>{
      const out=T.gonioActualizarROMGranular(romPrevio,[medida({grado:125,traza:{extremoRango:'confirmado',tipoRom:'activo'}})],'28/12/2026');
      assert.match(out,/texto del fisioterapeuta/);                                   // manual intacto
      assert.match(out,/Goniometría revisada V4 \[mun_flex:der\]/);                   // V4 intacta
      assert.match(out,/cribado ±5–10°.*rodilla flexión derecha 95°/);                // resumen LEGADO intacto (histórico)
      assert.match(out,/\[rod_flex:izq\].*88°/);                                      // otra articulación intacta
      assert.match(out,/\[cod_flex:der\].*110°/);                                     // histórica SIN tipo declarado: SE CONSERVA
      assert.match(out,/\[cod_flex:der:activo\] \(28\/12\/2026.*ROM activo.*125°/);   // la nueva, identificada por tipo
      // re-medir el MISMO activo reemplaza SOLO su línea
      const out2=T.gonioActualizarROMGranular(out,[medida({grado:130,traza:{extremoRango:'confirmado',tipoRom:'activo'}})],'28/12/2026');
      assert.equal((out2.match(/\[cod_flex:der:activo\]/g)||[]).length,1);
      assert.match(out2,/\[cod_flex:der:activo\].*130°/);
      assert.match(out2,/\[cod_flex:der\].*110°/);
      // y el PASIVO coexiste con el activo (M08)
      const out3=T.gonioActualizarROMGranular(out2,[medida({grado:140,traza:{extremoRango:'confirmado',tipoRom:'pasivo'}})],'28/12/2026');
      assert.match(out3,/\[cod_flex:der:activo\].*130°/);
      assert.match(out3,/\[cod_flex:der:pasivo\].*140°/);
    });
    await chk('P1.06 la línea declara la honestidad obligada y las condiciones', ()=>{
      const l=T.gonioLineaMedidaROM(medida({key:'mun_flex',grupo:'Muñeca',mov:'Flexión',lado:'izq',grado:38,estadoAnatomico:'requiere-revision',traza:{extremoRango:'sin confirmar',protocolo:'proxy-3mcp',tipoRom:'pasivo'}}),'28/12/2026');
      assert.match(l,/estimación angular 2D pendiente de validación clínica formal/);
      assert.match(l,/ROM pasivo/); assert.match(l,/posición mostrada, tope sin confirmar/);
      assert.match(l,/SIN validar, requiere revisión/); assert.match(l,/proxy computacional 3\.er MCP/);
      assert.doesNotMatch(l,/±5–10/);   // sin promesa de precisión no demostrada
    });
    await chk('P1.06 ROM vacío → solo las líneas nuevas', ()=>{
      const out=T.gonioActualizarROMGranular('',[medida({grado:120})],'28/12/2026');
      assert.match(out,/^Goniometría cámara 2D \[cod_flex:der\]/); assert.equal(out.split('\n').length,1);
    });
  }
  // ───────────────────────────── P1.07 — archivo fuente conservado + reanálisis sin duplicar ─────────────────────────────
  {
    let puts=0;
    const fbCount={ ref:(p)=>({ put:()=>{puts++;return { on:(ev,prog,err,done)=>setTimeout(done,0), snapshot:{ ref:{ getDownloadURL:()=>Promise.resolve('https://storage.fake/'+p) } } };} }) };
    const pac={ id:'pA', name:'Ficticio A', biomecanica:[] };
    const cx=mkCtx({ currentPatient:pac, fbStorage:fbCount });
    cx.crypto=globalThis.crypto; cx.window.crypto=globalThis.crypto;
    const T=cx.window.__BIO_TEST, BIO=cx.window.__BIO_FR.BIO;
    const vid=new Blob(['video-sintetico-sin-phi-0123456789'],{type:'video/mp4'});
    await chk('P1.07 huella SHA-256 estable del archivo fuente', async()=>{
      const h1=await T.hashArchivo(vid), h2=await T.hashArchivo(new Blob(['video-sintetico-sin-phi-0123456789'],{type:'video/mp4'}));
      const h3=await T.hashArchivo(new Blob(['OTRO contenido'],{type:'video/mp4'}));
      assert.match(h1,/^[0-9a-f]{64}$/); assert.equal(h1,h2); assert.notEqual(h1,h3);
    });
    let v1;
    await chk('P1.07 primera subida: sube el ORIGINAL crudo con hash y estado', async()=>{
      BIO.pendingVideo={ file:vid, mime:'video/mp4', ext:'mp4' };
      v1=await T.subirVideoSesion(pac,{fuente:'video'},null,'gonio');
      assert.ok(v1 && v1.url && v1.hash); assert.equal(v1.estado,'sincronizada'); assert.equal(puts,1);
    });
    await chk('P1.07 REANÁLISIS del mismo archivo: reutiliza la referencia, NO duplica el original', async()=>{
      pac.biomecanica.push({ id:'bm_prev', tipo:'goniometria', eliminado:false, video:v1 });
      BIO.pendingVideo={ file:new Blob(['video-sintetico-sin-phi-0123456789'],{type:'video/mp4'}), mime:'video/mp4', ext:'mp4' };
      const v2=await T.subirVideoSesion(pac,{fuente:'video'},null,'gonio');
      assert.equal(v2.reusado,true); assert.equal(v2.fbPath,v1.fbPath); assert.equal(puts,1);   // cero subidas nuevas
    });
    await chk('P1.07 una sesión ELIMINADA no presta su video (dedup respeta tombstones)', async()=>{
      pac.biomecanica[0].eliminado=true;
      BIO.pendingVideo={ file:new Blob(['video-sintetico-sin-phi-0123456789'],{type:'video/mp4'}), mime:'video/mp4', ext:'mp4' };
      const v3=await T.subirVideoSesion(pac,{fuente:'video'},null,'gonio');
      assert.ok(!v3.reusado); assert.equal(puts,2);
    });
  }
  {
    // Fallo de subida del video → la sesión guarda las métricas con estado HONESTO 'error-subida' (nunca silencioso).
    const pac={ id:'pA', name:'Ficticio A', biomecanica:[], valoracion:{rom:''} };
    const cx=mkCtx({ currentPatient:pac, fbStorage:{ ref:()=>({ put:()=>({ on:(ev,p2,err)=>setTimeout(()=>err(new Error('sin red (simulado)')),0) }) }) } });
    cx.crypto=globalThis.crypto; cx.window.crypto=globalThis.crypto;
    const T=cx.window.__BIO_TEST, BIO=cx.window.__BIO_FR.BIO;
    T.setSello('pA','Ficticio A');
    T.setAccGonio({ cod_flex_der: medida() });
    BIO.pendingVideo={ file:new Blob(['clip'],{type:'video/mp4'}), mime:'video/mp4', ext:'mp4' };
    await chk('P1.07 video no sube → métricas guardadas + videoEstado=error-subida declarado', async()=>{
      await T.guardarSesionGonio();
      assert.equal(pac.biomecanica.length,1);
      assert.equal(pac.biomecanica[0].video,null);
      assert.equal(pac.biomecanica[0].videoEstado,'error-subida');
    });
  }
  console.log('REV01-CODE:',pass,'PASS,',fail,'FAIL');
  process.exitCode=fail?1:0;
})();
