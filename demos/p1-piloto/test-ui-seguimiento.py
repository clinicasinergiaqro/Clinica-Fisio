"""Real browser QA for Code; no external traffic, no real patient, served on loopback."""
import json, os, shutil, threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from playwright.sync_api import sync_playwright
base=Path(__file__).parent
cat=json.loads((base/'catalogo-p1.json').read_text())
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=base)); threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/preview-p1.html"
checks=0; extern=[]; errors=[]
def ck(value, msg):
    global checks
    assert value,msg
    checks+=1
with sync_playwright() as pw:
    engine=os.environ.get('P1_BROWSER','chromium')
    browser=getattr(pw,engine).launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,headless=True)
    page=browser.new_page(viewport={'width':1280,'height':900})
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda req:extern.append(req.url) if not req.url.startswith(f"http://127.0.0.1:{server.server_port}/") else None)
    page.on('dialog',lambda d:d.accept())
    page.goto(url);page.locator('.route').first.wait_for()
    for idx,r in enumerate(cat['routes']):
        page.locator('[id="route-'+r['id']+'"]').click()
        p=r['phases'][0];row=next(x for x in p['rows'] if x['mode']=='ejercicio_candidato')
        ck(page.locator('.phase-step').count()==len(r['phases']),'route phase count')
        ck(page.locator('#phase').input_value()=='','no auto phase')
        page.locator('[id="track-'+p['id']+'"]').click()
        ck('En consulta' in page.locator('#phase-quick').inner_text(),'selected not confirmed')
        page.locator('#demo').click();page.locator('#create').click()
        ck('Registrada (demo)' in page.locator('#phase-quick').inner_text(),'validated selected phase')
        ck(page.locator('[id="track-'+r['phases'][1]['id']+'"]').is_disabled(),'draft cannot jump')
        page.locator('#track-criteria').select_option('consignado')
        page.locator('#track-response').select_option('compatible')
        page.locator('#track-restrictions').select_option('compatible')
        page.locator('#track-alarm').select_option('no')
        page.locator('#track-evidence').fill('SIMULACIÓN: evaluación ficticia completa.')
        page.locator('#track-assess').click()
        ck('Considerar reevaluar la siguiente fase' in page.locator('#track-result').inner_text(),'next not auto')
        ck(page.locator('#phase').input_value()==p['id'],'phase stays the same')
        if idx==0:
            for width,height in [(390,844),(834,1112),(1280,900)]:
                page.set_viewport_size({'width':width,'height':height})
                ck(page.evaluate('document.documentElement.scrollWidth<=innerWidth'),'overflow')
                page.locator('#phase-quick').scroll_into_view_if_needed()
                page.screenshot(path=str(base/f'seguimiento-{width}.png'),full_page=False)
                page.locator('#phase-tracker').scroll_into_view_if_needed()
                page.screenshot(path=str(base/f'trayecto-{width}.png'),full_page=False)
            page.locator('#theme').click()
            page.set_viewport_size({'width':390,'height':844})
            page.locator('#phase-tracker').scroll_into_view_if_needed()
            page.screenshot(path=str(base/'trayecto-390-oscuro.png'))
            page.locator('#theme').click();page.set_viewport_size({'width':1280,'height':900})
        page.locator('#track-alarm').select_option('si')
        ck('Bloqueada' in page.locator('#phase-quick').inner_text(),'hold visible')
        ck(page.locator('[id="'+row['id']+'"]').is_disabled(),'no exercise after alarm')
        ck(page.locator('#review').is_disabled(),'no review after alarm')
        page.locator('#reset').click()
        ck(page.locator('#ctx-redFlags').input_value()=='unknown','no forged resolution')
        page.locator('#create').click();ck('señales de alarma' in page.locator('#errors').inner_text(),'fail closed')
        page.locator('#demo').click();page.locator('#create').click();page.locator('#track-restrictions').select_option('incompatible')
        ck('Bloqueada' in page.locator('#phase-quick').inner_text(),'restriction hold')
        page.locator('#reset').click()
    ck(not errors,'no pageerror');ck(not extern,'no external requests')
    ck(page.evaluate('localStorage.length===0&&sessionStorage.length===0&&document.cookie===""'),'no persistence')
    browser.close()
server.shutdown()
print(json.dumps({'checks':checks,'routes':6,'viewports':3,'external':extern,'errors':errors,'engine':engine},ensure_ascii=False,indent=2))
