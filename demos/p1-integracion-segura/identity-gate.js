'use strict';
// CANDIDATO DE CONTRATO, SIN RED NI DATOS REALES. The arguments below MUST come from
// server-verified Auth and trusted reads in the SAME transaction as the write.
// Never expose this function as an endpoint or treat browser payloads as trusted records.
const {createHash,randomUUID}=require('node:crypto');
const S='sinergia-p1.episode.1';
const CATALOG_SHA='7dd76bb18a1f30c0dac4b381596547771b860f3cc410ef9ebde458df37767520';
const routes=new Set(['rehab.tka.primaria','rehab.tha.primaria','rehab.lca.menisco.reparacion','rehab.menisco.meniscectomia','rehab.menisco.reparacion','rehab.gtps.conservador']);
const sideOK=s=>s==='derecha'||s==='izquierda';
const opaque=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,160}$/.test(s);
const epOK=s=>typeof s==='string'&&/^ep_[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(s);
const exact=(o,keys)=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const version=x=>Number.isSafeInteger(x)&&x>0;
const norm=s=>typeof s==='string'?s.trim().toLowerCase():'';
const fail=code=>({ok:false,code});
const identityKeys=['patientId','episodeId','side','routeId'];
const validSubject=s=>exact(s,identityKeys)&&opaque(s.patientId)&&epOK(s.episodeId)&&sideOK(s.side)&&routes.has(s.routeId);
const keys=s=>[S,s.patientId,s.episodeId,s.side,s.routeId];
function timelineKey(s){if(!validSubject(s))throw Error('IDENTITY');return createHash('sha256').update(JSON.stringify(keys(s))).digest('hex');}
function activeKey(s){if(!opaque(s?.patientId)||!sideOK(s.side)||!routes.has(s.routeId))throw Error('IDENTITY');return createHash('sha256').update(JSON.stringify([S,s.patientId,s.side,s.routeId])).digest('hex');}
function actorOK(auth,staff){
 return !!auth&&auth.verified===true&&opaque(auth.uid)&&!!norm(auth.email)&&staff?.uid===auth.uid&&staff.enabled===true&&norm(staff.email)===norm(auth.email)&&['supervisor','fisioterapeuta'].includes(staff.role)&&version(staff.version);
}
const patientOK=(p,id)=>p?.id===id&&p.exists===true&&p.deleted===false;
function grantOK(g,auth,subject,write){
 return g?.uid===auth.uid&&g.patientId===subject.patientId&&g.episodeId===subject.episodeId&&g.active===true&&version(g.version)&&(g.mode==='writer'||(!write&&g.mode==='reader'));
}
function resolveAccess({auth,staff,patient,episode,grant,subject,action,release}={}){
 if(!validSubject(subject)||!['read','append'].includes(action))return fail('IDENTITY');
 if(!actorOK(auth,staff))return fail('ACCESS');
 if(!patientOK(patient,subject.patientId))return fail('ACCESS');
 if(episode?.schema!==S||!validSubject(episode.identity)||timelineKey(episode.identity)!==timelineKey(subject)||!['open','archived'].includes(episode.state)||!version(episode.version))return fail('ACCESS');
 const write=action==='append';
 if(!grantOK(grant,auth,subject,write))return fail('ACCESS');
 if(write&&episode.state!=='open')return fail('ARCHIVED');
 // Clinical content and authorization of deployment are separate from staff ACL.
 // No phase actions if approval of this precise route/catalog is absent or withdrawn.
 if(write&&(release?.authorized!==true||release.routeId!==subject.routeId||release.catalogSha!==CATALOG_SHA||!opaque(release.approvalId)||!version(release.version)))return fail('NOT_AUTHORIZED');
 return {ok:true,timelineKey:timelineKey(subject),actor:{uid:auth.uid,role:staff.role,staffVersion:staff.version,grantVersion:grant.version},approvalId:write?release.approvalId:null};
}
function proposeEpisode({auth,staff,patient,createGrant,request,existingActive,uuid=randomUUID}={}){
 if(!exact(request,['patientId','side','routeId','explicitConfirm'])||!opaque(request.patientId)||!sideOK(request.side)||!routes.has(request.routeId)||request.explicitConfirm!==true)return fail('IDENTITY');
 if(!actorOK(auth,staff)||!patientOK(patient,request.patientId)||createGrant?.uid!==auth.uid||createGrant.patientId!==request.patientId||createGrant.active!==true||createGrant.mode!=='create_episode'||!version(createGrant.version))return fail('ACCESS');
 // Caller must hold/read active key in transaction. Never decide from missing/unloaded data.
 if(!exact(existingActive,['checked','id'])||existingActive.checked!==true||existingActive.id!==null)return fail('ACTIVE_EXISTS_OR_UNCHECKED');
 const subject={patientId:request.patientId,episodeId:'ep_'+uuid(),side:request.side,routeId:request.routeId};
 if(!validSubject(subject))return fail('IDENTITY');
 return {ok:true,subject,activeKey:activeKey(subject),episode:{schema:S,identity:subject,state:'open',version:1,createdBy:auth.uid},initialGrant:{uid:auth.uid,patientId:subject.patientId,episodeId:subject.episodeId,active:true,mode:'writer',version:1}};
}
// Former clinicians' audit events are not erased or rejected solely because access was later revoked.
// This validates stamp shape only; trusted immutable storage + canonical replay verify integrity.
function historicalStampOK(stamp){return exact(stamp,['uid','role','staffVersion','grantVersion'])&&opaque(stamp.uid)&&['supervisor','fisioterapeuta'].includes(stamp.role)&&version(stamp.staffVersion)&&version(stamp.grantVersion);}
module.exports={resolveAccess,proposeEpisode,timelineKey,activeKey,historicalStampOK,S,CATALOG_SHA};
