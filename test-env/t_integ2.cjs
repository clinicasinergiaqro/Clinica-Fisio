// Suite 2: recuperación de borradores (cliente real) + generación de PDF (jsPDF/html2canvas vendorizados).
const path = require('path');
const fs = require('fs');
const { startStatic, startStub, bootApp } = require('./harness.cjs');
const { chromium } = require('playwright');

const results = [];
const rec = (name, pass, detail) => { results.push({ name, pass, detail }); console.log((pass?'PASS ':'FAIL ')+name+' :: '+detail); };

const PX = (id) => ({ id, name:'ZZ DRAFT PDF', date:new Date().toISOString().slice(0,10),
  motivo:{ zonaPrincipal:'tobillo_pie', lado:'derecho', padecimiento:'dolor', dxMedico:'Tendinopatía',
           zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' } },
  motivoHC:{ zonaPrincipal:'tobillo_pie', lado:'derecho', desdeCuando:'hace 3 meses',
             zonasSecundarias:['hombro'], zonasSecundariasLado:{ hombro:'Izquierdo' } },
  dx:'Tendinopatía', dxFuncional:{ limitaciones:'correr' }, valoracion:{ eva:6 }, soap:[] });

(async () => {
  const stat = await startStatic(path.join(__dirname, 'dist'), 8233);
  const stub = await startStub(8899);
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  page.on('dialog', d => d.accept().catch(()=>{}));  // confirm() de recuperar borrador -> aceptar
  const DID = 'p_draft_fixed_001';
  const MARK = 'MARCADOR_BORRADOR_' + Date.now();

  // ---- S7: recuperación de borrador SOAP (escribir, recargar, recuperar) ----
  try {
    await bootApp(page, 'lftaranda@gmail.com');
    const step1 = await page.evaluate(async (args) => {
      const o = {};
      const px = args.px;
      try { if (Array.isArray(patientsDB)) { const i=patientsDB.findIndex(p=>p&&p.id===px.id); if(i>=0) patientsDB[i]=px; else patientsDB.push(px); } } catch(_){}
      try { openExpediente(px.id); } catch(e){ o.openErr=String(e&&e.message||e); }
      await new Promise(r=>setTimeout(r,300));
      try { showNuevoSOAP(); } catch(e){ o.soapErr=String(e&&e.message||e); }
      await new Promise(r=>setTimeout(r,300));
      const f = document.getElementById('f-scambios');
      o.hasField = !!f;
      if (f) { f.value = args.mark; f.dispatchEvent(new Event('input',{bubbles:true})); }
      try { if (typeof guardarBorradorSoap==='function') guardarBorradorSoap(); } catch(e){ o.saveErr=String(e&&e.message||e); }
      await new Promise(r=>setTimeout(r,300));
      o.lsKeys = Object.keys(localStorage).filter(k=>/borrador|draft/i.test(k));
      return o;
    }, { px: PX(DID), mark: MARK });

    // recargar (localStorage persiste) y recuperar
    await bootApp(page, 'lftaranda@gmail.com');
    const step2 = await page.evaluate(async (args) => {
      const o = {};
      const px = args.px;
      try { if (Array.isArray(patientsDB)) { const i=patientsDB.findIndex(p=>p&&p.id===px.id); if(i>=0) patientsDB[i]=px; else patientsDB.push(px); } } catch(_){}
      try { openExpediente(px.id); } catch(e){ o.openErr=String(e&&e.message||e); }
      await new Promise(r=>setTimeout(r,300));
      try { showNuevoSOAP(); } catch(e){ o.soapErr=String(e&&e.message||e); }
      await new Promise(r=>setTimeout(r,600));  // cargarBorradorSoapSiExiste es async + confirm
      const f = document.getElementById('f-scambios');
      o.restored = f ? f.value : '(sin campo)';
      return o;
    }, { px: PX(DID) });

    const draftSaved = step1.hasField && step1.lsKeys && step1.lsKeys.length > 0;
    const restored = (step2.restored||'').indexOf(MARK) !== -1;
    rec('S7 borrador: se guarda (localStorage)', draftSaved, 'keys='+JSON.stringify(step1.lsKeys)+(step1.saveErr?(' saveErr='+step1.saveErr):''));
    rec('S7 borrador: se RECUPERA tras recargar', restored, 'restored="'+String(step2.restored).slice(0,40)+'"');
  } catch(e){ rec('S7 borrador', false, 'excepción '+e.message); }

  // ---- S8: generación de PDF (jsPDF vendorizado) con el contenido REAL del reporte (incl. lateralidad) ----
  try {
    // ruta html2canvas on-demand -> vendor (por si el reporte visual lo pide)
    await ctx.route('**/cdnjs.cloudflare.com/**html2canvas**', route => {
      try { route.fulfill({ status:200, contentType:'text/javascript', body: fs.readFileSync(path.join(__dirname,'dist','vendor','html2canvas.min.js')) }); }
      catch(_){ route.continue(); }
    });
    const o = await page.evaluate(async (args) => {
      const out = {};
      const px = args.px;
      try { if (Array.isArray(patientsDB)) { const i=patientsDB.findIndex(p=>p&&p.id===px.id); if(i>=0) patientsDB[i]=px; else patientsDB.push(px); } } catch(_){}
      try { openExpediente(px.id); } catch(e){}
      await new Promise(r=>setTimeout(r,300));
      out.jspdfLoaded = !!(window.jspdf && window.jspdf.jsPDF);
      // cargar html2canvas vendorizado (como lo haría la app bajo demanda)
      try { await new Promise((res,rej)=>{ var s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'; s.onload=res; s.onerror=rej; document.head.appendChild(s); }); } catch(_){}
      out.h2cLoaded = !!window.html2canvas;
      // generar un PDF con el TEXTO REAL del reporte clínico (contiene la lateralidad)
      try {
        const txt = (typeof _valReporteClinico==='function') ? _valReporteClinico(currentPatient) : 'reporte';
        out.reporteTieneLateralidad = /hombro izquierd/i.test(txt||'');
        const jsPDF = window.jspdf.jsPDF;
        const doc = new jsPDF({ unit:'mm', format:'letter' });
        const lines = doc.splitTextToSize(String(txt||''), 180);
        doc.setFontSize(9); doc.text(lines, 12, 14);
        const ab = doc.output('arraybuffer');
        const u8 = new Uint8Array(ab);
        out.pdfBytes = u8.length;
        out.pdfMagic = String.fromCharCode(u8[0],u8[1],u8[2],u8[3]);
        out.pdfPages = doc.getNumberOfPages();
      } catch(e){ out.pdfErr = String(e&&e.message||e); }
      return out;
    }, { px: PX('p_pdf_001') });
    rec('S8 PDF: jsPDF vendorizado cargado en el build', o.jspdfLoaded, 'window.jspdf.jsPDF='+o.jspdfLoaded);
    rec('S8 PDF: html2canvas vendorizado (on-demand) cargado', o.h2cLoaded, 'window.html2canvas='+o.h2cLoaded);
    rec('S8 PDF: genera PDF válido con el reporte (incl. lateralidad)',
        o.pdfMagic==='%PDF' && o.pdfBytes>1000 && o.reporteTieneLateralidad,
        'bytes='+o.pdfBytes+' magic='+o.pdfMagic+' pags='+o.pdfPages+' latEnReporte='+o.reporteTieneLateralidad+(o.pdfErr?(' err='+o.pdfErr):''));
  } catch(e){ rec('S8 PDF', false, 'excepción '+e.message); }

  await ctx.close(); await browser.close(); stat.close(); stub.server.close();
  const nPass = results.filter(r=>r.pass).length;
  console.log('\n==== INTEG2: '+nPass+'/'+results.length+' PASS ====');
  process.exit(nPass===results.length ? 0 : 1);
})().catch(e => { console.log('INTEG2 FAIL (excepción global)', (e&&e.stack)||e); process.exit(2); });
