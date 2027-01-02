// Independent candidate tests (no browser, no patient data, no Firebase).
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
const no=()=>{},win={};
const cx={window:win,document:{getElementById:()=>null,querySelector:()=>null,addEventListener:no,head:{appendChild:no},body:{appendChild:no}},navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:no,cancelAnimationFrame:no};
vm.createContext(cx);
// Test-only exposure; no production exports are added.
vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.rev01={hallazgos:_gonioHallazgos,host:_v4ComprobarRegistro};})();'),cx);
const A=win.rev01,T=win.__BIO_TEST,G=win.__BIO_GONIO;
const reference=JSON.parse(fs.readFileSync(path.join(__dirname,'EVIDENCIAS','A_export_mediciones.json'))).measurements[0];
let pass=0,fail=0;
const chk=(name,fn)=>{try{fn();pass++;console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name, e.message)}};
const rec=()=>structuredClone(reference);
const valid=(r)=>A.host(r).ok;
const m=(o={})=>({key:'rod_flex',grupo:'Rodilla',mov:'Flexión',lado:'der',grado:90,lim:120,ref:135,normTxt:'0–135°',estadoAnatomico:'revisada-fisio',traza:{extremoRango:'confirmado'},...o});
const s=(med)=>({tipo:'goniometria',calidad:{algoVersion:'misma'},medidas:[med]});
function comparable(a,b){return T.cmpTablaHTML(s(a),s(b))}
chk('host acepta control fixture',()=>assert.equal(valid(rec()),true));
chk('host rechaza protocolo arbitrario',()=>{const r=rec();r.selection.protocol='protocolo-inexistente';assert.equal(valid(r),false)});
chk('host rechaza protocolo muñeca en codo',()=>{const r=rec();r.selection.protocol='proxy-3mcp-manual';assert.equal(valid(r),false)});
chk('host rechaza segmentos de 1px',()=>{const r=rec();r.calculation.pointsPx={A:{x:10,y:10},B:{x:11,y:10},C:{x:11,y:11}};r.calculation.degreeRaw=90;r.calculation.degreeDisplay=90;assert.equal(valid(r),false)});
chk('host rechaza segmento distal corto',()=>{const r=rec();r.calculation.pointsPx={A:{x:10,y:10},B:{x:300,y:10},C:{x:300,y:11}};r.calculation.degreeRaw=90;r.calculation.degreeDisplay=90;assert.equal(valid(r),false)});
chk('host acepta protocolo muñeca correcto y ejes válidos',()=>{const r=rec();r.selection.movement='wrist-flexion';r.selection.protocol='lateral-5mcp-manual';assert.equal(valid(r),true)});
chk('protocolo distinto bloquea delta',()=>{const a=m({key:'mun_flex',grupo:'Muñeca',grado:40,traza:{protocolo:'proxy-3mcp',extremoRango:'confirmado'}}), b=m({key:'mun_flex',grupo:'Muñeca',grado:60,traza:{protocolo:'lateral-5mcp',extremoRango:'confirmado'}});const h=comparable(a,b);assert.match(h,/No directamente comparables/);assert.doesNotMatch(h,/cmp-up/)});
chk('posición sin tope vs máximo bloquea delta',()=>{const h=comparable(m({grado:50,traza:{extremoRango:'sin confirmar'}}),m({grado:90}));assert.match(h,/No directamente comparables/);assert.doesNotMatch(h,/cmp-up/)});
chk('pendiente de revisión bloquea delta',()=>{const h=comparable(m({grado:50,estadoAnatomico:'requiere-revision'}),m());assert.match(h,/No directamente comparables/)});
chk('fuente foto vs video bloquea delta',()=>{const h=comparable(m({grado:50,traza:{fuente:'foto',extremoRango:'confirmado'}}),m({traza:{fuente:'video',extremoRango:'confirmado'}}));assert.match(h,/No directamente comparables/)});
chk('control compatible no recibe bloqueo',()=>assert.doesNotMatch(comparable(m({grado:90}),m({grado:100})),/No directamente comparables/));
chk('170° no se interpreta como limitada',()=>{const h=A.hallazgos([m({grado:170,traza:{fueraTecho:true,extremoRango:'confirmado'}})]).join();assert.match(h,/revisar geometría/);assert.doesNotMatch(h,/limitada/)});
chk('extensión estática no declara déficit',()=>{const h=G._gonioFmtGrado(m({defic:true,grupo:'Codo',mov:'Extensión',key:'cod_ext',grado:20,lim:5,traza:{extremoRango:'sin confirmar'}}));assert.match(h,/posición mostrada/);assert.doesNotMatch(h,/déficit/)});
chk('extensión máxima registrada conserva déficit',()=>assert.match(G._gonioFmtGrado(m({defic:true,grado:20,lim:5})),/déficit/));
console.log('REV01:',pass,'PASS,',fail,'FAIL');process.exitCode=fail?1:0;
