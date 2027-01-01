/* Auditoría independiente REV03 de index.html, funciones exactas extraídas; mocks aislados.
   Uso: node REV03_CHATGPT_REGRESIONES.cjs /ruta/index.html
   Contratos de seguridad/UX; no son mediciones de dispositivo/red real. */
const fs=require('node:fs');
const lines=fs.readFileSync(process.argv[2]||'index.html','utf8').split(/\r?\n/);
function fn(n){let i=lines.findIndex(x=>new RegExp('^(?:async )?function '+n+'\\(').test(x));if(i<0)throw Error(n);if(lines[i].trim().endsWith('}'))return lines[i];let j=i+1;while(j<lines.length&&lines[j]!=='}')j++;if(j===lines.length)throw Error('incomplete '+n);return lines.slice(i,j+1).join('\n')}
function run(names,setup,body){return new Function('return async function(){\n'+setup+'\n'+names.map(fn).join('\n')+'\n'+body+'\n}')()()}
let pass=0,fail=0;
async function test(id,title,exec){try{let x=await exec();console.log((x.ok?'PASS ':'FAIL ')+id+' '+title+' | '+JSON.stringify(x));x.ok?pass++:fail++}catch(e){console.log('ERROR '+id+' '+e.stack);fail++}}
const row=(pid,nid)=>({pid,nid,opId:nid,estado:'ok',nombre:nid,dCasa:'3×12',destino:'casa',media:{url:'mock/'+nid,type:'video/mp4',fbPath:'mock/'+nid}});
const guardarSetup=`
let currentPatient={id:'A',ejercicios:[]},patientsDB=[currentPatient], events=[];
const window={_dbRows:[]},document={getElementById:()=>null},todayFmt=()=>'fixture',showToast=()=>{},_dbLiberarBlobs=()=>events.push('liberar'),_dbCerrarTrasGuardar=()=>{},_exJournalPut=()=>{},_exJournalDel=(p,n)=>events.push('delete:'+p+':'+n);
const saveDB=async()=>{events.push('save');return {ok:false}};
`;
(async()=>{
await test('R03-01','Storage retorna URL/path: ejercicio conserva MIME de video',()=>run(['_exSubirUna'],`
const window={_exCancel:{},_exActivas:1};const _dbPintarEstadoFila=()=>{},_exJournalPut=()=>{},_exDrenar=()=>{};
const subirMediaEjercicioAStorage=async()=>({url:'mock/clip',fbPath:'mock/path'});
`,`const r={pid:'A',nid:'e1',file:{name:'clip.mp4',type:'video/mp4',size:1000}};await _exSubirUna(r);return {ok:typeof r.media?.type==='string'&&r.media.type.startsWith('video'),media:r.media};`));
await test('R03-02','No eliminar journal antes de ACK durable fallido',()=>run(['_dbGuardarSubida','_ejDosisPendiente'],guardarSetup,`
window._dbRows=[${JSON.stringify(row('A','a'))}];await _dbGuardarSubida();return {ok:!events.some(x=>x.startsWith('delete')),events};`));
await test('R03-03','Guardado debe validar dueño de CADA fila, no solo primera',()=>run(['_dbGuardarSubida','_ejDosisPendiente'],guardarSetup,`
window._dbRows=[${JSON.stringify(row('A','a'))},${JSON.stringify(row('B','b'))}];await _dbGuardarSubida();const ids=currentPatient.ejercicios.map(x=>x.id);return {ok:!ids.includes('b'),ids};`));
await test('R03-04','APPEND no mezcla filas de pacientes con overlay previo abierto',()=>run(['_subirVariosEjercicios'],`
const currentPatient={id:'B'},currentUser={role:'terapeuta',name:'T'},navigator={onLine:true},window={_dbMode:'subida',_dbRows:[{pid:'A',nid:'a'}]},document={getElementById:()=>({})};const _exReRenderFilas=()=>{},_exJournalPut=()=>{},_dbSubirFila=()=>{},_abrirDosisBloque=()=>{},showToast=()=>{},todayFmt=()=>'fixture';
`,`await _subirVariosEjercicios({target:{value:'',files:[{name:'b.mp4',type:'video/mp4',size:100}]}});let owners=window._dbRows.map(x=>x.pid);return {ok:new Set(owners).size<2,owners};`));
await test('R03-05','Recuperación tardía no abre filas de A en contexto B',()=>run(['_exRecuperar'],`
let currentPatient={id:'A'},opened=0,res;const window={_dbRows:[]},_exJournalPend=()=>new Promise(r=>res=r),_abrirDosisBloque=()=>opened++,_exEncolar=()=>{},showToast=()=>{};
`,`let p=_exRecuperar('A');currentPatient={id:'B'};res([{meta:{nid:'a',estado:'ok',media:{url:'mock'}}}]);await p;return {ok:opened===0&&window._dbRows.every(r=>r.pid==='B'),opened,owners:window._dbRows.map(x=>x.pid)};`));
await test('R03-06','Finalizar parcial confirmado abre envío de lista guardada, conserva pendientes',()=>run(['_exFinalizarYEnviar','_dbCerrarTrasGuardar'],`
let currentPatient={id:'A'},opened=0;const window={_dbMode:'subida',_dbRows:[{pid:'A',estado:'ok',media:{url:'mock'}},{pid:'A',estado:'subiendo'}]};const confirm=()=>true,_abrirDosisBloque=()=>{window._dbMode='subida'},_dbCerrar=()=>{},goBack=()=>{},renderEjercicios=()=>{},_abrirSelectorEnvioEjercicios=()=>opened++,_dbGuardarSubida=()=>_dbCerrarTrasGuardar(window._dbRows.filter(r=>r.estado!=='ok'));const setTimeout=f=>f();
`,`_exFinalizarYEnviar();return {ok:opened===1&&window._dbRows.length===1,opened,pending:window._dbRows.length};`));
await test('R03-07','Cancelar subida no inicia tres intentos nuevos',()=>run(['subirMediaEjercicioAStorage'],`
let puts=0,cancels=0;const document={getElementById:()=>null},currentPatient={id:'A'};
const setTimeout=(f,ms)=>{if(ms===1200)queueMicrotask(f);return 1},clearTimeout=()=>{};
const fbStorage={ref:()=>({put:()=>{puts++;return {cancel:()=>cancels++,on:(ev,progress)=>progress({bytesTransferred:1,totalBytes:100})}}})};
`,`try{await subirMediaEjercicioAStorage({name:'clip.mp4',type:'video/mp4'},{pid:'A',shouldCancel:()=>true})}catch(e){}return {ok:puts<=1,puts,cancels};`));
await test('R03-08','Journal expone resultado de transacción, no fire-and-forget',()=>run(['_exJournalPut'],`
let writes=0;const _exSesion=()=> 's',_exKey=(p,n)=>p+n,idbSet=async()=>{writes++;return false};
`,`let r=_exJournalPut({pid:'A',nid:'a',file:{name:'x.mp4',type:'video/mp4'}});return {ok:!!r&&typeof r.then==='function',writes,returned:String(r)};`));
await test('R03-09','Repetir opId/nid no duplica ejercicio materializado',()=>run(['_dbGuardarSubida','_ejDosisPendiente'],guardarSetup,`
const r=${JSON.stringify(row('A','a'))};window._dbRows=[r];await _dbGuardarSubida();window._dbRows=[r];await _dbGuardarSubida();const count=currentPatient.ejercicios.filter(x=>x.id==='a').length;return {ok:count===1,count};`));
console.log('RESULTADO PASS='+pass+' FAIL='+fail);process.exitCode=fail?1:0;
})().catch(e=>{console.error(e);process.exitCode=2});
