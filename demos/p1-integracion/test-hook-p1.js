const A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const index=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../index.html'),'utf8');
const start=index.indexOf('function _p1SeguimientoDemoActivo(){'), end=index.indexOf('// Lee el plan guardado del expediente',start);
A.ok(start>=0&&end>start);const script=index.slice(start,end);let checks=0;
const ck=(x,msg)=>{A.ok(x,msg);checks++};
function runtime(host,search,flag){
 let domCalls=0;
 const c={location:{hostname:host,search,origin:'https://'+host},localStorage:{getItem:()=>flag},document:{getElementById(){domCalls++;throw Error('DOM reached')}},showToast(){}};vm.createContext(c);vm.runInContext(script,c);
 return {c,calls:()=>domCalls};
}
for(const [host,query,flag] of [['clinicasinergia-ec2cf.web.app','?p1demo=1','1'],['clinicasinergiaqro.github.io','?p1demo=1','1'],['evil.example','?p1demo=1','1'],['localhost.evil.example','?p1demo=1','1'],['','?p1demo=1','1'],['127.0.0.1','','0']]){
 const {c,calls}=runtime(host,query,flag);ck(c._p1SeguimientoEntradaHTML()==='',host+' entry hidden');c._abrirSeguimientoP1Demo();ck(calls()===0,host+' direct call blocked');
}
for(const host of ['127.0.0.1','localhost','[::1]']){
 const {c,calls}=runtime(host,'?p1demo=1','0');ck(c._p1SeguimientoEntradaHTML().includes('Abrir seguimiento'),host+' local preview');c._abrirSeguimientoP1Demo();ck(calls()===1,host+' gated direct call');
}
const {c,calls}=runtime('127.0.0.1','','1');ck(c._p1SeguimientoDemoActivo(),'loopback stored flag works');c._abrirSeguimientoP1Demo();ck(calls()===1);
ck(script.includes("ev.origin==='null' && ev.source===fr.contentWindow"),'null-origin + window binding for close');
ck(script.includes("fr.setAttribute('referrerpolicy','no-referrer')"),'no parent referrer');
console.log(JSON.stringify({checks,mode:'VM actual index hook extraction, no real browser'},null,2))
