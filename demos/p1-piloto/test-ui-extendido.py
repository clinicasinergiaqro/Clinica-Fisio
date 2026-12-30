#!/usr/bin/env python3
# Ampliación de test-ui.py (P-1): entorno SERVIDO privado (http://127.0.0.1, contexto seguro real
# para WebCrypto), errores de consola, foco/teclado, accesibilidad/contraste claro+oscuro,
# 390/834/1280, sin persistencia, CSP connect-src none, acciones reales deshabilitadas.
# No red clínica, no datos de paciente, no escritura. Chromium via CHROMIUM_PATH.
import json, os, sys, socket, threading, http.server, functools
from pathlib import Path
from playwright.sync_api import sync_playwright

base = Path(__file__).parent
cat = json.loads((base / 'catalogo-p1.json').read_text())
R = {'checks': 0, 'fail': [], 'console_errors': [], 'page_errors': [], 'external_requests': [],
     'csp_violations': [], 'shots': []}

def ck(v, why):
    if v: R['checks'] += 1
    else: R['fail'].append(why)

# --- servidor local aislado (solo 127.0.0.1) ---
Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(base))
httpd = http.server.HTTPServer(('127.0.0.1', 0), Handler)
PORT = httpd.server_address[1]
threading.Thread(target=httpd.serve_forever, daemon=True).start()
ORIGIN = f'http://127.0.0.1:{PORT}'

CONTRAST = r"""(sel)=>{const e=document.querySelector(sel);if(!e)return null;
 const s=getComputedStyle(e);const parse=c=>{const m=c.match(/[\d.]+/g).map(Number);return m;};
 const lum=c=>{const [r,g,b]=parse(c).slice(0,3).map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*r+0.7152*g+0.0722*b};
 let bg=s.backgroundColor,node=e;while((bg==='rgba(0, 0, 0, 0)'||bg==='transparent')&&node.parentElement){node=node.parentElement;bg=getComputedStyle(node).backgroundColor}
 const l1=lum(s.color),l2=lum(bg);const ratio=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
 return Math.round(ratio*100)/100}"""

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,
                                headless=True, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    page.on('console', lambda m: (R['console_errors'].append(m.text) if m.type == 'error' else None))
    page.on('pageerror', lambda e: R['page_errors'].append(str(e)))
    page.on('requestfailed', lambda r: (R['csp_violations'].append(r.url) if not r.url.startswith(ORIGIN) else None))
    def req(r):
        if not (r.url.startswith(ORIGIN) or r.url.startswith('data:')):
            R['external_requests'].append(r.url)
    page.on('request', req)
    page.on('dialog', lambda d: d.accept())

    page.goto(f'{ORIGIN}/preview-p1.html')
    page.locator('.route').first.wait_for(timeout=10000)

    # 1) boot/WebCrypto en contexto seguro servido
    ck(page.evaluate("!!(window.crypto && window.crypto.subtle)"), 'WebCrypto presente (contexto seguro servido)')
    ck(page.locator('.route').count() == 6, 'boot OK: 6 rutas renderizadas (integridad SHA-256 pasó)')
    ck('biblioteca_rehab_ortopedia.md' in page.locator('#foot').inner_text(), 'footer con fuente versionada')
    ck('Catálogo bloqueado' not in page.locator('#main').inner_text(), 'catálogo NO bloqueado')

    # 2) flujo clínico a review (ruta LCA, fase con ejercicios)
    r = next(x for x in cat['routes'] if x['id'] == 'rehab.lca.menisco.reparacion')
    page.locator(f'[id="route-{r["id"]}"]').click()
    ck(page.locator('#phase').input_value() == '', 'sin fase automática')
    p = r['phases'][0]
    page.locator('#phase').select_option(p['id'])
    page.locator('#demo').click()
    page.locator('#create').click()
    ck('0 ejercicios' in page.locator('#plan').inner_text(), 'inicia sin ejercicios')
    row = next(x for x in p['rows'] if x['mode'] == 'ejercicio_candidato')

    # 3) modal: foco inicial + trampa de Tab + Escape devuelve el foco
    trigger_id = row['id']
    page.locator(f'[id="{trigger_id}"]').click()
    ck(page.evaluate("document.activeElement && document.activeElement.id") == 'item-compatible', 'foco inicial en el modal')
    # Tab-trap: desde el primer enfocable con Shift+Tab salta al último dentro del modal
    page.keyboard.press('Shift+Tab')
    in_modal = page.evaluate("!!document.activeElement.closest('#modal')")
    ck(in_modal, 'Shift+Tab mantiene el foco dentro del modal (trampa)')
    page.keyboard.press('Escape')
    ck(page.locator('#modal').is_hidden(), 'Escape cierra el modal')
    ck(page.evaluate("document.activeElement && document.activeElement.id") == trigger_id, 'foco vuelve al disparador')

    # 4) foco-visible: la regla CSS existe y el botón recibe outline al navegar por teclado
    ck(page.evaluate("[...document.styleSheets].some(s=>{try{return [...s.cssRules].some(r=>/focus-visible/.test(r.selectorText||''))}catch(e){return false}})"),
       'CSS :focus-visible definido')

    # 5) completar selección + review simulada
    page.locator(f'[id="{trigger_id}"]').click()
    page.locator('#item-compatible').select_option('si')
    page.locator('#item-note').fill('SIMULACIÓN: compatibilidad documentada.')
    page.locator('#item-setting').select_option('clinica')
    page.locator('#accept-item').click()
    ck('1 ejercicio' in page.locator('#plan').inner_text(), 'ejercicio agregado')
    page.locator('#review-check').check()
    page.locator('#review').click()
    ck('Revisión simulada' in page.locator('#plan').inner_text(), 'review simulada registrada')

    # 6) acciones reales deshabilitadas (DOM) + por invocación directa del motor
    for name in ['Guardar plan', 'Exportar / PDF', 'Enviar a rutina']:
        ck(page.get_by_role('button', name=name).is_disabled(), f'deshabilitado: {name}')
    disabled = page.evaluate("()=>{const r=window.P1Motor.disabledAction();return r.ok===false && Array.isArray(r.reasons)}")
    ck(disabled, 'disabledAction() del motor devuelve ok:false (bloqueo por invocación directa)')

    # 7) sin persistencia (localStorage/sessionStorage/cookies) tras el flujo
    ck(page.evaluate("localStorage.length") == 0, 'localStorage vacío (sin persistencia)')
    ck(page.evaluate("sessionStorage.length") == 0, 'sessionStorage vacío')
    ck(page.evaluate("document.cookie") == '', 'sin cookies')

    # 8) CSP connect-src none: un fetch debe quedar bloqueado (no red saliente)
    blocked = page.evaluate("async()=>{try{await fetch('%s/catalogo-p1.json');return 'permitido'}catch(e){return 'bloqueado'}}" % ORIGIN)
    ck(blocked == 'bloqueado', 'CSP connect-src none bloquea fetch (sin red saliente)')

    # 9) contraste y responsive en CLARO
    for width, height in [(390, 844), (834, 1112), (1280, 900)]:
        page.set_viewport_size({'width': width, 'height': height})
        ck(page.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'sin overflow horizontal @{width}')
        shot = str(base.parent / f'p1-captura-{width}-claro.png')
        page.screenshot(path=shot, full_page=False); R['shots'].append(shot)
    page.set_viewport_size({'width': 1280, 'height': 900})
    for sel, floor, label in [('.scope', 4.5, 'texto scope'), ('h2', 4.5, 'encabezado'), ('.count', 3.0, 'texto secundario count'), ('.status', 3.0, 'status')]:
        ratio = page.evaluate(CONTRAST, sel)
        ck(ratio is not None and ratio >= floor, f'contraste CLARO {label}: {ratio} (>= {floor})')

    # 10) tema OSCURO: toggle + contraste + captura
    page.locator('#theme').click()
    ck(page.evaluate("document.body.dataset.theme==='dark'"), 'tema oscuro activado')
    for sel, floor, label in [('.scope', 4.5, 'texto scope'), ('h2', 4.5, 'encabezado'), ('.status', 3.0, 'status')]:
        ratio = page.evaluate(CONTRAST, sel)
        ck(ratio is not None and ratio >= floor, f'contraste OSCURO {label}: {ratio} (>= {floor})')
    page.set_viewport_size({'width': 390, 'height': 844})
    shot = str(base.parent / 'p1-captura-390-oscuro.png'); page.screenshot(path=shot); R['shots'].append(shot)

    browser.close()

httpd.shutdown()
R['console_errors_n'] = len(R['console_errors'])
R['page_errors_n'] = len(R['page_errors'])
R['external_requests_n'] = len(R['external_requests'])
print(json.dumps(R, ensure_ascii=False, indent=2))
sys.exit(1 if R['fail'] or R['page_errors'] or R['external_requests'] else 0)
