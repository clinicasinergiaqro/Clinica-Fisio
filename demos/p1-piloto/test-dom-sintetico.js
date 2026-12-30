// Integration test with a minimal DOM double, NOT a visual or browser test.
const vm=require('node:vm'),fs=require('node:fs'),A=require('node:assert/strict');
let checks=0;const ck=(v,m)=>{A.ok(v,m);checks++};
class E{constructor(tag){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.value='';this.disabled=false;this.hidden=false;this._text='';this.checked=false} append(...x){this.children.push(...x)} replaceChildren(){this.children=[];this._text=''} set textContent(x){this.children=[];this._text=String(x)} get textContent(){return this._text+this.children.map(x=>x.textContent).join(' ')} get lastChild(){return this.children.at(-1)} setAttribute(k,v){this[k]=v} addEventListener(k,f){this.listeners[k]=f} fire(k){this.listeners[k]?.({})} click(){if(!this.disabled)this.fire('click')} focus(){doc.activeElement=this} scrollIntoView(){} }
const html=new E('html'),body=new E('body');html.append(body);
for(const id of ['main','routes','context','clinical','plan','foot','theme','modal','modalTitle','modalBody']){const x=new E('div');x.id=id;body.append(x)}
function find(n,id){if(n.id===id)return n;for(const child of n.children){const x=find(child,id);if(x)return x}}
const doc={body,createElement:t=>new E(t),getElementById:id=>find(html,id),addEventListener(){}};
const s={document:doc,console,confirm:()=>true,crypto:require('node:crypto').webcrypto,TextEncoder,Uint8Array};s.window=s;s.globalThis=s;vm.createContext(s);for(const fn of ['catalogo-p1.js','motor-p1.js','seguimiento-p1.js','app-p1.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+fn,'utf8'),s);
const $=id=>doc.getElementById(id),select=(id,v)=>{$(id).value=v;$(id).fire('change')},input=(id,v)=>{$(id).value=v;$(id).fire('input')};
(async()=>{for(let i=0;i<50&&!$('routes').children.length;i++)await new Promise(r=>setTimeout(r,10));ck($('routes').children.length===6,'routes rendered');
for(const r of s.P1_CATALOGO.routes){$('route-'+r.id).click();ck($('phase').value==='',r.id);$('create').click();ck($('errors').textContent.includes('No se puede continuar'),'context rejected');
const p=r.phases[0];select('phase',p.id);$('demo').click();select('ctx-redFlags','si');$('create').click();ck($('errors').textContent.includes('señales de alarma'),'alarm rejected');select('ctx-redFlags','no');$('create').click();ck($('plan').textContent.includes('0 ejercicios'),'zero default');
const row=p.rows.find(x=>x.mode==='ejercicio_candidato');$(row.id).click();$('accept-item').click();ck($('item-errors').textContent.includes('No se puede continuar'),'item error');
select('item-compatible','si');input('item-note','SIMULACIÓN: ejercicio compatible.');select('item-setting','clinica');$('accept-item').click();ck($('plan').textContent.includes('1 ejercicio seleccionado'),'added');$('review-check').checked=true;$('review').click();ck($('plan').textContent.includes('Revisión simulada · NO prescripción'),'review');
$('edit-'+row.id).click();select('item-dose','ajuste_manual');input('manual-dose','SIMULACIÓN: 1 unidad.');input('reason','SIMULACIÓN: ajuste manual.');$('accept-item').click();ck($('plan').textContent.includes('Borrador · requiere revisión'),'invalidated');$('remove-'+row.id).click();ck($('plan').textContent.includes('0 ejercicios'),'removed');$('reset').click();
}
$('theme').click();ck(body.dataset.theme==='dark','theme toggle');console.log(JSON.stringify({checks,routeInteractions:6,engine:'DOM doble sintético, no navegador real'},null,2));})().catch(e=>{console.error(e);process.exitCode=1});
