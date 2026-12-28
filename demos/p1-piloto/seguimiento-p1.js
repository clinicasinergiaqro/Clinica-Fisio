/* P-1 mapa de fases / reevaluación sintética. No prescripción ni avance automático. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P1Seguimiento=api;})(globalThis,function(){
'use strict';
const states=['no_evaluado','parcial','no_cumple','consignado'];
const checks=['no_evaluado','compatible','incompatible'];
const alarms=['no_evaluado','no','si'];
const str=x=>typeof x==='string'?x.trim():'';
const noteOK=x=>str(x).length>=8&&str(x).length<=600&&!/^(pendiente|no evaluado|no aplica|sin datos|desconocido|por confirmar|n\/a)$/i.test(str(x));
function timeline(cat,routeId,phaseId,draft){
 const route=cat?.routes?.find(r=>r.id===routeId);
 if(!route)return {ok:false,phases:[],current:null,next:null};
 const index=route.phases.findIndex(p=>p.id===phaseId);
 const phase=route.phases[index]||null;
 const blocked=!!phase&&draft?.status==='BLOQUEADO'&&['ALARMA','RESTRICCIONES_CONFLICTIVAS'].includes(draft.safetyHold?.reason)&&draft.routeId===routeId&&draft.phaseId===phaseId;
 const recorded=!!phase&&draft?.status==='BORRADOR'&&draft.synthetic===true&&draft.routeId===routeId&&draft.phaseId===phaseId&&draft.context?.phaseConfirmed==='si'&&draft.source?.sha256===route.source.sha256&&draft.sourcePhase?.sha256===phase.source.sha256;
 return {ok:true,routeId,position:index<0?null:index+1,total:route.phases.length,current:phase,recorded,blocked,next:index>=0?route.phases[index+1]||null:null,phases:route.phases.map((p,i)=>({id:p.id,name:p.name,position:i+1,status:index<0?'no_evaluada':i===index?(blocked?'bloqueada_reevaluacion':recorded?'registrada_simulacion':'en_consulta'):i<index?'anterior_sin_constancia':'posterior_no_evaluada'}))};
}
function snapshot(cat,draft,m){
 if(!draft?.synthetic||draft.status!=='BORRADOR'||!Array.isArray(draft.items)||!m||typeof m.validateContext!=='function')return null;
 const v=m.validateContext(cat,draft.context);
 if(v.errors.length||draft.routeId!==v.route.id||draft.phaseId!==v.phase.id||draft.source?.sha256!==v.route.source.sha256||draft.sourcePhase?.sha256!==v.phase.source.sha256)return null;
 return JSON.stringify([cat.sourceBlob,cat.baselineCommit,cat.schema,v.route.id,v.phase.id,v.phase.advance.sha256,draft.context,draft.items]);
}
function evaluate(cat,draft,m,record){
 const key=snapshot(cat,draft,m);if(!key)return {ok:false,status:'BLOQUEADO',message:'Confirma primero un contexto clínico ficticio válido.'};
 const status=record?.criteria, restrictions=record?.restrictions,response=record?.response, alarm=record?.alarm;
 if(!states.includes(status)||!checks.includes(restrictions)||!checks.includes(response)||!alarms.includes(alarm))return {ok:false,status:'BLOQUEADO',message:'Selecciona estados explícitos; no se infieren datos.'};
 // A reported alarm is visible even if the note has not been completed.
 if(alarm==='si')return {ok:true,key,status:'ALARMA',message:'No progresar. Revisar las banderas rojas y la actuación/derivación de la ruta. Registro exclusivamente ficticio.',evidence:str(record.evidence),record:{criteria:status,restrictions,response,alarm,evidence:str(record.evidence)}};
 if(!noteOK(record.evidence))return {ok:false,status:'BLOQUEADO',message:'Describe la evidencia ficticia observada; no basta una casilla o una fecha.'};
 let outcome='NO_EVALUADO',message='Faltan datos evaluados. Mantener sin cambio de fase y reevaluar.';
 if(alarm==='no'&&restrictions!=='no_evaluado'&&response!=='no_evaluado'&&status!=='no_evaluado'){
  if(restrictions==='incompatible'||response==='incompatible'||status==='no_cumple'||status==='parcial'){
   outcome='MANTENER_REEVALUAR';message='No progresar por calendario. Reevaluar criterios, respuesta y restricciones antes de considerar un cambio.';
  }else if(status==='consignado'&&restrictions==='compatible'&&response==='compatible'){
   const t=timeline(cat,draft.routeId,draft.phaseId,draft);
   outcome=t.next?'CONSIDERAR_REEVALUACION_SIGUIENTE':'CONSIDERAR_REVISION_CIERRE';
   message=t.next?'Criterios de salida consignados en simulación. Considerar reevaluar la siguiente fase; no significa permiso ni cambio automático.':'Criterios de salida consignados en simulación. Considerar revisión individual de cierre; no equivale a alta.';
  }
 }
 return {ok:true,key,status:outcome,message,evidence:str(record.evidence),record:{criteria:status,restrictions,response,alarm,evidence:str(record.evidence)}};
}
function holdDraft(cat,draft,m,reason){
 if(!snapshot(cat,draft,m)||!['ALARMA','RESTRICCIONES_CONFLICTIVAS'].includes(reason))return {ok:false};
 return {ok:true,draft:{...draft,status:'BLOQUEADO',reviewed:false,reviewFingerprint:null,safetyHold:{reason,synthetic:true}}};
}
function holdMessage(reason){return reason==='ALARMA'?'Alarma reportada en la reevaluación ficticia. Borrador bloqueado; revisar seguridad y actuación/derivación de la ruta.':'Conflicto en restricciones vigentes. Borrador bloqueado hasta una nueva valoración documentada.'}
function isCurrent(cat,draft,m,assessment){const key=snapshot(cat,draft,m);return !!key&&assessment?.ok===true&&assessment.key===key;}
return Object.freeze({timeline,snapshot,evaluate,isCurrent,holdDraft,holdMessage});
});
