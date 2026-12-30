'use strict';
const A=require('node:assert/strict'),{spawn}=require('node:child_process'),path=require('node:path'),http=require('node:http');
const port=19361;const server=spawn(process.execPath,[path.join(__dirname,'lab-server.js')],{env:{...process.env,P1_LAB_PORT:String(port)},stdio:['ignore','pipe','inherit']});let n=0;
function req(method,path,headers={},body=''){return new Promise((resolve,reject)=>{const r=http.request({hostname:'127.0.0.1',port,method,path,headers},res=>{res.resume();res.on('end',()=>resolve(res.statusCode))});r.on('error',reject);r.end(body)})}
const eq=(a,b)=>{A.equal(a,b);n++};
(async()=>{try{await Promise.race([new Promise((resolve,reject)=>{server.stdout.on('data',x=>{if(String(x).includes('lab-server on'))resolve()});server.once('exit',()=>reject(Error('exit')))}),new Promise((_,reject)=>setTimeout(()=>reject(Error('timeout')),3000).unref())]);eq(await req('GET','/'),200);eq(await req('GET','/',{Host:'evil.invalid'}),403);
for(const origin of ['null','https://evil.invalid','http://localhost:'+port])eq(await req('POST','/lab/signin',{'Content-Type':'application/json',Origin:origin},'{}'),403);
eq(await req('POST','/p1/read',{'Content-Type':'application/json','Sec-Fetch-Site':'cross-site'},'{}'),403);
eq(await req('POST','/lab/signin',{'Content-Type':'text/plain'},'{}'),415);
eq(await req('POST','/lab/signin',{'Content-Type':'application/json',Origin:'http://127.0.0.1:'+port},'{"uid":"INVALID"}'),400);
console.log(JSON.stringify({checks:n,result:'PASS',mode:'real loopback HTTP; no Auth/Firestore connection'},null,2));
}finally{server.kill()}})().catch(e=>{console.error(e);process.exitCode=1});
