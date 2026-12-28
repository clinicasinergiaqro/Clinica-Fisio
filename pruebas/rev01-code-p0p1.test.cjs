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
  console.log('REV01-CODE:',pass,'PASS,',fail,'FAIL');
  process.exitCode=fail?1:0;
})();
