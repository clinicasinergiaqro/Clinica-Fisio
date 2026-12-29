'use strict';
const A=require('node:assert/strict'),G=require('./identity-gate');let checks=0,eq=(a,b)=>{A.deepEqual(a,b);checks++},bad=(r,code)=>eq(r,{ok:false,code});
const auth={verified:true,uid:'UID_SYN_A',email:'TEST-A@FIXTURE.INVALID'},staff={uid:auth.uid,email:'test-a@fixture.invalid',role:'fisioterapeuta',enabled:true,version:4},patient={id:'SYN-PAT-1',exists:true,deleted:false},createGrant={uid:auth.uid,patientId:patient.id,active:true,mode:'create_episode',version:1};
const request={patientId:patient.id,side:'derecha',routeId:'rehab.tka.primaria',explicitConfirm:true};
const open={auth,staff,patient,createGrant,request,existingActive:{checked:true,id:null},uuid:()=> 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'};
const p=G.proposeEpisode(open);eq(p.ok,true);const subject=p.subject,episode=p.episode,grant=p.initialGrant;
eq(subject.patientId,patient.id);eq(subject.episodeId,'ep_aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa');
bad(G.proposeEpisode({...open,request:{...request,side:'bilateral'}}),'IDENTITY');
bad(G.proposeEpisode({...open,request:{...request,explicitConfirm:false}}),'IDENTITY');
bad(G.proposeEpisode({...open,request:{...request,motivoIndex:0}}),'IDENTITY');
bad(G.proposeEpisode({...open,existingActive:{checked:false,id:null}}),'ACTIVE_EXISTS_OR_UNCHECKED');
bad(G.proposeEpisode({...open,existingActive:{checked:true,id:subject.episodeId}}),'ACTIVE_EXISTS_OR_UNCHECKED');
bad(G.proposeEpisode({...open,createGrant:{...createGrant,uid:'UID_OTHER'}}),'ACCESS');
const release={authorized:true,routeId:subject.routeId,catalogSha:G.CATALOG_SHA,approvalId:'RATIFICATION_FIXTURE',version:1};
const x={auth,staff,patient,episode,grant,subject,release,action:'append'};
const accepted=G.resolveAccess(x);eq(accepted.ok,true);eq(accepted.actor.uid,auth.uid);eq(accepted.actor.staffVersion,4);
for(const patch of [
 {auth:{...auth,verified:false}},{auth:{...auth,uid:'UID_OTHER'}},{staff:{...staff,enabled:false}},{staff:{...staff,email:'else@fixture.invalid'}},{staff:{...staff,role:'admin'}},
 {patient:{...patient,deleted:true}},{patient:{...patient,exists:false}},{patient:{...patient,id:'SYN-PAT-2'}},
 {episode:{...episode,identity:{...subject,side:'izquierda'}}},{episode:{...episode,identity:{...subject,patientId:'SYN-PAT-2'}}},
 {grant:{...grant,active:false}},{grant:{...grant,mode:'reader'}},{grant:{...grant,episodeId:'ep_bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'}},{grant:{...grant,uid:'UID_OTHER'}},
 {staff:{...staff,role:'supervisor'},grant:null}
])bad(G.resolveAccess({...x,...patch}),'ACCESS');
bad(G.resolveAccess({...x,episode:{...episode,state:'archived'}}),'ARCHIVED');
eq(G.resolveAccess({...x,episode:{...episode,state:'archived'},action:'read',grant:{...grant,mode:'reader'}}).ok,true);
for(const r of [null,{...release,authorized:false},{...release,routeId:'rehab.tha.primaria'},{...release,catalogSha:'wrong'},{...release,approvalId:''}])bad(G.resolveAccess({...x,release:r}),'NOT_AUTHORIZED');
eq(G.resolveAccess({...x,action:'read',release:null}).ok,true);
for(const patch of [{side:'bilateral'},{episodeId:'0'},{episodeId:'motivosAnteriores-0'},{routeId:'constructor'},{name:'PHI'},{patientId:'x/y'}])bad(G.resolveAccess({...x,subject:{...subject,...patch}}),'IDENTITY');
eq(G.timelineKey(subject)===G.timelineKey({...subject,side:'izquierda'}),false);
eq(G.timelineKey(subject)===G.timelineKey({...subject,episodeId:'ep_bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'}),false);
eq(G.activeKey(subject)===G.activeKey({...subject,episodeId:'ep_bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'}),true);
eq(G.historicalStampOK(accepted.actor),true);
eq(G.historicalStampOK({...accepted.actor,uid:'UID_FORMER'}),true);
eq(G.historicalStampOK({...accepted.actor,grantVersion:0}),false);
console.log(JSON.stringify({checks,result:'PASS',mode:'pure contract, server-record fixtures only; not real ACL'},null,2));
