"""QA real en navegador del candidato de integración P-1 (seguimiento en expediente).
Loopback, sin red externa, expedientes sintéticos, sin persistencia real. Para Code."""
import json, os, threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from playwright.sync_api import sync_playwright

base = Path(__file__).parent
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(
    type("Q", (SimpleHTTPRequestHandler,), {"log_message": lambda *a: None}), directory=base))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/seguimiento-p1.html"
checks = 0; errors = []; extern = []
def ck(v, m):
    global checks
    assert v, m
    checks += 1

with sync_playwright() as pw:
    engine = os.environ.get("P1_BROWSER", "chromium")
    browser = getattr(pw, engine).launch(executable_path=os.environ.get("CHROMIUM_PATH") or None, headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: extern.append(r.url) if not r.url.startswith(f"http://127.0.0.1:{server.server_port}/") else None)
    page.goto(url); page.locator("#exp").wait_for()
    page.wait_for_function("() => document.querySelector('#nav .protonav')")

    # ---- Boot + aislamiento visible ----
    ck("Candidato aislado" in page.locator("#foot").inner_text(), "footer source")
    ck("no guardado" in page.locator(".testbanner").inner_text(), "test banner present")
    ck(page.locator("#nav .protonav").count() == 2, "protocolo nav: legacy + seguimiento")
    ck(page.locator("#nav .protonav.active").inner_text().startswith("Seguimiento"), "seguimiento active")

    def seg(): return page.locator("#seg").inner_text()
    def steps(): return page.locator("#seg .phase-step").count()

    # ---- Flujo completo sobre el primer episodio (TKA, 6 fases) ----
    ck("Sin fase registrada" in seg(), "no phase registered initially")
    phases = page.evaluate("() => P1_CATALOGO.routes.find(r=>r.id==='rehab.tka.primaria').phases.map(p=>p.id)")
    ck(steps() == 6, "map shows 6 phases")

    # registrar fase intermedia (fase 2)
    page.locator("#reg-phase").select_option(phases[1])
    page.locator("#reg-note").fill("SIMULACIÓN: registro inicial de fase intermedia documentado.")
    page.locator("#btn-registrar").click()
    ck("Fase 2 de 6" in seg(), "registered intermediate phase 2")
    ck("Sin constancia" in page.locator("#seg .phase-step").nth(0).inner_text(), "previous phase has no constancia (not fulfilled)")
    ck("Documentada previamente" not in page.locator("#seg .phase-step").nth(0).inner_text(), "previous NOT marked fulfilled/documented")
    ck(page.locator("#seg .histitem").count() == 1, "history has 1 event")

    # reevaluación parcial -> MANTENER_REEVALUAR, sin botón avanzar
    for sid, val in [("#rev-criteria","parcial"),("#rev-response","compatible"),("#rev-restrictions","compatible"),("#rev-alarm","no")]:
        page.locator(sid).select_option(val)
    page.locator("#rev-evidence").fill("SIMULACIÓN: criterios parciales observados.")
    page.locator("#btn-reevaluar").click()
    ck(page.locator("#btn-avanzar").count() == 0, "partial cannot advance")

    # reevaluación consignada -> CONSIDERAR, aparece avanzar
    page.locator("#rev-criteria").select_option("consignado")
    page.locator("#rev-evidence").fill("SIMULACIÓN: criterios de salida consignados y respuesta compatible.")
    page.locator("#btn-reevaluar").click()
    ck("Considerar reevaluar la siguiente fase" in seg() or "considerar reevaluar la siguiente fase" in seg(), "consider next")
    ck(page.locator("#btn-avanzar").count() == 1, "advance available after valid reeval")

    # avanzar explícito a fase 3
    page.locator("#chg-note").fill("SIMULACIÓN: decisión clínica explícita de avanzar a la siguiente fase.")
    page.locator("#btn-avanzar").click()
    ck("Fase 3 de 6" in seg(), "advanced to phase 3")
    ck("Documentada previamente" in page.locator("#seg .phase-step").nth(1).inner_text(), "phase 2 now documented previously")

    # alarma -> bloqueo inmediato, no se pulsa registro
    page.locator("#rev-alarm").select_option("si")
    ck("Bloqueada" in seg() or "bloquea" in seg().lower(), "alarm blocks")
    ck(page.locator("#btn-reevaluar").count() == 0, "no reeval while blocked")
    ck(page.locator("#btn-revalorar").count() == 1, "revalorar available while blocked")
    ck("held" in (page.locator("#seg .phase-step.held").count() and "held" or ""), "a phase is held in map")

    # revalorar bloqueo (misma fase, explícito)
    page.locator("#rev-note").fill("SIMULACIÓN: nueva valoración ficticia explícita y compatible de la misma fase.")
    page.locator("#btn-revalorar").click()
    ck(page.locator("#btn-reevaluar").count()==0,"note alone cannot release hold")
    for sid,val in [("#hold-alarm","no"),("#hold-restrictions","compatible"),("#hold-response","compatible")]:
        page.locator(sid).select_option(val)
    page.locator("#hold-confirm").check()
    page.locator("#btn-revalorar").click()
    ck(page.locator("#btn-reevaluar").count() == 1, "reeval restored after explicit revaluation")

    # retroceso explícito
    back_phase = phases[1]
    page.locator("#chg-back").select_option(back_phase)
    page.locator("#back-note").fill("SIMULACIÓN: retroceso clínico documentado con motivo.")
    page.locator("#btn-retroceso").click()
    ck("Fase 2 de 6" in seg(), "explicit retroceso")
    hist_n = page.locator("#seg .histitem").count()
    ck(hist_n >= 6, "history append-only keeps all events")

    # ---- Responsive + dark (sobre el estado con historial) ----
    for w, h in [(390, 844), (834, 1112), (1280, 900)]:
        page.set_viewport_size({"width": w, "height": h})
        ck(page.evaluate("() => document.documentElement.scrollWidth <= innerWidth + 1"), f"no overflow at {w}")
        page.screenshot(path=str(base / f"integracion-{w}.png"), full_page=False)
    page.locator("#theme").click()
    page.set_viewport_size({"width": 390, "height": 844})
    page.screenshot(path=str(base / "integracion-390-oscuro.png"))
    page.locator("#theme").click(); page.set_viewport_size({"width": 1280, "height": 900})

    # ---- Modo LECTOR: sin escritura ----
    page.locator("#sel-actor").select_option("LECTOR-DEMO-01")
    ck("modo LECTOR" in seg() or "LECTOR" in seg(), "reader mode shown")
    ck(page.locator("#btn-reevaluar").count() == 0 and page.locator("#btn-registrar").count() == 0, "reader has no write controls")
    page.locator("#sel-actor").select_option("FISIO-DEMO-01")

    # ---- Cambiar episodio: sin arrastrar estado; reabrir conserva ----
    page.locator("#sel-ep").select_option("1")  # distinto caso/lado/ruta
    ck("Sin fase registrada" in seg(), "switching episode does not drag state")
    page.locator("#sel-ep").select_option("0")  # volver al primero
    ck("Fase 2 de 6" in seg(), "reopening shows last recorded state")

    # ---- Otro expediente sintético ----
    page.locator("#sel-exp").select_option("1")
    ck("EXP-β" in page.locator("#exp").inner_text(), "second synthetic expediente")
    ck("Sin fase registrada" in seg(), "independent timeline for other expediente")

    # ---- Recorrido real de las 6 rutas, no solo apertura de dos fixtures ----
    fixture_routes=[["rehab.tka.primaria","rehab.lca.menisco.reparacion","rehab.menisco.meniscectomia"],
                    ["rehab.menisco.reparacion","rehab.tha.primaria","rehab.gtps.conservador"]]
    routes_seen=set()
    for exp,rids in enumerate(fixture_routes):
        page.locator("#sel-exp").select_option(str(exp))
        for ep,rid in enumerate(rids):
            page.locator("#sel-ep").select_option(str(ep))
            pp=page.evaluate("(rid)=>P1_CATALOGO.routes.find(r=>r.id===rid).phases.map(p=>p.id)",rid)
            ck(steps()==len(pp),"phase map matches "+rid);routes_seen.add(rid)
            if page.locator("#reg-phase").count():
                page.locator("#reg-phase").select_option(pp[0])
                page.locator("#reg-note").fill("SIMULACIÓN: registro inicial del recorrido.")
                page.locator("#btn-registrar").click()
            for sid,val in [("#rev-criteria","consignado"),("#rev-response","compatible"),("#rev-restrictions","compatible"),("#rev-alarm","no")]:
                page.locator(sid).select_option(val)
            page.locator("#rev-evidence").fill("SIMULACIÓN: reevaluación documentada en recorrido clínico.")
            page.locator("#btn-reevaluar").click()
            ck(page.locator("#btn-avanzar").count()==1,"current assessment permits only considering next")
            page.locator("#rev-evidence").fill("SIMULACIÓN: cambio de evidencia aún no reevaluado.")
            ck(page.locator("#btn-avanzar").is_disabled(),"pending edit disables advance")
            page.locator("#rev-restrictions").select_option("incompatible")
            ck(page.locator("#btn-avanzar").count()==0,"conflict holds immediately")
            ck("conflicto de restricciones" in seg().lower(),"reason matches conflict")
    ck(len(routes_seen)==6,"all six routes visited and actually exercised")

    # ---- Aislamiento duro ----
    ck(not errors, "no pageerror: " + repr(errors))
    ck(not extern, "no external requests: " + repr(extern))
    ck(page.evaluate("() => localStorage.length===0 && sessionStorage.length===0 && document.cookie===''"), "no persistence")
    ck(page.evaluate("() => typeof window.saveDB==='undefined' && typeof window.firebase==='undefined'"), "no app globals leaked in")
    browser.close()
server.shutdown()
print(json.dumps({"checks": checks, "routes_covered": len(routes_seen), "viewports": 3, "external": extern, "errors": errors, "engine": engine}, ensure_ascii=False, indent=2))
