// PRUEBA DE EDICIÓN CONCURRENTE (pedido de Carlos, pre-merge #729).
// Dos clientes INDEPENDIENTES (dos contextos de navegador, dos usuarios escritores distintos) editan el
// MISMO expediente ficticio en Firestore (emulador, REGLAS reales) y se verifica que NO se pierda ningún
// cambio clínico. Usa la función REAL de escritura del app (_persistirHistoricoFirestore con el flag
// silencioso = EXACTAMENTE como saveDB espeja a Firestore para un activo).
//
//  Cliente A (lftaranda)   -> cambia la LATERALIDAD de zona secundaria (campo de #729) : camposHist ['motivo']
//  Cliente B (camislerma)  -> cambia valoracion.eva                                    : camposHist ['valoracion']
//  Ambos hidratan la MISMA línea base; A escribe, luego B escribe (línea base de B ya quedó atrasada).
//  Esperado: AMBOS cambios sobreviven (merge por campo) + el resto del motivo intacto.
const path = require('path');
const { startStatic, startStub, bootApp, fsSet, fsGet } = require('./harness.cjs');
const { chromium } = require('playwright');

(async () => {
  const stat = await startStatic(path.join(__dirname, 'dist'), 8233);
  const stub = await startStub(8899);
  const browser = await chromium.launch({ args: ['--no-sandbox'] });

  const ID = 'p_concurrente_' + Date.now();
  // Semilla: expediente con motivo (incl. lateralidad secundaria = campo de #729), valoracion y dxFuncional.
  await fsSet('pacientes', ID, {
    name: 'ZZ CONCURRENTE',
    motivo: { zonaPrincipal: 'tobillo_pie', lado: 'Derecho', zonasSecundarias: ['hombro'], zonasSecundariasLado: { hombro: 'Izquierdo' }, padecimiento: 'base' },
    valoracion: { eva: '5', rom: 'ROM base' },
    dxFuncional: { dxClinico: 'dx base' },
    updatedAt: Date.now()
  });

  // Dos contextos = dos clientes independientes (auth/storage separados).
  const ctxA = await browser.newContext();
  const ctxB = await browser.newContext();
  const pageA = await ctxA.newPage();
  const pageB = await ctxB.newPage();
  const errsA = await bootApp(pageA, 'lftaranda@gmail.com');
  const errsB = await bootApp(pageB, 'camislerma26@gmail.com');

  // Construye el objeto-paciente local (hidratación) con los valores sembrados. Ambos clientes parten de la
  // MISMA línea base antes de que cualquiera escriba.
  const baseP = () => ({
    id: ID, name: 'ZZ CONCURRENTE',
    motivo: { zonaPrincipal: 'tobillo_pie', lado: 'Derecho', zonasSecundarias: ['hombro'], zonasSecundariasLado: { hombro: 'Izquierdo' }, padecimiento: 'base' },
    valoracion: { eva: '5', rom: 'ROM base' },
    dxFuncional: { dxClinico: 'dx base' }
  });

  // Cliente A: cambia la lateralidad secundaria (Izquierdo -> Derecho) y escribe SOLO 'motivo'.
  const rA = await pageA.evaluate(async (p) => {
    p.motivo.zonasSecundariasLado = { hombro: 'Derecho' };   // cambio clínico de A (#729)
    const r = await _persistirHistoricoFirestore(p, ['motivo'], true);  // silencioso = ruta real del mirror
    return (r && (r.ok || r.sinCambios)) ? 'ok' : ('ERR:' + JSON.stringify(r));
  }, baseP());

  // Cliente B: su línea base es la de ANTES del write de A (hidrató al inicio). Cambia valoracion.eva y
  // escribe SOLO 'valoracion'. No debe pisar el 'motivo' que A acaba de cambiar.
  const rB = await pageB.evaluate(async (p) => {
    p.valoracion.eva = '8';                                  // cambio clínico de B
    const r = await _persistirHistoricoFirestore(p, ['valoracion'], true);
    return (r && (r.ok || r.sinCambios)) ? 'ok' : ('ERR:' + JSON.stringify(r));
  }, baseP());

  // Verificación directa en Firestore (admin, bypass de reglas solo para LEER el resultado).
  const fin = await fsGet('pacientes', ID);
  const latA = fin && fin.motivo && fin.motivo.zonasSecundariasLado && fin.motivo.zonasSecundariasLado.hombro;
  const evaB = fin && fin.valoracion && fin.valoracion.eva;
  const motivoIntacto = fin && fin.motivo && fin.motivo.zonaPrincipal === 'tobillo_pie' && fin.motivo.lado === 'Derecho'
    && Array.isArray(fin.motivo.zonasSecundarias) && fin.motivo.zonasSecundarias[0] === 'hombro';
  const dxIntacto = fin && fin.dxFuncional && fin.dxFuncional.dxClinico === 'dx base';

  const realErrs = [...errsA, ...errsB].filter(e => !/cdnjs|gstatic|jsdelivr|opencv|Failed to fetch|NetworkError|sw\.js|manifest/i.test(e));

  console.log('write A (motivo/lateralidad) =', rA);
  console.log('write B (valoracion.eva)     =', rB);
  console.log('RESULTADO EN FIRESTORE:');
  console.log('  lateralidad secundaria (A, debe "Derecho") =', latA);
  console.log('  valoracion.eva (B, debe "8")               =', evaB);
  console.log('  resto del motivo intacto                   =', motivoIntacto);
  console.log('  dxFuncional intacto                        =', dxIntacto);
  console.log('  pageerrors reales =', realErrs.length, realErrs.slice(0, 4));

  const pass = rA === 'ok' && rB === 'ok' && latA === 'Derecho' && evaB === '8' && motivoIntacto && dxIntacto && realErrs.length === 0;
  console.log('RESULT:', pass
    ? 'PASS (2 clientes, mismo expediente: AMBOS cambios clínicos sobreviven; ninguno se pierde)'
    : 'FAIL (se perdió un cambio clínico o hubo error)');

  await browser.close(); stat.close(); stub.server.close();
  process.exit(pass ? 0 : 1);
})().catch(e => { console.log('RESULT: FAIL (excepción)', (e && e.stack) || e); process.exit(2); });
