'use strict';
// Exclusivamente fixtures sintéticos. Sin datos clínicos, dosis, escritura en expediente ni dependencias de producción.
const {createHash}=require('node:crypto');
const {isDeepStrictEqual}=require('node:util');
const MAX=50;
const copy=x=>structuredClone(x);
const fail=code=>({ok:false,code});
const schema='sinergia-p1.persistencia-emulador.1';
const roles=new Map([
 ['p1-demo-fisio-a',{actor:'FISIO-DEMO-01',cases:['DEMO-01','DEMO-03'],write:true}],
 ['p1-demo-fisio-b',{actor:'FISIO-DEMO-02',cases:['DEMO-02','DEMO-03'],write:true}],
 ['p1-demo-lector',{actor:'LECTOR-DEMO-01',cases:['DEMO-01','DEMO-03'],write:false}]
]);
const own=(o,k)=>Object.hasOwn(o,k);
function exact(o,keys){return !!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>own(o,k));}
const subjectKeys=['caseId','episodeId','side','routeId'];
const common=['subject','eventId','expectedRevision','kind'];
const fields={registrar_fase:['phaseId','fixture','confirm'],reevaluar:['phaseId','fixture','record'],bloquear:['phaseId','reason'],revalorar_bloqueo:['phaseId','fixture','record','confirm'],cambiar_fase:['phaseId','fixture','priorFixture','confirm']};
const fixtures=['BASE','REVISADO'];
const allowedRecord={criteria:['no_evaluado','parcial','no_cumple','consignado'],response:['no_evaluado','compatible','incompatible'],restrictions:['no_evaluado','compatible','incompatible'],alarm:['no_evaluado','no','si']};
function recordOK(r){return exact(r,Object.keys(allowedRecord))&&Object.entries(allowedRecord).every(([k,v])=>v.includes(r[k]));}
const recoveryOK=r=>recordOK(r)&&r.alarm==='no'&&r.restrictions==='compatible'&&r.response==='compatible';
const fixtureNote='SIMULACIÓN: decisión ficticia explícita; sin paciente.';
function demoContext(M,cat,k,p,fixture){
 const r=cat.routes.find(x=>x.id===k.routeId);return {synthetic:true,...k,phaseId:p,adult:'si',scopeConfirmed:'si',redFlags:'no',conflicting:'no',restrictionsConfirmed:'si',restrictions:'SIMULACIÓN: límites del caso ficticio consignados.',phaseConfirmed:'si',criteriaEvidence:'SIMULACIÓN: criterios revisados manualmente.',sourceAcknowledged:'si',goal:fixture==='BASE'?'SIMULACIÓN: objetivo ficticio inicial.':'SIMULACIÓN: objetivo ficticio revisado.',surgeryDate:'2026-12-01',procedure:'SIMULACIÓN: '+r.scope,wound:'estable',loadOrder:'SIMULACIÓN: orden de carga revisada.',romOrder:'SIMULACIÓN: orden de ROM revisada.',braceOrder:'SIMULACIÓN: ayuda consignada.',approach:M.approaches[0],tissues:'SIMULACIÓN: tejidos confirmados.',graft:M.grafts[0],graftDetails:'SIMULACIÓN: fijación confirmada.',pattern:M.patterns[0],meniscus:'medial',location:'SIMULACIÓN: localización documentada.',gtps:'compatible',irritability:'SIMULACIÓN: tolerancia revisada.'};
}
function createService({cat,M,T,R,store,clock=()=>new Date().toISOString()}){
 if(M.validateCatalog(cat).length||createHash('sha256').update(JSON.stringify(cat)+'\n').digest('hex')!==M.CATALOG_SHA)throw Error('CATALOG_INTEGRITY');
 M.deepFreeze(cat);
 const subjectOK=k=>exact(k,subjectKeys)&&M.demoCases.includes(k.caseId)&&R.episodes.includes(k.episodeId)&&['derecha','izquierda'].includes(k.side)&&cat.routes.some(r=>r.id===k.routeId);
 const canonical=k=>Object.fromEntries(subjectKeys.map(x=>[x,k[x]]));
 const key=k=>createHash('sha256').update(JSON.stringify([schema,...subjectKeys.map(x=>k[x])])).digest('hex');
 const can=(uid,k,write)=>roles.has(uid)&&roles.get(uid).cases.includes(k.caseId)&&(!write||roles.get(uid).write);
 function commandOK(c,k){
  if(!c||typeof c.kind!=='string'||!own(fields,c.kind)||!exact(c,[...common,...fields[c.kind]])||!subjectOK(c.subject)||key(c.subject)!==key(k)||typeof c.eventId!=='string'||!/^DEMO-EVT-[A-Z0-9-]{1,45}$/.test(c.eventId)||!Number.isInteger(c.expectedRevision)||c.expectedRevision<0||c.expectedRevision>MAX)return false;
  if(!cat.routes.find(r=>r.id===k.routeId).phases.some(p=>p.id===c.phaseId))return false;
  if(own(c,'fixture')&&!fixtures.includes(c.fixture)||own(c,'priorFixture')&&!fixtures.includes(c.priorFixture)||own(c,'confirm')&&c.confirm!==true||own(c,'record')&&!recordOK(c.record)||own(c,'reason')&&!['ALARMA','RESTRICCIONES_CONFLICTIVAS'].includes(c.reason))return false;
  return c.kind!=='revalorar_bloqueo'||recoveryOK(c.record);
 }
 function normalize(c,k){const out={subject:canonical(k),eventId:c.eventId,expectedRevision:c.expectedRevision,kind:c.kind};for(const f of fields[c.kind])out[f]=f==='record'?Object.fromEntries(Object.keys(allowedRecord).map(x=>[x,c.record[x]])):c[f];return out;}
 function replay(k,row){
  if(!exact(row,['revision','entries'])||!Number.isInteger(row.revision)||row.revision<0||row.revision>MAX||!Array.isArray(row.entries)||row.entries.length!==row.revision)throw Error('LEDGER_INTEGRITY');
  let date;const reg=R.createRegistry(cat,M,T,()=>date);
  let last=null;
  function apply(c,uid){
   // Nunca acepta draft, actor, assessment ni dosis del cliente. El motor congelado crea el contexto sintético.
   const cmd={kind:c.kind,subject:k,eventId:c.eventId,expectedRevision:c.expectedRevision};
   const draft=(phase,fixture)=>M.createDraft(cat,demoContext(M,cat,k,phase,fixture));
   if(own(c,'fixture'))cmd.draft=draft(c.phaseId,c.fixture);
   if(own(c,'confirm'))cmd.confirm=c.confirm;
   if(own(c,'record'))cmd.record={...c.record,evidence:fixtureNote};
   if(own(c,'reason'))cmd.reason=c.reason;
   cmd.phaseId=c.phaseId;cmd.note=fixtureNote;
   if(c.kind==='cambiar_fase'&&last?.current){
    const route=cat.routes.find(r=>r.id===k.routeId), from=route.phases.findIndex(p=>p.id===last.current.phaseId),to=route.phases.findIndex(p=>p.id===c.phaseId);
    if(to>from){
     const actual=row.entries[c.expectedRevision-1];
     if(!actual||actual.uid!==uid||actual.command.kind!=='reevaluar'||actual.command.fixture!==c.priorFixture)return fail('STALE_ASSESS');
     cmd.previousDraft=draft(last.current.phaseId,c.priorFixture);
    }
   }
   const result=reg.append(k,cmd,roles.get(uid).actor);if(result.ok)last=result.registry;return result;
  }
  for(let i=0;i<row.entries.length;i++){
   const e=row.entries[i];if(!exact(e,['command','uid','date','event'])||!can(e.uid,k,true)||!commandOK(e.command,k)||e.command.expectedRevision!==i||typeof e.date!=='string'||isNaN(Date.parse(e.date)))throw Error('LEDGER_INTEGRITY');
   date=e.date; const result=apply(normalize(e.command,k),e.uid);
   if(!result.ok||!isDeepStrictEqual(result.event,e.event))throw Error('LEDGER_INTEGRITY');
  }
  return {view:uid=>reg.view(k,roles.get(uid).actor),append:(c,uid)=>{date=clock();if(typeof date!=='string'||isNaN(Date.parse(date)))return fail('TIME');const a=apply(c,uid);return a.ok?{...a,entry:{command:c,uid,date,event:a.event}}:a;}};
 }
 async function read(uid,k){if(!subjectOK(k))return fail('KEY');if(!can(uid,k,false))return fail('ACCESS');k=canonical(k);return store.run(key(k),row=>({result:replay(k,row).view(uid)}));}
 async function append(uid,c){
  const k=c?.subject;if(!subjectOK(k))return fail('KEY');if(!can(uid,k,true))return fail('ACCESS');if(!commandOK(c,k))return fail('REQUEST');
  const subject=canonical(k),cmd=normalize(c,subject);
  return store.run(key(subject),row=>{
   const reg=replay(subject,row),old=row.entries.find(e=>e.command.eventId===cmd.eventId);
   if(old)return old.uid===uid&&isDeepStrictEqual(old.command,cmd)?{result:{ok:true,duplicate:true,acceptedRevision:old.event.revision,view:reg.view(uid)}}:{result:fail('DUPLICATE_CONFLICT')};
   if(row.revision!==cmd.expectedRevision)return {result:fail('CONFLICT')};
   if(row.revision>=MAX)return {result:fail('DEMO_LIMIT')};
   const a=reg.append(cmd,uid);if(!a.ok)return {result:a};
   return {entry:a.entry,result:{ok:true,acceptedRevision:a.event.revision,view:reg.view(uid)}};
  });
 }
 return Object.freeze({read,append});
}
function memoryStore(){const rows=new Map();let chain=Promise.resolve();return {run(id,fn){const task=chain.then(()=>{const row=copy(rows.get(id)||{revision:0,entries:[]});const out=fn(row);if(out.entry)rows.set(id,{revision:row.revision+1,entries:[...row.entries,copy(out.entry)]});return copy(out.result)});chain=task.catch(()=>{});return task;}};}
module.exports={createService,memoryStore,MAX,schema};
