/* REV03 §4 — Auditoría del envío por WhatsApp sobre las funciones REALES de index.html (extraídas) con
   mocks aislados. Contratos de seguridad del envío (no mide red/Gupshup real).
   WA1 cambio de paciente durante la preparación → NO envía (aborta, cierra el modal).
   WA2 pendientes (casa sin dosis) sin confirmación explícita → NO envía.
   WA3 doble ejecución (idempotencia) → un solo envío en vuelo.
   WA4 aislamiento de _waPac: pid distinto → null; mismo pid → el paciente.
   WA5 preparación "stale" (publicado ≠ versión clínica seleccionada) → NO se envía como verificado.
   Uso: node rev03_whatsapp.cjs [/ruta/index.html] */
const fs=require('node:fs');
const lines=fs.readFileSync(process.argv[2]||'index.html','utf8').split(/\r?\n/);
function fn(n){let i=lines.findIndex(x=>new RegExp('^(?:async )?function '+n+'\\(').test(x));if(i<0)throw Error('no fn '+n);if(lines[i].trim().endsWith('}'))return lines[i];let j=i+1;while(j<lines.length&&lines[j]!=='}')j++;return lines.slice(i,j+1).join('\n')}
function run(names,setup,body){return new Function('return async function(){\n'+setup+'\n'+names.map(fn).join('\n')+'\n'+body+'\n}')()()}
let pass=0,fail=0;
async function test(id,title,exec){try{let x=await exec();console.log((x.ok?'PASS ':'FAIL ')+id+' '+title+' | '+JSON.stringify(x));x.ok?pass++:fail++}catch(e){console.log('ERROR '+id+' '+e.message);fail++}}
const waSetup=`
let fetches=0,cerrado=0,avisos=[];
const window={_waEnviando:false,_waPrep:Promise.resolve({ok:true})};
let _waEnvioSt={pid:'A',msg:'m',sel:'c1',pendN:0,parcialOk:true,listosN:2};
let currentPatient={id:'A',name:'Pac A',ejerciciosToken:'t'};
const document={getElementById:()=>null};
const showToast=(m)=>avisos.push(String(m));
const _waCerrarEnvio=()=>{cerrado++};
const _intentarCopiar=()=>Promise.resolve(true);
const _normalizarTelWA=(t)=>({valido:true,e164:'52'+String(t).replace(/\\D/g,''),slice:()=>''});
const _waContactosLista=()=>[{id:'c1',e164:'524424795588',label:'Paciente',valido:true,esExpediente:true}];
const _waEnsureContactos=()=>[],_waPersistir=()=>{},_waContactos=()=>[];
const _rutinaLink=()=>'https://x/r';
const GUPSHUP_EXEC_URL='https://exec';
const getFirebaseIdToken=async()=>'tok';
const fetch=async()=>{fetches++;return {json:async()=>({ok:true,enviado:true})}};
const todayFmt=()=>'fixture';
`;
(async()=>{
  await test('WA1','Cambio de paciente durante la preparación → NO envía',()=>run(['_waEnviarSel','_waPac'],waSetup,`
    currentPatient={id:'B'};   // cambió de paciente tras abrir el selector (st.pid='A')
    await _waEnviarSel();
    return {ok:fetches===0 && cerrado>=1, fetches, cerrado};`));
  await test('WA2','Pendientes sin confirmación explícita → NO envía',()=>run(['_waEnviarSel','_waPac'],waSetup,`
    _waEnvioSt.pendN=2; _waEnvioSt.parcialOk=false;
    await _waEnviarSel();
    return {ok:fetches===0, fetches, aviso:avisos[0]||''};`));
  await test('WA3','Doble ejecución (idempotencia) → un solo envío en vuelo',()=>run(['_waEnviarSel','_waPac'],waSetup,`
    window._waEnviando=true;   // ya hay un envío en vuelo
    await _waEnviarSel();
    return {ok:fetches===0, fetches};`));
  await test('WA4','Aislamiento _waPac: pid distinto→null, mismo pid→paciente',()=>run(['_waPac'],`
    let _waEnvioSt={pid:'A'},currentPatient={id:'B'};
  `,`
    var a=_waPac(); currentPatient={id:'A'}; var b=_waPac();
    return {ok:a===null && b && b.id==='A', a:a, b:(b&&b.id)};`));
  await test('WA5','Preparación stale (publicado≠seleccionado) → NO se envía como verificado',()=>run(['_waEnviarSel','_waPac'],waSetup.replace('_waPrep:Promise.resolve({ok:true})','_waPrep:Promise.resolve({ok:false,code:"stale"})'),`
    await _waEnviarSel();
    return {ok:fetches===0, fetches, aviso:(avisos.find(function(m){return m.indexOf('sincroniza')>=0||m.indexOf('coincide')>=0;})||'')};`));
  console.log('RESULTADO PASS='+pass+' FAIL='+fail);process.exitCode=fail?1:0;
})().catch(e=>{console.error(e);process.exitCode=2});
