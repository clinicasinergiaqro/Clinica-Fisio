/*
 * SINERGIA · Auditoría ChatGPT REV01 → REV02.
 * Ejecutar: node REV02_CHATGPT_REGRESIONES.cjs /ruta/Clinica-Fisio/index.html
 * Extrae las funciones reales por firma; mocks de DOM y servicios, sin producción.
 * Los 8 casos FAIL del candidato REV01 reproducen defectos; no son pruebas físicas.
 * Si se sustituye arquitectura/nombres, adaptar solamente el adaptador y demostrar los
 * mismos comportamientos con E2E real. No relajar el contrato.
 */
const fs = require('node:fs');
const lines = fs.readFileSync(process.argv[2] || 'index.html', 'utf8').split(/\r?\n/);
function fn(n) {
  const i=lines.findIndex(x=>new RegExp('^(?:async )?function '+n+'\\(').test(x));
  if(i<0)throw Error('Función no encontrada: '+n);
  if(lines[i].trim().endsWith('}'))return lines[i];
  let j=i+1;while(j<lines.length&&lines[j]!=='}')j++;
  if(j===lines.length)throw Error('No se extrajo '+n);
  return lines.slice(i,j+1).join('\n');
}
const common=['_ejEnRutina','_ejDosisPendiente','_ejPublicable','_ejServerPub','_firmaRutinaCasa','_ejEliminado'].map(fn).join('\n');
function sandbox(setup, names, body) {
  return new Function('return async function(){\n'+setup+'\n'+common+'\n'+names.map(fn).join('\n')+'\n'+body+'\n}')()();
}
let pass=0, fail=0;
function check(c,msg){console.log((c?'PASS ':'FAIL ')+msg);c?pass++:fail++}
(async()=>{
  const m=await sandbox(`
let currentPatient={id:"A",name:"Paciente Test",ejerciciosToken:"tok",ejerciciosLinkActivo:true,ejercicios:[{id:"e1",nombre:"Ej 1",dosis:"3×12",estado:"activo",media:{url:"mock"},indicaciones:"NUEVA"},{id:"e2",nombre:"Ej 2",dosis:"",estado:"borrador",pendienteDosis:true,paraCasa:true,media:{url:"mock2"}}]};
let modal=0, saves=0, _waEnvioSt=null;const window={};const showToast=()=>{};const _rutinaLink=()=>"#mock",generateToken=()=>'',_waDefaultId=()=>'',_waAbrirModal=()=>modal++; const _validarLinkEjercicios=async()=>({ok:true,ejercicios:[{nombre:"Ej 1",dosis:"3×12",media:{url:"mock"},indicaciones:"VIEJA"}]});const saveDB=async()=>{saves++;return {ok:true}};
`,['_abrirSelectorEnvioEjercicios'],`
await _abrirSelectorEnvioEjercicios();const prep=window._waPrep?await window._waPrep:null;
return {unsafePartial:modal>0&&prep&&prep.ok===true,
sameInd:_firmaRutinaCasa([{nombre:"Ej 1",dosis:"3×12",indicaciones:"nueva",media:{url:"mock"}}])===_firmaRutinaCasa([{nombre:"Ej 1",dosis:"3×12",indicaciones:"vieja",media:{url:"mock"}}]),
samePrec:_firmaRutinaCasa([{nombre:"Ej 1",dosis:"3×12",precauciones:"nueva",media:{url:"mock"}}])===_firmaRutinaCasa([{nombre:"Ej 1",dosis:"3×12",precauciones:"vieja",media:{url:"mock"}}])};
`);
  check(!m.unsafePartial,'R02-01 Mixto completo+borrador: no preparar envío parcial sin decisión explícita');
  check(!m.sameInd,'R02-02 Firma detecta modificación de indicaciones');
  check(!m.samePrec,'R02-03 Firma detecta modificación de precauciones');
  const u=await sandbox(`
let currentPatient={id:"A"}, tempEjMedia=null;const window={_ejEditorSeq:7},navigator={onLine:true},pending={};
const nodes={"ej-media-preview":{innerHTML:""},"btn-guardar-ej":{disabled:false},"btn-guardar-ej-otro":{disabled:false}};
const document={getElementById:id=>nodes[id]};const showToast=()=>{};const subirMediaEjercicioAStorage=f=>new Promise((res,rej)=>{pending[f.name]={res,rej}});const renderEjMediaPreview=()=>'', guardarBorradorEjercicio=()=>{};
`,['handleEjMedia'],`
const a=handleEjMedia({target:{files:[{name:"first.mp4",type:"video/mp4",size:10}],value:""}},"video");
const b=handleEjMedia({target:{files:[{name:"second.mp4",type:"video/mp4",size:10}],value:""}},"video");
// Es válido impedir el segundo picker mientras no haya un modelo de staging multiarchivo;
// si ambas operaciones fueron aceptadas, deben seguir inequívocamente identificadas.
if(pending["second.mp4"]){pending["second.mp4"].res({url:"mock/second",fbPath:"mock2"});await b;}
const premature=!!pending["second.mp4"]&&!window._ejMediaSubiendo&&!nodes["btn-guardar-ej"].disabled;
if(pending["first.mp4"])pending["first.mp4"].res({url:"mock/first",fbPath:"mock1"});
await a;await b;
return {premature,overwrite:!!pending["second.mp4"]&&tempEjMedia?.name==="first.mp4"};
`);
  check(!u.premature,'R02-04 Dos archivos en el mismo editor: no habilitar guardado indebido mientras otro sigue en vuelo');
  check(!u.overwrite,'R02-05 Respuesta tardía no sobreescribe la última selección aceptada');
  const d=await sandbox(`
let currentPatient={id:"A",name:"Paciente Test",ejerciciosToken:"tok"};let _waEnvioSt={pid:"A",msg:"test",sel:"c"},fetches=0;
const window={_waPrep:Promise.resolve({ok:true})};const document={getElementById:()=>null};const _waPac=()=>currentPatient,_waContactosLista=()=>[{id:"c",valido:true,e164:"test",label:"test"}],_waCerrarEnvio=()=>{},_rutinaLink=()=>"#mock",showToast=()=>{},getFirebaseIdToken=async()=>"mock",GUPSHUP_EXEC_URL="mock",fetch=async()=>{fetches++;return {json:async()=>({ok:true})}},_waFmtTel=x=>x,_waEscTxt=x=>x,_intentarCopiar=()=>{};
`,['_waEnviarSel'],`await Promise.all([_waEnviarSel(),_waEnviarSel()]);return fetches;`);
  check(d===1,'R02-06 Doble ejecución de envío no produce dos POST (observado '+d+')');
  const p=await sandbox(`
let currentPatient={id:"A",ejercicios:[]},patientsDB=[currentPatient];const window={_dbRows:[{nid:"e1",pid:"A",estado:"ok",media:{url:"mock"},nombre:"Ej",dCasa:"Por definir",destino:"casa"}]};const document={getElementById:()=>null},todayFmt=()=>"test",showToast=()=>{},saveDB=async()=>({ok:true}),_dbLiberarBlobs=()=>{},_dbCerrarTrasGuardar=()=>{};
`,['_dbGuardarSubida'],`_dbGuardarSubida();let e=currentPatient.ejercicios[0];return !e||(!_ejServerPub(e)&&!_ejPublicable(e));`);
  check(p,'R02-07 Placeholder Por definir no se materializa como activo servible al paciente');
  const a=await sandbox(`
let currentPatient={id:"A",name:"Test",telefono:"test",ejerciciosToken:"tok",ejerciciosLinkActivo:true,ejercicios:[{id:"e1",nombre:"Ej",dosis:"3×12",media:{url:"mock"}}]};let opened=0;const window={open:()=>{opened++;return {}}};const showToast=()=>{},saveDB=async()=>({ok:true}),_validarLinkEjercicios=async()=>({ok:false,code:"neterr"}),_rutinaLink=()=>"#mock",_intentarCopiar=async()=>true,_normalizarTelWA=()=>({valido:true,e164:"test"});
`,['enviarEjerciciosWhatsApp'],`await enviarEjerciciosWhatsApp(); return opened;`);
  check(a===0,'R02-08 Ruta directa: red invalidadora no abre WhatsApp como rutina verificada');
  console.log('RESULTADO PASS='+pass+' FAIL='+fail);
  process.exitCode=fail?1:0;
})().catch(e=>{console.error(e);process.exitCode=2});
