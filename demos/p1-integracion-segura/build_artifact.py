"""Arma el CANDIDATO INTEGRADO NAVEGABLE (owner-only Artifact), AUTOCONTENIDO.
Corre el MOTOR REAL en el navegador: identity-gate + servicio-integrado + motor/seguimiento/
registro CONGELADOS, con una tienda EN MEMORIA (el visor del Artifact no alcanza el emulador).
La persistencia/permisos REALES se validan contra el emulador (97 + 22 checks). Datos 100%
sintéticos. Un solo HTML; sin red; sin PHI. Reusa la misma vista integrado-view.html (transporte
window.__P1_LOCAL)."""
import re, json
from pathlib import Path
D=Path(__file__).resolve().parent
CORE=D.parent/"p1-integracion"
read=lambda p:Path(p).read_text(encoding="utf-8")
cat=read(CORE/"catalogo-p1.json")
motor=read(CORE/"motor-p1.js"); segu=read(CORE/"seguimiento-p1.js"); regi=read(CORE/"registro-p1.js")
idg=read(D/"identity-gate.js"); svc=read(D/"servicio-integrado.js")
view=read(D/"integrado-view.html")
# Cuerpo de la vista: tomamos TODO lo de <body> (markup + estilos + script) para inyectarlo.
head_css=re.search(r"<style>(.*?)</style>", view, re.S).group(1)
body=re.search(r"<body>(.*)</body>", view, re.S).group(1)

SHIM = r"""
// ── Shims de navegador para el motor real (sha256 síncrono, randomUUID, isDeepStrictEqual) ──
(function(){
function rrot(n,x){return (x>>>n)|(x<<(32-n));}
function sha256hex(ascii){
 var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
 var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
 // UTF-8 encode
 var bytes=[]; for(var i=0;i<ascii.length;i++){var c=ascii.charCodeAt(i);
  if(c<128)bytes.push(c);else if(c<2048){bytes.push(192|(c>>6),128|(c&63));}
  else if(c<55296||c>=57344){bytes.push(224|(c>>12),128|((c>>6)&63),128|(c&63));}
  else{i++;var c2=ascii.charCodeAt(i);var u=65536+(((c&1023)<<10)|(c2&1023));bytes.push(240|(u>>18),128|((u>>12)&63),128|((u>>6)&63),128|(u&63));}}
 var l=bytes.length,bl=l*8; bytes.push(0x80); while(bytes.length%64!=56)bytes.push(0);
 for(var j=7;j>=0;j--)bytes.push((bl/Math.pow(2,j*8))&0xff);
 var w=new Int32Array(64);
 for(var o=0;o<bytes.length;o+=64){
  for(var t=0;t<16;t++)w[t]=(bytes[o+t*4]<<24)|(bytes[o+t*4+1]<<16)|(bytes[o+t*4+2]<<8)|(bytes[o+t*4+3]);
  for(t=16;t<64;t++){var s0=rrot(7,w[t-15])^rrot(18,w[t-15])^(w[t-15]>>>3);var s1=rrot(17,w[t-2])^rrot(19,w[t-2])^(w[t-2]>>>10);w[t]=(w[t-16]+s0+w[t-7]+s1)|0;}
  var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
  for(t=0;t<64;t++){var S1=rrot(6,e)^rrot(11,e)^rrot(25,e);var ch=(e&f)^(~e&g);var t1=(h+S1+ch+K[t]+w[t])|0;var S0=rrot(2,a)^rrot(13,a)^rrot(22,a);var mj=(a&b)^(a&c)^(b&c);var t2=(S0+mj)|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;}
  H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+c)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0;
 }
 var out=''; for(var k=0;k<8;k++){out+=('00000000'+(H[k]>>>0).toString(16)).slice(-8);} return out;
}
function createHash(){var buf='';return {update:function(s){buf+=s;return this;},digest:function(){return sha256hex(buf);}};}
function isDeepStrictEqual(a,b){return JSON.stringify(stable(a))===JSON.stringify(stable(b));}
function stable(x){if(Array.isArray(x))return x.map(stable);if(x&&typeof x==='object'){var o={};Object.keys(x).sort().forEach(function(k){o[k]=stable(x[k]);});return o;}return x;}
var UUID=function(){return (crypto&&crypto.randomUUID)?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==='x'?r:(r&0x3|0x8)).toString(16);});};
var MODS={};
function req(name){
 if(name==='node:crypto')return {createHash:createHash,randomUUID:UUID};
 if(name==='node:util')return {isDeepStrictEqual:isDeepStrictEqual};
 if(name==='./identity-gate')return MODS['identity-gate'];
 return MODS[name]||{};
}
window.__P1_def=function(name,fn){var m={exports:{}};fn(m,m.exports,req);MODS[name]=m.exports;return m.exports;};
window.__P1_req=req;
})();
"""

BACKEND = r"""
// ── Backend EN MEMORIA (réplica navegable). Espeja los handlers del emulador con el motor real. ──
(function(){
 var gate=window.__P1_req('./identity-gate');
 var M=window.P1Motor,T=window.P1Seguimiento,R=window.P1Registro;
 var createIntegrated=window.__P1_req('servicio-integrado').createIntegrated;
 var CAT=window.__P1_CAT;
 var svc=createIntegrated({cat:CAT,M:M,T:T,R:R,gate:gate});
 var _crypto=window.__P1_req('node:crypto');
 var h=function(s){return _crypto.createHash('sha256').update(JSON.stringify(s)).digest('hex');};  // igual que el emulador; consistente seed↔request
 // Tiendas en memoria
 var staff={},patients={},episodes={},actives={},grants={},createGrants={},approvals={},ledger={};
 var USERS=[
  {uid:'p1i-fisio-a',email:'p1i-fisio-a@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1,ui:'Fisioterapeuta A'},
  {uid:'p1i-fisio-b',email:'p1i-fisio-b@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1,ui:'Fisioterapeuta B'},
  {uid:'p1i-super', email:'p1i-super@fixture.invalid', role:'supervisor',    enabled:true,version:1,ui:'Supervisor'},
  {uid:'p1i-lector',email:'p1i-lector@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1,ui:'Lector'}
 ];
 var PATS=[{id:'p-demo-0001',exists:true,deleted:false},{id:'mig_pac_demo0001',exists:true,deleted:false},{id:'p-demo-carrera',exists:true,deleted:false}];
 var APPROVED=['rehab.tka.primaria','rehab.tha.primaria','rehab.lca.menisco.reparacion','rehab.menisco.meniscectomia','rehab.menisco.reparacion'];
 function gid(u,p,e){return h(['g',u,p,e]);} function cg(u,p){return h(['cg',u,p]);}
 USERS.forEach(function(u){staff[u.uid]={uid:u.uid,email:u.email,enabled:u.enabled,role:u.role,version:u.version};});
 PATS.forEach(function(p){patients[p.id]={id:p.id,exists:p.exists,deleted:p.deleted};});
 ['p1i-fisio-a','p1i-fisio-b','p1i-super'].forEach(function(u){PATS.forEach(function(p){createGrants[cg(u,p.id)]={uid:u,patientId:p.id,active:true,mode:'create_episode',version:1};});});
 APPROVED.forEach(function(r){approvals[r]={authorized:true,routeId:r,catalogSha:gate.CATALOG_SHA,approvalId:'APPR-'+r.replace(/\./g,'-').toUpperCase(),version:1};});
 // Episodio precargado compartido (fisio-a) con lector como solo-lectura, para demostrar permisos.
 (function(){
  var subj={patientId:'p-demo-0001',side:'derecha',routeId:'rehab.tka.primaria'};
  var pr=svc.propose({auth:{uid:'p1i-fisio-a',email:'p1i-fisio-a@fixture.invalid',verified:true},staff:staff['p1i-fisio-a'],patient:patients['p-demo-0001'],createGrant:createGrants[cg('p1i-fisio-a','p-demo-0001')],request:{patientId:subj.patientId,side:subj.side,routeId:subj.routeId,explicitConfirm:true},existingActive:{checked:true,id:null}});
  if(pr.ok){var tlk=gate.timelineKey(pr.subject);episodes[tlk]=pr.episode;actives[pr.activeKey]={id:pr.subject.episodeId};grants[gid('p1i-fisio-a',pr.subject.patientId,pr.subject.episodeId)]=Object.assign({},pr.initialGrant,{side:pr.subject.side,routeId:pr.subject.routeId});ledger[tlk]={rev:0,entries:[]};
   // lector: grant de SOLO LECTURA sobre ese episodio
   grants[gid('p1i-lector',pr.subject.patientId,pr.subject.episodeId)]={uid:'p1i-lector',patientId:pr.subject.patientId,episodeId:pr.subject.episodeId,active:true,mode:'reader',version:1,side:pr.subject.side,routeId:pr.subject.routeId};
   window.__P1_SEED_SUBJECT=pr.subject;
  }
 })();
 function auth(tok){var u=USERS.filter(function(x){return x.uid===tok;})[0];return u?{uid:u.uid,email:u.email,verified:true}:null;}
 function readLedger(tlk){return ledger[tlk]||{rev:0,entries:[]};}
 window.__P1_sha=function(s){var m=window.__P1_req('node:crypto');return m.createHash('sha256').update(JSON.stringify(s)).digest('hex');};
 window.__P1_LOCAL=async function(path,token,bodyObj){
  await new Promise(function(r){setTimeout(r,90);}); // latencia simulada leve
  if(path==='/lab/signin'){var u=USERS.filter(function(x){return x.uid===bodyObj.uid;})[0];if(!u)return {status:400,body:{ok:false}};return {status:200,body:{ok:true,token:u.uid,role:u.uid==='p1i-super'?'supervisor':(u.uid==='p1i-lector'?'lector':'fisioterapeuta')}};}
  var a=auth(token); if(!a)return {status:401,body:{ok:false,code:'AUTH'}};
  try{
   if(path==='/p1/episodes'){
    var st=staff[a.uid]; if(!st||!st.enabled)return {status:403,body:{ok:false,code:'ACCESS'}};
    var out=[]; Object.keys(grants).forEach(function(k){var g=grants[k];if(g.uid===a.uid&&g.active&&g.side&&g.routeId){var subj={patientId:g.patientId,episodeId:g.episodeId,side:g.side,routeId:g.routeId};var tlk;try{tlk=gate.timelineKey(subj);}catch(e){return;}var ep=episodes[tlk];if(ep)out.push({subject:subj,state:ep.state,mode:g.mode});}});
    return {status:200,body:{ok:true,episodes:out}};
   }
   if(path==='/p1/propose'){
    var req=bodyObj.request; var ak=null;try{ak=gate.activeKey(req);}catch(e){}
    var pr=svc.propose({auth:a,staff:staff[a.uid]||null,patient:req&&patients[req.patientId]||null,createGrant:createGrants[cg(a.uid,req&&req.patientId)]||null,request:req,existingActive:{checked:true,id:(ak&&actives[ak])?actives[ak].id:null}});
    if(!pr.ok)return {status:pr.code==='IDENTITY'?400:pr.code==='ACTIVE_EXISTS_OR_UNCHECKED'?409:403,body:pr};
    var tlk=gate.timelineKey(pr.subject);episodes[tlk]=pr.episode;actives[pr.activeKey]={id:pr.subject.episodeId};grants[gid(a.uid,pr.subject.patientId,pr.subject.episodeId)]=Object.assign({},pr.initialGrant,{side:pr.subject.side,routeId:pr.subject.routeId});ledger[tlk]=ledger[tlk]||{rev:0,entries:[]};
    return {status:200,body:{ok:true,subject:pr.subject,episode:pr.episode}};
   }
   var subject=path==='/p1/append'?(bodyObj.command&&bodyObj.command.subject):bodyObj.subject;
   var tlk;try{tlk=gate.timelineKey(subject);}catch(e){return {status:400,body:{ok:false,code:'KEY'}};}
   var st2=staff[a.uid]||null,pt=patients[subject.patientId]||null,ep=episodes[tlk]||null,gr=grants[gid(a.uid,subject.patientId,subject.episodeId)]||null;
   if(path==='/p1/read'){
    var acl=svc.access({auth:a,staff:st2,patient:pt,episode:ep,grant:gr,subject:subject,action:'read'});
    if(!acl.ok)return {status:acl.code==='IDENTITY'?400:403,body:acl};
    var rv=svc.readView(subject,readLedger(tlk).entries,bodyObj.page||null);
    return {status:rv.ok?200:422,body:rv.ok?{ok:true,view:rv.result,actor:acl.actor}:rv};
   }
   if(path==='/p1/append'){
    var rel=approvals[subject.routeId]||null;
    var acl2=svc.access({auth:a,staff:st2,patient:pt,episode:ep,grant:gr,subject:subject,action:'append',release:rel});
    if(!acl2.ok)return {status:acl2.code==='IDENTITY'?400:acl2.code==='NOT_AUTHORIZED'?403:acl2.code==='ARCHIVED'?409:403,body:acl2};
    var L=readLedger(tlk);var r=svc.computeAppend(subject,L.entries,bodyObj.command,Object.assign({},acl2.actor));
    if(!r.result.ok)return {status:['CONFLICT','DUPLICATE_CONFLICT'].indexOf(r.result.code)>=0?409:422,body:r.result};
    if(r.entry){L.entries=L.entries.concat([r.entry]);L.rev=L.entries.length;ledger[tlk]=L;}
    return {status:200,body:r.result};
   }
   if(path==='/p1/archive'){
    var acl3=svc.access({auth:a,staff:st2,patient:pt,episode:ep,grant:gr,subject:subject,action:'read'});
    if(!acl3.ok)return {status:acl3.code==='IDENTITY'?400:403,body:acl3};
    if(!gr||gr.mode!=='writer')return {status:403,body:{ok:false,code:'ACCESS'}};
    if(ep.state!=='open')return {status:409,body:{ok:false,code:'ARCHIVED'}};
    ep.state='archived';var ak2=null;try{ak2=gate.activeKey(subject);}catch(e){}if(ak2)actives[ak2]={id:null};
    return {status:200,body:{ok:true,subject:subject,state:'archived'}};
   }
   return {status:404,body:{ok:false,code:'NOT_FOUND'}};
  }catch(e){return {status:503,body:{ok:false,code:'UNAVAILABLE',error:String(e&&e.message)}};}
 };
})();
"""

html = (
 "<!doctype html><html lang=\"es\"><head><meta charset=\"utf-8\">"
 "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">"
 "<meta name=\"referrer\" content=\"no-referrer\">"
 "<title>Seguimiento de rehabilitación P-1 · candidato integrado (réplica navegable)</title>"
 "<style>"+head_css+"\n.replica{background:#fffbeb;border:1px solid #fcd34d;color:#92400e;border-radius:10px;padding:9px 12px;font-size:12.5px;margin:0 0 10px}</style>"
 "</head><body>"
 "<div class=\"replica\">🧪 <b>Réplica navegable</b> — corre el <b>motor real</b> (identity-gate + servicio-integrado + motor congelado) con tienda <b>en memoria</b> en tu navegador. "
 "La persistencia y los permisos reales se validan contra el emulador (97 + 22 verificaciones). Datos 100% sintéticos; no es expediente real, no guarda en la nube, no prescribe.</div>"
 + body +
 "<script>\n"+SHIM+"\n</script>\n"
 "<script>\n"+motor+"\n</script>\n"
 "<script>\n"+segu+"\n</script>\n"
 "<script>\n"+regi+"\n</script>\n"
 "<script>window.__P1_CAT="+cat.strip()+";</script>\n"
 "<script>window.__P1_def('identity-gate',function(module,exports,require){\n"+idg+"\n});</script>\n"
 "<script>window.__P1_def('servicio-integrado',function(module,exports,require){\n"+svc+"\n});</script>\n"
 "<script>\n"+BACKEND+"\n</script>\n"
 "</body></html>"
)
OUT=D/"artifact"/"index.html"; OUT.parent.mkdir(exist_ok=True)
OUT.write_text(html,encoding="utf-8")
print("wrote",OUT,len(html),"bytes")
