"use strict";
const T=require("./seguimiento-p1");
const A=require("node:assert/strict"),fs=require("node:fs"),crypto=require("node:crypto"),M=require("./motor-p1"),cat=require("./catalogo-p1.json");
let n=0;const chk=(condition,msg)=>{A.ok(condition,msg);n++};const same=(a,b,msg)=>{A.deepEqual(a,b,msg);n++};
const digest=x=>crypto.createHash("sha256").update(x).digest("hex"), clone=x=>JSON.parse(JSON.stringify(x));
const synthetic=(r,p)=>({synthetic:true,caseId:"DEMO-01",routeId:r.id,phaseId:p.id,side:"derecha",adult:"si",scopeConfirmed:"si",redFlags:"no",conflicting:"no",restrictionsConfirmed:"si",restrictions:"SIMULACIÓN: límites del caso ficticio consignados.",phaseConfirmed:"si",criteriaEvidence:"SIMULACIÓN: criterios revisados manualmente.",sourceAcknowledged:"si",goal:"SIMULACIÓN: autonomía funcional.",surgeryDate:"2026-12-01",procedure:"SIMULACIÓN: "+r.scope,wound:"estable",loadOrder:"SIMULACIÓN: orden de carga revisada.",romOrder:"SIMULACIÓN: orden de ROM revisada.",braceOrder:"SIMULACIÓN: ayuda consignada.",approach:M.approaches[0],tissues:"SIMULACIÓN: tejidos confirmados.",graft:M.grafts[0],graftDetails:"SIMULACIÓN: fijación confirmada.",pattern:M.patterns[0],meniscus:"medial",location:"SIMULACIÓN: localización documentada.",gtps:"compatible",irritability:"SIMULACIÓN: tolerancia revisada."});
const valid=row=>({id:row.id,compatible:"si",note:"SIMULACIÓN: compatibilidad documentada.",setting:"clinica",doseMode:"fuente"});

const initial={criteria:"consignado",response:"compatible",restrictions:"compatible",alarm:"no",evidence:"SIMULACIÓN: criterios comprobados y evidencia registrada."};
let phases=0,combinations=0;
for (const r of cat.routes) {
 const none=T.timeline(cat,r.id,"",null); same(none.position,null); chk(none.phases.every(x=>x.status==="no_evaluada"));
 for (let i=0;i<r.phases.length;i++){
  phases++; const p=r.phases[i], c=synthetic(r,p), d=M.createDraft(cat,c), view=T.timeline(cat,r.id,p.id,null), confirmed=T.timeline(cat,r.id,p.id,d);
  same(view.position,i+1);same(view.total,r.phases.length);same(view.recorded,false);same(confirmed.recorded,true);
  same(view.current.advance.text,p.advance.text);same(view.next?.id,r.phases[i+1]?.id);
  same(confirmed.phases.filter(x=>x.status==="registrada_simulacion").length,1);
  chk(confirmed.phases.slice(0,i).every(x=>x.status==="anterior_sin_constancia"));chk(confirmed.phases.slice(i+1).every(x=>x.status==="posterior_no_evaluada"));
  same(T.evaluate(cat,null,M,initial).status,"BLOQUEADO");same(T.evaluate(cat,d,M,{...initial,evidence:""}).status,"BLOQUEADO");
  const original=JSON.stringify(d);
  for(const criteria of ["no_evaluado","parcial","no_cumple","consignado"])for(const restrictions of ["no_evaluado","compatible","incompatible"])for(const response of ["no_evaluado","compatible","incompatible"])for(const alarm of ["no_evaluado","no","si"]){
    combinations++; const x=T.evaluate(cat,d,M,{...initial,criteria,restrictions,response,alarm});
    chk(x.ok);chk(T.isCurrent(cat,d,M,x));
    if(alarm==="si")same(x.status,"ALARMA");
    else if(alarm==="no"&&criteria==="consignado"&&restrictions==="compatible"&&response==="compatible")same(x.status,i===r.phases.length-1?"CONSIDERAR_REVISION_CIERRE":"CONSIDERAR_REEVALUACION_SIGUIENTE");
    else chk(!x.status.startsWith("CONSIDERAR"));
  }
  same(JSON.stringify(d),original,"must never modify draft");
  for(const reason of ["ALARMA","RESTRICCIONES_CONFLICTIVAS"]){
   const held=T.holdDraft(cat,d,M,reason);chk(held.ok);same(held.draft.status,"BLOQUEADO");chk(!M.isReviewed(held.draft));
   same(T.timeline(cat,r.id,p.id,held.draft).blocked,true);
   chk(!T.evaluate(cat,held.draft,M,initial).ok);
   chk(!T.holdDraft(cat,held.draft,M,reason).ok);
   const e=p.rows.find(x=>x.mode==="ejercicio_candidato");if(e)chk(!M.addItem(cat,held.draft,valid(e)).ok);
   chk(!M.reviewMock(cat,held.draft,true).ok);
  }
  chk(!T.holdDraft(cat,d,M,"fake").ok);
  const a=T.evaluate(cat,d,M,initial), row=p.rows.find(x=>x.mode==="ejercicio_candidato");
  if(row){const x=M.addItem(cat,d,valid(row));chk(x.ok);chk(!T.isCurrent(cat,x.draft,M,a),"item change invalidates");}
  chk(!T.isCurrent(cat,M.createDraft(cat,{...c,caseId:"DEMO-02"}),M,a),"case change invalidates");
  chk(!T.isCurrent(cat,M.createDraft(cat,{...c,side:"izquierda"}),M,a),"side change invalidates");
  chk(!T.isCurrent(cat,M.createDraft(cat,{...c,goal:"SIMULACIÓN: objetivo cambiado."}),M,a),"goal change invalidates");
  chk(!T.isCurrent(cat,{...d,sourcePhase:{...d.sourcePhase,sha256:"tampered"}},M,a),"source change invalidates");
  const other=r.phases.find(x=>x.id!==p.id);chk(!T.isCurrent(cat,M.createDraft(cat,synthetic(r,other)),M,a),"phase change invalidates");
 }
}
same(T.timeline(cat,"constructor","bad",null).ok,false);
console.log(JSON.stringify({assertions:n,routes:cat.routes.length,phases,combinations,status:"PASS"},null,2));
