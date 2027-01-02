// REV04 apartado 17 — reportes MASTER SENIOR (modelo 24): A resumen, B completo, C comparativo.
// Aditiva (no sustituye la suite verbatim de ChatGPT). Sin red ni pacientes reales. Fija el contrato de
// presentación: activo/pasivo SIEMPRE independientes, evidencia completa (no truncada), comparabilidad honesta.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){}});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true};
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO_construirPDF_gonio,BIO_construirPDF_comparativo};})();'),cx);
  return {cx,A:cx.window.audit};
}
function medida(tipoRom, grado, opt){ opt=opt||{};
  // F3.2 #5 (contrato endurecido): para que un Δ de goniometría colore/muestre dirección "(sube)" AMBAS
  // mediciones deben estar plenamente documentadas, incluido el plano confirmado (la goniometría 2D lo exige).
  return {key:opt.key||'cod_flex',grupo:opt.grupo||'Codo',mov:opt.mov||'Flexión',lado:opt.lado||'der',grado,ref:145,lim:130,normTxt:'0–145°',
    estadoAnatomico:(opt.estado||'revisada-fisio'),margen:5,
    traza:{fuente:(opt.fuente||'foto'),tipoRom,extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true,sourceId:(opt.src||'s')}};
}
function fakePdf(texts, pages){
  return function(){ pages.n=1;
    return new Proxy({internal:{pageSize:{getWidth:()=>612,getHeight:()=>792}},
      text:(v)=>texts.push(Array.isArray(v)?v.join(' '):String(v)),
      splitTextToSize:(v)=>Array.isArray(v)?v:[String(v)],
      addPage:()=>{pages.n++;}}, {get:(o,k)=>k in o?o[k]:(()=>{})});
  };
}
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }
const pac={id:'A',name:'Paciente Ficticio'};
const e=env();

// ── B · reporte completo (modelo 24): tabla fila-por-medición + activo y pasivo independientes ──
chk('B tabla modelo 24: Región/Lado/Tipo/Ángulo/Fuente con activo y pasivo independientes',()=>{
  const s={id:'S',fecha:'2026-12-28',terapeuta:'Fisio',medidas:[medida('activo',90),medida('pasivo',120)],hallazgos:[]};
  const t=[],pg={}; e.A.BIO_construirPDF_gonio(s,pac,fakePdf(t,pg),[]);
  const j=t.join('\n');
  assert.match(j,/Registro de la evaluación/); assert.match(j,/Tipo/); assert.match(j,/Fuente/);
  assert.match(j,/90°/); assert.match(j,/120°/); assert.match(j,/Activo/); assert.match(j,/Pasivo/);
  assert.match(j,/Estimación angular 2D pendiente de validación clínica formal/);
});
// ── B anexo: incluye TODAS las evidencias y DECLARA las no recuperables ──
chk('B anexo de evidencia: cuenta incluidas y declara las no recuperables',()=>{
  const s={id:'S',fecha:'2026-12-28',terapeuta:'Fisio',medidas:[medida('activo',90)],hallazgos:[]};
  const imgs=[{ok:true,dataUrl:'data:image/jpeg;base64,YQ==',w:20,h:20,etq:'Codo activo',grado:90},
              {ok:false,etq:'Codo pasivo',grado:120,motivo:'no recuperable'}];
  const t=[],pg={}; e.A.BIO_construirPDF_gonio(s,pac,fakePdf(t,pg),imgs);
  const j=t.join('\n');
  // REV05: el conteo del anexo es honesto — "N con imagen recuperada de M seleccionada(s)".
  // REV07 (rediseño Laboratorio de Movimiento): el reporte B presenta la evidencia recuperada como foto
  // anotada en grande por movimiento; la que no casa con una medición va a "Evidencia visual adicional" y
  // las no recuperables se DECLARAN. El contrato de HONESTIDAD (cuenta recuperadas + declara no recuperables)
  // se mantiene; sólo cambia el encabezado del anexo.
  assert.match(j,/Evidencia visual adicional/); assert.match(j,/1 evidencia\(s\) con imagen recuperada de 2 seleccionada\(s\)/); assert.match(j,/NO recuperable/);
});
// ── A · resumen (compacto) OMITE el anexo aunque haya imágenes ──
chk('A resumen: opts.resumen omite el anexo de evidencia',()=>{
  const s={id:'S',fecha:'2026-12-28',terapeuta:'Fisio',medidas:[medida('activo',90)],hallazgos:[]};
  const imgs=[{ok:true,dataUrl:'data:image/jpeg;base64,YQ==',w:20,h:20,etq:'x',grado:90}];
  const t=[],pg={}; e.A.BIO_construirPDF_gonio(s,pac,fakePdf(t,pg),imgs,{resumen:true});
  const j=t.join('\n');
  assert.doesNotMatch(j,/Anexo de evidencia visual/);
  assert.match(j,/90°/); assert.match(j,/Registro de la evaluación/);   // el resumen sí trae la tabla
});
// ── C · comparativo: Δ cuando es comparable; "No comparable" cuando difiere el tipo de ROM ──
chk('C comparativo: Δ visible entre mediciones equivalentes',()=>{
  const A={id:'SA',fecha:'2026-12-01',terapeuta:'Fisio',tipo:'goniometria',medidas:[medida('activo',90)]};
  const B={id:'SB',fecha:'2026-12-28',terapeuta:'Fisio',tipo:'goniometria',medidas:[medida('activo',100)]};
  const t=[],pg={}; e.A.BIO_construirPDF_comparativo(A,B,pac,fakePdf(t,pg),[]);
  const j=t.join('\n');
  assert.match(j,/Seguimiento comparativo/); assert.match(j,/Antes/); assert.match(j,/Después/);   // REV07: encabezado "Seguimiento comparativo"
  // REV07: la tarjeta comparativa muestra el valor del cambio ("+10°") y su dirección ("(sube)") como
  // elementos separados (ASCII: jsPDF no rinde glifos Δ/▲). Se verifican AMBOS (valor + dirección).
  assert.match(j,/\+10°/); assert.match(j,/\(sube\)/);
  assert.match(j,/por sí solo no demuestra mejoría/);   // nota honesta de comparabilidad
});
chk('C comparativo: ROM activo vs pasivo → "No comparable" (no se equipara)',()=>{
  const A={id:'SA',fecha:'2026-12-01',terapeuta:'Fisio',tipo:'goniometria',medidas:[medida('activo',90)]};
  const B={id:'SB',fecha:'2026-12-28',terapeuta:'Fisio',tipo:'goniometria',medidas:[medida('pasivo',120)]};
  const t=[],pg={}; e.A.BIO_construirPDF_comparativo(A,B,pac,fakePdf(t,pg),[]);
  const j=t.join('\n');
  assert.match(j,/No comparable/); assert.match(j,/ROM activo vs pasivo/);
});
console.log('REV04-REPORTES: '+pass+' PASS / '+fail+' FAIL'); process.exitCode=fail?1:0;
