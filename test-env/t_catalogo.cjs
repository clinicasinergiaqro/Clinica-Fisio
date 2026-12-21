// Suite de CATÁLOGO (issue #736): cobertura de datos + 45 casos clínicos + prueba de que el
// dist/index.html CONSTRUIDO contiene exactamente el catálogo/módulo probado (byte-identical).
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const HERE = __dirname;
const CAT = path.join(HERE, 'catalog');
function run(cmd) { execSync(cmd, { cwd: CAT, stdio: 'inherit' }); }
console.log('== catálogo: cobertura (datos + mapas de tejido) ==');
run('node coverage.cjs');
console.log('== catálogo: 45 casos clínicos (3/región, funciones de commit reales) ==');
run('node casos45.cjs');
console.log('== catálogo: el dist/index.html construido contiene el catálogo/módulo probado ==');
const dist = fs.readFileSync(path.join(HERE, 'dist', 'index.html'), 'utf8');
const cat = fs.readFileSync(path.join(CAT, 'catalog_js.txt'), 'utf8').trim();
const tiss = fs.readFileSync(path.join(CAT, 'tissuemaps.js'), 'utf8').trim();
const mod = fs.readFileSync(path.join(CAT, 'newmod.js'), 'utf8').trim();
let fail = 0;
function has(txt, label) { if (dist.indexOf(txt) >= 0) { console.log('  OK ' + label); } else { console.log('  X FALTA ' + label); fail++; } }
has(cat, 'catálogo _VCAP_MAPA (byte-identical)');
has(tiss, 'mapas de tejido _VCAP_FIND/_VCAP_TEJ');
has(mod, 'módulo render/commit tejido-aware');
has('function _vcapFindFor(', 'hallazgos por tejido');
has('Estructuras profundas', 'nota de profundas no palpables');
has('id="n-motivo-ej"', 'ejemplo §4 en motivo de consulta');
has("||_vcapZona()||'_general'", 'sin fallback a hombro');
// invariantes que NO deben romperse
has('function saveDB', 'saveDB intacto');
has('_vcapPushEst', 'almacenamiento estructurado intacto');
has('function _vcapHallazgos', 'valoracion.hallazgos[] intacto');
if (fail) { console.log('CATÁLOGO: ' + fail + ' verificaciones FALLARON'); process.exit(1); }
console.log('✅ suite de catálogo OK (cobertura + 45 casos + dist contiene el módulo probado)');
