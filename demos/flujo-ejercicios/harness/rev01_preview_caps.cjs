// REV01 · Capturas del CANDIDATO REAL (index.html + stub) para el preview. Renderiza estados clave:
//  1) lista de ejercicios con chips (🎯 En rutina / ⚠️ Falta dosis / 🔒 Privado / 📚 biblioteca)
//  2) dosificador en bloque (dos dosis casa/hoy, destino, barra de seleccionados)
//  3) selector de envío por WhatsApp (destinatario explícito)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs=require('fs'), path=require('path');
const REPO='/home/user/Clinica-Fisio';
const STUB=fs.readFileSync(path.join(REPO,'demos/flujo-ejercicios/harness/stub_firebase.js'),'utf8');
const OUT=path.join(REPO,'demos/flujo-ejercicios/preview_caps'); fs.mkdirSync(OUT,{recursive:true});
const PORT=8101;
(async()=>{
  const srv=spawn('python3',['-m','http.server',String(PORT)],{cwd:REPO,stdio:'ignore'});
  await new Promise(r=>setTimeout(r,900));
  const browser=await chromium.launch({args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:430,height:880},deviceScaleFactor:2});
  await page.route(/gstatic\.com\/firebasejs/,r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/,r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB={upload:{stepMs:15,chunks:3,failPaths:[]}}; });
  await page.goto(`http://localhost:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:20000});
  await page.waitForTimeout(1500);
  await page.evaluate(()=>{ saveDB=async function(k,v){return {ok:true,guardados:(v||[]).length};}; window.showToast=function(){}; window.confirm=function(){return true;}; currentUser={role:'terapeuta',name:'Zara'};
    window.__SERVER_EJS=[]; var rf=window.fetch; window.fetch=async function(u,o){ u=String(u||''); if(u.indexOf('getEjerciciosPublicos')>=0) return {json:async()=>({ok:true,nombre:'P',ejercicios:window.__SERVER_EJS||[]})}; return rf(u,o); }; window.getFirebaseIdToken=async()=>'t'; });
  // ── 1) lista con chips ──
  await page.evaluate(()=>{
    currentPatient={id:'pPrev',name:'Paciente Demo',terapeuta:'Zara',telefono:'4424795588',ejerciciosToken:'tkdemo',ejerciciosLinkActivo:true,ejercicios:[
      {id:'e1',nombre:'Sentadilla asistida',dosis:'3×12 · diario',paraCasa:true,estado:'activo',fecha:'01/01/2027',terapeuta:'Zara',media:{type:'video/mp4',url:'u1'}},
      {id:'e2',nombre:'Puente de glúteo',dosis:'',paraCasa:true,estado:'borrador',pendienteDosis:true,fecha:'01/01/2027',terapeuta:'Zara',media:{type:'video/mp4',url:'u2'}},
      {id:'e3',nombre:'Ejercicio de consulta',dosis:'3×10',paraCasa:false,estado:'activo',fecha:'01/01/2027',terapeuta:'Zara',media:{type:'video/mp4',url:'u3'}},
      {id:'e4',nombre:'Maniobra clínica',dosis:'3×10',privado:true,paraCasa:true,estado:'activo',fecha:'01/01/2027',terapeuta:'Zara',media:{type:'video/mp4',url:'u4'}}
    ]};
    patientsDB=[currentPatient];
    try{ showEjercicios(); }catch(e){}
    try{ renderEjercicios(); }catch(e){}
  });
  await page.waitForTimeout(500);
  await page.screenshot({path:path.join(OUT,'1_lista_chips.png'),fullPage:true});
  // ── 2) dosificador en bloque (modo existente) ──
  await page.evaluate(()=>{ _abrirDosisBloque(); });
  await page.waitForTimeout(400);
  await page.screenshot({path:path.join(OUT,'2_dosificador_bloque.png'),fullPage:false});
  await page.evaluate(()=>{ _dbCerrar(true); });
  // ── 3) selector de envío WhatsApp ──
  await page.evaluate(()=>{ window.__SERVER_EJS=[{nombre:'Sentadilla asistida',dosis:'3×12 · diario',media:{url:'u1'}}]; _abrirSelectorEnvioEjercicios(); });
  await page.waitForTimeout(500);
  await page.screenshot({path:path.join(OUT,'3_envio_whatsapp.png'),fullPage:false});
  const files=fs.readdirSync(OUT);
  console.log('capturas →', OUT, files);
  await browser.close(); srv.kill(); process.exit(0);
})().catch(e=>{ console.error('CAP ERROR',e); process.exit(2); });
