"""Arma el CANDIDATO DE CIERRE NAVEGABLE (owner-only Artifact), AUTOCONTENIDO.
Corre el MOTOR REAL en el navegador: identity-gate + servicio-contexto (contexto explícito) +
motor/seguimiento/registro CONGELADOS, con una tienda EN MEMORIA que espeja los handlers de
emulador-contexto-p1.js (ACL, autoridad = actor+aprobación de fase, routeApproval). El visor del
Artifact no alcanza el emulador: la persistencia/ACL REALES se validan contra Auth+Firestore
Emulator (34 §3 + 97 REV.04 + 189 REV.03). Datos 100% sintéticos; un solo HTML; sin red; sin PHI.
Reusa la MISMA vista integrado-contexto-view.html (transporte fetch → override en memoria)."""
import re
from pathlib import Path
D=Path(__file__).resolve().parent
CORE=D.parent/"p1-integracion"
read=lambda p:Path(p).read_text(encoding="utf-8")
cat=read(CORE/"catalogo-p1.json")
motor=read(CORE/"motor-p1.js"); segu=read(CORE/"seguimiento-p1.js"); regi=read(CORE/"registro-p1.js")
idg=read(D/"identity-gate.js"); ctx=read(D/"contexto-explicito-p1.js"); svc=read(D/"servicio-contexto-p1.js")
view=read(D/"integrado-contexto-view.html")
head_css=re.search(r"<style>(.*?)</style>", view, re.S).group(1)
body=re.search(r"<body>(.*)</body>", view, re.S).group(1)

# SHIM de REV.04 (sha256 síncrono + randomUUID + isDeepStrictEqual + require); añade './contexto-explicito-p1'.
SHIM = read(D/"build_artifact.py")
SHIM = re.search(r'SHIM = r"""(.*?)"""', SHIM, re.S).group(1)
SHIM = SHIM.replace(
 "if(name==='./identity-gate')return MODS['identity-gate'];",
 "if(name==='./identity-gate')return MODS['identity-gate'];\n if(name==='./contexto-explicito-p1')return MODS['contexto-explicito-p1'];")

BACKEND = r"""
// ── Backend EN MEMORIA (réplica navegable del cierre). Espeja emulador-contexto-p1.js con el motor real. ──
(function(){
 var gate=window.__P1_req('./identity-gate');
 var M=window.P1Motor,T=window.P1Seguimiento,R=window.P1Registro;
 var createExplicit=window.__P1_req('servicio-contexto-p1').createExplicit;
 var CAT=window.__P1_CAT;
 var svc=createExplicit({cat:CAT,M:M,T:T,R:R,gate:gate});
 var _crypto=window.__P1_req('node:crypto');
 var h=function(s){return _crypto.createHash('sha256').update(JSON.stringify(s)).digest('hex');};
 var staff={},patients={},episodes={},actives={},grants={},createGrants={},approvals={},ledger={};
 var USERS=[
  {uid:'p1c-fisio-a',email:'p1c-fisio-a@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1},
  {uid:'p1c-fisio-b',email:'p1c-fisio-b@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1},
  {uid:'p1c-super', email:'p1c-super@fixture.invalid', role:'supervisor',    enabled:true,version:1},
  {uid:'p1c-lector',email:'p1c-lector@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1}
 ];
 var PATS=[{id:'p-demo-0001',deleted:false},{id:'mig_pac_demo0001',deleted:false},{id:'p-demo-carrera',deleted:false},{id:'p-demo-borrado',deleted:true}];
 function gid(u,p,e){return h(['g',u,p,e]);} function cg(u,p){return h(['cg',u,p]);}
 USERS.forEach(function(u){staff[u.uid]={uid:u.uid,email:u.email,enabled:u.enabled,role:u.role,version:u.version};});
 PATS.forEach(function(p){patients[h(['p',p.id])]={id:p.id,exists:true,deleted:p.deleted};});
 // create grants SÓLO fisio-a y fisio-b (supervisor SIN grant por defecto)
 ['p1c-fisio-a','p1c-fisio-b'].forEach(function(u){PATS.forEach(function(p){createGrants[cg(u,p.id)]={uid:u,patientId:p.id,active:true,mode:'create_episode',version:1};});});
 // aprobaciones de fase por ruta (todas EXCEPTO gtps = no ratificada)
 CAT.routes.forEach(function(r){
  if(r.id==='rehab.gtps.conservador')return;
  approvals[h(['a',r.id])]={authorized:true,scope:'fase_seguimiento',routeId:r.id,catalogSha:gate.CATALOG_SHA,approvalId:'FIXTURE_'+r.id.replace(/\./g,'_'),version:1,reviewerUid:'FIXTURE_REVIEWER',reviewedAt:'2026-12-29T12:00:00Z',phases:r.phases.map(function(p){return {phaseId:p.id,decision:'aprobada',sourceSha:p.source.sha256,criteriaSha:p.advance.sha256,restrictionsSha:p.restrictions.sha256};})};
 });
 function readP(id){return patients[h(['p',id])]||null;}
 function readApproval(routeId){return approvals[h(['a',routeId])]||null;}
 function authOf(tok){var u=USERS.filter(function(x){return x.uid===tok;})[0];return u?{uid:u.uid,email:u.email,verified:true}:null;}
 function readLedger(tlk){return ledger[tlk]||{entries:[]};}
 var LOCAL=async function(path,token,body){
  await new Promise(function(r){setTimeout(r,70);});
  if(path==='/lab/signin'){var u=USERS.filter(function(x){return x.uid===body.uid;})[0];if(!u)return {status:400,body:{ok:false,code:'UID'}};return {status:200,body:{ok:true,token:u.uid,uid:u.uid,role:u.uid==='p1c-super'?'supervisor':(u.uid==='p1c-lector'?'lector':'fisioterapeuta')}};}
  var a=authOf(token); if(!a)return {status:401,body:{ok:false,code:'AUTH'}};
  try{
   if(path==='/p1/episodes'){
    var st=staff[a.uid]; if(!st||!st.enabled||st.role!=='fisioterapeuta'&&st.role!=='supervisor')return {status:403,body:{ok:false,code:'ACCESS'}};
    var out=[];Object.keys(grants).forEach(function(k){var g=grants[k];if(g.uid!==a.uid||!g.active||!g.side||!g.routeId||!g.episodeId)return;var subj={patientId:g.patientId,episodeId:g.episodeId,side:g.side,routeId:g.routeId};var tlk;try{tlk=gate.timelineKey(subj);}catch(e){return;}var ep=episodes[tlk];if(!ep)return;var acl=svc.access({auth:a,staff:st,patient:readP(subj.patientId),episode:ep,grant:g,subject:subj,action:'read'});if(acl.ok)out.push({subject:subj,state:ep.state,mode:g.mode});});
    return {status:200,body:{ok:true,episodes:out}};
   }
   if(path==='/p1/propose'){
    var req=body.request,ak=null;try{ak=gate.activeKey(req);}catch(e){}
    var pr=svc.propose({auth:a,staff:staff[a.uid]||null,patient:req&&readP(req.patientId),createGrant:createGrants[cg(a.uid,req&&req.patientId)]||null,request:req,existingActive:{checked:true,id:(ak&&actives[ak])?actives[ak].id:null}});
    if(!pr.ok)return {status:pr.code==='IDENTITY'?400:pr.code==='ACTIVE_EXISTS_OR_UNCHECKED'?409:403,body:pr};
    var tlk=gate.timelineKey(pr.subject);episodes[tlk]=pr.episode;actives[pr.activeKey]={id:pr.subject.episodeId};grants[gid(a.uid,pr.subject.patientId,pr.subject.episodeId)]=Object.assign({},pr.initialGrant,{side:pr.subject.side,routeId:pr.subject.routeId});ledger[tlk]=ledger[tlk]||{entries:[]};
    return {status:200,body:{ok:true,subject:pr.subject,episode:pr.episode}};
   }
   var subject=path==='/p1/append'?(body.command&&body.command.subject):body.subject;
   var tlk;try{tlk=gate.timelineKey(subject);}catch(e){return {status:400,body:{ok:false,code:'KEY'}};}
   var st2=staff[a.uid]||null,pt=readP(subject.patientId),ep=episodes[tlk]||null,gr=grants[gid(a.uid,subject.patientId,subject.episodeId)]||null,rel=readApproval(subject.routeId);
   if(path==='/p1/read'){
    var acl=svc.access({auth:a,staff:st2,patient:pt,episode:ep,grant:gr,subject:subject,action:'read'});
    if(!acl.ok)return {status:acl.code==='IDENTITY'?400:403,body:acl};
    var write=svc.routeApproval(subject.routeId,rel)&&svc.access({auth:a,staff:st2,patient:pt,episode:ep,grant:gr,subject:subject,action:'append',release:rel}).ok;
    var rv=svc.readView(subject,readLedger(tlk).entries,body.page||null);
    return {status:rv.ok?200:422,body:rv.ok?{ok:true,view:rv.result,actor:acl.actor,episodeState:ep.state,permissions:{write:!!write,archive:gr.mode==='writer'&&ep.state==='open'}}:rv};
   }
   if(path==='/p1/append'){
    var acl2=svc.access({auth:a,staff:st2,patient:pt,episode:ep,grant:gr,subject:subject,action:'append',release:rel});
    if(!acl2.ok)return {status:acl2.code==='IDENTITY'?400:acl2.code==='NOT_AUTHORIZED'?403:acl2.code==='ARCHIVED'?409:403,body:acl2};
    if(!svc.routeApproval(subject.routeId,rel))return {status:403,body:{ok:false,code:'NOT_AUTHORIZED'}};
    var L=readLedger(tlk);var r=svc.computeAppend(subject,L.entries,body.command,{actor:acl2.actor,approval:{id:acl2.approvalId,version:rel.version}});
    if(!r.result.ok)return {status:['CONFLICT','DUPLICATE_CONFLICT'].indexOf(r.result.code)>=0?409:422,body:r.result};
    if(r.entry){L.entries=L.entries.concat([r.entry]);ledger[tlk]=L;}
    return {status:200,body:r.result};
   }
   if(path==='/p1/archive'){
    if(body.confirm!==true||typeof body.note!=='string'||body.note.trim().length<8)return {status:400,body:{ok:false,code:'CONFIRM_REQUIRED'}};
    var acl3=svc.access({auth:a,staff:st2,patient:pt,episode:ep,grant:gr,subject:subject,action:'read'});
    if(!acl3.ok)return {status:acl3.code==='IDENTITY'?400:403,body:acl3};
    if(!gr||gr.mode!=='writer')return {status:403,body:{ok:false,code:'ACCESS'}};
    if(ep.state!=='open')return {status:409,body:{ok:false,code:'ARCHIVED'}};
    var v=svc.readView(subject,readLedger(tlk).entries,{after:0,limit:1});
    if(v.ok&&v.result.current&&v.result.current.status==='BLOQUEADO')return {status:409,body:{ok:false,code:'BLOCKED_ARCHIVE_REVIEW'}};
    ep.state='archived';var ak2=null;try{ak2=gate.activeKey(subject);}catch(e){}if(ak2)actives[ak2]={id:null};
    return {status:200,body:{ok:true,subject:subject,state:'archived'}};
   }
   return {status:404,body:{ok:false,code:'NOT_FOUND'}};
  }catch(e){return {status:503,body:{ok:false,code:'UNAVAILABLE',error:String(e&&e.message)}};}
 };
 // Override de fetch SÓLO para las rutas del laboratorio; el resto queda bloqueado (sin red).
 var realFetch=window.fetch?window.fetch.bind(window):null;
 window.fetch=async function(url,opts){
  opts=opts||{};var p=String(url).replace(/^https?:\/\/[^/]+/,'');
  if(p==='/lab/signin'||/^\/p1\//.test(p)){
   var hd=opts.headers||{},token=String(hd.Authorization||hd.authorization||'').replace(/^Bearer /,'');
   var bodyObj={};try{bodyObj=JSON.parse(opts.body||'{}');}catch(e){}
   var o=await LOCAL(p,token,bodyObj);
   return {ok:o.status>=200&&o.status<300,status:o.status,json:async function(){return o.body;},text:async function(){return JSON.stringify(o.body);}};
  }
  return {ok:false,status:0,json:async function(){return {ok:false,code:'OFFLINE'};}};  // réplica sin red
 };
})();
"""

html = (
 "<!doctype html><html lang=\"es\"><head><meta charset=\"utf-8\">"
 "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">"
 "<meta name=\"referrer\" content=\"no-referrer\">"
 "<title>Seguimiento de rehabilitación P-1 · cierre (réplica navegable)</title>"
 "<style>"+head_css+"\n.replica{background:#fffbeb;border:1px solid #fcd34d;color:#92400e;border-radius:10px;padding:9px 12px;font-size:12.5px;margin:0 0 10px}"
 "@media(prefers-color-scheme:dark){.replica{background:#3a2d12;border-color:#7a5c1e;color:#f0d79a}}</style>"
 "</head><body>"
 "<div class=\"replica\">🧪 <b>Réplica navegable del cierre</b> — corre el <b>motor real</b> (identity-gate + servicio de contexto explícito + motor congelado) con tienda <b>en memoria</b>. "
 "La persistencia y los permisos reales se validan contra el <b>emulador</b> (34 ACL §3 + 97 + 189). Perfiles: Fisioterapeuta A/B (escriben), Supervisor (sin grant), Lector. Datos 100% sintéticos; "
 "registra contexto y evidencia explícitos; <b>no prescribe ni publica dosis</b>; no guarda en la nube.</div>"
 + body +
 "<script>\n"+SHIM+"\n</script>\n"
 "<script>\n"+motor+"\n</script>\n"
 "<script>\n"+segu+"\n</script>\n"
 "<script>\n"+regi+"\n</script>\n"
 "<script>window.__P1_CAT="+cat.strip()+";</script>\n"
 "<script>window.__P1_def('identity-gate',function(module,exports,require){\n"+idg+"\n});</script>\n"
 "<script>window.__P1_def('contexto-explicito-p1',function(module,exports,require){\n"+ctx+"\n});</script>\n"
 "<script>window.__P1_def('servicio-contexto-p1',function(module,exports,require){\n"+svc+"\n});</script>\n"
 "<script>\n"+BACKEND+"\n</script>\n"
 "</body></html>"
)
OUT=D/"artifact"/"index.html"; OUT.parent.mkdir(exist_ok=True)
OUT.write_text(html,encoding="utf-8")
print("wrote",OUT,len(html),"bytes")
