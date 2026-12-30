'use strict';
// Contrato de contexto documentado. No inventa datos ni prescribe.
// La identidad sintética técnica solo permite reutilizar el motor congelado en EMULADOR.
// Las observaciones son suministradas explícitamente por el profesional (fixtures en test).
const COMMON=['adult','scopeConfirmed','redFlags','conflicting','restrictionsConfirmed','restrictions','phaseConfirmed','criteriaEvidence','sourceAcknowledged','goal'];
const SURGERY=['surgeryDate','procedure','wound','loadOrder','romOrder','braceOrder'];
const EXTRA={
 'rehab.tka.primaria':[],
 'rehab.tha.primaria':['approach','tissues'],
 'rehab.lca.menisco.reparacion':['graft','graftDetails','pattern','meniscus','location'],
 'rehab.menisco.meniscectomia':['meniscus','location'],
 'rehab.menisco.reparacion':['pattern','meniscus','location'],
 'rehab.gtps.conservador':['gtps','irritability']
};
const recordKeys=['criteria','response','restrictions','alarm','evidence'];
const isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const exact=(o,ks)=>isObj(o)&&Object.keys(o).length===ks.length&&ks.every(k=>Object.hasOwn(o,k));
const text=(s,max=600)=>typeof s==='string'&&s.trim().length<=max&&s.length<=max;
const meaningful=s=>text(s)&&s.trim().length>=8&&!/^(pendiente|no evaluado|no aplica|sin datos|desconocido|por confirmar|n\/a|simulación)$/i.test(s.trim());
function fieldsFor(cat,routeId){
 const r=cat.routes.find(x=>x.id===routeId);
 if(!r||!Object.hasOwn(EXTRA,routeId))return null;
 return [...COMMON,...(r.approach==='quirurgico'?SURGERY:[]),...EXTRA[routeId]];
}
function normalizeContext(cat,M,identity,phaseId,raw){
 const ks=fieldsFor(cat,identity?.routeId);
 if(!ks||!exact(raw,ks)||ks.some(k=>!text(raw[k])))return {ok:false,code:'CONTEXT_REQUIRED'};
 const context=Object.fromEntries(ks.map(k=>[k,raw[k].trim()]));
 // Only internally adapt identity; no value/default for a clinical field.
 const syn={synthetic:true,caseId:M.demoCases[0],episodeId:'DEMO-EP-01',side:identity.side,routeId:identity.routeId,phaseId,...context};
 const validation=M.validateContext(cat,syn);
 if(validation.errors.length)return {ok:false,code:'CONTEXT_INCOMPLETE',errors:validation.errors};
 return {ok:true,context,draft:M.createDraft(cat,syn)};
}
function normalizeRecord(raw){
 if(!exact(raw,recordKeys)||!['no_evaluado','parcial','no_cumple','consignado'].includes(raw.criteria)||!['no_evaluado','compatible','incompatible'].includes(raw.response)||!['no_evaluado','compatible','incompatible'].includes(raw.restrictions)||!['no_evaluado','no','si'].includes(raw.alarm)||!meaningful(raw.evidence))return {ok:false,code:'ASSESS_REQUIRED'};
 return {ok:true,record:Object.fromEntries(recordKeys.map(k=>[k,raw[k].trim()]))};
}
function normalizeHold(raw){
 if(!text(raw??''))return null;
 return (raw??'').trim();
}
function routeApproval(cat,routeId,a){
 const r=cat.routes.find(x=>x.id===routeId);
 if(!r||!a||a.authorized!==true||a.scope!=='fase_seguimiento'||a.routeId!==routeId||a.catalogSha!=='7dd76bb18a1f30c0dac4b381596547771b860f3cc410ef9ebde458df37767520'||typeof a.approvalId!=='string'||!/^[A-Za-z0-9_-]{1,160}$/.test(a.approvalId)||!Number.isSafeInteger(a.version)||a.version<1||typeof a.reviewerUid!=='string'||!a.reviewerUid.trim()||typeof a.reviewedAt!=='string'||Number.isNaN(Date.parse(a.reviewedAt))||!Array.isArray(a.phases)||a.phases.length!==r.phases.length)return false;
 const ids=new Set();
 for(const x of a.phases){const p=r.phases.find(y=>y.id===x?.phaseId);if(!p||ids.has(p.id)||x.decision!=='aprobada'||x.sourceSha!==p.source.sha256||x.criteriaSha!==p.advance.sha256||x.restrictionsSha!==p.restrictions.sha256)return false;ids.add(p.id);}
 return true;
}
module.exports={fieldsFor,normalizeContext,normalizeRecord,normalizeHold,meaningful,routeApproval};
