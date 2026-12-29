'use strict';
// CANDIDATO DE INTEGRACIÓN LONGITUDINAL P-1. Solo emulador y expedientes sintéticos.
// NO es autenticación real, prescripción, guardado en expediente ni autorización clínica.
// Reutiliza el motor congelado (motor/seguimiento/registro) SIN modificarlo, mediante un
// adaptador que mapea cada identidad real (paciente/episodio UUID/lado/ruta) a un contexto
// sintético fijo del motor. La identidad, el ledger y el ACL usan identity-gate.js.
// La identidad y el grant/release DEBEN provenir de lecturas server-side en la MISMA
// transacción de la escritura; este módulo no confía en cargas del navegador.
const {createHash}=require('node:crypto');
const {isDeepStrictEqual}=require('node:util');
const copy=x=>structuredClone(x);
const fail=code=>({ok:false,code});
const own=(o,k)=>Object.hasOwn(o,k);
function exact(o,keys){return !!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>own(o,k));}
// Vocabulario clínico IDÉNTICO al laboratorio validado (servicio-p1.js), sin el tope 50.
const identityKeys=['patientId','episodeId','side','routeId'];
const common=['subject','eventId','expectedRevision','kind'];
const fields={registrar_fase:['phaseId','fixture','confirm'],reevaluar:['phaseId','fixture','record'],bloquear:['phaseId','reason'],revalorar_bloqueo:['phaseId','fixture','record','confirm'],cambiar_fase:['phaseId','fixture','priorFixture','confirm']};
const fixtures=['BASE','REVISADO'];
const allowedRecord={criteria:['no_evaluado','parcial','no_cumple','consignado'],response:['no_evaluado','compatible','incompatible'],restrictions:['no_evaluado','compatible','incompatible'],alarm:['no_evaluado','no','si']};
function recordOK(r){return exact(r,Object.keys(allowedRecord))&&Object.entries(allowedRecord).every(([k,v])=>v.includes(r[k]));}
const recoveryOK=r=>recordOK(r)&&r.alarm==='no'&&r.restrictions==='compatible'&&r.response==='compatible';
const fixtureNote='SIMULACIÓN: decisión ficticia explícita; sin paciente.';
// Contexto sintético fijo del motor congelado (igual que el laboratorio). El caso/episodio
// sintéticos NO participan de la identidad real: solo satisfacen las restricciones sintéticas
// del motor; las reglas clínicas que aplica son por ruta/fase, no por caso.
function demoContext(M,cat,syn,p,fixture){
 const r=cat.routes.find(x=>x.id===syn.routeId);return {synthetic:true,...syn,phaseId:p,adult:'si',scopeConfirmed:'si',redFlags:'no',conflicting:'no',restrictionsConfirmed:'si',restrictions:'SIMULACIÓN: límites del caso ficticio consignados.',phaseConfirmed:'si',criteriaEvidence:'SIMULACIÓN: criterios revisados manualmente.',sourceAcknowledged:'si',goal:fixture==='BASE'?'SIMULACIÓN: objetivo ficticio inicial.':'SIMULACIÓN: objetivo ficticio revisado.',surgeryDate:'2026-12-01',procedure:'SIMULACIÓN: '+r.scope,wound:'estable',loadOrder:'SIMULACIÓN: orden de carga revisada.',romOrder:'SIMULACIÓN: orden de ROM revisada.',braceOrder:'SIMULACIÓN: ayuda consignada.',approach:M.approaches[0],tissues:'SIMULACIÓN: tejidos confirmados.',graft:M.grafts[0],graftDetails:'SIMULACIÓN: fijación confirmada.',pattern:M.patterns[0],meniscus:'medial',location:'SIMULACIÓN: localización documentada.',gtps:'compatible',irritability:'SIMULACIÓN: tolerancia revisada.'};
}
function createIntegrated({cat,M,T,R,gate,clock=()=>new Date().toISOString()}){
 if(M.validateCatalog(cat).length||createHash('sha256').update(JSON.stringify(cat)+'\n').digest('hex')!==M.CATALOG_SHA)throw Error('CATALOG_INTEGRITY');
 if(gate.CATALOG_SHA!==M.CATALOG_SHA)throw Error('GATE_CATALOG_MISMATCH');
 M.deepFreeze(cat);
 // Un único actor sintético del motor para TODAS las escrituras reales → el campo
 // event.actor del motor es determinista y el replay lo reproduce. El actor REAL (uid/rol/
 // versiones) vive en el sello del ledger del servicio (historicalStampOK), no aquí.
 const SYN_WRITER='FISIO-DEMO-01';
 const SYN=s=>({caseId:M.demoCases[0],episodeId:R.episodes[0],side:s.side,routeId:s.routeId});
 const subjectValid=s=>{try{return gate.timelineKey(s),exact(s,identityKeys);}catch(_){return false;}};
 const canonical=s=>Object.fromEntries(identityKeys.map(x=>[x,s[x]]));
 function commandOK(c,k){
  if(!c||typeof c.kind!=='string'||!own(fields,c.kind)||!exact(c,[...common,...fields[c.kind]])||!subjectValid(c.subject)||!subjectValid(k)||gate.timelineKey(c.subject)!==gate.timelineKey(k)||typeof c.eventId!=='string'||!/^DEMO-EVT-[A-Z0-9-]{1,45}$/.test(c.eventId)||!Number.isInteger(c.expectedRevision)||c.expectedRevision<0)return false;
  const route=cat.routes.find(r=>r.id===k.routeId);
  if(!route||!route.phases.some(p=>p.id===c.phaseId))return false;
  if(own(c,'fixture')&&!fixtures.includes(c.fixture)||own(c,'priorFixture')&&!fixtures.includes(c.priorFixture)||own(c,'confirm')&&c.confirm!==true||own(c,'record')&&!recordOK(c.record)||own(c,'reason')&&!['ALARMA','RESTRICCIONES_CONFLICTIVAS'].includes(c.reason))return false;
  return c.kind!=='revalorar_bloqueo'||recoveryOK(c.record);
 }
 function normalize(c,k){const out={subject:canonical(k),eventId:c.eventId,expectedRevision:c.expectedRevision,kind:c.kind};for(const f of fields[c.kind])out[f]=f==='record'?Object.fromEntries(Object.keys(allowedRecord).map(x=>[x,c.record[x]])):c[f];return out;}
 // Replay canónico en un registro congelado NUEVO por timeline (aislado). Cada entrada guarda
 // el sello real; se valida la FORMA con historicalStampOK (no contra el ACL vigente) → la
 // revocación posterior del actor nunca invalida ni borra su historial.
 function replay(k,entries){
  if(!Array.isArray(entries))throw Error('LEDGER_INTEGRITY');
  const syn=SYN(k);
  let date;const reg=R.createRegistry(cat,M,T,()=>date);
  let last=null;
  function apply(c){
   const cmd={kind:c.kind,subject:syn,eventId:c.eventId,expectedRevision:c.expectedRevision};
   const draft=(phase,fixture)=>M.createDraft(cat,demoContext(M,cat,syn,phase,fixture));
   if(own(c,'fixture'))cmd.draft=draft(c.phaseId,c.fixture);
   if(own(c,'confirm'))cmd.confirm=c.confirm;
   if(own(c,'record'))cmd.record={...c.record,evidence:fixtureNote};
   if(own(c,'reason'))cmd.reason=c.reason;
   cmd.phaseId=c.phaseId;cmd.note=fixtureNote;
   if(c.kind==='cambiar_fase'&&last?.current){
    const route=cat.routes.find(r=>r.id===k.routeId),from=route.phases.findIndex(p=>p.id===last.current.phaseId),to=route.phases.findIndex(p=>p.id===c.phaseId);
    if(to>from)cmd.previousDraft=draft(last.current.phaseId,c.priorFixture);
   }
   const result=reg.append(syn,cmd,SYN_WRITER);if(result.ok)last=result.registry;return result;
  }
  for(let i=0;i<entries.length;i++){
   const e=entries[i];
   if(!exact(e,['command','stamp','date','event'])||!gate.historicalStampOK(e.stamp)||!commandOK(e.command,k)||e.command.expectedRevision!==i||typeof e.date!=='string'||isNaN(Date.parse(e.date)))throw Error('LEDGER_INTEGRITY');
   date=e.date;const result=apply(normalize(e.command,k));
   if(!result.ok||!isDeepStrictEqual(result.event,e.event))throw Error('LEDGER_INTEGRITY');
  }
  return {
   // Vista: cabeza SIEMPRE completa; eventos paginados (sin tope artificial). Los eventos se
   // anotan con el sello REAL del ledger del servicio (no el actor sintético del motor).
   view(pageOpts,stampByRevision){
    const v=reg.view(syn,SYN_WRITER);if(!v.ok)return v;
    const stamp=r=>stampByRevision.get(r)||null;
    const all=v.events.map(ev=>({...ev,subject:canonical(k),actor:stamp(ev.revision)}));
    const total=all.length;let from=0,limit=all.length;
    if(pageOpts&&Number.isInteger(pageOpts.after)&&pageOpts.after>=0)from=pageOpts.after;
    if(pageOpts&&Number.isInteger(pageOpts.limit)&&pageOpts.limit>0)limit=pageOpts.limit;
    const page=all.slice(from,from+limit);const nextAfter=from+page.length;
    return {ok:true,schema:v.phases?v.identity:undefined,identity:canonical(k),revision:v.revision,current:v.current,position:v.position,totalPhases:v.total,next:v.next,phases:v.phases,eventsTotal:total,events:page,page:{after:from,limit,returned:page.length,nextAfter,hasMore:nextAfter<total}};
   },
   append(c,stamp){date=clock();if(typeof date!=='string'||isNaN(Date.parse(date)))return fail('TIME');const a=apply(c);return a.ok?{...a,entry:{command:c,stamp,date,event:a.event}}:a;}
  };
 }
 // ACL: TODO server-side y en la misma transacción. Devuelve el sello real o un fallo.
 function access({auth,staff,patient,episode,grant,subject,action,release}){
  return gate.resolveAccess({auth,staff,patient,episode,grant,subject,action,release});
 }
 // Lectura: entries (del store) + opciones de paginación. ACL ya resuelto por el llamador.
 function readView(subject,entries,pageOpts){
  if(!subjectValid(subject))return fail('KEY');
  const k=canonical(subject),stamps=new Map(entries.map(e=>[e.event.revision,e.stamp]));
  try{return {ok:true,result:replay(k,entries).view(pageOpts,stamps)};}catch(_){return fail('LEDGER_INTEGRITY');}
 }
 // Cálculo de append: CAS + idempotencia + regla clínica. Sin tope. Devuelve {entry,result}.
 function computeAppend(subject,entries,c,stamp){
  if(!subjectValid(subject))return {result:fail('KEY')};
  if(!commandOK(c,subject))return {result:fail('REQUEST')};
  if(!gate.historicalStampOK(stamp))return {result:fail('STAMP')};
  const k=canonical(subject),cmd=normalize(c,k);
  let reg;try{reg=replay(k,entries);}catch(_){return {result:fail('LEDGER_INTEGRITY')};}
  const stamps=new Map(entries.map(e=>[e.event.revision,e.stamp]));
  const old=entries.find(e=>e.command.eventId===cmd.eventId);
  if(old)return isDeepStrictEqual(old.command,cmd)&&isDeepStrictEqual(old.stamp,stamp)?{result:{ok:true,duplicate:true,acceptedRevision:old.event.revision,view:reg.view(null,stamps)}}:{result:fail('DUPLICATE_CONFLICT')};
  if(entries.length!==cmd.expectedRevision)return {result:fail('CONFLICT')};
  const a=reg.append(cmd,stamp);if(!a.ok)return {result:a};
  const stamps2=new Map([...stamps,[a.event.revision,stamp]]);
  return {entry:a.entry,result:{ok:true,acceptedRevision:a.event.revision,view:reg.view(null,stamps2)}};
 }
 // Creación de episodio con identidad inmutable (UUID v4), vía identity-gate.
 function propose(args){return gate.proposeEpisode(args);}
 return Object.freeze({access,readView,computeAppend,propose,SYN,timelineKey:gate.timelineKey,activeKey:gate.activeKey,identityKeys});
}
module.exports={createIntegrated};
