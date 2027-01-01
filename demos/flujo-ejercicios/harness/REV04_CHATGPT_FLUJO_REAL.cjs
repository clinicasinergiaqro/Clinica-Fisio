/* Pruebas independientes: funciones exactas de index.html, mocks aislados.
   Uso: node REV04_CHATGPT_FLUJO_REAL.cjs /ruta/index.html
   No se usa cámara, red, Storage, Gupshup ni pacientes reales.
   Si la arquitectura cambia: adaptar el arnés sin eliminar el contrato. */
const fs=require('node:fs');
const source=fs.readFileSync(process.argv[2]||'index.html','utf8');
const lines=source.split(/\r?\n/);
function fn(n){let i=lines.findIndex(x=>new RegExp('^(?:async )?function '+n+'\\(').test(x));if(i<0)throw Error(n);if(lines[i].trim().endsWith('}'))return lines[i];let j=i+1;while(j<lines.length&&lines[j]!=='}')j++;return lines.slice(i,j+1).join('\n')}
function run(names,setup,body){return new Function('return async function(){\n'+setup+'\n'+names.map(fn).join('\n')+'\n'+body+'\n}')()()}
let pass=0,fail=0;async function test(id,title,execute){try{let x=await execute();console.log((x.ok?'PASS ':'FAIL ')+id+' '+title+' | '+JSON.stringify(x));x.ok?pass++:fail++}catch(e){console.log('ERROR '+id+' '+e.stack);fail++}}
const subirSetup=`
let currentPatient={id:'A'},currentUser={role:'terapeuta',name:'T'},navigator={onLine:true},uploads=[],warnings=[],opened=0,journals=[];
const window={_dbRows:[],_dbMode:'existente'},document={getElementById:()=>null};
const showToast=(m,t)=>warnings.push({m,t}),todayFmt=()=>'fixture',_abrirDosisBloque=()=>opened++,_exReRenderFilas=()=>{};
let resolveJournal;const _exJournalPut=(r)=>{journals.push(r.pid);return new Promise(resolve=>{resolveJournal=resolve})},_dbSubirFila=r=>uploads.push(r.pid);
`;
(async()=>{
await test('R04-01','No despachar Storage antes del ACK de staging, ni ocultar fallo',()=>run(['_subirVariosEjercicios'],subirSetup,`
let p=_subirVariosEjercicios({target:{files:[{name:'a.mp4',type:'video/mp4',size:100}],value:''}});
await Promise.resolve();let before=uploads.length;if(resolveJournal)resolveJournal(false);await p;
return {ok:before===0 && warnings.some(x=>/error|warning/.test(x.t)),before,uploads:uploads.length,warnings};
`));
await test('R04-02','Botón Guardar y grabar siguiente funciona aun con único video subiendo',()=>run(['_dbGuardarTodos','_dbGuardarSubida'],`
let currentPatient={id:'A',ejercicios:[]},camera=0,warnings=[];
const window={_dbMode:'subida',_dbRows:[{pid:'A',nid:'a',estado:'subiendo',dCasa:'3×12'}]},document={getElementById:()=>null};
const showToast=(m,t)=>warnings.push(m),_exGrabarOtro=()=>camera++,_exAsegurarInputs=()=>{},_dbCerrar=()=>{},_exJournalPut=async()=>true;
`,`await _dbGuardarTodos();return {ok:camera===1,camera,warnings};`));
await test('R04-03','Captura iniciada en A no se atribuye a B al aceptar archivo después de cambio',()=>run(['_exAsegurarInputs','_subirVariosEjercicios'],subirSetup.replace("document={getElementById:()=>null}","document={nodes:{},getElementById(id){return this.nodes[id]||null},createElement(){return {style:{},setAttribute(){},addEventListener(evt,cb){this[evt]=cb},click(){if(this.onclick)this.onclick()}}},body:{appendChild(i){document.nodes[i.id]=i}}}"),`
_exAsegurarInputs();let cam=document.getElementById('ex-cam-inp');cam.click();
currentPatient={id:'B'};cam.change({target:{files:[{name:'A_original.mp4',type:'video/mp4',size:100}],value:''}});
await Promise.resolve();if(resolveJournal)resolveJournal(true);await Promise.resolve();
return {ok:!uploads.includes('B')&&!journals.includes('B'),uploads,journals};
`));
const waSetup=`
let fetches=0,posts=[],notice=[],resPrep;
const window={_waEnviando:false,_waPrep:new Promise(r=>{resPrep=r})};
let _waEnvioSt={pid:'A',msg:'fixture',sel:'c1',pendN:0,parcialOk:true,listosN:1};
let currentPatient={id:'A',name:'Paciente A',ejerciciosToken:'tok-old',ejercicios:[{id:'a',nombre:'Ej 1',dosis:'3×12',estado:'activo',media:{url:'mock'}}]};
const document={getElementById:()=>null},showToast=m=>notice.push(m),_waCerrarEnvio=()=>{},_intentarCopiar=()=>{},_waContactosLista=()=>[{id:'c1',e164:'TEST',label:'Fixture',valido:true}],_rutinaLink=t=>'mock/'+t,getFirebaseIdToken=async()=>'fixture',GUPSHUP_EXEC_URL='mock',_waFmtTel=t=>t,_waEscTxt=t=>t;
const fetch=async(u,o)=>{fetches++;posts.push(JSON.parse(o.body).link);return {json:async()=>({ok:true})}};
`;
await test('R04-04','Cambiar token o revisión durante preparación invalida el envío previo',()=>run(['_waEnviarSel','_waPac'],waSetup,`
let p=_waEnviarSel();currentPatient.ejerciciosToken='tok-new';currentPatient.ejercicios[0].dosis='4×10';resPrep({ok:true});await p;
return {ok:fetches===0,fetches,posts,notice};
`));
await test('R04-05','Cancelar no revive en journal al salir de la app ni al recuperar',()=>run(['_exCancelarFila','_exFlushTodo','_exRecuperar'],`
let currentPatient={id:'A'},enqueued=[],rec=new Map(),nid='a';
let r={pid:'A',nid,estado:'subiendo',file:{name:'a.mp4',type:'video/mp4'},dCasa:'3×12'};
const window={_dbRows:[r],_dbMode:'subida',_exCancel:{},_exCola:[]},document={getElementById:()=>null};
const _dbPintarEstadoFila=()=>{},_exJournalDel=(p,n)=>rec.delete(p+n),_exJournalPut=r=>rec.set(r.pid+r.nid,{meta:{...r},blob:r.file}),_exJournalPend=async()=>Array.from(rec.values()),_abrirDosisBloque=()=>{},_exEncolar=r=>enqueued.push(r.nid),showToast=()=>{};
_exJournalPut(r);
`,`_exCancelarFila(nid);_exFlushTodo();let after=rec.size;await _exRecuperar('A');return {ok:after===0&&enqueued.length===0,after,enqueued};`));
await test('R04-06','Recuperar dos veces no encola dos subidas del mismo opId',()=>run(['_exRecuperar','_exEncolar'],`
let currentPatient={id:'A'},started=0;const window={_dbRows:[],_exCancel:{},_exCola:[]};
const _exJournalPend=async()=>[{meta:{nid:'a',opId:'a',estado:'encolado',pid:'A'},blob:{name:'a.mp4',type:'video/mp4'}}];
const _abrirDosisBloque=()=>{},_exJournalPut=async()=>true,_dbPintarEstadoFila=()=>{},_exDrenar=()=>{},showToast=()=>{};
`,`await _exRecuperar('A');await _exRecuperar('A');return {ok:window._exCola.length===1,queue:window._exCola.map(r=>r.nid)};`));
await test('R04-07','Placeholder en campo de dosis estructurado no es una dosis válida',()=>run(['_ejDosisPendiente'],``,`
const e={estado:'activo',paraCasa:true,dosis:'',series:'Pendiente',repeticiones:'—'};
let pending=_ejDosisPendiente(e);return {ok:pending===true,pending};
`));
console.log('RESULTADO PASS='+pass+' FAIL='+fail);process.exitCode=fail?1:0;
})().catch(e=>{console.error(e);process.exitCode=2});
