// REV02 · Capturas del CANDIDATO REAL (index.html + stub) del modo Express. Renderiza:
//  1) dosificador modo SUBIDA: resumen listos/subiendo/error + "grabar otro" + "guardar y grabar
//     siguiente" + "finalizar y enviar" + fila con estado y ✕ cancelar.
//  2) lista de ejercicios con el interruptor coherente: casa-con-dosis=verde "Se envía",
//     casa-sin-dosis=ámbar "falta dosis (aún no se envía)", biblioteca=gris. Sin chip duplicado.
//  3) botón WhatsApp indicando pendientes ("(N por completar)") + aviso ámbar.
//  4) banner de recuperación "videos a medio guardar".
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs=require('fs'), path=require('path');
const REPO='/home/user/Clinica-Fisio';
const STUB=fs.readFileSync(path.join(REPO,'demos/flujo-ejercicios/harness/stub_firebase.js'),'utf8');
const OUT=path.join(REPO,'demos/flujo-ejercicios/preview_caps'); fs.mkdirSync(OUT,{recursive:true});
const PORT=8091;
(async()=>{
  const srv=spawn('python3',['-m','http.server',String(PORT)],{cwd:REPO,stdio:'ignore'});
  await new Promise(r=>setTimeout(r,900));
  const browser=await chromium.launch({args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:430,height:880},deviceScaleFactor:2});
  const perr=[]; page.on('pageerror',e=>perr.push(e.message));
  await page.route(/gstatic\.com\/firebasejs/,r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/,r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB={upload:{stepMs:260,chunks:10,failPaths:['EXP902']}}; });   // lento + 1 falla → estados visibles
  await page.goto(`http://localhost:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:20000});
  await page.waitForTimeout(1500);
  await page.evaluate(()=>{ saveDB=async function(k,v){return {ok:true,guardados:(v||[]).length};}; window.showToast=function(){}; window.confirm=function(){return true;}; currentUser={role:'terapeuta',name:'Zara'};
    currentPatient={id:'pPrev',name:'Paciente Demo',terapeuta:'Zara',telefono:'4424795588',ejerciciosToken:'tkdemo',ejerciciosLinkActivo:true,ejercicios:[]}; patientsDB=[currentPatient];
  });
  // ── 1) dosificador modo SUBIDA con estados (listos/subiendo/error) ──
  await page.evaluate(()=>{ window.__files=Array.from({length:3},(_,i)=>new File([new Uint8Array(400000)],'EXP'+(900+i)+'.mp4',{type:'video/mp4'})); _subirVariosEjercicios({target:{files:window.__files,value:''}}); });
  await page.waitForTimeout(700);   // 1 ok / 1 subiendo / 1 por fallar
  await page.evaluate(()=>{ var r=(window._dbRows||[])[0]; if(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='3×15 · diario'; var n=document.getElementById('db-nombre-'+r.nid); if(n) n.value='Sentadilla asistida'; } });
  await page.waitForTimeout(300);
  await page.screenshot({path:path.join(OUT,'r02_1_express_dosificador.png'),fullPage:true});
  // esperar a que la que falla quede en error, capturar resumen con error
  await page.waitForTimeout(2600);
  await page.screenshot({path:path.join(OUT,'r02_2_express_estados.png'),fullPage:true});
  await page.evaluate(()=>{ try{ var o=document.getElementById('dosis-bloque-overlay'); if(o)o.remove(); window._dbRows=[]; window._dbMode='existente'; }catch(_){}});

  // ── 2) lista con interruptor coherente (sin chip duplicado, ámbar en borrador) ──
  await page.evaluate(()=>{
    currentPatient.ejercicios=[
      {id:'e1',nombre:'Sentadilla asistida',dosis:'3×12 · diario',paraCasa:true,estado:'activo',fecha:'01/01/2027',terapeuta:'Zara',media:{type:'video/mp4',url:'u1'}},
      {id:'e2',nombre:'Puente de glúteo',dosis:'',paraCasa:true,estado:'borrador',pendienteDosis:true,fecha:'01/01/2027',terapeuta:'Zara',media:{type:'video/mp4',url:'u2'}},
      {id:'e3',nombre:'Ejercicio de consulta',dosis:'3×10',paraCasa:false,estado:'activo',fecha:'01/01/2027',terapeuta:'Zara',media:{type:'video/mp4',url:'u3'}}
    ];
    try{ showEjercicios(); renderEjercicios(); }catch(e){}
  });
  await page.waitForTimeout(500);
  await page.screenshot({path:path.join(OUT,'r02_3_lista_interruptor.png'),fullPage:true});

  // ── 3) WhatsApp indicando pendientes (el header con "(N por completar)" + aviso ámbar) ──
  await page.evaluate(()=>{ window.scrollTo(0,0); });
  await page.waitForTimeout(200);
  await page.screenshot({path:path.join(OUT,'r02_4_whatsapp_pendientes.png'),clip:{x:0,y:0,width:430,height:360}});

  // ── 4) banner de recuperación (journal con 2 a medio guardar) ──
  await page.evaluate(async()=>{
    await idbSet('ex_stage_pPrev_exRec1',{ meta:{nid:'exRec1',pid:'pPrev',nombre:'Zancada',estado:'encolado',dCasa:''}, blob:new Blob([new Uint8Array(1000)],{type:'video/mp4'}) });
    await idbSet('ex_stage_pPrev_exRec2',{ meta:{nid:'exRec2',pid:'pPrev',nombre:'Plancha',estado:'encolado',dCasa:''}, blob:new Blob([new Uint8Array(1000)],{type:'video/mp4'}) });
    try{ renderEjercicios(); }catch(_){}
  });
  await page.waitForTimeout(500);
  await page.evaluate(()=>{ window.scrollTo(0,0); });
  await page.screenshot({path:path.join(OUT,'r02_5_recuperar_banner.png'),clip:{x:0,y:0,width:430,height:260}});

  const files=fs.readdirSync(OUT).filter(f=>f.indexOf('r02_')===0);
  console.log('capturas REV02 →', OUT, files, '(pageerrors:', perr.length+')');
  if(perr.length) perr.slice(0,6).forEach(e=>console.log('  pageerror:',e));
  await browser.close(); srv.kill(); process.exit(perr.length?1:0);
})().catch(e=>{ console.error('CAP ERROR',e); process.exit(2); });
