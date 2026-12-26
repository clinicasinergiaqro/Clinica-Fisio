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
console.log('== rediseño UX v2: 10 puntos de simplificación (herencia, 3 toques, editar/eliminar) ==');
run('node redesign.cjs');
console.log('== P1: regresión de las 3 incidencias de la auditoría (contradicción, texto manual, edición segura) ==');
run('node p1.cjs');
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
has('🔒 Profundas (', 'nota de profundas no palpables (compacta v2)');
has('id="n-motivo-ej"', 'ejemplo §4 en motivo de consulta');
has("||_vcapZona()||'_general'", 'sin fallback a hombro');
// rediseño UX v2 presente en el dist
has('function _vcapZonaBar(', 'barra de zona heredada (Cambiar zona)');
has('function _vcapAddedList(', 'hallazgos contraídos con editar/eliminar');
has('function _vcapEditPal(', 'editar hallazgo de palpación');
has('Ver todas las estructuras', '«Ver todas» plegable');
has('function _vcapRebuildText(', 'espejo de texto reconstruido desde estructurado');
// correcciones P1 (auditorías 1ª y 2ª de ChatGPT) presentes en el dist
has('function _vcapAxis(', 'P1.1 (2ª) eje semántico del hallazgo');
has('function _vcapHallConflict(', 'P1.1 (2ª) exclusión semántica por atributo');
has('revisa: hallazgos contradictorios', 'P1.1 validación de contradicción antes de agregar');
has('registros SEPARADOS', 'P1.1 (2ª) contradicción entre registros separados');
has('BLOQUES INDEPENDIENTES', 'P1 (3ª) separación manual/generado por bloques independientes');
has('_genBlock', 'P1 (3ª) bloque generado determinista (no se re-parsea; sin split(";"))');
has('x.id!==b._editId', 'P1.3 edición segura (dup no destructivo que excluye el registro editado)');
// invariantes que NO deben romperse
has('function saveDB', 'saveDB intacto');
has('_vcapPushEst', 'almacenamiento estructurado intacto');
has('function _vcapHallazgos', 'valoracion.hallazgos[] intacto');
if (fail) { console.log('CATÁLOGO: ' + fail + ' verificaciones FALLARON'); process.exit(1); }
console.log('✅ suite de catálogo OK (cobertura + 45 casos + dist contiene el módulo probado)');
