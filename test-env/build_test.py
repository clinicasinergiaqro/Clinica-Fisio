#!/usr/bin/env python3
# Build de PRUEBA: toma el index.html REAL de producción y produce dist/index.html apuntado a un
# backend de PRUEBAS. Dos destinos (TEST_TARGET):
#   emulator (por defecto) -> proyecto DEMO + Firebase Emulator Suite (localhost) + stub de Sheets.
#   cloud                  -> proyecto Firebase de PRUEBAS de Carlos (lee test-cloud.config.json) +
#                             exec URL del Apps Script de PRUEBAS. NUNCA el de producción.
# No modifica el index.html real. Determinista y auditable (guard-aislamiento.test.js lo verifica).
import re, os, json, pathlib, shutil, subprocess

HERE = pathlib.Path(__file__).resolve().parent   # .../test-env (rutas RELATIVAS al repo)
REPO = HERE.parent                               # raíz del repo
OUT  = HERE / 'dist'; OUT.mkdir(exist_ok=True)
MODE = os.environ.get('TEST_TARGET', 'emulator').strip().lower()

def _candidate_sha():
    """SHA del candidato a probar (p.ej. el de PR #729). Orden: env CANDIDATE_SHA -> candidate.sha -> ''."""
    sha = os.environ.get('CANDIDATE_SHA', '').strip()
    if not sha:
        f = HERE / 'candidate.sha'
        if f.exists():
            for line in f.read_text(encoding='utf-8').splitlines():
                t = line.strip()
                if t and not t.startswith('#'): sha = t.split()[0]; break
    return sha

def _leer_index():
    """Lee EXACTAMENTE el index.html del candidato (por SHA) para que el entorno pruebe/depliegue el
    candidato del PR, no el working tree. Cae al working tree solo si no hay SHA."""
    sha = _candidate_sha()
    if sha:
        r = subprocess.run(['git', '-C', str(REPO), 'show', sha + ':index.html'],
                           capture_output=True, text=True)
        if r.returncode == 0 and r.stdout:
            print('  index.html <- CANDIDATO', sha)
            return r.stdout, sha
        print('  OJO: no pude leer index.html de %s (%s) -> working tree' % (sha, (r.stderr or '').strip()[:80]))
    print('  index.html <- working tree (%s/index.html)' % REPO)
    return (REPO / 'index.html').read_text(encoding='utf-8'), None

PROD_PROJECT = 'clinicasinergia-ec2cf'
PROD_EXEC_ID = 'AKfycbyM9yFDxmP'   # fragmento único del exec de PRODUCCIÓN

cloud = None
if MODE == 'cloud':
    cfgp = HERE / 'test-cloud.config.json'
    assert cfgp.exists(), 'falta test-cloud.config.json (config del proyecto Firebase de PRUEBAS). Ver GUIA_FIREBASE_PRUEBAS.md'
    cloud = json.loads(cfgp.read_text(encoding='utf-8'))
    fc = cloud['firebaseConfig']; ex = cloud['execUrl']
    assert fc.get('projectId') and fc['projectId'] != PROD_PROJECT, 'el projectId de pruebas NO puede ser el de producción'
    assert PROD_EXEC_ID not in ex, 'el execUrl de pruebas NO puede ser el de producción'

html, CAND = _leer_index(); orig = html; changes = []

# 1) VENDORIZAR el SDK/PDF solo en modo EMULADOR (el sandbox bloquea gstatic/cdnjs).
#    En modo CLOUD el build corre en el dispositivo real de Carlos, con internet -> se dejan los CDN.
if MODE == 'emulator':
    html, n = re.subn(r'https://www\.gstatic\.com/firebasejs/10\.12\.2/firebase-(\w+)-compat\.js',
                      r'./vendor/firebase-\1-compat.js', html); changes.append(('sdk gstatic->vendor', n))
    html, n = re.subn(r'https://cdnjs\.cloudflare\.com/ajax/libs/jspdf/2\.5\.1/jspdf\.umd\.min\.js',
                      './vendor/jspdf.umd.min.js', html); changes.append(('jspdf cdnjs->vendor', n))
    html, n = re.subn(r'https://cdnjs\.cloudflare\.com/ajax/libs/html2canvas/1\.4\.1/html2canvas\.min\.js',
                      './vendor/html2canvas.min.js', html); changes.append(('html2canvas cdnjs->vendor', n))

# 2) firebaseConfig de PRODUCCIÓN -> backend de PRUEBAS
PROD_BLOCK = re.search(r'const firebaseConfig = \{.*?\};\s*\n\s*firebase\.initializeApp\(firebaseConfig\);', html, re.S)
assert PROD_BLOCK, 'no se encontró el bloque firebaseConfig de producción'
if MODE == 'cloud':
    newblock = ('  const firebaseConfig = ' + json.dumps(cloud['firebaseConfig'], ensure_ascii=False, indent=2).replace('\n', '\n  ')
                + ';\n  firebase.initializeApp(firebaseConfig);\n  window.__TEST_CLOUD__ = true; /* proyecto Firebase de PRUEBAS (no prod) */')
    exec_url = cloud['execUrl']
    changes.append(('firebaseConfig prod->PRUEBAS cloud', 1))
else:
    newblock = (
'  const firebaseConfig = {\n'
'    apiKey: "fake-api-key-emulator",\n'
'    authDomain: "localhost",\n'
'    projectId: "demo-sinergia-test",\n'
'    storageBucket: "demo-sinergia-test.appspot.com",\n'
'    messagingSenderId: "000000000000",\n'
'    appId: "1:000000000000:web:demotest"\n'
'  };\n'
'  firebase.initializeApp(firebaseConfig);\n'
'  /* TEST: conectar a emuladores locales (nunca toca la nube) */\n'
'  try{ firebase.firestore().useEmulator("127.0.0.1", 8080); }catch(_){}\n'
'  try{ firebase.auth().useEmulator("http://127.0.0.1:9099", {disableWarnings:true}); }catch(_){}\n'
'  try{ firebase.storage().useEmulator("127.0.0.1", 9199); }catch(_){}\n'
'  window.__TEST_EMULADOR__ = true;')
    exec_url = 'http://127.0.0.1:8899/exec'
    changes.append(('firebaseConfig prod->demo+useEmulator', 1))
html = html[:PROD_BLOCK.start()] + newblock + html[PROD_BLOCK.end():]

# 3) APPS_SCRIPT_URL de producción -> stub local (emulator) o exec de PRUEBAS (cloud)
html, n = re.subn(r"const APPS_SCRIPT_URL = '[^']*';", "const APPS_SCRIPT_URL = '" + exec_url + "';", html, count=1)
changes.append(('APPS_SCRIPT_URL prod->pruebas', n))

# 4) FST_STAGING_CONFIG (vestigio) -> demo, por higiene
html, n = re.subn(r'sinergia-staging-51c53', 'demo-sinergia-test', html); changes.append(('staging->demo', n))
# 4b) Neutralizar TODA mención del proyecto de prod (dominios Hosting/redirect, _RUTINA_BASE, comentarios)
repl = (cloud['firebaseConfig']['projectId'] if MODE == 'cloud' else 'demo-sinergia-test')
html, n = re.subn(PROD_PROJECT, repl, html); changes.append(('dominios prod->pruebas', n))
# 5) Service worker OFF en pruebas
html, n = re.subn(r'function _registrarSW\(\)\{', 'function _registrarSW(){ return; /*TEST:no-sw*/', html, count=1)
changes.append(('service worker OFF', n))

(OUT / 'index.html').write_text(html, encoding='utf-8')

if MODE == 'emulator':
    VEND = OUT / 'vendor'; VEND.mkdir(exist_ok=True)
    # Fuente de los vendored (SDK Firebase compat + jspdf + html2canvas). setup.sh la crea con `npm pack`.
    PKG = pathlib.Path(os.environ.get('TEST_VENDOR_SRC', str(HERE / '.vendor-src' / 'package')))
    assert (PKG / 'firebase-app-compat.js').exists(), 'faltan los vendored en %s — corre setup.sh primero' % PKG
    for f in ['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js','firebase-storage-compat.js']:
        shutil.copy(PKG / f, VEND / f)
    for f in ['jspdf.umd.min.js','html2canvas.min.js']:
        src = PKG / 'dist' / f
        if src.exists(): shutil.copy(src, VEND / f)
        else: print('  OJO: no se encontró', src)

# 6) CLOUD: ensamblar dist-site/ CURADO = lo ÚNICO que se despliega a Hosting de PRUEBAS.
#    Solo el index de prueba + los hermanos ESTÁTICOS que el index referencia, cada uno depurado de
#    cualquier string del proyecto de prod. EXCLUYE a propósito rutina.html, prueba-valoracion.html,
#    manifest con refs de prod, ejemplos/ y pruebas/ (traen endpoints de prod y NO se validan aquí).
if MODE == 'cloud':
    SITE = HERE / 'dist-site'
    if SITE.exists(): shutil.rmtree(SITE)
    SITE.mkdir(parents=True)
    (SITE / 'index.html').write_text(html, encoding='utf-8')
    SIBLINGS = ['sinergia_v2.css', 'sinergia_v2.js', 'sinergia_fidelidad.css', 'sinergia_fidelidad.js',
                'medidor-biomecanico.js', 'protocolos.json', 'manifest.webmanifest']
    def _show(rel):
        if CAND:
            r = subprocess.run(['git', '-C', str(REPO), 'show', CAND + ':' + rel], capture_output=True, text=True)
            if r.returncode == 0: return r.stdout
        return (REPO / rel).read_text(encoding='utf-8')
    for rel in SIBLINGS:
        txt = _show(rel).replace(PROD_PROJECT, repl).replace('sinergia-staging-51c53', 'demo-sinergia-test')
        for bad in [PROD_PROJECT, PROD_EXEC_ID]:
            assert bad not in txt, 'FUGA en hermano servido %s -> %s' % (rel, bad)
        (SITE / rel).write_text(txt, encoding='utf-8')
    changes.append(('dist-site curado (index de prueba + %d hermanos limpios)' % len(SIBLINGS), 1))

print('BUILD OK (TEST_TARGET=%s, candidato=%s) -> %s' % (MODE, CAND or 'working-tree', OUT / 'index.html'))
for c,n in changes: print('  - %s: %s' % (c, n))
# Prohibido: endpoints de PRODUCCIÓN específicos. (Un exec de PRUEBAS legítimo también está en
# script.google.com/macros pero con OTRO id de deploy — eso NO es fuga.)
for bad in [PROD_PROJECT, PROD_EXEC_ID]:
    assert bad not in html, 'FUGA: quedó endpoint de prod -> %s' % bad
print('  sanity: 0 endpoints de producción en el build')
