from playwright.sync_api import sync_playwright
import json
from pathlib import Path
base=Path(__file__).parent
cat=json.loads((base/'catalogo-p1.json').read_text())
counts={'routes':0,'viewports':0,'checks':0,'network_external':0,'page_errors':[]}
def ck(v, why):
    assert v,why
    counts['checks']+=1
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH') or None,headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1280,'height':900})
    page.on('pageerror',lambda e:counts['page_errors'].append(str(e)))
    def req(r):
        if not r.url.startswith('file:'):
            counts['network_external']+=1
    page.on('request',req)
    page.on('dialog',lambda d:d.accept())
    page.goto((base/'preview-p1.html').as_uri())
    page.locator('.route').first.wait_for()
    ck(page.locator('.route').count()==6,'6 routes')
    for ix,r in enumerate(cat['routes']):
        page.locator('[id="route-'+r['id']+'"]').click()
        ck(page.locator('#phase').input_value()=='','no auto phase')
        page.locator('#create').click()
        ck(page.locator('#errors').inner_text().find('No se puede continuar')>=0,'explicit gate')
        p=r['phases'][0]
        page.locator('#phase').select_option(p['id'])
        page.locator('#demo').click()
        page.locator('#ctx-redFlags').select_option('si')
        page.locator('#create').click()
        ck('señales de alarma' in page.locator('#errors').inner_text().lower(),'alarm gate')
        page.locator('#ctx-redFlags').select_option('no')
        page.locator('#create').click()
        ck('0 ejercicios' in page.locator('#plan').inner_text(),'no auto exercises')
        row=next(x for x in p['rows'] if x['mode']=='ejercicio_candidato')
        page.locator('[id="'+row['id']+'"]').click()
        page.locator('#accept-item').click()
        ck('No se puede continuar' in page.locator('#item-errors').inner_text(),'item compatibility gate')
        page.locator('#item-compatible').select_option('si')
        page.locator('#item-note').fill('SIMULACIÓN: compatibilidad documentada.')
        page.locator('#item-setting').select_option('clinica')
        page.locator('#accept-item').click()
        ck('1 ejercicio' in page.locator('#plan').inner_text(),'selected item')
        page.locator('#review-check').check()
        page.locator('#review').click()
        ck('Revisión simulada · NO prescripción' in page.locator('#plan').inner_text(),'mock review')
        page.locator('[id="edit-'+row['id']+'"]').click()
        page.locator('#item-dose').select_option('ajuste_manual')
        page.locator('#manual-dose').fill('SIMULACIÓN: 1 unidad.')
        page.locator('#reason').fill('SIMULACIÓN: ajuste ficticio.')
        page.locator('#accept-item').click()
        ck('Borrador · requiere revisión' in page.locator('#plan').inner_text(),'review invalidated')
        ck(page.get_by_role('button',name='Guardar plan').is_disabled(),'disabled real save')
        counts['routes']+=1
        if ix==0:
            for width,height in [(1280,900),(834,1112),(390,844)]:
                page.set_viewport_size({'width':width,'height':height})
                ck(page.evaluate('document.documentElement.scrollWidth<=innerWidth'),'no horizontal overflowing '+str(width))
                page.locator('header').scroll_into_view_if_needed()
                page.screenshot(path=str(base/f'captura-{width}.png'),full_page=False)
                counts['viewports']+=1
            page.set_viewport_size({'width':1280,'height':900})
            page.locator('#theme').click()
            ck(page.evaluate("document.body.dataset.theme==='dark'"),'dark')
            page.locator('#theme').click()
        page.locator('#reset').click()
    ck(counts['network_external']==0,'offline');ck(not counts['page_errors'],'no JS errors')
    browser.close()
print(json.dumps(counts,ensure_ascii=False,indent=2))
