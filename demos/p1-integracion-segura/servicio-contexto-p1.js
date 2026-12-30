'use strict';
// Contrato de cierre, explícito y versionado. ÚNICAMENTE candidato emulador.
// Conserva los módulos clínicos originales. NO acepta fixture BASE/REVISADO,
// no copia dosis y no usa datos de pacientes reales.
const {createHash}=require('node:crypto');
const {isDeepStrictEqual:eq}=require('node:util');
const C=require('./contexto-explicito-p1');
const S='sinergia-p1.contexto-explicito.1';
const fail=code=>({ok:false,code});
const own=(o,k)=>Object.hasOwn(o,k);
const exact=(o,ks)=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===ks.length&&ks.every(k=>own(o,k));
const ids=['patientId','episodeId','side','routeId'];
const common=['subject','eventId','expectedRevision','kind','phaseId'];
const fields={registrar_fase:['context','note','confirm'],reevaluar:['context','record'],bloquear:['reason','evidence'],revalorar_bloqueo:['context','record','confirm'],cambiar_fase:['context','priorContext','note','confirm']};
function createExplicit({cat,M,T,R,gate,clock=()=>new Date().toISOString()}){
 if(M.validateCatalog(cat).length||createHash('sha256').update(JSON.stringify(cat)+'\n').digest('hex')!==M.CATALOG_SHA||gate.CATALOG_SHA!==M.CATALOG_SHA)throw Error('CATALOG_INTEGRITY');
 M.deepFreeze(cat);
 const canon=k=>Object.fromEntries(ids.map(x=>[x,k[x]]));
 const valid=k=>{try{return exact(k,ids)&&!!gate.timelineKey(k)}catch(_){return false}};
 const syn=k=>({caseId:M.demoCases[0],episodeId:R.episodes[0],side:k.side,routeId:k.routeId});
 const actor='FISIO-DEMO-01';
 const phase=(k,id)=>cat.routes.find(r=>r.id===k.routeId)?.phases.find(p=>p.id===id);
 const approvalOK=a=>exact(a,['id','version'])&&typeof a.id==='string'&&/^[A-Za-z0-9_-]{1,160}$/.test(a.id)&&Number.isSafeInteger(a.version)&&a.version>0;
 function normalize(c,k){
  if(!c||typeof c.kind!=='string'||!own(fields,c.kind)||!exact(c,[...common,...fields[c.kind]])||!valid(c.subject)||!valid(k)||gate.timelineKey(c.subject)!==gate.timelineKey(k)||typeof c.eventId!=='string'||!/^DEMO-EVT-[A-Z0-9-]{1,45}$/.test(c.eventId)||!Number.isSafeInteger(c.expectedRevision)||c.expectedRevision<0||!phase(k,c.phaseId))return fail('REQUEST');
  const out={subject:canon(k),eventId:c.eventId,expectedRevision:c.expectedRevision,kind:c.kind,phaseId:c.phaseId};
  if(c.kind==='bloquear'||c.kind==='reevaluar'&&(c.record?.alarm==='si'||c.record?.restrictions==='incompatible')){
   const reason=c.kind==='bloquear'?c.reason:c.record.alarm==='si'?'ALARMA':'RESTRICCIONES_CONFLICTIVAS';
   const evidence=C.normalizeHold(c.kind==='bloquear'?c.evidence:c.record.evidence);
   if(!['ALARMA','RESTRICCIONES_CONFLICTIVAS'].includes(reason)||evidence===null)return fail('REQUEST');
   return {ok:true,command:{...out,kind:'bloquear',reason,evidence}};
  }
  if(own(c,'confirm')&&c.confirm!==true)return fail('CONFIRM_REQUIRED');
  if(own(c,'note')&&!C.meaningful(c.note))return fail('EVIDENCE_REQUIRED');
  if(own(c,'note'))out.note=c.note.trim();
  if(own(c,'context')){
   const d=C.normalizeContext(cat,M,k,c.phaseId,c.context);if(!d.ok)return d;out.context=d.context;
  }
  if(own(c,'record')){
   const rec=C.normalizeRecord(c.record);if(!rec.ok)return rec;out.record=rec.record;
   if(c.kind==='revalorar_bloqueo'&&(out.record.alarm!=='no'||out.record.response!=='compatible'||out.record.restrictions!=='compatible'))return fail('REVIEW_HOLD');
  }
  if(own(c,'priorContext')){
   const keys=C.fieldsFor(cat,k.routeId);if(!exact(c.priorContext,keys)||keys.some(f=>typeof c.priorContext[f]!=='string'||c.priorContext[f].length>600))return fail('STALE_ASSESS');
   out.priorContext=Object.fromEntries(keys.map(f=>[f,c.priorContext[f].trim()]));
  }
  if(own(c,'confirm'))out.confirm=true;
  return {ok:true,command:out};
 }
 function replay(k,entries){
  if(!Array.isArray(entries))throw Error('LEDGER_INTEGRITY');
  const id=syn(k);let date,last=null;
  const reg=R.createRegistry(cat,M,T,()=>date);
  function apply(c,stamp,approval,history){
   const cmd={kind:c.kind,subject:id,eventId:c.eventId,expectedRevision:c.expectedRevision,phaseId:c.phaseId};
   if(c.context){const d=C.normalizeContext(cat,M,k,c.phaseId,c.context);if(!d.ok)return d;cmd.draft=d.draft;}
   if(own(c,'confirm'))cmd.confirm=c.confirm;
   if(c.record)cmd.record=c.record;
   if(c.reason)cmd.reason=c.reason;
   cmd.note=c.note??c.record?.evidence??c.evidence??'';
   if(c.kind==='cambiar_fase'&&last?.current){
    const route=cat.routes.find(r=>r.id===k.routeId),from=route.phases.findIndex(p=>p.id===last.current.phaseId),to=route.phases.findIndex(p=>p.id===c.phaseId);
    if(to>from){
     const prev=history.at(-1);
     if(!prev||prev.command.kind!=='reevaluar'||prev.stamp.uid!==stamp.uid||!eq(prev.approval,approval)||!eq(prev.command.context,c.priorContext))return fail('STALE_ASSESS');
     const prevDraft=C.normalizeContext(cat,M,k,last.current.phaseId,c.priorContext);if(!prevDraft.ok)return fail('STALE_ASSESS');cmd.previousDraft=prevDraft.draft;
    }
   }
   const r=reg.append(id,cmd,actor);if(r.ok)last=r.registry;return r;
  }
  const history=[];
  for(let i=0;i<entries.length;i++){
   const e=entries[i];
   if(!exact(e,['schema','command','stamp','approval','date','event'])||e.schema!==S||!gate.historicalStampOK(e.stamp)||!approvalOK(e.approval)||e.command.expectedRevision!==i||typeof e.date!=='string'||isNaN(Date.parse(e.date)))throw Error('LEDGER_INTEGRITY');
   const n=normalize(e.command,k);if(!n.ok||!eq(n.command,e.command))throw Error('LEDGER_INTEGRITY');date=e.date;
   const r=apply(n.command,e.stamp,e.approval,history);if(!r.ok||!eq(r.event,e.event))throw Error('LEDGER_INTEGRITY');history.push(e);
  }
  function view(opts){
   const v=reg.view(id,actor),from=Number.isSafeInteger(opts?.after)&&opts.after>=0?opts.after:0,limit=Number.isSafeInteger(opts?.limit)&&opts.limit>=1&&opts.limit<=100?opts.limit:12;
   const page=v.events.slice(from,from+limit).map(ev=>{
    const stored=history[ev.revision-1];const {context,assessment,...rest}=ev;
    let assessed=null;if(assessment){const {snapshot,...visible}=assessment;assessed=visible;}
    return {...rest,...(assessed?{assessment:assessed}:{}),actor:stored.stamp,approval:stored.approval,subject:canon(k),documentedContext:stored.command.context??null,evidence:stored.command.record?.evidence??stored.command.note??stored.command.evidence??null};
   });
   let current=null;
   if(v.current){const {context,assessment,...rest}=v.current;let assessed=null;if(assessment){const {snapshot,...visible}=assessment;assessed=visible;}current={...rest,assessment:assessed,lastAssessmentActor:assessed?history.at(-1)?.stamp?.uid??null:null,documentedContext:context?Object.fromEntries(C.fieldsFor(cat,k.routeId).map(f=>[f,context[f]])):null};}
   return {ok:true,schema:S,identity:canon(k),revision:v.revision,current,position:v.position,totalPhases:v.total,next:v.next,phases:v.phases,eventsTotal:v.events.length,events:page,page:{after:from,limit,returned:page.length,nextAfter:from+page.length,hasMore:from+page.length<v.events.length}};
  }
  return {view,append(c,stamp,approval){date=clock();if(typeof date!=='string'||isNaN(Date.parse(date)))return fail('TIME');const r=apply(c,stamp,approval,history);if(!r.ok)return r;const entry={schema:S,command:c,stamp,approval,date,event:r.event};history.push(entry);return {ok:true,entry,event:r.event};}};
 }
 function readView(k,entries,opts){if(!valid(k))return fail('KEY');try{return {ok:true,result:replay(k,entries).view(opts)}}catch(_){return fail('LEDGER_INTEGRITY')}}
 function computeAppend(k,entries,raw,authority){
  if(!valid(k))return {result:fail('KEY')};
  if(!authority||!gate.historicalStampOK(authority.actor)||!approvalOK(authority.approval))return {result:fail('ACCESS')};
  // authority is constructed from current, trusted ACL and signed phase approval by server wrapper.
  const n=normalize(raw,k);if(!n.ok)return {result:n};
  const c=n.command;let reg;try{reg=replay(k,entries)}catch(_){return {result:fail('LEDGER_INTEGRITY')}}
  const existing=entries.find(e=>e.command.eventId===c.eventId);
  if(existing)return existing.stamp.uid===authority.actor.uid&&eq(existing.command,c)?{result:{ok:true,duplicate:true,acceptedRevision:existing.event.revision,view:reg.view()}}:{result:fail('DUPLICATE_CONFLICT')};
  if(entries.length!==c.expectedRevision)return {result:fail('CONFLICT')};
  const r=reg.append(c,authority.actor,authority.approval);if(!r.ok)return {result:r};
  return {entry:r.entry,result:{ok:true,acceptedRevision:r.event.revision,view:reg.view()}};
 }
 return Object.freeze({access:gate.resolveAccess,propose:gate.proposeEpisode,readView,computeAppend,routeApproval:(r,a)=>C.routeApproval(cat,r,a),schema:S});
}
module.exports={createExplicit};
