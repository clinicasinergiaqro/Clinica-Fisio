'use strict';
// Run against unchanged REV.04 service. These responses were reproduced on the actual GitHub blob.
const path=require('node:path'),A=require('node:assert/strict');
const dir=process.env.P1_CORE_DIR||path.resolve(__dirname,'../p1-integracion'),S=require('./servicio-integrado'),gate=require('./identity-gate'),M=require(path.join(dir,'motor-p1')),T=require(path.join(dir,'seguimiento-p1')),R=require(path.join(dir,'registro-p1')),cat=require(path.join(dir,'catalogo-p1.json'));
const svc=S.createIntegrated({cat,M,T,R,gate}),r=cat.routes[0],subject={patientId:'SYN-PAT',episodeId:'ep_aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',side:'derecha',routeId:r.id};
const stamp=uid=>({uid,role:'fisioterapeuta',staffVersion:1,grantVersion:1});let rows=[];
function run(kind,phaseId,extra,uid){const cmd={subject,eventId:'DEMO-EVT-FIND-'+rows.length,expectedRevision:rows.length,kind,phaseId,...extra};const out=svc.computeAppend(subject,rows,cmd,stamp(uid));if(out.entry)rows.push(out.entry);return out.result.ok}
const observed={registroSinContexto:run('registrar_fase',r.phases[0].id,{fixture:'BASE',confirm:true},'SYN-A'),reevaluacionSinEvidencia:run('reevaluar',r.phases[0].id,{fixture:'BASE',record:{criteria:'consignado',response:'compatible',restrictions:'compatible',alarm:'no'}},'SYN-A'),avancePorOtroActor:run('cambiar_fase',r.phases[1].id,{fixture:'BASE',priorFixture:'BASE',confirm:true},'SYN-B')};
A.deepEqual(observed,{registroSinContexto:true,reevaluacionSinEvidencia:true,avancePorOtroActor:true});console.log(JSON.stringify({mode:'REV.04 historical simulation; these are findings, NOT approval',observed},null,2));
