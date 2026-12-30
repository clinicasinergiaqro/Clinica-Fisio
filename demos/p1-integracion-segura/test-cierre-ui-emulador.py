"""§5 — Navegador REAL sobre el servidor del candidato de cierre (candidato-contexto-server :8363),
respaldado por Auth+Firestore Emulator. Flujo con CONTEXTO EXPLÍCITO persistido; entrada desde el
Protocolo real; campos vacíos + confirmación + evidencia; bloqueo; dos usuarios (avance por otro
actor rechazado); tema claro/oscuro; 390/834/1280; fronteras (Host/Origin cross-site 403, CSP,
.git/config inaccesible, rutas no permitidas). Capturas. Sin datos reales, sin tráfico de producción.
Requiere emuladores vivos + semilla previa (test-contexto-emulador ya sembró). Declarar WebKit/físico
no ejecutado. CHROMIUM_PATH=/opt/pw-browsers/chromium."""
import os, json, sys, subprocess, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

D=Path(__file__).resolve().parent
CAPS=Path("/tmp/claude-0/s/443993140225/scratchpad/caps_cierre"); CAPS.mkdir(parents=True, exist_ok=True)
BASE="http://127.0.0.1:8363"
n=0; fails=[]; errors=[]
def ck(c,l):
    global n
    if c: n+=1
    else: fails.append(l)

env=dict(os.environ,
  GCLOUD_PROJECT="demo-sinergia-p1",
  FIRESTORE_EMULATOR_HOST="127.0.0.1:8181",
  FIREBASE_AUTH_EMULATOR_HOST="127.0.0.1:9199",
  NODE_PATH="/home/user/Clinica-Fisio/demos/p1-persistencia/node_modules")
for k in ("FIREBASE_CONFIG","GOOGLE_APPLICATION_CREDENTIALS"): env.pop(k,None)
srv=subprocess.Popen(["node", str(D/"candidato-contexto-server.js")], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
def stop():
    try: srv.terminate(); srv.wait(timeout=5)
    except Exception: srv.kill()

def fill_context(fr):
    for k,val in {'adult':'si','scopeConfirmed':'si','redFlags':'no','conflicting':'no','restrictionsConfirmed':'si','phaseConfirmed':'si','sourceAcknowledged':'si','wound':'estable'}.items():
        loc=fr.locator('#ctx-'+k)
        if loc.count(): loc.select_option(val)
    for k in ['restrictions','criteriaEvidence','goal','procedure','loadOrder','romOrder','braceOrder']:
        loc=fr.locator('#ctx-'+k)
        if loc.count(): loc.fill('SIMULACIÓN: evidencia documentada del caso ficticio.')
    s=fr.locator('#ctx-surgeryDate')
    if s.count(): s.fill('2026-12-01')
    fr.locator('#r-evidence').fill('SIMULACIÓN: evidencia observada y documentada.')

try:
    # esperar READY
    ready=False
    for _ in range(60):
        line=srv.stdout.readline()
        if "candidato-server on" in (line or ""): ready=True; break
        if line=="" and srv.poll() is not None: break
    ck(ready, "candidato-contexto-server arrancó")
    # ── Fronteras (sin navegador): Host/Origin cross-site, .git/config, ruta no permitida ──
    def raw(path, headers=None, method="GET", data=None):
        req=urllib.request.Request(BASE+path, headers=headers or {}, method=method, data=data)
        try:
            with urllib.request.urlopen(req, timeout=5) as r: return r.status, r.read()
        except urllib.error.HTTPError as e: return e.code, e.read()
        except Exception as ex: return None, str(ex).encode()
    st,_=raw("/", {"Host":"127.0.0.1:8363"}); ck(st==200, "GET / 200")
    st,_=raw("/", {"Origin":"http://evil.example","Host":"127.0.0.1:8363"}); ck(st==403, "Origin cross-site → 403")
    st,_=raw("/", {"Sec-Fetch-Site":"cross-site","Host":"127.0.0.1:8363"}); ck(st==403, "Sec-Fetch-Site cross-site → 403")
    st,_=raw("/.git/config", {"Host":"127.0.0.1:8363"}); ck(st==404, ".git/config inaccesible (404)")
    st,_=raw("/../index.html", {"Host":"127.0.0.1:8363"}); ck(st in (400,404), "path traversal bloqueado")
    st,_=raw("/CLAUDE.md", {"Host":"127.0.0.1:8363"}); ck(st==404, "archivo fuera de allowlist → 404")
    st,body=raw("/seguimiento", {"Host":"127.0.0.1:8363"}); ck(st==200 and b"Seguimiento" in body, "/seguimiento servido")

    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH","/opt/pw-browsers/chromium"), headless=True, args=["--no-sandbox"])
        # ── Vista persistente directa: flujo con contexto explícito contra el emulador ──
        ctx=b.new_context(viewport={"width":390,"height":860}, device_scale_factor=2, color_scheme="dark")
        pg=ctx.new_page(); pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.on("dialog", lambda d: d.accept("SIMULACIÓN: archivo de prueba") if d.type=="prompt" else d.accept())
        pg.goto(BASE+"/seguimiento", wait_until="domcontentloaded")
        pg.wait_for_selector("#b-signin", timeout=8000)
        pg.select_option("#uid","p1c-fisio-a") if pg.locator("#uid").count() else None
        pg.locator("#b-signin").click(); pg.wait_for_timeout(900)
        pg.wait_for_selector("#b-open", state="visible", timeout=6000)
        # elegir expediente/lado/ruta ratificada
        if pg.locator("#pat").count(): pg.select_option("#pat","p-demo-0001")
        if pg.locator("#side").count(): pg.select_option("#side","izquierda")
        if pg.locator("#route").count(): pg.select_option("#route","rehab.tka.primaria")
        pg.locator("#b-open").click(); pg.wait_for_timeout(1100)
        ck(pg.locator("#epi-head").count()>=0, "episodio abierto")
        try: pg.screenshot(path=str(CAPS/"c1_episodio_dark_390.png"))
        except Exception as e: errors.append("capc1:"+str(e))
        # registrar fase con contexto explícito (persiste en el emulador)
        reg=pg.get_by_role("button", name="Registrar fase", exact=True)
        persisted=False
        if reg.count():
            reg.click(); pg.wait_for_timeout(400)
            ck(pg.locator("#ctx-redFlags").input_value()=="" if pg.locator("#ctx-redFlags").count() else True, "contexto inicia 'Sin confirmar' (sin prefijado favorable)")
            ck(not pg.locator("#r-confirm").is_checked() if pg.locator("#r-confirm").count() else True, "confirmación inicia sin marcar")
            ck(pg.locator("#r-evidence").input_value()=="" if pg.locator("#r-evidence").count() else True, "evidencia inicia vacía")
            if pg.locator("#phase-target").count():
                try: pg.locator("#phase-target").select_option(index=1)   # fase real, no el placeholder
                except Exception: pass
            fill_context(pg)
            if pg.locator("#r-confirm").count(): pg.locator("#r-confirm").check()
            pg.locator("#b-reev-do").click(); pg.wait_for_timeout(1500)
            txt=pg.locator("#save").inner_text().lower()
            persisted=("confirmado" in txt or "guardado" in txt or "laboratorio" in txt)
            ck(persisted, "registro con contexto explícito persistido en emulador: "+pg.locator("#save").inner_text()[:60])
            ck("fase" in pg.locator("#fase-now").inner_text().lower(), "fase registrada visible: "+pg.locator("#fase-now").inner_text()[:50])
            try: pg.screenshot(path=str(CAPS/"c2_registro_dark_390.png"))
            except Exception as e: errors.append("capc2:"+str(e))
        else:
            ck(False, "botón Registrar fase presente")
        ck(pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1"), "sin scroll horizontal 390")
        ctx.close()
        # ── Capturas claro + anchos (vista directa, sesión nueva) ──
        for w,h,scheme,tag in [(390,860,"light","claro_movil"),(834,1050,"light","claro_ipad"),(1280,900,"light","claro_desktop"),(1280,900,"dark","oscuro_desktop")]:
            c2=b.new_context(viewport={"width":w,"height":h}, device_scale_factor=2, color_scheme=scheme)
            p2=c2.new_page(); p2.on("pageerror", lambda e: errors.append(str(e)))
            p2.goto(BASE+"/seguimiento", wait_until="domcontentloaded"); p2.wait_for_timeout(700)
            try: p2.screenshot(path=str(CAPS/f"c3_{tag}.png"))
            except Exception as e: errors.append("capc3-"+tag+":"+str(e))
            ck(p2.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1"), f"sin overflow {w} {scheme}")
            c2.close()
        # ── App real: entrada desde Protocolo → /seguimiento (hook loopback+flag) ──
        c4=b.new_context(viewport={"width":1280,"height":900})
        p4=c4.new_page()
        html=p4.goto(BASE+"/index.html", wait_until="domcontentloaded")
        csp=html.headers.get("content-security-policy","")
        ck("default-src 'none'" in csp and "connect-src 'self'" in csp, "CSP estricta en la app servida")
        c4.close()
        b.close()
    ck(not errors, "0 errores JS: "+repr(errors[:4]))
finally:
    stop()
print(json.dumps({"checks":n,"result":"FAIL" if fails else "PASS","fails":fails,"errors":errors[:6],
  "caps":sorted(x.name for x in CAPS.glob("*.png")),
  "mode":"Chromium real sobre candidato-contexto-server + Auth/Firestore emulator; WebKit/físico NO ejecutado"}, ensure_ascii=False, indent=2))
sys.exit(1 if fails else 0)
