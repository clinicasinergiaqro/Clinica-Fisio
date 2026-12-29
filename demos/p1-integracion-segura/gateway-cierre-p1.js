'use strict';
// Loopback-only candidate gateway. No generic filesystem or Admin API exposure.
const {realpathSync}=require('node:fs'),path=require('node:path');
const LOCAL_FILES=new Set(['index.html','manifest.webmanifest','sinergia_v2.css','sinergia_v2.js','sinergia_fidelidad.css','sinergia_fidelidad.js','protocolos.json','exploracion.html','exploracion_clinica.json','medidor-biomecanico.js','sw.js','rutina.html']);
function boundary(req,host='127.0.0.1',port=8362){
 const h=req.headers||{},expected=host+':'+port,origin=h.origin;
 if(h.host!==expected||(origin!==undefined&&origin!=='http://'+expected)||h['sec-fetch-site']==='cross-site')return {ok:false,status:403,code:'LOCAL_ONLY'};
 if(req.method==='POST'&&h['content-type']!=='application/json')return {ok:false,status:415,code:'CONTENT'};
 return {ok:true};
}
function publicPath(root,url,allow=LOCAL_FILES){
 let s;try{s=decodeURIComponent(String(url).split('?')[0])}catch(_){return null}
 if(s==='/')s='/index.html';
 if(!/^\/[A-Za-z0-9_-]+\.[A-Za-z0-9]+$/.test(s)||!allow.has(s.slice(1)))return null;
 try{const base=realpathSync(root),p=realpathSync(path.join(base,s.slice(1)));return path.dirname(p)===base?p:null}catch(_){return null}
}
module.exports={boundary,publicPath,LOCAL_FILES};
