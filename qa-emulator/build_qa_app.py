#!/usr/bin/env python3
# Reconstruye la COPIA QA de la app (app/) desde el index.html de produccion del repo,
# aplicando SOLO el cableado de emuladores. NO modifica el repo. Reproducible y SIN SECRETOS:
# las claves/URLs de produccion NO se escriben aqui; se reemplazan por ESTRUCTURA (regex).
# Uso: python3 build_qa_app.py <repo_root> <out_app_dir>
import sys, os, re, shutil
REPO, OUT = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(OUT, 'vendor'), exist_ok=True)
for f in ['index.html','protocolos.json','sw.js','medidor-biomecanico.js','sinergia_v2.css',
          'sinergia_v2.js','sinergia_fidelidad.css','sinergia_fidelidad.js','manifest.webmanifest','rutina.html']:
    shutil.copy(os.path.join(REPO, f), os.path.join(OUT, f))
HERE = os.path.dirname(os.path.abspath(__file__))
for svc in ['app','auth','firestore','storage']:
    shutil.copy(os.path.join(HERE,'node_modules','firebase',f'firebase-{svc}-compat.js'),
                os.path.join(OUT,'vendor',f'firebase-{svc}-compat.js'))

p = os.path.join(OUT,'index.html'); t = open(p,encoding='utf-8').read()
def sub(pat,new,label,flags=0,n_expected=1):
    global t
    t2,c = re.subn(pat,new,t,flags=flags)
    assert c==n_expected, f"[{label}] esperado {n_expected} obtuvo {c}"
    t=t2; print(f"OK {label} ({c})")

DEMO = ('{ apiKey:"demo-qa-no-key", authDomain:"localhost", projectId:"demo-sinergia-qa", '
        'storageBucket:"demo-sinergia-qa.appspot.com", messagingSenderId:"0", appId:"demo-sinergia-qa" }')
# 1) SDK gstatic -> vendor local (4)
sub(r'https://www\.gstatic\.com/firebasejs/10\.12\.2/firebase-(app|auth|firestore|storage)-compat\.js',
    r'./vendor/firebase-\1-compat.js','sdk-compat',n_expected=4)
# 2) firebaseConfig default -> demo (estructura, sin tocar la clave real)
sub(r'const firebaseConfig = \{.*?\};', 'const firebaseConfig = '+DEMO+';','firebaseConfig',flags=re.S)
# 3) FST_STAGING_CONFIG -> demo
sub(r'const FST_STAGING_CONFIG = \{.*?\};','const FST_STAGING_CONFIG = '+DEMO+';','staging',flags=re.S)
# 4) APPS_SCRIPT_URL -> '' (neutraliza backend externo)
sub(r"const APPS_SCRIPT_URL = '[^']*';", "const APPS_SCRIPT_URL = ''; /* QA: backend externo neutralizado */",'apps-script')
# 5) redireccion a *.web.app de produccion -> desactivada
sub(r"if\(/\\\.github\\\.io\$/i\.test\(location\.hostname\)\)\{",
    "if(false /* QA: redireccion a produccion desactivada */){",'redirect-guard')
sub(r"location\.replace\('https://[^']*\.web\.app' \+ path","location.replace('about:blank' + path",'redirect-target')
# 6) inyectar cableado de emuladores tras fbAuth.useDeviceLanguage();
sub(r'(  fbAuth\.useDeviceLanguage\(\);)', r'''\1
  /* === QA EMULATOR WIRING (SOLO copia QA — nunca produccion) === */
  window.__QA_EMULATOR__=true;
  try{ fbAuth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true}); }catch(e){console.error('[QA] emu-auth',e);}
  try{ firebase.firestore().useEmulator('127.0.0.1',8080); }catch(e){console.error('[QA] emu-fs',e);}
  try{ fbStorage.useEmulator('127.0.0.1',9199); }catch(e){console.error('[QA] emu-storage',e);}
  console.log('[QA] Emuladores: Auth 9099 · Firestore 8080 · Storage 9199 ·', firebaseConfig.projectId);''','emu-wiring')
# 7) usuarios QA sinteticos en ROLES_POR_CORREO (tras el ultimo _R(...))
sub(r"(_R\('dulcesalazar_1799','hotmail\.com','DUL','terapeuta','DU'\)\n\);)", r"""\1
/* QA: usuarios sinteticos de prueba (no personal real) — mismos roles que produccion */
Object.assign(ROLES_POR_CORREO, {
  'supervisor.qa@demo-sinergia.test':{name:'QA SUP',role:'supervisor',initials:'QS'},
  'fisio1.qa@demo-sinergia.test':{name:'QA FISIO1',role:'terapeuta',initials:'Q1'},
  'fisio2.qa@demo-sinergia.test':{name:'QA FISIO2',role:'terapeuta',initials:'Q2'}
});""",'roles-qa')
# 8) Service Worker no-op en QA
sub(r'(  function _registrarSW\(\)\{)', r'\1 if(window.__QA_EMULATOR__){ console.log("[QA] SW registration skipped"); return; }','sw-noop')

open(p,'w',encoding='utf-8').write(t)
# la copia QA no conserva claves/SDK-CDN/endpoints de produccion vivos:
for bad in ['gstatic.com/firebasejs','/macros/s/','AIza']:
    assert t.count(bad)==0, f"RESIDUO de produccion: {bad}"
print("OK copia QA en", OUT, "| 0 claves/SDK-CDN/endpoints de produccion vivos en la copia")
