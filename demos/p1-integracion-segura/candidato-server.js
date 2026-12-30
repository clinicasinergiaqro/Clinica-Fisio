'use strict';
// SERVIDOR DEL CANDIDATO INTEGRADO — SOLO LABORATORIO (sandbox + emulador). No se despliega.
// Un mismo origen sirve: la app real (index.html, copia servida sin modificar el repo), la vista
// persistente /seguimiento, y hace de proxy a /lab/signin + /p1/* hacia el backend integrado
// (en-proceso, :8272, respaldado por Firestore+Auth Emulator). El candidato se arma inyectando
// un script SOLO-LABORATORIO desde el navegador (driver), sin tocar index.html del repositorio.
const {readFileSync,existsSync,statSync}=require('node:fs');
const path=require('node:path');
const {createServer}=require('node:http');
const emu=require('./emulador-integrado');
const setup=require('./lab-setup-integrado');
const ROOT=path.resolve(__dirname,'../..');            // repo root (sirve index.html real)
const AUTH='http://127.0.0.1:9199';
const BACKEND='http://127.0.0.1:'+emu.PORT;             // 8272
const HOST='127.0.0.1',PORT=8362;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.webmanifest':'application/manifest+json','.map':'application/json'};
function safePath(url){
 var p=decodeURIComponent((url.split('?')[0]||'/'));
 if(p==='/')p='/index.html';
 if(p==='/seguimiento'||p==='/seguimiento.html')return path.join(__dirname,'integrado-view.html');
 if(p==='/integrado-view.html')return path.join(__dirname,'integrado-view.html');
 var abs=path.normalize(path.join(ROOT,p));
 if(abs!==ROOT&&!abs.startsWith(ROOT+path.sep))return null;  // no path traversal
 return abs;
}
async function body(req){let n=0,c=[];for await(const ch of req){n+=ch.length;if(n>65536){req.destroy();throw Error('BIG');}c.push(ch);}return Buffer.concat(c).toString('utf8');}
async function proxyBackend(req,res,payload){
 const r=await fetch(BACKEND+req.url,{method:'POST',headers:{'content-type':'application/json',...(req.headers.authorization?{authorization:req.headers.authorization}:{})},body:payload});
 const t=await r.text();res.statusCode=r.status;res.setHeader('Content-Type','application/json; charset=utf-8');res.end(t);
}
function start(){
 // Backend integrado en-proceso (mismo que el test real). Requiere env del emulador.
 const back=emu.build();
 emu.makeHttp(back.api,async t=>await back.auth.verifyIdToken(t,true)).listen(emu.PORT,'127.0.0.1');
 return setup.seed({auth:back.auth,db:back.db}).then(()=>{
  const srv=createServer(async(req,res)=>{
   res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
   try{
    if(req.method==='POST'&&req.url==='/lab/signin'){
     const {uid}=JSON.parse(await body(req));
     const u=setup.USERS.find(x=>x.uid===uid); if(!u){res.statusCode=400;res.end(JSON.stringify({ok:false,code:'UID'}));return;}
     const r=await fetch(AUTH+'/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo-only',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:u.email,password:setup.LAB_PW,returnSecureToken:true})});
     const j=await r.json(); if(!j.idToken){res.statusCode=401;res.end(JSON.stringify({ok:false,code:'AUTH'}));return;}
     res.statusCode=200;res.setHeader('Content-Type','application/json; charset=utf-8');res.end(JSON.stringify({ok:true,token:j.idToken,role:u.role==='supervisor'?'supervisor':(uid==='p1i-lector'?'lector':'fisioterapeuta')}));return;
    }
    if(req.method==='POST'&&/^\/p1\/(propose|read|append|archive|episodes)$/.test(req.url)){return proxyBackend(req,res,await body(req));}
    if(req.method!=='GET'){res.statusCode=404;res.end('{"code":"NOT_FOUND"}');return;}
    const abs=safePath(req.url);
    if(!abs||!existsSync(abs)||!statSync(abs).isFile()){res.statusCode=404;res.setHeader('Content-Type','text/plain');res.end('not found');return;}
    res.statusCode=200;res.setHeader('Content-Type',MIME[path.extname(abs).toLowerCase()]||'application/octet-stream');res.end(readFileSync(abs));
   }catch(e){res.statusCode=500;res.end('{"code":"SRV"}');}
  });
  return new Promise(r=>srv.listen(PORT,HOST,()=>{console.log('candidato-server on http://'+HOST+':'+PORT);r({srv,back});}));
 });
}
if(require.main===module)start();
module.exports={start,PORT,HOST};
