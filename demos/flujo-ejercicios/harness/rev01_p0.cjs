// REV01 · PRUEBA DIFERENCIAL DE LOS 3 DEFECTOS P0 (ChatGPT) sobre las funciones REALES de index.html.
// Reutiliza el stub de servicios externos (stub_firebase.js). Las aserciones son CANDIDATO-correctas:
//   → en la BASE (main 3b10a32, antes del fix) varias deben FALLAR (eso reproduce el defecto).
//   → en el CANDIDATO (tras el fix) todas deben PASAR.
// Correr: node demos/flujo-ejercicios/harness/rev01_p0.cjs   (imprime resumen y exit code).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8097;

let PASS = 0, FAIL = 0; const fails = [];
function ok(cond, msg){ if(cond){ PASS++; console.log('  \u2713 ' + msg); } else { FAIL++; fails.push(msg); console.log('  \u2717 ' + msg); } }

(async () => {
  const srv = spawn('python3', ['-m','http.server', String(PORT)], { cwd: REPO, stdio:'ignore' });
  await new Promise(r=>setTimeout(r,900));
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const page = await browser.newPage();
  const perr = [];
  page.on('pageerror', e=> perr.push(e.message));
  await page.route(/gstatic\.com\/firebasejs/, r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/, r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:120, chunks:6, failPaths:[] } }; });
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);

  await page.evaluate(()=>{
    window.__SAVES = [];
    saveDB = async function(k,v,opts){ window.__SAVES.push({k, camposHist:opts&&opts.camposHist}); return { ok:true, guardados:(v||[]).length }; };
    try{ window.showToast = function(m,t){ (window.__TOASTS=window.__TOASTS||[]).push([m,t]); }; }catch(_){}
    try{ window.confirm = function(){ return true; }; }catch(_){}
    try{ window.goBack = function(){}; }catch(_){}
    currentUser = { role:'terapeuta', name:'Zara' };
  });
  function seed(pid, ejs){
    return page.evaluate((a)=>{
      currentPatient = { id:a.pid, name:'Paciente '+a.pid, terapeuta:'Zara', ejercicios:a.ejs||[] };
      patientsDB = [currentPatient];
      window._dbRows = []; window._dbMode='existente'; tempEjMedia = null; currentEjercicio = null;
      return currentPatient.id;
    }, {pid, ejs});
  }

  // ═══════════════════════════════ P0-01 ═══════════════════════════════
  // Durante una subida en el editor individual: (a) el botón "Guardar y agregar otro" NO debe poder
  // guardar un ejercicio sin su media mientras la subida está en vuelo, y (b) esa subida, al terminar,
  // NO debe adjuntarse al EDITOR SIGUIENTE (fuga de media entre ejercicios del mismo paciente).
  console.log('\n[P0-01] Editor individual: subida en vuelo + "Guardar y agregar otro"');
  await seed('pA');
  await page.evaluate(()=>{ showNuevoEjercicio(); });   // editor #1 (ejercicio nuevo)
  await page.waitForTimeout(120);
  // arrancar subida de video SIN await (queda en vuelo ~720ms)
  await page.evaluate(()=>{
    window.__vid = new File([new Uint8Array(300000)], 'IMG_9001.mp4', {type:'video/mp4'});
    // dosis+indicaciones completas para que "Guardar y agregar otro" NO se bloquee por validación
    var d=document.getElementById('ej-dosis'); if(d) d.value='3x12 · diario';
    var i=document.getElementById('ej-indicaciones'); if(i) i.value='Con control';
    handleEjMedia({ target:{ files:[window.__vid], value:'' } }, 'video');   // async, sin await
  });
  await page.waitForTimeout(90);   // subida en vuelo
  const s1 = await page.evaluate(()=>({
    otroDisabled: !!(document.getElementById('btn-guardar-ej-otro')||{}).disabled,
    guardarDisabled: !!(document.getElementById('btn-guardar-ej')||{}).disabled
  }));
  ok(s1.otroDisabled, 'P0-01a: "Guardar y agregar otro" está DESHABILITADO mientras sube la media');
  ok(s1.guardarDisabled, 'P0-01a: "Guardar ejercicio" está deshabilitado mientras sube');
  // Intentar guardar-otro por código mientras la subida sigue en vuelo (simula doble toque / botón activo).
  await page.evaluate(()=>{ try{ guardarEjercicio(true); }catch(_){} });
  await page.waitForTimeout(40);
  const s1b = await page.evaluate(()=>({ n: (currentPatient.ejercicios||[]).length,
    primeroSinMedia: !!(currentPatient.ejercicios[0] && !currentPatient.ejercicios[0].media) }));
  ok(!(s1b.n>=1 && s1b.primeroSinMedia), 'P0-01a: NO se guardó un ejercicio SIN su media durante la subida');

  // (b) fuga al editor siguiente: mientras la subida sigue, abrir un editor NUEVO; al resolver, la media
  //     no debe caer en ese editor nuevo.
  await seed('pB');
  await page.evaluate(()=>{
    showNuevoEjercicio();
    window.__vid2 = new File([new Uint8Array(300000)], 'IMG_9002.mp4', {type:'video/mp4'});
    handleEjMedia({ target:{ files:[window.__vid2], value:'' } }, 'video');   // en vuelo
  });
  await page.waitForTimeout(90);
  await page.evaluate(()=>{ showNuevoEjercicio(); });   // el fisio "pasó al siguiente" (editor nuevo, tempEjMedia=null)
  await page.waitForTimeout(900);                        // dejar que la subida termine
  const s1c = await page.evaluate(()=>({ tiene: !!tempEjMedia, label: tempEjMedia && tempEjMedia.label }));
  ok(!s1c.tiene, 'P0-01b: la subida NO se adjuntó al editor SIGUIENTE (sin fuga de media) — tempEjMedia='+JSON.stringify(s1c.label));

  // ═══════════════════════════════ P0-02 ═══════════════════════════════
  // Un ejercicio destinado a CASA sin dosis no debe quedar PUBLICABLE (no debe pasar _ejEnRutina).
  console.log('\n[P0-02] Casa sin dosis no publicable (dosificador en bloque, modo subida)');
  await seed('pC');
  await page.evaluate(()=>{
    window.__files = [ new File([new Uint8Array(250000)], 'IMG_9100.mp4', {type:'video/mp4'}) ];
    _subirVariosEjercicios({ target:{ files: window.__files, value:'' } });
  });
  await page.waitForFunction(()=> (window._dbRows||[]).length>0 && window._dbRows.every(r=>r.estado==='ok'), { timeout:6000 });
  // NO se teclea ninguna dosis de casa; destino queda 'casa' (por defecto). Guardar.
  await page.evaluate(async()=>{ await _dbGuardarSubida(); });   // [REV04] materializa vía _dbGuardarSubida
  await page.waitForTimeout(150);
  const s2 = await page.evaluate(()=>{
    var ejs = currentPatient.ejercicios||[]; var e = ejs[0]||{};
    return { n:ejs.length, dosis:e.dosis, paraCasa:e.paraCasa, estado:e.estado,
             pendienteDosis:e.pendienteDosis===true, enRutina: typeof _ejEnRutina==='function' ? !!_ejEnRutina(e) : null };
  });
  ok(s2.n===1, 'P0-02: el ejercicio se conserva (no se pierde) — n='+s2.n);
  ok(!(s2.dosis && s2.dosis.length>0), 'P0-02: efectivamente quedó SIN dosis de casa');
  ok(s2.enRutina===false, 'P0-02: casa-sin-dosis NO es publicable (no pasa _ejEnRutina)');

  // ═══════════════════════════════ P0-03 ═══════════════════════════════
  // Editar un ejercicio privado/solo-clínica/pausado debe CONSERVAR privado, paraCasa, estado, dosisHoy
  // y metadatos desconocidos; editar la dosis no debe ampliar la elegibilidad pública.
  console.log('\n[P0-03] Editar conserva privado/paraCasa/estado/dosisHoy y no amplía lo público');
  await seed('pD', [{
    id:'ejEXIST', nombre:'Sentadilla', name:'Sentadilla', objetivo:'obj',
    dosis:'3x10', indicaciones:'ind orig', precauciones:'prec orig',
    privado:true, paraCasa:false, estado:'pausado', dosisHoy:'HOY 2x20',
    fecha:'01/01/2027', terapeuta:'Zara', media:{id:'m1',type:'video/mp4',url:'https://stub.local/x',label:'vid'},
    origen:'sesion', _xcustom:'conservar-esto'
  }]);
  await page.evaluate(()=>{ editarEjercicio(0); });
  await page.waitForTimeout(120);
  await page.evaluate(()=>{ var d=document.getElementById('ej-dosis'); if(d) d.value='3x12'; });   // solo se edita la dosis
  await page.evaluate(()=>{ guardarEjercicio(false); });
  await page.waitForTimeout(150);
  const s3 = await page.evaluate(()=>{
    var e = (currentPatient.ejercicios||[])[0]||{};
    return { dosis:e.dosis, privado:e.privado, paraCasa:e.paraCasa, estado:e.estado, dosisHoy:e.dosisHoy,
             origen:e.origen, xcustom:e._xcustom, id:e.id,
             enRutina: typeof _ejEnRutina==='function' ? !!_ejEnRutina(e) : null };
  });
  ok(s3.dosis==='3x12', 'P0-03: la dosis editada SÍ se aplicó');
  ok(s3.privado===true, 'P0-03: conserva privado:true');
  ok(s3.paraCasa===false, 'P0-03: conserva paraCasa:false (solo clínica)');
  ok(s3.estado==='pausado', 'P0-03: conserva estado:pausado');
  ok(s3.dosisHoy==='HOY 2x20', 'P0-03: conserva dosisHoy');
  ok(s3.origen==='sesion', 'P0-03: conserva origen');
  ok(s3.xcustom==='conservar-esto', 'P0-03: conserva metadato desconocido (_xcustom)');
  ok(s3.id==='ejEXIST', 'P0-03: conserva el id original');
  ok(s3.enRutina===false, 'P0-03: editar NO amplió la elegibilidad pública (sigue fuera de rutina)');

  console.log('\n──────────────────────────────────────────');
  console.log('PASS='+PASS+'  FAIL='+FAIL+'  pageerrors='+perr.length);
  if(perr.length) console.log('pageerrors:', perr.slice(0,5));
  if(fails.length){ console.log('FALLARON:'); fails.forEach(f=>console.log('   - '+f)); }
  await browser.close(); srv.kill();
  process.exit(FAIL>0 ? 1 : 0);
})().catch(e=>{ console.error('HARNESS ERROR', e); process.exit(2); });
