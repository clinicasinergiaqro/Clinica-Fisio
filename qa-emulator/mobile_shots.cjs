const { chromium } = require('playwright');
const BASE='http://127.0.0.1:5010', PW='QAtest-emulador-1234', OUT='evidence';
(async()=>{
  const b=await chromium.launch({args:['--no-sandbox']});
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true});
  await ctx.route('**',r=>{const u=r.request().url();return /^https?:\/\/(127\.0\.0\.1|localhost)/.test(u)||u.startsWith('data:')||u.startsWith('blob:')||u.startsWith('about:')?r.continue():r.abort();});
  const p=await ctx.newPage();
  await p.goto(BASE+'/',{waitUntil:'domcontentloaded'}); await p.waitForSelector('#login-user',{timeout:20000});
  await p.screenshot({path:`${OUT}/M1_login_movil.png`});
  await p.fill('#login-user','fisio1.qa@demo-sinergia.test'); await p.fill('#login-pass',PW); await p.click('.btn-login');
  await p.waitForSelector('#screen-agenda.active',{timeout:20000}); await p.waitForTimeout(1200);
  await p.screenshot({path:`${OUT}/M2_agenda_movil.png`});
  await p.evaluate(()=>{const it=[...document.querySelectorAll('.nav-item')].find(x=>/Protocolos/i.test(x.textContent)); if(it)it.click(); else if(typeof showBiblioteca==='function')showBiblioteca();});
  await p.waitForTimeout(1200);
  await p.screenshot({path:`${OUT}/M3_lector_catalogo_movil.png`});
  // abrir Aquiles (candidato con fases) a 390
  await p.evaluate(()=>{const oi=window._bibData.bibliotecas.findIndex(l=>l.id==='ortopedia'); const ts=window._bibData.bibliotecas[oi].areas.map(a=>a.titulo); const ai=ts.findIndex(t=>/Aquiles/.test(t)); _bibAbrirArea(oi,ai); document.getElementById('content-biblioteca').scrollTop=0;});
  await p.waitForTimeout(600);
  await p.screenshot({path:`${OUT}/M4_lector_area_movil.png`});
  await b.close(); console.log('mobile shots done');
})().catch(e=>{console.error(e);process.exit(1);});
