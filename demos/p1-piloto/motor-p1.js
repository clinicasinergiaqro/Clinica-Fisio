/* Sinergia P-1 preview — pure functions, no network, no patient data, no persistence.
   Explicit human review is a mock UX gate, NOT a clinical authorization system. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P1Motor=api;})(globalThis,function(){
'use strict';
const CATALOG_SHA='7dd76bb18a1f30c0dac4b381596547771b860f3cc410ef9ebde458df37767520';
const BASE='3a105869fd11c961d44afe2c8f85b9dba1010b3a', BLOB='1336475b8b4f162c501d90a468110de33580ac58';
const expected=Object.freeze({'rehab.tka.primaria':6,'rehab.tha.primaria':6,'rehab.lca.menisco.reparacion':9,'rehab.menisco.meniscectomia':4,'rehab.menisco.reparacion':6,'rehab.gtps.conservador':5});
const demoCases=['DEMO-01','DEMO-02','DEMO-03'];
const approaches=['Posterior / posterolateral','Anterior directo','Anterolateral / lateral directo'];
const patterns=['Vertical longitudinal estable','Vertical compleja / horizontal','Radial completa / raíz','Ramp / rampa'];
const grafts=['Rotuliano (BPTB)','Cuadricipital (QT)','Isquiotibiales (HT)','Combinado / aloinjerto'];
const yes='si', no='no';
const str=(v)=>typeof v==='string'?v.trim():'';
const defined=v=>str(v).length>=4 && str(v).length<=600 && !/^(no|n\/?a|sin datos|s\/?d|ninguno|ninguna|pendiente|por evaluar|sin evaluar|no evaluad[oa]|desconocid[oa]|no especificad[oa]|por confirmar|no definid[oa]|\?+|[-.]+)$/i.test(str(v)) && !/\b(desconocid[oa]|por confirmar|por determinar|no especificad[oa]|no evaluad[oa]|pendiente de|sin aclarar)\b/i.test(str(v));
const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(str(s))&& !isNaN(Date.parse(s+'T00:00:00Z')) && new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const required=(errors,predicate,msg)=>{if(!predicate)errors.push(msg);};
function sourceOK(s,a,b){return s&&Number.isInteger(s.lineStart)&&Number.isInteger(s.lineEnd)&&s.lineStart>=a&&s.lineEnd<=b&&s.lineEnd>=s.lineStart&&typeof s.text==='string'&&s.text.length>0&&/^[a-f0-9]{64}$/.test(s.sha256);}
async function verifyIntegrity(d,cryptoApi=globalThis.crypto){
 try{if(!cryptoApi?.subtle||validateCatalog(d).length)return false;const b=new TextEncoder().encode(JSON.stringify(d)+'\n');const h=await cryptoApi.subtle.digest('SHA-256',b);return Array.from(new Uint8Array(h),v=>v.toString(16).padStart(2,'0')).join('')===CATALOG_SHA}catch(_){return false}
}
function deepFreeze(d){if(d&&typeof d==='object'&&!Object.isFrozen(d)){for(const v of Object.values(d))deepFreeze(v);Object.freeze(d)}return d}
function validateCatalog(d){try{return validateCatalogInner(d)}catch(_){return ["Catálogo malformado; bloqueado."]}}
function validateCatalogInner(d){
 const errors=[];
 if(!d||d.schema!=='sinergia-p1.preview.1'||d.baselineCommit!==BASE||d.sourceBlob!==BLOB||d.publicLibraryBlob!=='25d5ebc43b05c7158275822f0a6c49ab553a9359'||d.clinicallyRatified!==false)return ['Catálogo/versión no reconocidos.'];
 if(!Array.isArray(d.routes)||d.routes.length!==6||!Array.isArray(d.areaMap)||d.areaMap.length!==32)return ['Número de rutas/áreas inválido.'];
 const routeIDs=new Set(),phaseIDs=new Set(),rowIDs=new Set();
 for(const r of d.routes){
  if(!r||!Object.hasOwn(expected,r.id)||routeIDs.has(r.id)||!r.source||r.source.blob!==BLOB||r.source.commit!==BASE||!Array.isArray(r.phases)||r.phases.length!==expected[r.id]||!Array.isArray(r.reference)||!r.reference.length){errors.push('Ruta inválida o duplicada.');continue}
  routeIDs.add(r.id);const a=r.source.areaLineStart,b=r.source.areaLineEnd;const m=d.areaMap.filter(x=>x.area===r.area&&x.status==='piloto'&&Array.isArray(x.routes)&&x.routes.includes(r.id));
  if(!Number.isInteger(a)||!Number.isInteger(b)||a>b||m.length!==1)errors.push('Área/procedencia inválida: '+r.id);
  for(const ref of r.reference)if(!sourceOK(ref.source,a,b))errors.push('Referencia inválida: '+r.id);
  for(const p of r.phases){
   if(!p.id?.startsWith(r.id+'.f')||phaseIDs.has(p.id)||!/^bp-[a-z0-9-]+$/.test(p.anchor)||!sourceOK(p.source,a,b)||!sourceOK(p.advance,p.source?.lineStart,p.source?.lineEnd)||!sourceOK(p.prior,p.source?.lineStart,p.source?.lineEnd)||!sourceOK(p.menu,p.source?.lineStart,p.source?.lineEnd)||!sourceOK(p.restrictions,p.source?.lineStart,p.source?.lineEnd)||!Array.isArray(p.rows)||!p.rows.length){errors.push('Fase inválida: '+r.id);continue}
   phaseIDs.add(p.id);
   for(const x of p.rows){
    if(!x.id?.startsWith(p.id+'.e')||rowIDs.has(x.id)||!sourceOK(x.source,p.menu.lineStart,p.menu.lineEnd)||!['ejercicio_candidato','referencia_no_transferir','dosis_no_estructurada'].includes(x.mode)||!Array.isArray(x.dose)|| (x.mode==='ejercicio_candidato'&&!x.dose.length)||typeof x.name!=='string'||!x.name.trim()){errors.push('Fila inválida: '+p.id);continue}
    rowIDs.add(x.id);
   }
  }
 }
 const counts={};for(const a of d.areaMap)counts[a.status]=(counts[a.status]||0)+1;
 required(errors,counts.piloto===5&&counts.transversal===2&&counts.solape_legacy===9&&counts.consulta===16&&new Set(d.areaMap.map(a=>a.area)).size===32,'Mapa de cobertura incoherente.');
 return errors;
}
function validateContext(catalog,c){
 const es=validateCatalog(catalog);if(es.length)return {errors:es};
 if(!c||typeof c!=='object')return {errors:['Selecciona un caso sintético.']};
 required(es,c.synthetic===true&&demoCases.includes(c.caseId),'Solo caso sintético DEMO-01/02/03, sin expediente ni paciente real.');
 const r=catalog.routes.find(x=>x.id===c.routeId);
 if(!r){es.push('Selecciona explícitamente una de las seis rutas piloto.');return {errors:es}}
 const p=r.phases.find(x=>x.id===c.phaseId);
 required(es,!!p,'Selecciona una fase explícita de esta ruta; no se asigna por fecha.');
 required(es,['derecha','izquierda'].includes(c.side),'Indica lateralidad unilateral. Bilateral requiere rutas separadas; no combinar.');
 required(es,c.adult===yes,'Confirma adulto elegible para la fuente.');
 required(es,c.scopeConfirmed===yes,'Confirma diagnóstico/procedimiento y variante exactos, sin extrapolar otras rutas.');
 required(es,c.redFlags===no,'Valora señales de alarma; si presentes o no evaluadas, no generar.');
 required(es,c.conflicting===no,'Aclara procedimientos asociados, contraindicaciones o restricciones conflictivas.');
 required(es,c.restrictionsConfirmed===yes,'Confirma las restricciones reales; desconocido no equivale a ninguna.');
 required(es,defined(c.restrictions),'Describe restricciones específicas documentadas; no inventar permisos.');
 required(es,c.phaseConfirmed===yes&&defined(c.criteriaEvidence),'Confirma criterios de entrada de la fase y documenta evidencia clínica sintética.');
 required(es,c.sourceAcknowledged===yes,'Revisa las referencias, límites y menú de la fase; la biblioteca no es receta universal.');
 required(es,defined(c.goal),'Indica objetivo funcional individual del caso sintético.');
 if(r.approach==='quirurgico'){
  required(es,validDate(c.surgeryDate),'Registra fecha quirúrgica válida (no selecciona fase).');
  required(es,defined(c.procedure),'Documenta procedimiento y variantes según informe, sin inferir por relato.');
  required(es,c.wound==='estable','Confirma situación compatible de herida, complicaciones y recuperación; si no o desconocido, bloquear.');
  required(es,defined(c.loadOrder),'Orden de carga explícita y documentada; no suponer carga.');
  required(es,defined(c.romOrder),'Orden de ROM sin carga y bajo carga/dirección; no deducir una de otra.');
  required(es,defined(c.braceOrder),'Registra ayudas/órtesis según indicación (incluye ausencia confirmada).');
 }
 if(r.id==='rehab.tha.primaria'){
  required(es,approaches.includes(c.approach),'Confirma el abordaje exacto documentado. Cualquier variante distinta, no mapeada.');
  required(es,defined(c.tissues),'Registra fijación/reparación capsular o abductora y precauciones de abordaje.');
 }
 if(r.id==='rehab.lca.menisco.reparacion')required(es,grafts.includes(c.graft)&&defined(c.graftDetails),'Confirma injerto, fijación y procedimientos asociados; no inferir permisos.');
 if(r.id.includes('menisco.reparacion')){
  required(es,patterns.includes(c.pattern),'Confirma patrón meniscal de reparación; desconocido bloquea.');
  required(es,['medial','lateral','ambos'].includes(c.meniscus)&&defined(c.location),'Confirma menisco y zona de reparación.');
 }
 if(r.id==='rehab.menisco.meniscectomia')required(es,['medial','lateral','ambos'].includes(c.meniscus)&&defined(c.location),'Confirma menisco y localización; no asumir que no hay sutura.');
 if(r.id==='rehab.gtps.conservador'){
  required(es,c.gtps==='compatible','Confirma categoría conservadora sin desgarro mayor ni diagnóstico no aclarado.');
  required(es,defined(c.irritability),'Registra irritabilidad, tolerancia y respuesta según la fuente.');
 }
 return {errors:es,route:r,phase:p};
}
function createDraft(cat,c){
 const v=validateContext(cat,c);if(v.errors.length)return {status:'BLOQUEADO',reasons:v.errors,items:[]};
 return {status:'BORRADOR',synthetic:true,context:JSON.parse(JSON.stringify(c)),source:v.route.source,routeId:v.route.id,phaseId:v.phase.id,objective:str(c.goal),phaseObjective:v.phase.name,sourcePhase:v.phase.source,candidates:v.phase.rows.map(r=>({...r})),items:[],reviewed:false};
}
function draftMatches(cat,d){
 if(!d||d.status!=='BORRADOR'||d.synthetic!==true||!Array.isArray(d.items))return {errors:['Borrador inválido.']};
 const v=validateContext(cat,d.context); if(v.errors.length)return v;
 if(d.routeId!==v.route.id||d.phaseId!==v.phase.id||d.source?.sha256!==v.route.source.sha256||d.sourcePhase?.sha256!==v.phase.source.sha256||d.objective!==str(d.context.goal))v.errors.push('Contexto, objetivo o fuente del borrador no coinciden.');
 return v;
}
function itemCheck(v,item,existing){
 const errors=[];const row=v.phase?.rows.find(x=>x.id===item?.id);
 required(errors,!!row&&row.mode==='ejercicio_candidato','Fila ajena a la fase/ruta, intervención excluida o sin dosificación estructurada.');
 required(errors,item?.compatible===yes&&defined(item.note),'Confirma compatibilidad y documenta motivo por ejercicio; no hay permiso automático.');
 required(errors,item?.setting==='clinica'||item?.setting==='casa'||item?.setting==='no_asignado','Indica entorno propuesto; no asumir casa.');
 required(errors,item?.doseMode==='fuente'||item?.doseMode==='ajuste_manual','Indica dosis de fuente o ajuste manual explícito.');
 if(item?.doseMode==='ajuste_manual')required(errors,defined(item.manualDose)&&/\d/.test(item.manualDose)&&/\b(min(?:utos?)?|s(?:egundos?)?|series?|reps?|repeticiones?|kg|seg|rpe|unidad(?:es)?|veces|hz|cm|m|km|grados?)\b|°|\d+\s*[×x]\s*\d+/i.test(item.manualDose)&&defined(item.changeReason),'El ajuste manual necesita dosis explícita y motivo; no lo genera el sistema.');
 required(errors,!existing?.includes(item?.id),'La fila ya está en el borrador; editar, no duplicar.');
 return {errors,row};
}
function addItem(cat,d,item){
 const v=draftMatches(cat,d);if(v.errors.length)return {ok:false,reasons:v.errors};
 const x=itemCheck(v,item,d.items.map(x=>x.id));if(x.errors.length)return {ok:false,reasons:x.errors};
 const e={id:x.row.id,compatible:item.compatible,note:str(item.note),setting:item.setting,doseMode:item.doseMode,manualDose:item.doseMode==='ajuste_manual'?str(item.manualDose):'',changeReason:item.doseMode==='ajuste_manual'?str(item.changeReason):'',sourceHash:x.row.source.sha256};
 return {ok:true,draft:{...d,items:[...d.items,e],reviewed:false,reviewFingerprint:null}};
}
function editItem(cat,d,item){
 const v=draftMatches(cat,d);if(v.errors.length)return {ok:false,reasons:v.errors};
 if(!d.items.some(x=>x.id===item?.id))return {ok:false,reasons:['El ejercicio no existe en el borrador.']};
 const rest=d.items.filter(x=>x.id!==item.id),next=addItem(cat,{...d,items:rest},item);
 if(next.ok){const changed=next.draft.items.pop();next.draft.items=d.items.map(x=>x.id===item.id?changed:x)}
 return next;
}
function removeItem(d,id){return {...d,items:d.items.filter(x=>x.id!==id),reviewed:false,reviewFingerprint:null}}
function fingerprint(d){return JSON.stringify([d.context,d.routeId,d.phaseId,d.source?.sha256,d.objective,d.items.map(x=>[x.id,x.compatible,x.note,x.setting,x.doseMode,x.manualDose,x.changeReason,x.sourceHash])])}
function reviewMock(cat,d,consent){
 const v=draftMatches(cat,d);if(v.errors.length)return {ok:false,reasons:v.errors};
 const es=[];required(es,consent===true,'Confirma explícitamente la revisión SIMULADA del borrador completo.');
 required(es,d.items.length>0,'Selecciona individualmente al menos una fila elegible.');
 const ids=[];
 for(const item of d.items){const x=itemCheck(v,item,ids);es.push(...x.errors);required(es,item.sourceHash===x.row?.source.sha256,'Cambió la fuente de un ejercicio.');ids.push(item.id)}
 if(es.length)return {ok:false,reasons:es};
 return {ok:true,draft:{...d,reviewed:true,reviewFingerprint:fingerprint(d)}};
}
function isReviewed(d){return !!d?.reviewed&&d.reviewFingerprint===fingerprint(d)}
function disabledAction(){return {ok:false,reasons:['Piloto de simulación: guardar, prescribir, enviar, PDF y rutina están deshabilitados.']}}
return Object.freeze({BASE,BLOB,CATALOG_SHA,verifyIntegrity,deepFreeze,expected,demoCases,approaches,patterns,grafts,validateCatalog,validateContext,createDraft,addItem,editItem,removeItem,reviewMock,isReviewed,disabledAction});
});
