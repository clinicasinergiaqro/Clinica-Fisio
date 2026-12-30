"""Chromium with local memory harness, actual service; no Auth/Firestore emulation."""
import os, subprocess, json, pathlib
from playwright.sync_api import sync_playwright
p=pathlib.Path(__file__).resolve().parent
env=dict(os.environ,P1_UI_TEST_PORT='19362')
s=subprocess.Popen(['node',str(p/'harness-contexto-ui.js')],env=env,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
checks=0
def ck(x):
 global checks
 assert x
 checks+=1
try:
 assert s.stdout.readline().strip()=='READY'
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.environ.get('P1_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
  page=b.new_page(viewport={'width':390,'height':844},color_scheme='dark')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('dialog',lambda d:d.accept('SIMULACIÓN: archivo de prueba') if d.type=='prompt' else d.accept())
  page.goto('http://127.0.0.1:19362/')
  page.locator('#b-signin').click();page.locator('#b-open').wait_for(state='visible')
  page.locator('#b-open').click();page.get_by_role('button',name='Registrar fase',exact=True).wait_for()
  page.get_by_role('button',name='Registrar fase',exact=True).click()
  ck(page.locator('#ctx-redFlags').input_value()=='');ck(page.locator('#ctx-wound').input_value()=='');ck(page.locator('#ctx-procedure').input_value()=='');ck(not page.locator('#r-confirm').is_checked());ck(page.locator('#phase-target').input_value()=='')
  page.locator('#phase-target').select_option(index=2)
  page.locator('#b-reev-do').click();ck('documenta' in page.locator('#save').inner_text())
  def fill_context():
   for k,val in {'adult':'si','scopeConfirmed':'si','redFlags':'no','conflicting':'no','restrictionsConfirmed':'si','phaseConfirmed':'si','sourceAcknowledged':'si','wound':'estable'}.items():page.locator('#ctx-'+k).select_option(val)
   for k in ['restrictions','criteriaEvidence','goal','procedure','loadOrder','romOrder','braceOrder']:page.locator('#ctx-'+k).fill('SIMULACIÓN: evidencia documentada del caso ficticio.')
   page.locator('#ctx-surgeryDate').fill('2026-12-01')
   page.locator('#r-evidence').fill('SIMULACIÓN: evidencia observada y documentada.')
  fill_context();page.locator('#r-confirm').check();page.locator('#b-reev-do').click()
  page.get_by_role('button',name='Reevaluar fase actual',exact=True).wait_for();ck('Fase 2 de 6' in page.locator('#fase-now').inner_text());ck('Restricciones registradas' in page.locator('#acc-help').inner_text())
  page.get_by_role('button',name='Reevaluar fase actual',exact=True).click();ck(page.locator('#r-crit').input_value()=='no_evaluado');ck(page.locator('#r-evidence').input_value()=='')
  page.locator('#b-copy-context').click();ck(page.locator('#ctx-redFlags').input_value()=='');ck(page.locator('#ctx-criteriaEvidence').input_value()=='');ck('SIMULACIÓN' in page.locator('#ctx-procedure').input_value())
  fill_context()
  for id,value in [('r-crit','consignado'),('r-resp','compatible'),('r-rest','compatible'),('r-alarm','no')]:page.locator('#'+id).select_option(value)
  page.locator('#b-reev-do').click();page.get_by_role('button',name='Considerar siguiente fase',exact=True).wait_for();ck('Fase 2 de 6' in page.locator('#fase-now').inner_text())
  page.get_by_role('button',name='Reevaluar fase actual',exact=True).click();page.locator('#r-alarm').select_option('si')
  page.get_by_role('button',name='Revalorar bloqueo',exact=True).wait_for();ck('bloqueado' in page.locator('#block').inner_text().lower());ck(page.get_by_role('button',name='Considerar siguiente fase',exact=True).count()==0)
  page.get_by_role('button',name='Revalorar bloqueo',exact=True).click();ck(page.locator('#r-alarm').input_value()=='no_evaluado');ck(not page.locator('#r-confirm').is_checked())
  page.locator('#b-reev-cancel').click()
  ck(page.evaluate('document.documentElement.scrollWidth <= innerWidth'));ck(not errors)
  b.close()
 print(json.dumps({'checks':checks,'result':'PASS','mode':'Chromium actual + explicit service memory harness; no Auth/Firestore emulator'},indent=2))
finally:
 s.terminate();s.wait(timeout=5)
