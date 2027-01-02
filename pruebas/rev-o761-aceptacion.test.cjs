'use strict';
// O761 §3 — aceptación profesional sobre la foto real: ajuste PRECISO por flechas del punto seleccionado
// (proximal/vértice/distal), recálculo instantáneo, vista con trazos / solo foto, todo sobre la MISMA
// foto sin obligar a repetir la toma. SIN PHI (geometría sintética).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},appendChild(){},remove(){},addEventListener(){},querySelector:()=>null,dataset:{},getContext:()=>({}),toDataURL:()=>'data:,',setAttribute(){},textContent:''});
  const cx={window:{},document:{getElementById:()=>null,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelector:()=>null},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},toast:()=>{},confirm:()=>true,
    requestAnimationFrame:(f)=>{return 0;},URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}},Date,Math,JSON,Promise,Object,Array,Number,String,isFinite,Infinity,NaN,RegExp};
  vm.createContext(cx);vm.runInContext(source,cx);return cx;
}
let pass=0,fail=0;const chk=(n,f)=>{try{f();pass++;console.log('PASS',n);}catch(e){fail++;console.log('FAIL',n,'—',e.message);}};
const cx=env(),A=cx.window.__BIO_TEST||{},W=cx.window,FR=W.__BIO_FR||{};
// Estado de ajuste sobre una foto: el _estaticoBase null hace que _recalcEstatico retorne temprano (sin dibujar).
function prep(){
  const B=FR.BIO;
  B._estaticoBase=null; B.canvas={width:1000,height:800}; B._sinTrazo=false;
  B.accG={ sel:{grupo:'Rodilla',mov:'Flexión',lado:'Der'} };
  B._ed={ on:true, ok:true, sel:'V', drag:null,
    pts:{ A:{x:300,y:620}, V:{x:500,y:500}, C:{x:650,y:360}, mode:'straight' },
    auto:{ A:{x:300,y:620}, V:{x:500,y:500}, C:{x:650,y:360}, mode:'straight' } };
  return B;
}
chk('flecha mueve el punto SELECCIONADO (vértice) y marca que exige reconfirmar',()=>{
  const B=prep(); W.BIO_gonioNudge(2,-3);
  assert.equal(B._ed.pts.V.x,502); assert.equal(B._ed.pts.V.y,497);
  assert.equal(B._ed.ok,false,'tras ajustar, exige "Usar estos puntos" otra vez');
  assert.deepEqual(B._ed.pts.A,{x:300,y:620},'los otros puntos quedan FIJOS');
});
chk('cambiar el punto seleccionado (Proximal) y las flechas lo mueven a él',()=>{
  const B=prep(); W.BIO_gonioSelPunto('A'); assert.equal(B._ed.sel,'A');
  W.BIO_gonioNudge(-5,4);
  assert.equal(B._ed.pts.A.x,295); assert.equal(B._ed.pts.A.y,624);
  assert.deepEqual(B._ed.pts.V,{x:500,y:500},'el vértice queda fijo');
});
chk('recálculo INSTANTÁNEO: mover un punto cambia el ángulo (no arco desde grado)',()=>{
  const B=prep();
  const a0=A.gonioValorDesdePx(B._ed.pts,'Rodilla','Flexión');
  W.BIO_gonioNudge(0,-120);   // sube el vértice mucho
  const a1=A.gonioValorDesdePx(B._ed.pts,'Rodilla','Flexión');
  assert.ok(a0.ok&&a1.ok,'ambos medibles');
  assert.ok(Math.abs(a1.val-a0.val)>2,'el ángulo recalcula con los puntos nuevos ('+a0.val+'->'+a1.val+')');
});
chk('clamp: no sale del lienzo',()=>{
  const B=prep(); B._ed.sel='C'; B._ed.pts.C={x:5,y:5};
  W.BIO_gonioNudge(-50,-50);
  assert.equal(B._ed.pts.C.x,0); assert.equal(B._ed.pts.C.y,0);
});
chk('resolver sobre la MISMA foto: el ajuste no toca la imagen base (no obliga a repetir)',()=>{
  const B=prep(); const base=B._estaticoBase; W.BIO_gonioNudge(3,3);
  assert.equal(B._estaticoBase,base,'la foto (base) no cambia al ajustar');
});
chk('toggle vista: Con trazos / Solo foto',()=>{
  const B=prep(); assert.equal(!!B._sinTrazo,false);
  W.BIO_gonioTrazoToggle(); assert.equal(B._sinTrazo,true,'Solo foto');
  W.BIO_gonioTrazoToggle(); assert.equal(B._sinTrazo,false,'Con trazos');
});
chk('sin ajuste activo, nudge/selector son no-op seguros',()=>{
  const B=FR.BIO; B._ed=null;
  W.BIO_gonioNudge(9,9); W.BIO_gonioSelPunto('A');  // no lanza
  assert.equal(B._ed,null);
});
console.log({pass,fail});process.exitCode=fail?1:0;
