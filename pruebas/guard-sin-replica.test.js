'use strict';
/*
 * GUARD ANTI-REGRESIÓN — producción NO debe contener mecanismos de la RÉPLICA de prueba.
 *
 * La página de prueba (prueba-valoracion.html) se construye desde index.html inyectando
 * AISLAMIENTO (CSP connect-src 'none', redefinición de localStorage/sessionStorage/indexedDB
 * con prefijo qaMasterV2::, window.__qaMasterIsolated, saveDB simulado, launcher/banner).
 * Esos mecanismos BLOQUEAN Firebase, la sincronización y el almacenamiento real → NUNCA deben
 * quedar en index.html de producción. Este guard lee index.html y FALLA si aparece alguno.
 *
 * Correr:  node pruebas/guard-sin-replica.test.js
 * (Se recomienda ejecutarlo ANTES de integrar cualquier delta tomado de la página de prueba.)
 */
const fs = require('fs');
const path = require('path');

const INDEX = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(INDEX, 'utf8');

// Cada patrón: [descripción, RegExp]. Si CUALQUIERA aparece en index.html → FALLA.
const PROHIBIDOS = [
  ["CSP de aislamiento (connect-src 'none')", /content\s*=\s*["'][^"']*connect-src\s+['"]?none/i],
  ['prefijo de almacenamiento de la réplica (qaMasterV2::)', /qaMasterV2::/],
  ['bandera de aislamiento (window.__qaMasterIsolated)', /__qaMasterIsolated/],
  ['redefinición de localStorage', /defineProperty\s*\(\s*window\s*,\s*['"]localStorage['"]/],
  ['redefinición de sessionStorage', /defineProperty\s*\(\s*window\s*,\s*['"]sessionStorage['"]/],
  ['redefinición de indexedDB', /defineProperty\s*\(\s*window\s*,\s*['"]indexedDB['"]/],
  ['comentario marcador de la réplica (SINERGIA QA MASTER)', /SINERGIA QA MASTER/],
  ['toast de guardado simulado ("guardada en réplica")', /guardada en r[eé]plica/i],
  ['texto de simulación local', /simulaci[oó]n local/i],
  ['banner de la réplica (RÉPLICA DE PRUEBA)', /R[EÉ]PLICA DE PRUEBA/i],
  ['semilla de prueba (__qaSeed / __STUB)', /__qaSeed|__STUB\b/],
];

let fallos = 0;
for (const [desc, re] of PROHIBIDOS) {
  const m = html.match(re);
  if (m) {
    fallos++;
    // Ubicar la línea para diagnóstico.
    const idx = html.indexOf(m[0]);
    const linea = html.slice(0, idx).split('\n').length;
    console.error(`  ✗ PROHIBIDO en index.html (línea ~${linea}): ${desc}\n      coincidencia: ${JSON.stringify(m[0]).slice(0, 120)}`);
  }
}

if (fallos > 0) {
  console.error(`\nGUARD FALLÓ: index.html contiene ${fallos} mecanismo(s) de la réplica de prueba.`);
  console.error('Quítalos de producción (viven SOLO en prueba-valoracion.html).');
  process.exit(1);
}

// Comprobación positiva: la funcionalidad clínica de Master V2 SÍ debe seguir presente.
const REQUERIDOS = ['_qaCompose', '_qaRead', '_qaPreview', '.qa-interview'];
const faltan = REQUERIDOS.filter((t) => html.indexOf(t) === -1);
if (faltan.length) {
  console.error(`GUARD FALLÓ: faltan piezas clínicas de Master V2 en index.html: ${faltan.join(', ')}`);
  process.exit(1);
}

console.log(`guard-sin-replica: OK — 0 mecanismos de réplica; Master V2 clínico presente (${REQUERIDOS.length}/${REQUERIDOS.length}).`);
