'use strict';
// Real browser + actual context service memory harness; no emulator/production access.
const path=require('node:path'),fs=require('node:fs'),http=require('node:http'),{randomUUID}=require('node:crypto');
const core=process.env.P1_CORE_DIR||path.resolve(__dirname,'../p1-integracion');
const cat=require(path.join(core,'catalogo-p1.json')),M=require(path.join(core,'motor-p1')),T=require(path.join(core,'seguimiento-p1')),R=require(path.join(core,'registro-p1')),gate=require('./identity-gate');
const {createExplicit}=require('./servicio-contexto-p1');
const svc=createExplicit({cat,M,T,R,gate}),html=fs.readFileSync(path.join(__dirname,'integrado-contexto-view.html'));
const timelines=new Map(),actor=uid=>({uid,role:'fisioterapeuta',staffVersion:1,grantVersion:1}),approval={id:'SYN-APPROVAL',version:1};
const server=http.createServer(async(req,res)=>{
 const send=(s,b)=>{res.statusCode=s;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(b))};
 if(req.method==='GET'&&req.url==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html);return}
 let buf='';for await(const c of req)buf+=c;
 try{const body=JSON.parse(buf),uid=(req.headers.authorization||'').slice(7);if(req.url==='/lab/signin')return send(200,{ok:true,uid:body.uid,token:body.uid});if(!uid)return send(401,{ok:false});if(req.url==='/p1/episodes')return send(200,{ok:true,episodes:[...timelines.values()].map(e=>({subject:e.subject,state:'open'}))});if(req.url==='/p1/propose'){const s={...body.request,episodeId:'ep_'+randomUUID()};delete s.explicitConfirm;timelines.set(gate.timelineKey(s),{subject:s,rows:[]});return send(200,{ok:true,subject:s})}const subj=body.subject||body.command?.subject,e=timelines.get(gate.timelineKey(subj));if(!e)return send(403,{ok:false});if(req.url==='/p1/read'){const r=svc.readView(subj,e.rows,body.page);return send(r.ok?200:422,{ok:r.ok,view:r.result,actor:actor(uid),permissions:{write:true,archive:true},episodeState:'open'})}if(req.url==='/p1/append'){const out=svc.computeAppend(subj,e.rows,body.command,{actor:actor(uid),approval});if(out.entry)e.rows.push(out.entry);return send(out.result.ok?200:422,out.result)}return send(404,{ok:false})}catch(_){return send(503,{ok:false})}
});
server.listen(Number(process.env.P1_UI_TEST_PORT||19362),'127.0.0.1',()=>console.log('READY'));
