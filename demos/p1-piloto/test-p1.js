"use strict";
const A=require("node:assert/strict"),fs=require("node:fs"),crypto=require("node:crypto"),M=require("./motor-p1"),cat=require("./catalogo-p1.json");
let n=0;const chk=(condition,msg)=>{A.ok(condition,msg);n++};const same=(a,b,msg)=>{A.deepEqual(a,b,msg);n++};
const digest=x=>crypto.createHash("sha256").update(x).digest("hex"), clone=x=>JSON.parse(JSON.stringify(x));
const synthetic=(r,p)=>({synthetic:true,caseId:"DEMO-01",routeId:r.id,phaseId:p.id,side:"derecha",adult:"si",scopeConfirmed:"si",redFlags:"no",conflicting:"no",restrictionsConfirmed:"si",restrictions:"SIMULACIÓN: límites del caso ficticio consignados.",phaseConfirmed:"si",criteriaEvidence:"SIMULACIÓN: criterios revisados manualmente.",sourceAcknowledged:"si",goal:"SIMULACIÓN: autonomía funcional.",surgeryDate:"2026-12-01",procedure:"SIMULACIÓN: "+r.scope,wound:"estable",loadOrder:"SIMULACIÓN: orden de carga revisada.",romOrder:"SIMULACIÓN: orden de ROM revisada.",braceOrder:"SIMULACIÓN: ayuda consignada.",approach:M.approaches[0],tissues:"SIMULACIÓN: tejidos confirmados.",graft:M.grafts[0],graftDetails:"SIMULACIÓN: fijación confirmada.",pattern:M.patterns[0],meniscus:"medial",location:"SIMULACIÓN: localización documentada.",gtps:"compatible",irritability:"SIMULACIÓN: tolerancia revisada."});
const valid=row=>({id:row.id,compatible:"si",note:"SIMULACIÓN: compatibilidad documentada.",setting:"clinica",doseMode:"fuente"});
same(M.validateCatalog(cat),[]);let eligible=0,excluded=0,phases=0,negative=0;
for(const r of cat.routes){
 for(const p of r.phases){phases++;const c=synthetic(r,p),d=M.createDraft(cat,c);same(d.status,"BORRADOR",p.id);same(d.items,[]);same(d.phaseId,p.id);
  for(const row of p.rows){const x=M.addItem(cat,d,valid(row));if(row.mode==="ejercicio_candidato"){eligible++;chk(x.ok,row.id);same(x.draft.items[0].sourceHash,row.source.sha256);chk(!M.addItem(cat,x.draft,valid(row)).ok,"duplicate");chk(!M.reviewMock(cat,x.draft,false).ok,"no consent");const review=M.reviewMock(cat,x.draft,true);chk(review.ok&&M.isReviewed(review.draft),"review");const adjusted=M.editItem(cat,review.draft,{...valid(row),doseMode:"ajuste_manual",manualDose:"SIMULACIÓN: 1 unidad",changeReason:"SIMULACIÓN: ajuste ficticio."});chk(adjusted.ok&&!M.isReviewed(adjusted.draft),"edit invalidates");chk(!M.isReviewed(M.removeItem(review.draft,row.id)),"remove invalidates");chk(!M.editItem(cat,review.draft,{...valid(row),doseMode:"ajuste_manual",manualDose:"",changeReason:""}).ok,"blank dose");}else{excluded++;chk(!x.ok,row.id)}}
  for(const [key,val] of [["redFlags","si"],["redFlags","unknown"],["conflicting","si"],["restrictions","por confirmar"],["criteriaEvidence","no evaluado"],["phaseConfirmed","unknown"],["scopeConfirmed","no"],["side","bilateral"],["synthetic",false],["caseId","real"],["sourceAcknowledged","no"],["phaseId",""],["goal","sin datos"]]){chk(M.createDraft(cat,{...c,[key]:val}).status==="BLOQUEADO",key+" "+r.id);negative++}
  const foreign=cat.routes.find(x=>x.id!==r.id).phases[0].rows[0];chk(!M.addItem(cat,d,valid(foreign)).ok,"foreign cross-route");chk(!M.reviewMock(cat,d,true).ok,"empty review");
  const next=r.phases.find(x=>x.id!==p.id);chk(!M.addItem(cat,d,valid(next.rows[0])).ok,"foreign cross-phase");
 }
 const c=synthetic(r,r.phases[0]);const specific=r.id==="rehab.gtps.conservador"?[["gtps","unknown"],["irritability",""]]:[["surgeryDate","2026-02-30"],["procedure",""],["wound","unknown"],["loadOrder","pendiente"],["romOrder","no definido"],["braceOrder","desconocido"]];
 if(r.id==="rehab.tha.primaria")specific.push(["approach","unknown"],["tissues",""]);
 if(r.id==="rehab.lca.menisco.reparacion")specific.push(["graft","unknown"],["graftDetails",""]);
 if(r.id.includes("menisco.")){specific.push(["location",""],["meniscus","unknown"]);if(r.id.includes("reparacion"))specific.push(["pattern","unknown"])}
 for(const [k,v] of specific){chk(M.createDraft(cat,{...c,[k]:v}).status==="BLOQUEADO",k);negative++}
}
for(const mutate of [x=>x.routes[0]=null,x=>x.routes[0].phases[0]=null,x=>x.routes[0].phases[0].rows[0]=null,x=>x.routes[0].phases[0].anchor="invalid",x=>x.sourceBlob="bad",x=>x.clinicallyRatified=true,x=>x.areaMap.pop(),x=>x.routes[1].id=x.routes[0].id,x=>x.routes[0].phases[0].rows[0].source.sha256="wrong",x=>x.routes[0].phases[0].rows[0].dose=[]]){const bad=clone(cat);mutate(bad);chk(M.validateCatalog(bad).length>0,"bad catalog")}
chk(!M.disabledAction().ok,"persistence blocked");chk(M.createDraft(cat,{routeId:"plastia de rodilla"}).status==="BLOQUEADO","no free text inference");
if(process.argv[2]&&process.argv[3]){
 const raw=fs.readFileSync(process.argv[2]),rawj=fs.readFileSync(process.argv[3]);
 const git=b=>crypto.createHash("sha1").update(Buffer.concat([Buffer.from("blob "+b.length+"\0"),b])).digest("hex");
 same(git(raw),cat.sourceBlob);same(git(rawj),cat.publicLibraryBlob);same(digest(raw),cat.sourceSha256);
 const lines=raw.toString("utf8").split(/\r?\n/);const exact=s=>{same(lines.slice(s.lineStart-1,s.lineEnd).join("\n"),s.text);same(digest(s.text),s.sha256)};
 const lib=JSON.parse(rawj).bibliotecas.find(x=>x.id==="ortopedia");
 for(const r of cat.routes){same(digest(lines.slice(r.source.areaLineStart-1,r.source.areaLineEnd).join("\n")),r.source.sha256);const a=lib.areas.find(x=>x.titulo===r.area);chk(!!a);
 for(const ref of r.reference)exact(ref.source);
 for(const p of r.phases){for(const k of ["source","prior","menu","restrictions","advance"])exact(p[k]);chk(a.toc.some(x=>x.name===p.name&&x.id===p.anchor));
 for(const row of p.rows){exact(row.source);for(const d of row.dose)chk(row.source.text.includes(d),"dose literal");}}
 }
}else console.log("ADVERTENCIA: sin cotejo de fuentes; pasa ambas rutas de archivo.");
console.log(JSON.stringify({assertions:n,routes:cat.routes.length,phases,eligible,excluded,negative},null,2));
