'use strict';
const A=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const script=fs.readFileSync(process.env.LAB_VIEW_FILE||path.join(__dirname,'lab-view.html'),'utf8').split('<script>')[1].split('</script>')[0];
let n=0;const ck=(v,msg)=>{A.ok(v,msg);n++},same=(a,b)=>{A.equal(a,b);n++};
const controls={};const button=id=>({id,value:'',disabled:false,textContent:'',className:'',innerHTML:'',listeners:{},getAttribute:()=>id,addEventListener(k,f){this.listeners[k]=f}});
for(const id of ['uid','caseId','episodeId','side','routeId','btn-signin','btn-reload','status','view','registrar_fase','reevaluar','avanzar','bloquear','revalorar'])controls[id]=button(id);
Object.assign(controls.uid,{value:'p1-demo-fisio-a'});controls.caseId.value='DEMO-01';controls.episodeId.value='DEMO-EP-01';controls.side.value='derecha';controls.routeId.value='rehab.tka.primaria';
const cmds=['registrar_fase','reevaluar','avanzar','bloquear','revalorar'].map(x=>controls[x]);
const queue=[],requests=[];const context={document:{getElementById:id=>controls[id],querySelectorAll:()=>cmds},window:{},AbortController,fetch:async(url,opts)=>{requests.push({url,body:JSON.parse(opts.body)});const q=queue.shift();if(!q)throw Error('unexpected '+url);if(typeof q==='function')return q();if(q==='NET')throw Error('network');return {status:q.status,json:async()=>q.body}},console};
vm.createContext(context);vm.runInContext(script,context);
const run=s=>vm.runInContext(s,context);const response=(status,body)=>({status,body});
const phases=[{id:'p1',name:'Fase 1',status:'FASE_ACTUAL_DEMO'},{id:'p2',name:'Fase 2',status:'SIN_CONSTANCIA'}];
const view=(rev=1,{blocked=false,favorable=true,ids=[]}={})=>({ok:true,revision:rev,position:1,total:2,next:'Fase 2',phases,current:{phaseId:'p1',status:blocked?'BLOQUEADO':'FASE_REGISTRADA_DEMO',assessment:favorable?{status:'CONSIDERAR_REEVALUACION_SIGUIENTE'}:null},events:Array.from({length:rev},(_,i)=>({kind:ids[i]&&ids[i].startsWith('DEMO-EVT-LAB-')?'bloquear':'reevaluar',phaseId:'p1',eventId:ids[i]||'OLD-'+i,actor:'FISIO-DEMO-01',revision:i+1}))});
const signin=(v,uid=controls.uid.value)=>{queue.push(response(200,{uid,token:'fake'}),response(200,v));return run('signin()');};
const allDisabled=()=>cmds.every(x=>x.disabled);
(async()=>{
 await signin(view());ck(!controls.avanzar.disabled);ck(!controls.bloquear.disabled);
 // A dropped alarm write cannot enable advance. Reconciliation resends the original ID on the same revision.
 queue.push('NET');await run("doCommand('bloquear')");ck(allDisabled());ck(!controls['btn-reload'].disabled);const event=requests.at(-1).body.eventId;
 queue.push(response(200,view()),response(200,{ok:true}),response(200,view(2,{blocked:true,ids:['OLD',event]})));await run('loadView(true)');
 same(requests.at(-2).body.eventId,event);ck(controls.status.textContent.includes('Guardado en laboratorio'));ck(controls.avanzar.disabled);ck(!controls.revalorar.disabled);
 // Revision changed before alarm was confirmed: allow only explicit new block, never advance.
 queue.push(response(200,view(2,{blocked:false})));await run('loadView(false)');
 queue.push('NET');await run("doCommand('bloquear')");ck(allDisabled());
 queue.push(response(200,view(3)));await run('loadView(true)');ck(controls.avanzar.disabled);ck(!controls.bloquear.disabled);ck(controls.reevaluar.disabled);
 queue.push(response(200,{ok:true}));const before=requests.length;queue.push(()=>{const id=requests.at(-2).body.eventId;return {status:200,json:async()=>view(4,{blocked:true,ids:['1','2','3',id]})}});await run("doCommand('bloquear')");ck(requests.length===before+2);ck(!controls.revalorar.disabled);
 // Failed read makes the previous view inaccessible and disables everything except reload.
 queue.push('NET');await run('loadView(false)');ck(allDisabled());same(context.window.__lastView,null);
 queue.push(response(200,view(4,{blocked:true})));await run('loadView(false)');ck(!controls.revalorar.disabled);
 queue.push(response(401,{}));await run('loadView(false)');ck(allDisabled());ck(controls['btn-reload'].disabled);
 // Subject changes during request; delayed response must never paint old identity.
 await signin(view());let resolve;queue.push(()=>new Promise(r=>resolve=r));const old=run('loadView(false)');
 controls.caseId.value='DEMO-02';controls.caseId.listeners.change();resolve({status:200,json:async()=>view()});await old;ck(allDisabled());same(context.window.__lastView,null);
 controls.uid.value='p1-demo-lector';controls.uid.listeners.change();await signin(view());ck(allDisabled());ck(!controls['btn-reload'].disabled);
 console.log(JSON.stringify({checks:n,result:'PASS',mode:'actual lab script VM DOM double + controlled network responses'},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
