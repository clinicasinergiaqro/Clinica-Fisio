// REV02 — Regresiones de Code adicionales a la suite de ChatGPT (M01–M09): identidad V4 asíncrona
// con nonce de apertura, destino del ROM V4 homologado a D7, registro de fuentes P1.01 (3 videos sin
// ambigüedad), huella head-2MB sin cargar el archivo a memoria, celdas activo/pasivo en el guardado,
// errores de IndexedDB, tombstones y ausencia de hosts externos de análisis. Sin navegador, sin PHI.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const SRC=process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(SRC,'utf8');

function mkCtx(opts={}){
  const el=()=>({ style:{}, classList:{add(){},remove(){},toggle(){}}, textContent:'', innerHTML:'', value:'',
    disabled:false, addEventListener(){}, removeEventListener(){}, appendChild(){}, setAttribute(){}, getAttribute(){return null;},
    querySelector(){return null;}, querySelectorAll(){return [];}, getContext(){return null;}, remove(){} });
  const win={ SinergiaV4Bridge:{ open(){}, send(){return true;} } };
  const cx={ window:win, navigator:{}, console, setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame:()=>{}, cancelAnimationFrame:()=>{},
    document:{ getElementById:()=>el(), createElement:()=>el(), querySelector:()=>null, querySelectorAll:()=>[],
      addEventListener(){}, head:{appendChild(){}}, body:{appendChild(){},removeChild(){}} },
    confirm: opts.confirm || (()=>false),
    atob: global.atob, Blob: global.Blob, crypto: global.crypto,
    currentPatient: opts.currentPatient ?? null };
  win.saveDB = opts.saveDB || (async()=>({ok:true,guardados:1}));
  cx.saveDB = win.saveDB;
  if(opts.idb){ win.idbGet=opts.idb.get; win.idbSet=opts.idb.set; }
  if(opts.fbStorage){ win.fbStorage=opts.fbStorage; cx.fbStorage=opts.fbStorage; }
  vm.createContext(cx);
  vm.runInContext(source,cx);
  return cx;
}
const fbOk=(uploads)=>({ ref:(p)=>({ put:()=>({ on:(ev,prog,err,done)=>{ uploads.push(p); setTimeout(done,0); },
  snapshot:{ ref:{ getDownloadURL:async()=>'https://storage.invalid/'+p } } }) }) });
const rec=(engine='sinergia-fotogonio-4.1.0',plane=true,extra={})=>({ engine,
  selection:{movement:'elbow-flexion',side:'derecho',protocol:'2d-ejes-manuales'},
  image:{width:400,height:400},
  calculation:{pointsPx:{A:{x:100,y:100},B:{x:200,y:100},C:{x:200,y:200}},degreeRaw:90,degreeDisplay:90},
  evidence:{manualReviewed:true,therapistConfirmation:true,planeConfirmed:plane,maxConfirmed:true}, ...extra });
const medida=(o={})=>({ key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:110,ref:145,lim:130,normTxt:'0–145°',
  estadoAnatomico:'validada-auto', traza:{ fuente:'foto', protocolo:null, extremoRango:'confirmado' }, ...o });
let pass=0,fail=0;
const chk=(name,fn)=>Promise.resolve().then(fn).then(()=>{pass++;console.log('PASS',name);},e=>{fail++;console.log('FAIL',name,'—',e.message);});

(async()=>{
  // ───────────── P0.01 V4: sello de APERTURA + nonce, con cambio de paciente ASÍNCRONO ─────────────
  {
    const cx=mkCtx({ currentPatient:{ id:'pA', name:'Ficticio A', biomecanica:[] } });
    const T=cx.window.__BIO_TEST;
    await chk('V4: la apertura SELLA al paciente y genera nonce', async()=>{
      T.v4Abrir(); await Promise.resolve(); await Promise.resolve();
      const ap=cx.window.__BIO_FR.BIO._v4Apertura;
      assert.equal(ap.pid,'pA'); assert.ok(ap.nonce && ap.nonce.length>8);
    });
    await chk('V4: cambio A→B tras abrir (asíncrono) — la medición queda sellada a A', async()=>{
      cx.currentPatient={ id:'pB', name:'Ficticio B', biomecanica:[] };
      await new Promise(r=>setTimeout(r,10));   // operación asíncrona de por medio
      T.v4Recibir(rec());
      const cola=cx.window.__BIO_FR.BIO._v4Cola||[];
      assert.equal(cola.length,1); assert.equal(cola[0]._v4PacienteId,'pA');
    });
    await chk('V4: registro con NONCE ajeno a la apertura → rechazado', ()=>{
      const n=(cx.window.__BIO_FR.BIO._v4Cola||[]).length;
      T.v4Recibir(rec('sinergia-fotogonio-4.1.0',true,{ _v4Nonce:'nonce_ajeno' }));
      assert.equal((cx.window.__BIO_FR.BIO._v4Cola||[]).length,n);
    });
    await chk('V4: registro con el nonce DE la apertura → aceptado y sellado a A', ()=>{
      const ap=cx.window.__BIO_FR.BIO._v4Apertura, n=(cx.window.__BIO_FR.BIO._v4Cola||[]).length;
      T.v4Recibir(rec('sinergia-fotogonio-4.1.0',true,{ _v4Nonce:ap.nonce }));
      const cola=cx.window.__BIO_FR.BIO._v4Cola;
      assert.equal(cola.length,n+1); assert.equal(cola[cola.length-1]._v4PacienteId,'pA');
    });
    await chk('P0.02: con apertura 4.1 viva, un motor LEGADO en vivo NO es admisión nueva', ()=>{
      const n=(cx.window.__BIO_FR.BIO._v4Cola||[]).length;
      T.v4Recibir(rec('sinergia-fotogonio-4.0.0',false));
      assert.equal((cx.window.__BIO_FR.BIO._v4Cola||[]).length,n);
    });
    await chk('V4: sin paciente activo NO se abre el instrumento (sin sello no hay captura)', ()=>{
      cx.currentPatient=null; cx.window.__BIO_FR.BIO._v4Apertura=null;
      T.v4Abrir();
      assert.equal(cx.window.__BIO_FR.BIO._v4Apertura,null);
    });
  }
  // ───────────── P1.05 V4: destino del ROM homologado a D7 (confirmación explícita) ─────────────
  {
    // confirm SELECTIVO: autoriza el "sin imagen" (no hay evidencePng en este arnés) y contesta la
    // pregunta D7 de la VALORACIÓN según el caso — así se aísla exactamente el contrato P1.05.
    const mk=(volcarAValoracion)=>{
      const pac={ id:'pA', name:'Ficticio A', biomecanica:[], valoracion:{rom:'Texto clínico manual'} };
      const cx=mkCtx({ currentPatient:pac, confirm:(msg)=>(/VALORACIÓN/.test(String(msg)) ? volcarAValoracion : true) });
      const T=cx.window.__BIO_TEST;
      T.setSello('pA','Ficticio A');
      cx.window.__BIO_FR.BIO._v4Cola=[ Object.assign(rec(),{ _v4PacienteId:'pA', _v4PacienteNombre:'Ficticio A' }) ];
      return {pac,T};
    };
    await chk('P1.05 V4 confirm=NO → la sesión SÍ se guarda en Biomecánica pero el ROM NO se toca', async()=>{
      const {pac,T}=mk(false);
      await T.v4Guardar();
      assert.equal(pac.biomecanica.length,1); assert.equal(pac.biomecanica[0].fuente,'v4');
      assert.equal(pac.valoracion.rom,'Texto clínico manual');
      assert.ok(!pac.biomecanica[0].aValoracion);
    });
    await chk('P1.05 V4 confirm=SÍ → el ROM gana SU línea (conservando el texto manual) + rastro aValoracion', async()=>{
      const {pac,T}=mk(true);
      await T.v4Guardar();
      assert.equal(pac.biomecanica.length,1);
      assert.match(pac.valoracion.rom,/Texto clínico manual/);
      assert.match(pac.valoracion.rom,/Goniometría revisada V4 \[cod_flex:der\]/);
      assert.match(pac.valoracion.rom,/pendiente de validación clínica formal/);
      assert.equal(pac.biomecanica[0].aValoracion,true);
    });
  }
  // ───────────── P1.01: registro de FUENTES (3 videos sin ambigüedad) + huella head-2MB ─────────────
  {
    const cx=mkCtx({ currentPatient:{ id:'pA', name:'A', biomecanica:[] } });
    const T=cx.window.__BIO_TEST, BIO=cx.window.__BIO_FR.BIO;
    await chk('P1.01 cada archivo recibe un sourceId estable (mismo archivo = misma fuente)', ()=>{
      const file1={name:'v1.mp4',size:100};
      const f1=T.nuevaFuente('video',file1);
      const f2=T.nuevaFuente('video',{name:'v2.mp4',size:200});
      const f1b=T.nuevaFuente('video',file1);
      assert.notEqual(f1,f2); assert.equal(f1,f1b);
      assert.equal(BIO._fuentesSesion.length,2);
      assert.equal(BIO._fuenteActual.sourceId,f1);
      const f1different=T.nuevaFuente('video',{name:'v1.mp4',size:100});
      assert.notEqual(f1different,f1,'mismos metadatos no prueban identidad');
      assert.equal(BIO._fuentesSesion.length,3);
    });
    await chk('P1.01 guardado con 3 videos: conservación ESTRICTA — las TRES fuentes quedan sincronizadas (contrato REV04 R04.03)', async()=>{
      // [CAMBIO DE CONTRATO REV04, orden §4/§10] ANTES solo se conservaba el ÚLTIMO video (BIO.pendingVideo)
      // y los anteriores del lote quedaban declarados 'no-conservado'. AHORA se conservan TODAS las fuentes
      // SELECCIONADAS —incluso una sin medición (f2)— cada una con su url 'sincronizada'. Se sustituye la
      // vieja aserción ('no-conservado' para f1/f2) por esta exigencia más estricta; la procedencia por
      // sourceId de cada medida se mantiene idéntica (historial conservado). Fuentes con original REAL
      // (Blob/File); un placeholder de metadatos no es subible y quedaría honestamente 'no-conservado'.
      BIO._fuentesSesion=null; BIO._fuenteActual=null;
      const b1=new Blob(['video-uno'],{type:'video/mp4'}), b2=new Blob(['video-dos-distinto'],{type:'video/mp4'}), b3=new Blob(['video-tres-otro'],{type:'video/mp4'});
      const f1=T.nuevaFuente('video',b1);
      const f2=T.nuevaFuente('video',b2);   // seleccionada pero SIN medición → también se conserva (§10)
      const f3=T.nuevaFuente('video',b3);
      const uploads=[]; cx.window.fbStorage=fbOk(uploads); cx.fbStorage=cx.window.fbStorage;
      const pac={ id:'pA', name:'A', biomecanica:[], valoracion:{rom:''} };
      cx.currentPatient=pac; T.setSello('pA','A');
      T.setAccGonio({ cod_flex_der: medida({traza:{fuente:'video',extremoRango:'confirmado',sourceId:f1}}),
                      rod_flex_der: medida({key:'rod_flex',grupo:'Rodilla',mov:'Flexión',grado:95,traza:{fuente:'video',extremoRango:'confirmado',sourceId:f3}}) });
      BIO.pendingVideo={ file:b3, mime:'video/mp4', ext:'mp4', sourceId:f3 };
      await T.guardarSesionGonio();
      const s=pac.biomecanica[0];
      assert.equal(s.fuentes.length,3);
      const m={}; s.fuentes.forEach(f=>m[f.sourceId]=f);
      for(const id of [f1,f2,f3]){ assert.equal(m[id].estado,'sincronizada','fuente '+id+' no conservada'); assert.ok(m[id].url); }
      assert.equal(uploads.length,3,'se suben las TRES fuentes, no solo la última');
      // cada medición nombra SU fuente → con tres videos no hay ambigüedad de procedencia
      const porKey={}; s.medidas.forEach(x=>porKey[x.key]=x);
      assert.equal(porKey.cod_flex.traza.sourceId,f1);
      assert.equal(porKey.rod_flex.traza.sourceId,f3);
    });
    await chk('P1.02 huella de archivo GRANDE = SHA de cabecera 2MB + tamaño declarado (sin cargarlo entero)', async()=>{
      const chico=new Blob(['abc']);
      const h1=await T.hashArchivo(chico);
      assert.match(h1,/^[0-9a-f]{64}$/);
      const grande=new Blob([new Uint8Array(3*1024*1024)]);
      const h2=await T.hashArchivo(grande);
      assert.match(h2,/^[0-9a-f]{64}_h2m3145728$/);
      const h2b=await T.hashArchivo(new Blob([new Uint8Array(3*1024*1024)]));
      assert.equal(h2,h2b);   // estable
      const otroTam=new Blob([new Uint8Array(3*1024*1024+1)]);
      assert.notEqual(await T.hashArchivo(otroTam),h2);   // misma cabecera, distinto tamaño → distinta huella
    });
  }
  // ───────────── P0.06: las celdas activo/pasivo ENTRAN al guardado (regresión del enumerador) ─────────────
  {
    const pac={ id:'pA', name:'A', biomecanica:[], valoracion:{rom:''} };
    const cx=mkCtx({ currentPatient:pac });
    const T=cx.window.__BIO_TEST;
    T.setSello('pA','A');
    T.setAccGonio({ cod_flex_der: medida(),
                    cod_flex_der_activo: medida({grado:95,traza:{fuente:'foto',extremoRango:'confirmado',tipoRom:'activo'}}),
                    cod_flex_der_pasivo: medida({grado:120,traza:{fuente:'foto',extremoRango:'confirmado',tipoRom:'pasivo'}}) });
    await chk('P0.06 guardado incluye las TRES celdas (sin tipo, activo y pasivo)', async()=>{
      await T.guardarSesionGonio();
      assert.equal(pac.biomecanica.length,1);
      assert.equal(pac.biomecanica[0].medidas.length,3);
    });
  }
  // ───────────── P0.04 extra: error de IndexedDB ≠ copia perdida · tombstones no resucitan ─────────────
  {
    const pac={ id:'pA', name:'A', biomecanica:[
      { id:'S1', eliminado:false, imagenes:[{ key:'k', estado:'pendiente-subida', idbKey:'K1', dev:null }] } ] };
    const uploads=[];
    const cx=mkCtx({ currentPatient:pac, fbStorage:fbOk(uploads),
      idb:{ get:async()=>{ throw new Error('IDB transitorio'); }, set:async()=>true } });
    const T=cx.window.__BIO_TEST;
    pac.biomecanica[0].imagenes[0].dev=T.devId();   // incluso en el equipo de ORIGEN
    await chk('P0.04 ERROR de IndexedDB (no ausencia) → conserva pendiente, nunca declara perdida', async()=>{
      await T.evidenciaReintentar('S1');
      const im=pac.biomecanica[0].imagenes[0];
      assert.equal(T.peorEstado(im),'pendiente-subida');
      assert.ok(!im.error); assert.equal(uploads.length,0);
    });
  }
  {
    const data='data:image/jpeg;base64,YQ==';
    const pac={ id:'pA', name:'A', biomecanica:[
      { id:'S1', eliminado:true, imagenes:[{ key:'k', estado:'pendiente-subida', idbKey:'K1' }] } ] };
    const uploads=[]; const idb=new Map([['K1',data]]);
    const cx=mkCtx({ currentPatient:pac, fbStorage:fbOk(uploads),
      idb:{ get:async(k)=>idb.get(k), set:async(k,v)=>{idb.set(k,v);return true;} } });
    const T=cx.window.__BIO_TEST;
    await chk('P0.04 una sesión ELIMINADA (tombstone) jamás se resucita por el reintento', async()=>{
      const r=await T.evidenciaReintentar('S1');
      assert.equal(r,false); assert.equal(uploads.length,0);
      assert.equal(pac.biomecanica[0].eliminado,true);
      assert.equal(idb.get('K1'),data);   // su copia tampoco se destruye desde aquí
    });
  }
  // ───────────── Datos clínicos y tráfico externo ─────────────
  await chk('Sin hosts externos de análisis: el único host literal del módulo es el CDN del MODELO', ()=>{
    const hosts=[...new Set((source.match(/https?:\/\/[a-zA-Z0-9.-]+/g)||[]))];
    assert.deepEqual(hosts,['https://cdn.jsdelivr.net']);
    assert.ok(!/api\.openai|openai\.com|anthropic\.com|generativelanguage|vision\.googleapis/i.test(source));
  });
  console.log('REV02-CODE: '+pass+' PASS, '+fail+' FAIL');
  process.exitCode=fail?1:0;
})();
