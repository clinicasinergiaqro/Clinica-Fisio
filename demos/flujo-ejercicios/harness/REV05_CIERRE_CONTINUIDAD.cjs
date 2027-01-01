/* Cierre de contratos ya acordados R04-01/03/06; mocks aislados, no producción.
   Uso: node REV05_CIERRE_CONTINUIDAD.cjs index.html */
const fs=require('node:fs'),lines=fs.readFileSync(process.argv[2]||'index.html','utf8').split(/\r?\n/);
function fn(n){let i=lines.findIndex(x=>new RegExp('^(?:async )?function '+n+'\\(').test(x));if(i<0)throw Error(n);if(lines[i].trim().endsWith('}'))return lines[i];let j=i+1;while(j<lines.length&&lines[j]!=='}')j++;return lines.slice(i,j+1).join('\n')}
function run(names,setup,body){return new Function('return async function(){\n'+setup+'\n'+names.map(fn).join('\n')+'\n'+body+'\n}')()()}
let pass=0,fail=0;async function test(id,title,exec){try{let x=await exec();console.log((x.ok?'PASS ':'FAIL ')+id+' '+title+' | '+JSON.stringify(x));x.ok?pass++:fail++}catch(e){console.log('ERROR '+id+' '+e.message);fail++}}
const capturaSetup=`
let currentPatient={id:'B'},currentUser={role:'terapeuta',name:'T'},navigator={onLine:true},uploads=[],warnings=[],opened=[];
const window={_dbRows:[],_dbMode:'existente'},document={getElementById:()=>null};
const showToast=(m,t)=>warnings.push({m,t}),todayFmt=()=>'fixture',_abrirDosisBloque=()=>opened.push({active:currentPatient.id,owners:window._dbRows.map(r=>r.pid)}),_exReRenderFilas=()=>{},_dbPintarEstadoFila=()=>{};
const _dbSubirFila=r=>uploads.push(r.pid);
`;
(async()=>{
await test('C01','IDB indisponible (idbSet undefined) no se acepta como durable',()=>run(['_subirVariosEjercicios'],capturaSetup+'const _exJournalPut=async()=>undefined;',`
await _subirVariosEjercicios({target:{files:[{name:'a.mp4',type:'video/mp4',size:100}],value:''}});
return {ok:uploads.length===0&&warnings.some(x=>x.t==='error'),uploads,warnings};
`));
await test('C02','Reintentar un fallo de journal no despacha sin un nuevo ACK real',()=>run(['_dbReintentarFila','_dbSubirFila','_exEncolar'],`
let warnings=[],drained=0;const window={_dbRows:[{pid:'A',nid:'a',_journalFail:true,estado:'error'}],_exCola:[],_exCancel:{}};
const _exJournalPut=async()=>false,_dbPintarEstadoFila=()=>{},_exDrenar=()=>drained++,showToast=(m,t)=>warnings.push({m,t});
`,`await _dbReintentarFila('a');await Promise.resolve();return {ok:drained===0&&window._exCola.length===0,drained,queue:window._exCola.map(r=>r.nid),warnings};`));
await test('C03','Si captura A vuelve mientras B activo, no abre editor de A sobre B',()=>run(['_subirVariosEjercicios'],capturaSetup+'window._exCapturaPid="A"; const _exJournalPut=async()=>true;',`
await _subirVariosEjercicios({target:{files:[{name:'A_original.mp4',type:'video/mp4',size:100}],value:''}});
return {ok:opened.every(x=>x.owners.every(p=>p===x.active)),opened,uploads};
`));
await test('C04','Recuperación en vuelo se conecta a tarea original y recibe su resultado',()=>run(['_exSubirUna','_exRecuperar','_exEncolar'],`
let currentPatient={id:'A'},resolveUp;
const original={pid:'A',nid:'a',opId:'a',estado:'encolado',file:{name:'A.mp4',type:'video/mp4',size:100}};
const window={_dbRows:[original],_exCola:[],_exCancel:{},_exActivas:1};
const rec={meta:{pid:'A',nid:'a',opId:'a',estado:'encolado',nombre:'A'},blob:original.file};
const _exJournalPend=async()=>[rec],_abrirDosisBloque=()=>{},_dbPintarEstadoFila=()=>{},_exDrenar=()=>{},showToast=()=>{},_exJournalPut=async()=>true;
const subirMediaEjercicioAStorage=()=>new Promise(r=>resolveUp=r);
`,`let inflight=_exSubirUna(original);await _exRecuperar('A');resolveUp({url:'mock/video',fbPath:'mock/path'});await inflight;return {ok:window._dbRows[0]?.estado==='ok'&&window._dbRows[0]?.media?.url==='mock/video',visible:window._dbRows[0]?.estado,original:original.estado,visibleUrl:window._dbRows[0]?.media?.url||null};`));
console.log('RESULTADO PASS='+pass+' FAIL='+fail);process.exitCode=fail?1:0;
})().catch(e=>{console.error(e);process.exitCode=2});
