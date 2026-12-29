'use strict';
const A=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),{webcrypto,randomUUID}=require('node:crypto');
const core=process.env.P1_CORE_DIR||path.resolve(__dirname,'../p1-integracion'),cat=require(path.join(core,'catalogo-p1.json')),M=require(path.join(core,'motor-p1')),T=require(path.join(core,'seguimiento-p1')),R=require(path.join(core,'registro-p1')),gate=require('./identity-gate'),{createExplicit}=require('./servicio-contexto-p1');
const svc=createExplicit({cat,M,T,R,gate}),html=fs.readFileSync(path.join(__dirname,'integrado-contexto-view.html'),'utf8');
let checks=0;const eq=(a,b)=>{A.deepEqual(a,b);checks++},ck=v=>{A.ok(v);checks++},map=new Map();
function elem(tag='div'){
 let id='',txt='',cls='',v='';
 const n={tag,children:[],disabled:false,checked:false,onclick:null,onchange:null,appendChild(x){this.children.push(x);return x},append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},get options(){return this.children},classList:{toggle(c,b){let a=cls.split(' ').filter(Boolean).filter(x=>x!==c);if(b)a.push(c);cls=a.join(' ')},add(c){this.toggle(c,true)},remove(c){this.toggle(c,false)},contains(c){return cls.split(' ').includes(c)}},get id(){return id},set id(x){id=x;map.set(x,this)},get textContent(){return txt+this.children.map(x=>x.textContent||'').join('')},set textContent(x){txt=String(x);this.children=[]},get className(){return cls},set className(s){cls=s},get value(){return v},set value(x){v=x}};
 return n;
}
for(const m of html.matchAll(/id="([^"]+)"/g)){let n=elem();n.id=m[1];}
const $=id=>map.get(id);$('uid').value='UID_A';$('pat').value='SYN-A';$('side').value='derecha';$('route').value=cat.routes[0].id;
let subject,rows=[],delayNext=false,dropAppend=false,requestLog=[];
const actor={uid:'UID_A',role:'fisioterapeuta',staffVersion:1,grantVersion:1},approval={id:'SYN-REVIEW',version:1};
const response=(status,body)=>({status,json:async()=>body});
async function fetch(url,opts){
 const b=JSON.parse(opts.body);requestLog.push({url,body:b});
 if(url==='/lab/signin')return response(200,{uid:b.uid,token:'SYN-TOKEN'});
 if(url==='/p1/episodes')return response(200,{ok:true,episodes:subject?[{subject,state:'open'}]:[]});
 if(url==='/p1/propose'){subject={patientId:b.request.patientId,side:b.request.side,routeId:b.request.routeId,episodeId:'ep_'+randomUUID()};rows=[];return response(200,{ok:true,subject})}
 if(url==='/p1/read'){if(delayNext){delayNext=false;await new Promise(r=>setTimeout(r,20))}return response(200,{ok:true,view:svc.readView(subject,rows,b.page).result,actor,episodeState:'open',permissions:{write:true,archive:true}})}
 if(url==='/p1/append'){if(dropAppend){dropAppend=false;throw Error('network')}const r=svc.computeAppend(subject,rows,b.command,{actor,approval});if(r.entry)rows.push(r.entry);return response(r.result.ok?200:422,r.result)}
 return response(404,{});
}
const ctx=vm.createContext({document:{getElementById:$,createElement:elem},window:{confirm:()=>true,prompt:()=>null},crypto:webcrypto,AbortController,fetch,console});vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
const wait=()=>new Promise(r=>setTimeout(r,30));
const click=async id=>{await $(id).onclick();await wait()};
const action=name=>$('acc-btns').children.find(x=>x.textContent===name);
const clickAction=async name=>{ck(action(name));await action(name).onclick();await wait()};
function fill(){
 for(const [k,val] of Object.entries({adult:'si',scopeConfirmed:'si',redFlags:'no',conflicting:'no',restrictionsConfirmed:'si',phaseConfirmed:'si',sourceAcknowledged:'si',wound:'estable'}))$('ctx-'+k).value=val;
 for(const k of ['restrictions','criteriaEvidence','goal','procedure','loadOrder','romOrder','braceOrder'])$('ctx-'+k).value='SIMULACIÓN: evidencia documentada.';
 $('ctx-surgeryDate').value='2026-12-01';$('r-evidence').value='SIMULACIÓN: evidencia del profesional.';
}
(async()=>{
 await click('b-signin');await click('b-open');await clickAction('Registrar fase');
 eq($('ctx-redFlags').value,'');eq($('ctx-wound').value,'');eq($('r-confirm').checked,false);eq($('phase-target').value,'');
 $('phase-target').value=cat.routes[0].phases[1].id;await click('b-reev-do');eq(rows.length,0);
 fill();$('r-confirm').checked=true;await click('b-reev-do');eq(rows.length,1);ck($('fase-now').textContent.includes('Fase 2 de 6'));
 await clickAction('Reevaluar fase actual');eq($('r-crit').value,'no_evaluado');eq($('r-evidence').value,'');
 await click('b-copy-context');eq($('ctx-redFlags').value,'');eq($('ctx-criteriaEvidence').value,'');ck($('ctx-procedure').value.includes('SIMULACIÓN'));
 fill();for(const [id,val] of Object.entries({'r-crit':'consignado','r-resp':'compatible','r-rest':'compatible','r-alarm':'no'}))$(id).value=val;
 await click('b-reev-do');eq(rows.length,2);ck(action('Considerar siguiente fase'));ck($('fase-now').textContent.includes('Fase 2 de 6'));
 // Simulate dropped alarm write. No progression; retry same event ID after confirmed revision.
 dropAppend=true;await clickAction('Reevaluar fase actual');$('r-alarm').value='si';$('r-alarm').onchange();await wait();eq(rows.length,2);eq(action('Considerar siguiente fase'),undefined);ck($('save').textContent.includes('no confirmado'));const alarm=requestLog.at(-1).body.command.eventId;
 await click('b-reload');eq(rows.length,3);eq(rows[2].command.eventId,alarm);ck(action('Revalorar bloqueo'));eq(action('Considerar siguiente fase'),undefined);
 await clickAction('Revalorar bloqueo');eq($('r-alarm').value,'no_evaluado');eq($('r-confirm').checked,false);
 // Delayed read followed by a subject change: old response must not paint.
 await click('b-reev-cancel');delayNext=true;const old=$('b-reload').onclick();$('side').value='izquierda';$('side').onchange();await old;await wait();ck($('c-fase').classList.contains('hid'));eq(action('Revalorar bloqueo'),undefined);
 console.log(JSON.stringify({checks,result:'PASS',mode:'actual candidate HTML script VM DOM double using actual context service; not browser/emulator'},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
