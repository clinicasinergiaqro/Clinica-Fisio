// DOM double for actual integration UI. No real patients, network or browser claim.
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
let checks=0,errors=[];
function ck(v,m){A.ok(v,m);checks++}
class E{constructor(tag){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.value='';this.disabled=false;this.checked=false;this.hidden=false;this._text=''}append(...x){this.children.push(...x)}replaceChildren(){this.children=[];this._text=''}set textContent(x){this.children=[];this._text=String(x)}get textContent(){return this._text+this.children.map(x=>x.textContent).join(' ')}get lastChild(){return this.children.at(-1)}setAttribute(k,v){this[k]=v}addEventListener(k,fn){this.listeners[k]=fn}fire(k){this.listeners[k]?.({})}click(){if(!this.disabled)this.fire('click')}}
const body=new E('body');for(const id of ['app','exp','nav','seg','foot','theme']){const x=new E('div');x.id=id;body.append(x)}
function find(n,id){if(n.id===id)return n;for(const child of n.children){const x=find(child,id);if(x)return x}}
const doc={body,createElement:t=>new E(t),getElementById:id=>find(body,id)};
const s={document:doc,console,crypto:require('node:crypto').webcrypto,TextEncoder,Uint8Array,URLSearchParams,location:{search:''},addEventListener(){}};s.window=s;s.globalThis=s;s.parent=s;vm.createContext(s);
for(const fn of ['catalogo-p1.js','motor-p1.js','seguimiento-p1.js','registro-p1.js','app-registro.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+fn,'utf8'),s);
const $=id=>doc.getElementById(id), sel=(id,v)=>{A.ok($(id),id);$(id).value=v;$(id).fire('change')},input=(id,v)=>{A.ok($(id),id);$(id).value=v;$(id).fire('input')},click=id=>{A.ok($(id),id);$(id).click()};
const check=(id,v)=>{$(id).checked=v;$(id).fire('change')};
function initial(ep){sel('sel-ep',String(ep));sel('reg-phase',s.P1_CATALOGO.routes.find(r=>r.id===(ep===0?'rehab.tka.primaria':ep===1?'rehab.lca.menisco.reparacion':'rehab.menisco.meniscectomia')).phases[0].id);input('reg-note','SIMULACIÓN: fase ficticia confirmada.');click('btn-registrar')}
function positive(){sel('rev-criteria','consignado');sel('rev-response','compatible');sel('rev-restrictions','compatible');sel('rev-alarm','no');input('rev-evidence','SIMULACIÓN: evaluación ficticia completa.');click('btn-reevaluar');ck($('btn-avanzar')&&!$('btn-avanzar').disabled,'positive recorded explicitly')}
(async()=>{for(let i=0;i<50&&!$('sel-exp');i++)await new Promise(r=>setTimeout(r,10));ck(!!$('sel-exp'),'boot');
initial(0);positive();sel('rev-alarm','si');
ck($('seg').textContent.includes('Bloqueada por reevaluación'),'alarm holds immediately, without click');
ck(!$('btn-avanzar'),'no forward action after reported alarm');ck(!$('btn-retroceso'),'no retro action during hold');
ck($('seg').textContent.includes('Motivo de bloqueo: alarma reportada'),'correct reason');
input('rev-note','SIMULACIÓN: nueva valoración de conflicto.');
click('btn-revalorar');ck($('seg').textContent.includes('Bloqueada por reevaluación'),'note alone cannot release');
sel('hold-alarm','no');sel('hold-restrictions','compatible');sel('hold-response','compatible');check('hold-confirm',true);
click('btn-revalorar');ck(!$('seg').textContent.includes('Bloqueada por reevaluación'),'explicit reassessment same phase');ck(!$('btn-avanzar'),'no inherited clearance after hold release');
positive();sel('rev-criteria','parcial');ck(!$('btn-avanzar')||$('btn-avanzar').disabled,'pending partial invalidates previous consideration');
sel('rev-criteria','consignado');ck(!$('btn-avanzar')||$('btn-avanzar').disabled,'restoring checkbox does not restore review');
positive();check('stale-goal',true);check('stale-goal',false);ck(!$('btn-avanzar')||$('btn-avanzar').disabled,'context edit and revert does not resurrect review');
positive();sel('rev-restrictions','incompatible');ck($('seg').textContent.includes('Bloqueada por reevaluación'),'restriction conflict immediate');
ck($('seg').textContent.includes('Conflicto de restricciones'),'current status distinguishes conflict');
ck($('seg').textContent.includes('Motivo de bloqueo: conflicto de restricciones'),'history preserves actual reason');
initial(1);positive();ck($('seg').textContent.includes('SIMULACIÓN: evaluación ficticia completa.'),'history evidence visible');
let old=$('btn-avanzar');sel('sel-ep','2');sel('reg-phase',s.P1_CATALOGO.routes.find(r=>r.id==='rehab.menisco.meniscectomia').phases[0].id);input('reg-note','SIMULACIÓN: registro de episodio distinto.');click('btn-registrar');old.click();ck($('seg').textContent.includes('Fase 1 de 4')||$('seg').textContent.includes('Fase 1 de 6'),'detached previous button must not advance new subject');
sel('sel-ep','1');ck(!$('btn-avanzar')||$('btn-avanzar').disabled,'return shows history but requires new current evaluation');
positive();input('chg-note','SIMULACIÓN: decisión explícita para nueva fase.');click('btn-avanzar');ck($('seg').textContent.includes('Fase 2 de'),'explicit next after current review');
positive();sel('sel-actor','LECTOR-DEMO-01');ck(!$('btn-reevaluar'),'reader cannot write');sel('sel-actor','FISIO-DEMO-02');ck(!$('btn-avanzar')||$('btn-avanzar').disabled,'actor switch requires reevaluation');
console.log(JSON.stringify({checks,result:'PASS',mode:'DOM double, actual integration UI source'},null,2));})().catch(e=>{console.error(e);process.exitCode=1});
