// GUARD DE AISLAMIENTO (constraint #4): el build de PRUEBAS NO puede escribir en Firestore/Storage/Sheets
// de PRODUCCIÓN. Prueba estática (sin red): falla si dist/index.html contiene CUALQUIER endpoint de prod.
// Correr: node guard-aislamiento.test.js
const fs = require('fs'); const path = require('path');
const dist = path.join(__dirname, 'dist', 'index.html');
if (!fs.existsSync(dist)) { console.error('FAIL: no existe dist/index.html (corre build_test.py primero)'); process.exit(2); }
const html = fs.readFileSync(dist, 'utf8');

// Solo se prohíben los endpoints de PRODUCCIÓN específicos. Un exec de PRUEBAS legítimo también vive en
// script.google.com/macros (otro id de deploy) → NO es fuga; por eso no se prohíbe el host genérico.
const PROD = [
  { label: 'projectId de producción (clinicasinergia-ec2cf)', re: /clinicasinergia-ec2cf/ },
  { label: 'exec de Apps Script de producción (AKfycbyM9yFDxmP…)', re: /AKfycbyM9yFDxmP/ },
];
let fail = false;
for (const p of PROD) {
  const hit = p.re.test(html);
  console.log((hit ? 'FAIL ' : 'ok   ') + '0 menciones de: ' + p.label + (hit ? '  <-- FUGA' : ''));
  if (hit) fail = true;
}

// Confirmación positiva de a dónde SÍ apunta el firebaseConfig ACTIVO (el que usa initializeApp).
// En cloud es JSON ("projectId": "..."); si no, cae a la forma JS (projectId: "...") — p.ej. el vestigio staging.
const mPid = html.match(/"projectId":\s*"([^"]+)"/) || html.match(/projectId:\s*"([^"]+)"/);
const emu  = /useEmulator\(/.test(html);
const execM = html.match(/const APPS_SCRIPT_URL = '([^']*)'/);
console.log('—');
console.log('projectId del build   :', mPid ? mPid[1] : '(no encontrado)');
console.log('useEmulator presente  :', emu);
console.log('APPS_SCRIPT_URL        :', execM ? execM[1] : '(no encontrado)');
// el exec debe ser localhost (emulador) o NO contener el id de prod
if (execM && /AKfycbyM9yFDxmP/.test(execM[1])) { console.log('FAIL: APPS_SCRIPT_URL es el de producción'); fail = true; }

// CLOUD: dist-site/ es TODO lo que se sube a Hosting de PRUEBAS → cada archivo servido debe estar limpio.
const site = path.join(__dirname, 'dist-site');
if (fs.existsSync(site)) {
  const files = fs.readdirSync(site).filter(f => fs.statSync(path.join(site, f)).isFile());
  console.log('—');
  console.log('dist-site (archivos a desplegar): ' + files.join(', '));
  for (const f of files) {
    const t = fs.readFileSync(path.join(site, f), 'utf8');
    for (const p of PROD) {
      if (p.re.test(t)) { console.log('FAIL dist-site/' + f + ' contiene ' + p.label + '  <-- FUGA'); fail = true; }
    }
  }
  if (!fail) console.log('ok   dist-site: 0 endpoints de producción en los ' + files.length + ' archivos servidos');
}

console.log('\n==== GUARD AISLAMIENTO: ' + (fail ? 'FALLÓ (hay fuga a producción)' : 'PASA (0 endpoints de producción)') + ' ====');
process.exit(fail ? 1 : 0);
