/* Contrato de integración longitudinal P-1. Solo memoria y expedientes sintéticos.
   NO es autenticación real, prescripción, guardado en expediente ni autorización clínica. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P1Registro=api;})(globalThis,function(){
'use strict';
const schema='sinergia-p1.registro-demo.1';
const normalized=x=>typeof x==='string'?x.trim():'';
const reasonOK=x=>normalized(x).length>=8&&normalized(x).length<=600&&!/^(pendiente|sin datos|desconocido|no evaluado|por confirmar|no aplica)$/i.test(normalized(x));
const clone=x=>JSON.parse(JSON.stringify(x));
const result=(code,message)=>({ok:false,code,message});
const episodes=['DEMO-EP-01','DEMO-EP-02','DEMO-EP-03'];
const actorRoles=new Map([['FISIO-DEMO-01','writer'],['FISIO-DEMO-02','writer'],['LECTOR-DEMO-01','reader']]);
function createRegistry(cat,M,T,clock=()=>new Date().toISOString()){
 if(!M||!T||M.validateCatalog(cat).length)throw new Error('Catálogo de demostración inválido.');
 const timelines=new Map();
 function identity(k){
  if(!k||!M.demoCases.includes(k.caseId)||!episodes.includes(k.episodeId)||!['derecha','izquierda'].includes(k.side))return null;
  const route=cat.routes.find(r=>r.id===k.routeId);if(!route)return null;
  return {caseId:k.caseId,episodeId:k.episodeId,side:k.side,routeId:route.id};
 }
 const key=k=>JSON.stringify([schema,k.caseId,k.episodeId,k.side,k.routeId]);
 function read(k,actor){
  if(!actorRoles.has(actor))return result('ACCESS','Actor ficticio no reconocido.');
  const id=identity(k);if(!id)return result('KEY','Identidad sintética de caso/episodio/lado/ruta inválida.');
  const row=timelines.get(key(id));return {ok:true,registry:clone(row||{schema,identity:id,revision:0,current:null,events:[]})};
 }
 function draftContext(id,draft){
  if(!draft||draft.context?.caseId!==id.caseId||draft.context?.episodeId!==id.episodeId||draft.context?.side!==id.side||draft.routeId!==id.routeId)return false;
  return !!T.snapshot(cat,draft,M);
 }
 function reduceEvent(row,id,cmd){
  const route=cat.routes.find(r=>r.id===id.routeId);
  const current=row.current;const good=draftContext(id,cmd.draft);
  const phase=good?route.phases.find(p=>p.id===cmd.draft.phaseId):null;
  const live=phase&&current?.phaseId===phase.id;
  if(cmd.kind==='registrar_fase'){
   if(current)return result('ALREADY_REGISTERED','Ya existe fase registrada; usar reevaluación/cambio explícito.');
   if(!good||!reasonOK(cmd.note))return result('CONTEXT','Fase explícita, contexto validado y evidencia ficticia obligatorios.');
   return {ok:true,event:{phaseId:phase.id,kind:cmd.kind,note:normalized(cmd.note),sourceHash:phase.source.sha256,criteriaHash:phase.advance.sha256,context:clone(cmd.draft.context)},next:{phaseId:phase.id,status:'FASE_REGISTRADA_DEMO',assessment:null,context:clone(cmd.draft.context)}};
  }
  if(!current)return result('NO_PHASE','Registra primero la fase ficticia.');
  // A safety hold is an independent explicit observation, no need to falsely mark other criteria complete.
  if(cmd.kind==='bloquear'){
   if(cmd.phaseId!==current.phaseId)return result('CONTEXT','Alarma o conflicto corresponde a una fase distinta.');
   if(!['ALARMA','RESTRICCIONES_CONFLICTIVAS'].includes(cmd.reason))return result('HOLD','Motivo de bloqueo no reconocido.');
   if(current.status==='BLOQUEADO')return result('ALREADY_HELD','Trayecto ya bloqueado; no duplicar.');
   return {ok:true,event:{kind:cmd.kind,phaseId:current.phaseId,reason:cmd.reason,note:normalized(cmd.note).slice(0,600)},next:{...current,status:'BLOQUEADO',assessment:null}};
  }
  if(cmd.kind==='revalorar_bloqueo'){
   if(current.status!=='BLOQUEADO'||!live||!good||!reasonOK(cmd.note)||cmd.confirm!==true)return result('REVIEW_HOLD','Requiere nueva valoración ficticia explícita de la misma fase, contexto compatible y motivo.');
   return {ok:true,event:{kind:cmd.kind,phaseId:current.phaseId,note:normalized(cmd.note),context:clone(cmd.draft.context)},next:{phaseId:current.phaseId,status:'FASE_REGISTRADA_DEMO',assessment:null,context:clone(cmd.draft.context)}};
  }
  if(current.status==='BLOQUEADO')return result('HELD','No se puede reevaluar para avance ni cambiar fase hasta nueva valoración.');
  if(cmd.kind==='reevaluar'){
   if(!live||!good)return result('CONTEXT','La reevaluación corresponde a otra fase, ruta, caso o lado.');
   if(cmd.record?.alarm==='si'||cmd.record?.restrictions==='incompatible'){
    const reason=cmd.record.alarm==='si'?'ALARMA':'RESTRICCIONES_CONFLICTIVAS';
    return {ok:true,event:{kind:'bloquear',phaseId:current.phaseId,reason,note:normalized(cmd.record.evidence).slice(0,600)},next:{...current,status:'BLOQUEADO',assessment:null}};
   }
   const a=T.evaluate(cat,cmd.draft,M,cmd.record);
   if(!a.ok)return result('ASSESS',a.message);
   const assessment={status:a.status,record:clone(a.record),snapshot:a.key};
   return {ok:true,event:{kind:cmd.kind,phaseId:current.phaseId,assessment:clone(assessment),sourceHash:phase.source.sha256,criteriaHash:phase.advance.sha256},next:{phaseId:current.phaseId,status:'FASE_REGISTRADA_DEMO',assessment,context:clone(cmd.draft.context)}};
  }
  if(cmd.kind==='cambiar_fase'){
   if(!good||!reasonOK(cmd.note)||cmd.confirm!==true)return result('CONTEXT','Nuevo contexto válido, motivo y decisión explícita obligatorios.');
   const from=route.phases.findIndex(p=>p.id===current.phaseId),to=route.phases.findIndex(p=>p.id===phase.id);
   if(from===to)return result('SAME_PHASE','Usa reevaluación para registrar observaciones de la misma fase.');
   if(to>from){
    if(to!==from+1)return result('NON_ADJACENT','No avanzar saltando fases de la biblioteca.');
    if(current.assessment?.status!=='CONSIDERAR_REEVALUACION_SIGUIENTE')return result('REVIEW_FIRST','Falta reevaluación de salida documentada en simulación.');
    if(!draftContext(id,cmd.previousDraft)||cmd.previousDraft.phaseId!==current.phaseId||T.snapshot(cat,cmd.previousDraft,M)!==current.assessment.snapshot)return result('STALE_ASSESS','La reevaluación previa no corresponde al último contexto/borrador; volver a reevaluar.');
   }
   // Retroceso explícito es posible, pero jamás se marca fase cumplida por salir de ella.
   return {ok:true,event:{kind:cmd.kind,phaseId:phase.id,fromPhaseId:current.phaseId,direction:to>from?'siguiente':'retroceso',note:normalized(cmd.note),sourceHash:phase.source.sha256,criteriaHash:phase.advance.sha256,context:clone(cmd.draft.context)},next:{phaseId:phase.id,status:'FASE_REGISTRADA_DEMO',assessment:null,context:clone(cmd.draft.context)}};
  }
  return result('ACTION','Acción no permitida.');
 }
 function append(k,cmd,actor){
  if(actorRoles.get(actor)!=='writer')return result('ACCESS','Solo profesional ficticio autorizado puede registrar eventos de demostración.');
  const id=identity(k);if(!id)return result('KEY','Identidad sintética inválida.');
  if(!cmd||typeof cmd!=='object'||!/^DEMO-EVT-[A-Z0-9-]{1,45}$/.test(cmd.eventId||'')||!Number.isInteger(cmd.expectedRevision)||cmd.expectedRevision<0)return result('REQUEST','Evento sintético/revisión esperada obligatorios.');
  const bound=identity(cmd.subject);if(!bound||key(bound)!==key(id))return result('STALE_SUBJECT','El evento corresponde a otro caso/episodio/ruta/lado.');
  const row=timelines.get(key(id))||{schema,identity:id,revision:0,current:null,events:[]};
  if(row.events.some(e=>e.eventId===cmd.eventId)){
   return result('DUPLICATE','Evento ya registrado; consultar historial antes de repetir.');
  }
  if(cmd.expectedRevision!==row.revision)return result('CONFLICT','Otra consulta ficticia cambió el historial: recargar, no sobrescribir.');
  const transition=reduceEvent(row,id,cmd);if(!transition.ok)return transition;
  let timestamp;try{timestamp=clock();if(typeof timestamp!=='string'||isNaN(Date.parse(timestamp)))throw Error('time')}catch(_){return result('TIME','Reloj de sesión ficticio inválido.')}
  const event={...transition.event,eventId:cmd.eventId,actor,date:timestamp,revision:row.revision+1,sourceBlob:cat.sourceBlob,catalogSha:M.CATALOG_SHA};
  const next={schema,identity:id,revision:row.revision+1,current:transition.next,events:[...row.events,event]};timelines.set(key(id),next);
  return {ok:true,registry:clone(next),event:clone(event)};
 }
 function view(k,actor){
  const readback=read(k,actor);if(!readback.ok)return readback;const row=readback.registry;
  const route=cat.routes.find(r=>r.id===row.identity.routeId);
  const t=route.phases.findIndex(p=>p.id===row.current?.phaseId);
  return {ok:true,revision:row.revision,current:row.current,events:row.events,position:t<0?null:t+1,total:route.phases.length,next:t<0?null:route.phases[t+1]?.name||null,phases:route.phases.map((p,i)=>{
   const registrations=row.events.filter(e=>(e.kind==='registrar_fase'||e.kind==='cambiar_fase')&&e.phaseId===p.id);
   return {id:p.id,name:p.name,status:i===t?(row.current.status==='BLOQUEADO'?'BLOQUEADA_DEMO':'FASE_ACTUAL_DEMO'):registrations.length?'DOCUMENTADA_PREVIAMENTE_DEMO':'SIN_CONSTANCIA',visits:registrations.length};
  })};
 }
 return Object.freeze({read,append,view});
}
return Object.freeze({schema,episodes,createRegistry});
});
