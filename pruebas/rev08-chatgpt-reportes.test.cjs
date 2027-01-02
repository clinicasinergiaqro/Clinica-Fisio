// Contrato aditivo REV08. No cambia ni sustituye una suite anterior.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const src=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){}});
const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true};
vm.createContext(cx);
vm.runInContext(src.replace(/\}\)\(\);\s*$/, 'window.audit={BIO_construirPDF_gonio,BIO_construirPDF_comparativo,BIO_pdfResumen,_rptImgDe,_rptImgBox,setLoader:f=>{_gonioImgsParaPdf=f;}};})();'),cx);
const A=cx.window.audit; assert.ok(A);
const params=[],events=[],saves=[];
function PDF(opts){params.push(opts);const doc={internal:{pageSize:{getWidth:()=>595.28,getHeight:()=>841.89}},n:1,pg:1,size:10,
setFontSize(s){this.size=s},getTextWidth(s){return String(s).length*this.size*.48},
splitTextToSize(v,w){let lines=[];for(const row of String(v).split('\n')){let s='';for(const word of row.split(' ')){const n=(s+' '+word).trim();if(s&&this.getTextWidth(n)>w){lines.push(s);s=word}else s=n}lines.push(s)}return lines},
addPage(){this.pg=++this.n},getNumberOfPages(){return this.n},setPage(n){this.pg=n},
setFillColor(...v){this.fill=v},rect(...v){events.push({k:'rect',p:this.pg,v,fill:this.fill})},roundedRect(...v){events.push({k:'rect',p:this.pg,v,fill:this.fill})},
text(t,x,y){events.push({k:'text',p:this.pg,t:String(t),x,y})},addImage(...v){events.push({k:'img',p:this.pg,v})},
save(name){saves.push(name)},getFontList(){return {SinergiaInter:['normal','bold']}}
};return new Proxy(doc,{get(o,k){return k in o?o[k]:(()=>{})}})}
const a={key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:110,estadoAnatomico:'revisada-fisio',traza:{fuente:'foto',tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true}};
const b={...a,grado:128,traza:{...a.traza,tipoRom:'pasivo'}},r={...a,key:'rod_flex',grupo:'Rodilla',lado:'izq',grado:95,estadoAnatomico:'requiere-revision',traza:{...a.traza,fuente:'video'}};
const im={key:'cod_flex_der_activo',ok:true,dataUrl:'data:image/jpeg;base64,YQ==',w:1200,h:900,grado:110};
const s={id:'S',tipo:'goniometria',fecha:'2026-12-28',medidas:[a,b,r],observaciones:'Datos ficticios.'},p={id:'X',name:'Paciente de demostración',biomecanica:[s]};
const check=(name,fn)=>{fn();console.log('PASS '+name)};
(async()=>{
check('clave exacta activo/pasivo; no cruza ni vincula ambiguas',()=>{
assert.strictEqual(A._rptImgDe(a,[im],s.medidas),im);
assert.strictEqual(A._rptImgDe(b,[im],s.medidas),null);
assert.strictEqual(A._rptImgDe(a,[im,im],s.medidas),null);
assert.strictEqual(A._rptImgDe(a,[{...im,grado:82}],s.medidas),null);
});
check('V4: clave persistida sin tipo solo cuando es una medición inequívoca',()=>{
const v={...a,traza:{...a.traza,fuente:'v4'}},i={...im,key:'cod_flex_der'};
assert.strictEqual(A._rptImgDe(v,[i],[v]),i);
assert.strictEqual(A._rptImgDe(v,[i],[v,b]),null);
assert.strictEqual(A._rptImgDe(a,[i],[a]),null);
});
check('A4, cabecera exacta del 43, foto real protagonista y tres tarjetas',()=>{
const d=A.BIO_construirPDF_gonio(s,p,PDF,[im],{resumen:true});
assert.equal(params.at(-1).format,'a4');assert.equal(params.at(-1).unit,'pt');
assert.ok(events.some(e=>e.k==='rect'&&e.v[0]===0&&e.v[1]===0&&e.v[3]===90&&e.fill.join(',')==='23,52,81'));
assert.ok(events.some(e=>e.k==='rect'&&e.v[0]===0&&e.v[1]===90&&e.v[3]===3&&e.fill.join(',')==='196,163,79'));
for(const n of ['110°','128°','95°','Evidencia principal','Observaciones clínicas'])assert.ok(events.some(e=>e.t===n),n);
assert.ok(events.some(e=>e.k==='img'&&e.v[0]===im.dataUrl&&e.v[4]>280&&Math.abs(e.v[5]/e.v[4]-.75)<.001));
assert.equal(d.n,1);
});
check('proporción contain: retrato y paisaje no recortados',()=>{
for(const [ar,w,h] of [[16/9,290,218],[9/16,290,218],[.75,290,218]]){const q=A._rptImgBox(ar,w,h);assert.ok(q.dw<=w+.001&&q.dh<=h+.001);assert.ok(Math.abs(q.dh/q.dw-ar)<.001)}
});
cx.currentPatient=p;cx.window.jsPDF=PDF;
A.setLoader(async()=>[im]);events.length=0;
await A.BIO_pdfResumen('S');
assert.equal(saves.length,1);assert.ok(events.some(e=>e.k==='img'&&e.v[0]===im.dataUrl));
console.log('PASS botón real PDF resumen recupera y exporta evidencia');
let go;A.setLoader(()=>new Promise(r=>{go=r}));
const pending=A.BIO_pdfResumen('S');cx.currentPatient={id:'B',biomecanica:[]};go([im]);await pending;assert.equal(saves.length,1);
console.log('PASS cambio de expediente durante recuperación no exporta');
console.log('REV08: 6 PASS / 0 FAIL');
})().catch(e=>{console.error(e);process.exitCode=1});
