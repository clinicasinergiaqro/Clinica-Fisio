'use strict';
// Servidor de MISMO ORIGEN para la vista de laboratorio. Sirve lab-view.html y hace de proxy
// servidor→servidor hacia el backend del servicio (127.0.0.1:8271) y el Auth Emulator (127.0.0.1:9199).
// Así el navegador habla SOLO con este origen (sin CORS) y el backend conserva su chequeo de origin/host.
// No usa Admin SDK ni credenciales. Solo loopback. No se despliega.
const {createServer}=require('node:http');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const HOST='127.0.0.1', PORT=Number(process.env.P1_LAB_PORT||8361);
const BACKEND='http://127.0.0.1:8271', AUTH='http://127.0.0.1:9199';
const LAB_PW=process.env.P1_LAB_PW||'demo-lab-p1-9Q2x';
const UIDS=new Set(['p1-demo-fisio-a','p1-demo-fisio-b','p1-demo-lector','p1-demo-otro-ext']);
const HTML=readFileSync(path.join(__dirname,'lab-view.html'));

function body(req,limit=16384){return new Promise((resolve,reject)=>{let n=0,c=[];req.on('data',d=>{n+=d.length;if(n>limit){req.destroy();reject(Error('BIG'));}else c.push(d);});req.on('end',()=>resolve(Buffer.concat(c).toString('utf8')));req.on('error',reject);});}

createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 // CSP estricta: nada externo; mismo origen; sin inline-eval. Loopback únicamente.
 res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
 const send=(s,b,t='application/json; charset=utf-8')=>{res.statusCode=s;res.setHeader('Content-Type',t);res.end(b);};
 // Reject cross-origin requests at the browser-facing boundary, before proxying.
 const expected=HOST+':'+PORT, origin=req.headers.origin;
 if(req.headers.host!==expected||(origin&&origin!=='http://'+expected)||req.headers['sec-fetch-site']==='cross-site')return send(403,JSON.stringify({ok:false,code:'LOCAL_ONLY'}));
 if(req.method==='POST'&&req.headers['content-type']!=='application/json')return send(415,JSON.stringify({ok:false,code:'CONTENT'}));
 try{
  if(req.method==='GET'&&(req.url==='/'||req.url==='/lab-view.html'))return send(200,HTML,'text/html; charset=utf-8');
  if(req.method==='POST'&&req.url==='/lab/signin'){
   const {uid}=JSON.parse(await body(req));
   if(!UIDS.has(uid))return send(400,JSON.stringify({ok:false,code:'UID'}));
   const email=uid+'@fixture.invalid';
   const r=await fetch(AUTH+'/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo-only',
     {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email,password:LAB_PW,returnSecureToken:true})});
   if(r.status!==200)return send(502,JSON.stringify({ok:false,code:'AUTH_EMULATOR'}));
   const d=await r.json();
   return send(200,JSON.stringify({ok:true,token:d.idToken,uid}));
  }
  if(req.method==='POST'&&(req.url==='/p1/read'||req.url==='/p1/append')){
   const auth=req.headers.authorization||'';
   const payload=await body(req);
   // Proxy servidor→servidor: Host=127.0.0.1:8271 y SIN Origin del navegador → el backend acepta.
   const r=await fetch(BACKEND+req.url,{method:'POST',headers:{'content-type':'application/json',...(auth?{authorization:auth}:{})},body:payload});
   const text=await r.text();
   return send(r.status,text);
  }
  return send(404,JSON.stringify({ok:false,code:'NOT_FOUND'}));
 }catch(e){ return send(502,JSON.stringify({ok:false,code:'PROXY'})); }
}).listen(PORT,HOST,()=>console.log('lab-server on http://'+HOST+':'+PORT));
