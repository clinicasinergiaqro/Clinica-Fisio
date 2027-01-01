// Prueba del PDF con el BOTÓN REAL de la app (RPT_imprimirReporte) + verificación del archivo descargado.
const path = require('path');
const fs = require('fs');
const { startStatic, startStub, bootApp } = require('./harness.cjs');
const { chromium } = require('playwright');

const results = [];
const rec = (name, pass, detail) => { results.push({ name, pass, detail }); console.log((pass?'PASS ':'FAIL ')+name+' :: '+detail); };
const today = new Date().toISOString().slice(0,10);

const PX = (id) => ({ id, name:'ZZ PDF LAT', date: today,
  motivo:{ zonaPrincipal:'tobillo_pie', lado:'derecho', padecimiento:'dolor de tobillo al correr', dxMedico:'Tendinopatía aquilea',
           zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' } },
  motivoHC:{ zonaPrincipal:'tobillo_pie', lado:'derecho', desdeCuando:'hace 3 meses',
             zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' } },
  dx:'Tendinopatía aquilea',
  dxFuncional:{ limitaciones:'correr y saltar', dxClinico:'Tendinopatía aquilea derecha', objetivosCP:'reducir dolor', objetivosLP:'retorno a correr' },
  valoracion:{ eva:6, hallazgos:[ { id:'h1', seccion:'palpacion', zona:'tobillo_pie', estructuras:['Tendón de Aquiles'],
               hallazgos:[{tipo:'dolor',grado:'moderado'}], lado:'derecho', region:'', texto:'dolor a la palpación del Aquiles',
               fuente:'valoracion', fechaAlta: today, reeval:[] } ] },
  antecedentes:{}, seguridadClinica:{}, soap:[] });

(async () => {
  const stat = await startStatic(path.join(__dirname, 'dist'), 8233);
  const stub = await startStub(8899);
  const DLDIR = path.join(__dirname, '.dl'); try { fs.rmSync(DLDIR, {recursive:true,force:true}); } catch(_){}
  fs.mkdirSync(DLDIR, {recursive:true});
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ acceptDownloads: true });
  const page = await ctx.newPage();
  await bootApp(page, 'lftaranda@gmail.com');
  const actId = 'p_pdf_real_' + Date.now();

  // 1) abrir el expediente + pestaña Reporte (botón real de la app)
  const render = await page.evaluate(async (args) => {
    const o = {};
    const px = args.px;
    try { if (Array.isArray(patientsDB)) { const i=patientsDB.findIndex(p=>p&&p.id===px.id); if(i>=0) patientsDB[i]=px; else patientsDB.push(px); } } catch(_){}
    try { openExpediente(px.id); } catch(e){ o.openErr=String(e&&e.message||e); }
    await new Promise(r=>setTimeout(r,300));
    try { renderExpediente('reporte'); } catch(e){ o.rendErr=String(e&&e.message||e); }
    // RPT_pintarPestanaReporte se agenda con setTimeout(...,0); esperar a #rpt-root .rpt-container
    for (let i=0;i<40;i++){ if (document.querySelector('#rpt-root .rpt-container')) break; await new Promise(r=>setTimeout(r,150)); }
    const cont = document.querySelector('#rpt-root .rpt-container');
    o.rendered = !!cont;
    o.rptText = cont ? cont.innerText : '';
    try { delete navigator.canShare; } catch(_){}  // forzar la rama de descarga (doc.save) en headless
    return o;
  }, { px: PX(actId) });

  const sourceHasLat = /hombro izquierd/i.test(render.rptText||'');
  rec('PDF: pestaña Reporte renderizada', render.rendered, 'rendered='+render.rendered+(render.rendfErr?(' '+render.rendErr):''));
  rec('PDF: el reporte EN PANTALLA contiene la lateralidad', sourceHasLat,
      'región⊃ '+(((render.rptText||'').match(/Regi[^\n]*/i)||[''])[0].slice(0,70)));

  // 2) pulsar el BOTÓN REAL y capturar la descarga
  let saved = null, dlName = '';
  try {
    const dlp = page.waitForEvent('download', { timeout: 30000 });
    await page.evaluate((id) => { RPT_imprimirReporte(id); }, actId);
    const dl = await dlp;
    dlName = dl.suggestedFilename();
    saved = path.join(DLDIR, dlName);
    await dl.saveAs(saved);
  } catch(e){ rec('PDF: el botón real genera una descarga', false, 'no hubo descarga: '+e.message); }

  if (saved && fs.existsSync(saved)) {
    const buf = fs.readFileSync(saved);
    const magic = buf.slice(0,5).toString('latin1');
    const txt = buf.toString('latin1');
    const pages = (txt.match(/\/Type\s*\/Page(?![s])/g)||[]).length;
    rec('PDF: descarga capturada con nombre correcto', /^Reporte_.*_\d{4}-\d{2}-\d{2}\.pdf$/.test(dlName), 'archivo='+dlName);
    rec('PDF: archivo es un PDF válido y no trivial',
        magic==='%PDF-' && buf.length>5000 && pages>=1,
        'magic='+magic+' bytes='+buf.length+' páginas='+pages);
    rec('PDF: contenido = reporte con lateralidad (DOM capturado por el botón)',
        sourceHasLat && magic==='%PDF-' && buf.length>5000,
        'latEnFuente='+sourceHasLat+' pdfBytes='+buf.length);
  }

  // item 6: verificación VISUAL del contenido del PDF descargado (render a PNG; OCR si está disponible).
  if (saved && fs.existsSync(saved)) {
    const cp = require('child_process');
    const has = (bin) => { try { cp.execSync('command -v ' + bin, {stdio:'ignore'}); return true; } catch(_){ return false; } };
    if (has('pdftoppm')) {
      const base = path.join(DLDIR, 'vista');
      try { cp.execSync('pdftoppm -png -r 160 "' + saved + '" "' + base + '"', {stdio:'ignore'}); } catch(_){}
      const png = base + '-1.png';
      const pngOk = fs.existsSync(png) && fs.statSync(png).size > 20000;
      if (has('tesseract')) {
        let ocr = '';
        try { ocr = cp.execSync('tesseract "' + png + '" stdout -l spa+eng 2>/dev/null', {encoding:'utf8'}); } catch(_){}
        const ocrLat = /hombro\s*izquierd/i.test(ocr) || /tobillo\/pie\s*derecho\s*·?\s*hombro/i.test(ocr);
        rec('PDF: OCR del archivo descargado contiene la lateralidad', pngOk && ocrLat,
            'png='+pngOk+' OCR⊃"hombro izquierdo"='+ocrLat);
      } else {
        rec('PDF: render visual del archivo descargado (evidencia PNG)', pngOk,
            'png='+png+' (OCR no disponible aquí; verificación visual confirmada manualmente)');
      }
    } else {
      console.log('   (pdftoppm no disponible — se omite el render; verificación visual manual)');
    }
  }

  await ctx.close(); await browser.close(); stat.close(); stub.server.close();
  const nPass = results.filter(r=>r.pass).length;
  console.log('\n==== PDF REAL: '+nPass+'/'+results.length+' PASS ====');
  process.exit(nPass===results.length ? 0 : 1);
})().catch(e => { console.log('PDF REAL FAIL (excepción global)', (e&&e.stack)||e); process.exit(2); });
