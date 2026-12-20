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

# 3b) CLOUD: sustituto AISLADO de Sheets + arreglo del logo del reporte.
#     El backend Apps Script no existe en pruebas (a propósito, para no tocar producción). En vez de
#     fingir éxito, se enganchan las 3 acciones que el app necesita (getPacientes/savePacientes/leerAgenda)
#     al Firestore REAL del proyecto de pruebas (colección _pruebasSheets): write/read reales, éxito solo
#     si el write se confirma. Así la sincronización se valida de verdad y la agenda carga.
if MODE == 'cloud':
    # (i) Logo del reporte EN PANTALLA: apunta al bucket de prod -> en pruebas no existe (404). Usar el
    #     data-URI embebido (LOGO_B64, ya vive en el index) -> sin imagen externa, sin error.
    html, n = re.subn(
        r"var logo='https://storage\.googleapis\.com/clinicasinergia-ec2cf\.firebasestorage\.app/clinica/sinergia/assets/logo_horizontal\.png';",
        "var logo=(typeof LOGO_B64!=='undefined'?LOGO_B64:'');", html)
    changes.append(('logo del reporte -> data-URI (sin 404)', n))
    # (ii) apple-touch-icon del bucket de prod -> omitido (evita un 404 cosmético en consola)
    html, n = re.subn(r'<link rel="apple-touch-icon"[^>]*>', '<!-- apple-touch-icon omitido en pruebas -->', html)
    changes.append(('apple-touch-icon omitido', n))
    # (iii) Enganchar el sustituto al INICIO de callAppsScriptPrivado (es función LÉXICA, no window.*):
    #       intercepta la acción; si el sustituto no la maneja (undefined) cae al original (RED_ERROR honesto).
    html, n = re.subn(
        r'(async function callAppsScriptPrivado\(action, payload=\{\}, opts=\{\}\)\{)',
        r"\1\n  if(typeof window.__TEST_SHEETS__==='function'){ try{ var _sub=await window.__TEST_SHEETS__(action,payload); if(_sub!==undefined) return _sub; }catch(_subE){} }",
        html, count=1)
    assert n == 1, 'no se pudo enganchar el sustituto en callAppsScriptPrivado'
    changes.append(('hook del sustituto en callAppsScriptPrivado', n))

# 4) FST_STAGING_CONFIG (vestigio) -> demo, por higiene
html, n = re.subn(r'sinergia-staging-51c53', 'demo-sinergia-test', html); changes.append(('staging->demo', n))
# 4b) Neutralizar TODA mención del proyecto de prod (dominios Hosting/redirect, _RUTINA_BASE, comentarios)
repl = (cloud['firebaseConfig']['projectId'] if MODE == 'cloud' else 'demo-sinergia-test')
html, n = re.subn(PROD_PROJECT, repl, html); changes.append(('dominios prod->pruebas', n))
# 5) Service worker OFF en pruebas
html, n = re.subn(r'function _registrarSW\(\)\{', 'function _registrarSW(){ return; /*TEST:no-sw*/', html, count=1)
changes.append(('service worker OFF', n))

# 5b) CLOUD: inyectar el SUSTITUTO de Sheets (Firestore real del proyecto de pruebas) + generar las reglas
#     de pruebas = reglas REALES de producción + 1 colección aislada _pruebasSheets.
if MODE == 'cloud':
    SUB = ("<script>\n"
    "/* SUSTITUTO AISLADO DE SHEETS (solo build de PRUEBAS). El backend Apps Script no existe en pruebas;\n"
    "   en su lugar se usa el Firestore REAL del proyecto de pruebas (coleccion _pruebasSheets). NO finge\n"
    "   exito: savePacientes solo devuelve ok si el write a Firestore se confirma; getPacientes/leerAgenda\n"
    "   leen datos reales. Aislado del clinico (pacientes/sesiones) y de produccion. */\n"
    "window.__TEST_SHEETS__ = async function(action, payload){\n"
    "  payload = payload || {};\n"
    "  var db = firebase.firestore(); var COL = '_pruebasSheets';\n"
    "  if(action==='getPacientes'){\n"
    "    var s = await db.collection(COL).get(); var arr=[]; s.forEach(function(d){ var o=d.data(); if(o) arr.push(o); }); return arr;\n"
    "  }\n"
    "  if(action==='savePacientes'){\n"
    "    var data=(payload&&payload.data)||[]; var b=db.batch(); var n=0;\n"
    "    data.forEach(function(p){ if(p&&p.id){ b.set(db.collection(COL).doc(String(p.id)), p, {merge:true}); n++; } });\n"
    "    await b.commit(); return {ok:true, guardados:n};   /* si falla -> throw -> RED_ERROR (sin fingir) */\n"
    "  }\n"
    "  if(action==='leerAgenda'){\n"
    "    var hoy=(typeof _hoyISOlocal==='function')?_hoyISOlocal():new Date().toISOString().slice(0,10);\n"
    "    var s=await db.collection(COL).get(); var evs=[];\n"
    "    s.forEach(function(d){ var p=d.data()||{}; var f=String(p.date||p.fecha||'').slice(0,10);\n"
    "      if(f===hoy){ evs.push({paciente:(p.name||p.nombre||''), inicio:hoy+'T09:00:00', terapeutas:(p.terapeuta?[p.terapeuta]:[]), sinAsignar:!p.terapeuta}); } });\n"
    "    return {ok:true, eventos:evs};\n"
    "  }\n"
    "  return undefined;   /* otras acciones (IA, etc.) -> caen al original (RED_ERROR honesto en pruebas) */\n"
    "};\n"
    "</script>\n")
    # OJO: el PRIMER </body> vive DENTRO de un document.write (aviso de privacidad) -> inyectar antes
    # del ÚLTIMO </body> (rfind), si no se corrompe ese bloque de script.
    _bi = html.rfind('</body>')
    if _bi != -1:
        html = html[:_bi] + SUB + html[_bi:]
    else:
        html = html + SUB
    changes.append(('sustituto de Sheets inyectado (_pruebasSheets)', 1))

    # Reglas de pruebas = reglas REALES + match aislado _pruebasSheets (tras isWriter, que ya está definido).
    rules_src = (REPO / 'config' / 'firestore.rules').read_text(encoding='utf-8')
    anchor = "        'dulcesalazar_1799@hotmail.com'\n      ];\n    }"
    assert anchor in rules_src, 'no se encontró el fin de isWriter() para insertar la regla de pruebas'
    extra = (anchor + "\n"
    "    // PRUEBAS (solo proyecto de pruebas): tabla aislada que sustituye a Sheets (lista/agenda).\n"
    "    // NO afecta las reglas reales de pacientes/sesiones, que se despliegan intactas.\n"
    "    match /_pruebasSheets/{doc} {\n"
    "      allow read, write: if isWriter();\n"
    "    }")
    rules_out = rules_src.replace(anchor, extra, 1)
    (HERE / 'firestore.pruebas.rules').write_text(rules_out, encoding='utf-8')
    changes.append(('firestore.pruebas.rules generado (reglas reales + _pruebasSheets)', 1))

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
