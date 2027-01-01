// FASE 4.1 BLOQUE 3 — ENTRADA UNIFICADA mobile-first del medidor biomecánico.
// CONTRATO: el fisioterapeuta elige región · movimiento · lado · tipo de ROM y la fuente (galería /
// tomar / en vivo); la app elige el motor (goniómetro estático | ROM dinámico | sentadilla | marcha) y lo
// configura sin que el usuario conozca MediaPipe ni las diferencias V3/V4/ROM. Lo que el motor NO mide
// (rotaciones de hombro) se declara "no medible": no se ofrece fuente ni se inventa ángulo.
// Diferencial: la base fa275cc NO tiene entrada unificada (todas las [DIF] fallan ahí).
//   node pruebas/rev-f41-entrada-unificada.test.cjs
//   node pruebas/rev-f41-entrada-unificada.test.cjs scratchpad/f41/medidor.fa275cc.js
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
// DOM mínimo con REGISTRO de elementos por id (getElementById real sobre lo creado) y clicks contabilizados.
function env(){
  const reg={}; const clicks=[];
  function mk(tag){ const el={ tag, style:{}, children:[], _html:'', attrs:{}, dataset:{}, listeners:{},
    classList:{ _s:new Set(), add(c){this._s.add(c);}, remove(c){this._s.delete(c);}, toggle(c,f){ if(f===undefined) f=!this._s.has(c); f?this._s.add(c):this._s.delete(c); return f;}, contains(c){return this._s.has(c);} },
    appendChild(c){ this.children.push(c); return c; }, remove(){}, addEventListener(ev,fn){ (this.listeners[ev]=this.listeners[ev]||[]).push(fn); },
    setAttribute(k,v){ this.attrs[k]=v; if(k==='id') reg[v]=this; }, getAttribute(k){ return this.attrs[k]; }, click(){ clicks.push(this.attrs.id||this.id||'?'); },
    querySelector(){ return null; }, querySelectorAll(){ return []; }, get textContent(){ return this._txt||''; }, set textContent(v){ this._txt=String(v); },
    get innerHTML(){ return this._html; }, set innerHTML(v){ this._html=String(v); // indexa ids declarados en el HTML para getElementById
      const re=/id="([^"]+)"/g; let m; while((m=re.exec(this._html))){ if(!reg[m[1]]){ const c=mk('div'); c.id=m[1]; c.attrs.id=m[1]; reg[m[1]]=c; } } },
    get id(){ return this.attrs.id; }, set id(v){ this.attrs.id=v; reg[v]=this; } };
    return el; }
  const doc={ getElementById:(id)=>reg[id]||null, createElement:(t)=>mk(t), head:mk('head'), body:mk('body'), querySelector:()=>null, querySelectorAll:()=>[] };
  const cx={window:{},document:doc,navigator:{mediaDevices:{}},console,setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,
    currentPatient:{id:'PAC_FICTICIO_1',name:'Paciente Ficticio',biomecanica:[]}, Image:function(){}, URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}},
    requestAnimationFrame:(f)=>setTimeout(f,0), cancelAnimationFrame:clearTimeout };
  cx.window.__clicks=clicks;
  vm.createContext(cx); vm.runInContext(source,cx);
  return cx;
}
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }
const cx=env(), W=cx.window, A=W.__BIO_TEST||{};
const esBase=!(A.UNI_REGIONES&&W.BIO_uniSel);
function abrir(t){ W.abrirMedidorBiomecanico(t); }
function uniHTML(){ return cx.document.getElementById('bio-uni').innerHTML; }

chk('[DIF] catálogo de capacidades: cada región declara su motor; rotaciones de hombro = NO medible (sin fuente)',()=>{
  if(esBase) throw new Error('la base no tiene entrada unificada');
  const R=A.UNI_REGIONES; const ids=R.map(r=>r.id);
  ['Hombro','Codo','Muñeca','Cadera','Rodilla','Tobillo','Cuello','Sentadilla','Marcha'].forEach(x=>assert.ok(ids.includes(x),'región '+x));
  const hom=R.find(r=>r.id==='Hombro'); const rot=hom.movs.find(m=>/Rotaci/.test(m.id)); assert.ok(rot&&rot.noMedible,'rotación declarada no medible');
  R.filter(r=>r.motor==='gonio').forEach(r=>r.movs.filter(m=>m.gKey).forEach(m=>assert.ok(A.GONIO_CAT.some(g=>g.key===m.gKey&&g.grupo===r.id&&g.mov===m.id),'gKey real '+m.gKey)));
});

chk('[DIF] abrir el medidor pinta la entrada unificada con identidad del expediente, 5 pasos y galería PRIMERO',()=>{
  if(esBase) throw new Error('base sin #bio-uni');
  abrir('rom'); const h=uniHTML();
  assert.match(h,/Paciente Ficticio/); assert.match(h,/¿Qué región\?/); assert.match(h,/¿Qué movimiento\?/); assert.match(h,/Tipo de ROM/); assert.match(h,/¿Cómo\?/);
  const iGal=h.indexOf('Elegir de la galería'), iTomar=h.indexOf('Tomar '), iVivo=h.indexOf('Análisis en vivo');
  assert.ok(iGal>0&&iTomar>iGal&&iVivo>iTomar,'orden: galería → tomar → en vivo');
  assert.match(h,/Vas a medir:/);
});

chk('[DIF] Hombro·Abducción → motor ROM dinámico, objetivo sellado, lado "ambos" permitido; galería acepta solo video',()=>{
  if(esBase) throw new Error('base');
  W.BIO_uniSel('region','Hombro'); W.BIO_uniSel('mov','Abducción'); W.BIO_uniSel('lado','ambos'); W.BIO_uniSel('tiporom','activo');
  const B=W.__BIO_FR.BIO; assert.equal(B.tipoMedicion,'rom'); assert.equal(B._romTipoRom,'activo');
  assert.equal(B._romObjetivo.grupo,'Hombro'); assert.equal(B._romObjetivo.mov,'Abducción'); assert.equal(B._romObjetivo.lado,'ambos');
  W.BIO_uniFuente('galeria'); const inp=cx.document.getElementById('bio-file-uni'); assert.equal(inp.accept,'video/*'); assert.ok(W.__clicks.includes('bio-file-uni'),'abre el selector de galería');
  assert.match(uniHTML(),/Vas a medir: <b>Hombro · Abducción · ambos lados · ROM activo/);
});

chk('[DIF] Codo·Flexión → motor goniómetro configurado (grupo/mov/lado/tipoRom) sin tocar BIO_gonioSel a mano; "ambos" cae a un lado',()=>{
  if(esBase) throw new Error('base');
  W.BIO_uniSel('region','Codo'); W.BIO_uniSel('tiporom','pasivo');
  const B=W.__BIO_FR.BIO; assert.equal(B.tipoMedicion,'gonio');
  assert.equal(B.accG.sel.grupo,'Codo'); assert.equal(B.accG.sel.mov,'Flexión'); assert.equal(B.accG.sel.lado,'der','ambos→der en goniómetro'); assert.equal(B.accG.sel.tipoRom,'pasivo');
  W.BIO_uniSel('lado','izq'); assert.equal(B.accG.sel.lado,'izq');
  W.BIO_uniFuente('galeria'); assert.equal(cx.document.getElementById('bio-file-uni').accept,'image/*,video/*','goniómetro acepta fotos y videos');
  W.BIO_uniFuente('tomar'); assert.ok(W.__clicks.includes('bio-file-tomar'),'tomar FOTO en goniómetro');
  assert.match(uniHTML(),/Colocar los puntos a mano/,'V4 disponible para goniómetro');
});

chk('[DIF] Codo·Flexo-extensión dinámica → ROM (el movimiento manda sobre la región); tomar = VIDEO',()=>{
  if(esBase) throw new Error('base');
  W.BIO_uniSel('mov','Flexo-extensión dinámica'); assert.equal(W.__BIO_FR.BIO.tipoMedicion,'rom');
  W.BIO_uniFuente('tomar'); assert.equal(W.__clicks[W.__clicks.length-1],'bio-file-tomar-vid');
});

chk('[DIF] Hombro·Rotación → NO medible: mensaje honesto y SIN botones de fuente',()=>{
  if(esBase) throw new Error('base');
  W.BIO_uniSel('region','Hombro'); W.BIO_uniSel('mov','Rotación interna/externa');
  const h=uniHTML(); assert.match(h,/NO mide rotaciones/); assert.doesNotMatch(h,/Elegir de la galería/); assert.doesNotMatch(h,/Vas a medir/);
});

chk('[DIF] Sentadilla / Marcha → sus motores, sin lado ni tipo de ROM',()=>{
  if(esBase) throw new Error('base');
  W.BIO_uniSel('region','Sentadilla'); assert.equal(W.__BIO_FR.BIO.tipoMedicion,'sent'); let h=uniHTML(); assert.doesNotMatch(h,/Tipo de ROM/); assert.doesNotMatch(h,/>Lado/);
  W.BIO_uniSel('region','Marcha'); assert.equal(W.__BIO_FR.BIO.tipoMedicion,'marcha');
});

chk('[DIF] sincronización inversa: abrir con tipo "gonio" (botón del SOAP) o el modo avanzado realinean la selección unificada',()=>{
  if(esBase) throw new Error('base');
  abrir('gonio'); const s=A.uniSel(); assert.equal(A.uniMotor(),'gonio'); assert.ok(['Codo','Muñeca','Cadera','Rodilla','Tobillo'].includes(s.region));
  A.aplicarTipoMedicion('sent'); assert.equal(A.uniSel().region,'Sentadilla');
  A.aplicarTipoMedicion('rom'); assert.equal(A.uniMotor(),'rom');
  // el selector clásico del goniómetro (modo avanzado) también se refleja
  A.aplicarTipoMedicion('gonio'); W.BIO_gonioSel('grupo','Rodilla'); W.BIO_gonioSel('lado','izq'); A.uniRender(); assert.equal(A.uniSel().region,'Rodilla'); assert.equal(A.uniSel().lado,'izq');
});

chk('[DIF] importación unificada: en ROM las fotos se omiten con aviso y solo entran videos (cola para los demás)',()=>{
  if(esBase) throw new Error('base');
  W.BIO_uniSel('region','Hombro'); W.BIO_uniSel('mov','Abducción');
  const B=W.__BIO_FR.BIO; let procesados=[];
  // procesarVideo real arranca un <video>; se intercepta vía el hook de prueba para solo contar
  const mkF=(n,t)=>({name:n,type:t,size:1000});
  const files=[mkF('a.jpg','image/jpeg'),mkF('v1.mp4','video/mp4'),mkF('v2.mov','video/quicktime')];
  try{ A.uniImportar(files); }catch(_e){}
  assert.equal((B.videoCola||[]).length,1,'el 2º video queda en cola');
  assert.equal(B.videoCola[0].name,'v2.mov');
});

chk('[conserva] los controles clásicos siguen existiendo (modo avanzado) y los ids que usan las suites/harness no cambiaron',()=>{
  ['bio-file','bio-file-foto','bio-file-tomar','bio-go-cam','bio-go-vid','bio-tipo-rom','bio-tipo-gonio','bio-gonio-sel','bio-gonio-caps'].forEach(id=>assert.ok(cx.document.getElementById(id),'id '+id));
  if(!esBase){ W.BIO_uniSel('avanzado'); assert.equal(cx.document.getElementById('bio-uni-adv').style.display,'block'); W.BIO_uniSel('avanzado'); assert.equal(cx.document.getElementById('bio-uni-adv').style.display,'none'); }
});

console.log(`\nRESULTADO: ${pass} PASS / ${fail} FAIL`);
process.exit(fail?1:0);
