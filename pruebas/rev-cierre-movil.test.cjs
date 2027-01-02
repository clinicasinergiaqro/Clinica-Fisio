// Cierre móvil. DOM de rev-f41-entrada-unificada y sesión ficticia compartida.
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
  vm.createContext(cx); vm.runInContext(source.replace('window.__BIO_TEST = {','window.__BIO_TEST = { persist:_persistirSesion, leer:_romImgsParaPdf, after:typeof _bioTrasGuardar==="function"?_bioTrasGuardar:null,'),cx);
  return cx;
}
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }
const cx=env(), W=cx.window, A=W.__BIO_TEST||{};
const esBase=!(A.UNI_REGIONES&&W.BIO_uniSel);
function abrir(t){ W.abrirMedidorBiomecanico(t); }
function uniHTML(){ return cx.document.getElementById('bio-uni').innerHTML; }
const {sesion,recPdf}=require('./fixture.cjs');
const id=k=>cx.document.getElementById(k);
abrir('gonio');
chk('Inicio y avanzado requieren lado',()=>{
  W.BIO_uniFuente('galeria'); id('bio-go-vid').listeners.click[0]();
  assert.equal(W.__clicks.length,0);
});
W.BIO_uniSel('lado','izq');
chk('Cámara de video y galería nativas',()=>{
 W.BIO_uniFuente('video'); W.BIO_uniFuente('galeria');
 assert.deepEqual(W.__clicks.slice(-2),['bio-file-tomar-vid','bio-file-uni']);
});
const input=id('bio-file-uni');
if(input.listeners.click)input.listeners.click[0]();
abrir('gonio');
chk('Reabrir borra el lado y rechaza el selector anterior',()=>{
 let n=W.__clicks.length; W.BIO_uniFuente('galeria');assert.equal(W.__clicks.length,n);
 W.BIO_uniSel('lado','izq'); assert.ok(input._origenBio);
 const avisos=[];cx.showToast=t=>avisos.push(t);
 input.files=[];input.listeners.change[0]({target:input});
 assert.equal(input._origenBio,null);assert.ok(avisos.some(t=>/selección cambió/.test(t)));
});
chk('Al cambiar región no se hereda el lado',()=>{
 W.BIO_uniSel('region','Rodilla'); let n=W.__clicks.length;W.BIO_uniFuente('galeria');assert.equal(W.__clicks.length,n);
});
let urls=[],live=0,max=0,bad='',download=0;
cx.fetch=async url=>{
 urls.push(url); live++;max=Math.max(max,live);
 await new Promise(r=>setTimeout(r,url.endsWith('1')?6:2));live--;
 return {ok:url!==bad,blob:async()=>({url})};
};
cx.FileReader=class{readAsDataURL(b){this.result='data:image/jpeg;base64,'+b.url;this.onload()}};
cx.Image=class{set src(x){this.naturalWidth=400;this.naturalHeight=600;this.onload()}};
W.jsPDF=function(){const d=new (recPdf([]))();d.save=()=>download++;return d;};
async function main(){
 abrir('rom');
 const s=sesion();s.imagenes=s.imagenes.slice(0,6);s.medidas=s.medidas.slice(0,2);
 const a=await A.leer(s,'resumen');
 console.log('Solicitudes A',urls.length,'simultáneas',max);
 chk('A solo dos anotadas elegibles',()=>{
 assert.deepEqual(urls.slice().sort(),['u/hombro_abd_der_2','u/hombro_abd_izq_1']);assert.equal(a.length,2);
 });
 urls=[];bad='u/hombro_abd_izq_1';
 const r=await A.leer(s,'resumen');
 chk('A recupera otra repetición apta del mismo lado si falla la primera',()=>{
 assert.equal(r.find(i=>i.key.endsWith('izq')&&i.ok).rep,2);assert.equal(urls.length,3);
 });
 urls=[];bad='';const b=await A.leer(s);
 chk('B incluye originales en orden estable',()=>{
 assert.equal(urls.length,12);assert.ok(b.every(i=>i.ok&&i.orig.ok));
 assert.deepEqual(Array.from(b,i=>i.frameId),s.imagenes.map(i=>i.frameId));
 });
 chk('Dos descargas como máximo y trabajo en paralelo',()=>assert.equal(max,2));
 urls=[];await A.leer(s,'comparativo');
 chk('C sin originales',()=>{assert.equal(urls.length,6);assert.ok(urls.every(x=>x.startsWith('u/')))});
 const p=cx.currentPatient;
 if(!A.after)throw Error('No existe el guardado con resumen');
 for(const count of [0,1]){
  cx.saveDB=async()=>({ok:true,guardados:count});
  const end=A.after(p,true,'bio-rom-pdf-fast');s.id='solo'+count;p.biomecanica=[];
  const ok=await A.persist(p,s);await end.resumen(s,ok);end.fin();
  chk('Descargas tras guardados='+count,()=>{assert.equal(ok,!!count);assert.equal(download,count)});
 }
 const end=A.after(p,true,'bio-rom-pdf-fast');
 const running=end.resumen(s,true);cx.currentPatient={id:'OTRO'};await running;
 chk('Cambio durante la lectura bloquea el PDF',()=>assert.equal(download,1));
 cx.currentPatient=p;abrir('rom');await end.resumen(s,true);
 chk('Reapertura bloquea un PDF tardío',()=>assert.equal(download,1));
}
main().catch(e=>{fail++;console.error(e.stack.slice(0,450))}).finally(()=>{console.log({pass,fail});process.exit(fail?1:0)});
