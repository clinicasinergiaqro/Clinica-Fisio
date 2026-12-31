// FASE 3.1 · P0#2 — Recuperación de video SIN detección (medición manual sobre el propio flujo del goniómetro).
// DEFECTO (ChatGPT): el goniómetro congela el cuadro con _gonioSendFrame(), pero el fallback leía BIO._vidFrameSent,
// propiedad que SOLO escribe la rama de análisis NO-goniómetro → "No se pudo leer ningún cuadro del video".
// FIX: _gonioSendFrame conserva el ÚLTIMO cuadro VÁLIDO del propio flujo (BIO._gonioLastFrame + un único canvas
// reutilizable _gonioLastCv), atado a sourceId+frameId+tiempo+orientación+generación, solo en rot===0 (orientación
// de origen), con guard por sourceId (nunca cruza archivos/expedientes) y presupuesto de memoria de 1 canvas.
// Diferencial base↔candidato: correr con  node rev-f31-video-recuperacion.test.cjs <ruta-modulo>  (por defecto el candidato).
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
const no=()=>{};
// canvas de prueba: dimensiones mutables + contexto 2D con los métodos que usa _gonioSendFrame.
function fakeCanvas(){ const c={width:0,height:0,_ctx:null}; c.getContext=()=>(c._ctx||(c._ctx={setTransform:no,translate:no,rotate:no,drawImage:no,clearRect:no})); return c; }
const win={};
const cx={window:win,document:{createElement:(t)=>(t==='canvas'?fakeCanvas():{appendChild:no,style:{}}),getElementById:()=>null,querySelector:()=>null,addEventListener:no,head:{appendChild:no},body:{appendChild:no}},navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:no,cancelAnimationFrame:no};
vm.createContext(cx);
vm.runInContext(source,cx);
const FR=win.__BIO_FR||{}, F={send:FR.send}, BIO=FR.BIO;
let pass=0,fail=0;
const chk=(name,fn)=>{try{fn();pass++;console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,e.message)}};
// prepara un "video de goniómetro" en curso (sin muñeca → sin Hands; pose stub que resuelve)
function prep(sourceId,rot){ BIO.tipoMedicion='gonio'; BIO.accG={sel:{grupo:'Rodilla',mov:'Flexión',lado:'der'},peak:null}; BIO.hands=null;
  BIO.gen=0; BIO._gonioRot=rot||0; BIO._fuenteActual={sourceId:sourceId}; BIO.pose={send:()=>Promise.resolve()}; BIO.sending=false;
  // En la app el pool se libera en onResults (que aquí no corre); se recicla por prueba para no agotarlo.
  BIO._frPool=[]; BIO._frQ=[]; BIO._frSeq=0; }
const el=()=>({videoWidth:360,videoHeight:640});   // retrato 9:16

// ── EL FIX: el flujo del goniómetro conserva el último cuadro válido (lo que el fallback necesita) ──
chk('P0#2 _gonioSendFrame conserva BIO._gonioLastFrame del PROPIO flujo (rot 0, con procedencia)',()=>{
  assert.equal(typeof F.send,'function','_gonioSendFrame expuesto');
  BIO._gonioLastFrame=null; BIO._gonioLastCv=null;
  prep('vidA',0); F.send(el(), 1.5);
  const lf=BIO._gonioLastFrame;
  assert.ok(lf,'se conservó un cuadro del flujo gonio');
  assert.equal(lf.sourceId,'vidA'); assert.equal(lf.t,1.5); assert.equal(lf.rot,0);
  assert.ok(lf.frameId!=null); assert.ok(BIO._gonioLastCv && BIO._gonioLastCv.width>0,'canvas reutilizable con contenido');
});
// ── el fallback NO reutiliza cuadros de otro archivo/expediente: guard por sourceId ──
chk('P0#2 guard por sourceId: el cuadro conservado es del archivo en curso, no de otro',()=>{
  BIO._gonioLastFrame=null; prep('vidA',0); F.send(el(),0.4);
  assert.equal(BIO._gonioLastFrame.sourceId,'vidA');
  prep('vidB',0); F.send(el(),0.9);   // cambió el archivo de la sesión
  assert.equal(BIO._gonioLastFrame.sourceId,'vidB','el nuevo cuadro pertenece al nuevo archivo');
});
// ── solo la orientación de ORIGEN (rot 0) alimenta el cuadro manual: no queda un cuadro rotado 90/180 ──
chk('P0#2 las pasadas de reintento rotado (90/180) NO pisan el cuadro manual (queda en orientación de origen)',()=>{
  BIO._gonioLastFrame=null; prep('vidA',0); F.send(el(),0.2);
  const f0=BIO._gonioLastFrame; assert.equal(f0.rot,0);
  BIO._gonioRot=90; F.send(el(),0.3);   // reintento de décubito
  BIO._gonioRot=180; F.send(el(),0.4);
  assert.equal(BIO._gonioLastFrame.rot,0,'sigue siendo el cuadro de rot 0');
  assert.equal(BIO._gonioLastFrame.frameId,f0.frameId,'no se reemplazó por una pasada rotada');
});
// ── presupuesto de memoria: UN solo canvas reutilizable, no se acumulan cuadros ──
chk('P0#2 memoria: un único canvas reutilizable _gonioLastCv a lo largo de muchos cuadros',()=>{
  BIO._gonioLastCv=null; prep('vidA',0);
  F.send(el(),0.1); const cv1=BIO._gonioLastCv;
  assert.ok(cv1,'se creó el canvas de recuperación');
  for(let i=0;i<30;i++) F.send(el(),0.1+i*0.03);
  assert.strictEqual(BIO._gonioLastCv,cv1,'reutiliza el MISMO canvas (no acumula)');
});
// ── el fallback sin detección cuenta con lo que necesita (la precondición exacta del código inline) ──
chk('P0#2 precondición del fallback cumplida: _gonioLastFrame + _gonioLastCv + sourceId coinciden',()=>{
  BIO._gonioLastFrame=null; BIO._gonioLastCv=null; prep('vidZ',0); F.send(el(),2.0);
  const lf=BIO._gonioLastFrame, srcAct=(BIO._fuenteActual&&BIO._fuenteActual.sourceId)||null;
  const fallbackDaCuadro = !!(lf && BIO._gonioLastCv && lf.sourceId===srcAct && BIO._gonioLastCv.width>0);
  assert.equal(fallbackDaCuadro,true,'el fallback puede mostrar un cuadro para medición manual');
});

console.log('\nF3.1-VIDEO-RECUPERACION:',pass,'PASS /',fail,'FAIL');
process.exit(fail?1:0);
