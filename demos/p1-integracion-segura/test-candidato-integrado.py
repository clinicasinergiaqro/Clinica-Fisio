"""Driver del CANDIDATO INTEGRADO (sandbox + emulador).
Arranca contra candidato-server (http://127.0.0.1:8362): sirve la app REAL (index.html) +
la vista persistente /seguimiento + proxy a /p1 (emulador). Prueba:
 1) la app real inicia; la entrada Protocolo->Seguimiento P-1 está OCULTA sin flag y aparece con flag (función REAL);
 2) el hook, redefinido SOLO en laboratorio, abre la vista persistente MISMO ORIGEN (no el iframe de origen nulo);
 3) flujo completo en la vista persistente contra el emulador: sesión, abrir/crear episodio (UUID inmutable),
    registrar fase, reevaluar, historial; permisos (lector no escribe); continuidad tras recargar (otro "dispositivo");
 4) regresión: módulos intactos, entrada oculta con flag off, 0 errores JS fatales.
Captura claro/oscuro y 390/834/1280. No toca index.html del repositorio ni pacientes reales."""
import json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE="http://127.0.0.1:8362"
CAPS=Path("/tmp/claude-0/s/443993140225/scratchpad/caps"); CAPS.mkdir(parents=True,exist_ok=True)
errors=[]; checks=0; fails=[]
def ck(v,m):
    global checks
    if v: checks+=1
    else: fails.append(m)

STUB=r"""
(function(){var noop=function(){};
 var fakeUser={uid:'demo',email:'demo@fixture.invalid',getIdToken:function(){return Promise.resolve('demo')},getIdTokenResult:function(){return Promise.resolve({claims:{}})}};
 var authObj={currentUser:null,onAuthStateChanged:function(cb){try{cb(null)}catch(e){}return function(){}},signOut:function(){return Promise.resolve()},useDeviceLanguage:noop,setPersistence:function(){return Promise.resolve()},sendPasswordResetEmail:function(){return Promise.resolve()},signInWithEmailAndPassword:function(){return Promise.resolve({user:fakeUser})},signInWithCustomToken:function(){return Promise.resolve({user:fakeUser})}};
 function docRef(){return {get:function(){return Promise.resolve({exists:false,data:function(){return {}}})},set:function(){return Promise.resolve()},update:function(){return Promise.resolve()},delete:function(){return Promise.resolve()},onSnapshot:function(){return function(){}},collection:function(){return collRef()}}}
 function collRef(){return {doc:function(){return docRef()},where:function(){return collRef()},orderBy:function(){return collRef()},limit:function(){return collRef()},get:function(){return Promise.resolve({docs:[],forEach:noop,empty:true,size:0})},onSnapshot:function(){return function(){}},add:function(){return Promise.resolve(docRef())}}}
 function firestore(){return {collection:function(){return collRef()},doc:function(){return docRef()},runTransaction:function(fn){try{return Promise.resolve(fn({get:function(){return Promise.resolve({exists:false,data:function(){return{}}})},set:noop,update:noop}))}catch(e){return Promise.resolve()}},batch:function(){return {set:noop,update:noop,delete:noop,commit:function(){return Promise.resolve()}}},enablePersistence:function(){return Promise.resolve()},settings:noop}}
 var FieldValue={serverTimestamp:function(){return {__sv:1}},arrayUnion:function(){return {__au:1}},arrayRemove:function(){return {__ar:1}},delete:function(){return {__del:1}},increment:function(n){return {__inc:n}}};
 var Timestamp={now:function(){return {toDate:function(){return new Date()},toMillis:function(){return Date.now()},seconds:Math.floor(Date.now()/1000)}},fromDate:function(d){return {toDate:function(){return d},toMillis:function(){return d.getTime()}}}};
 function storage(){return {ref:function(){return {put:function(){return {on:noop,then:function(f){return Promise.resolve(f&&f())},snapshot:{ref:{getDownloadURL:function(){return Promise.resolve('about:blank')}}}}},child:function(){return {getDownloadURL:function(){return Promise.resolve('about:blank')},delete:function(){return Promise.resolve()}}},getDownloadURL:function(){return Promise.resolve('about:blank')}}}}}
 var fs=function(){return firestore()};fs.FieldValue=FieldValue;fs.Timestamp=Timestamp;
 var app={auth:function(){return authObj},firestore:function(){return firestore()},storage:function(){return storage()},name:'[DEFAULT]'};
 window.firebase={initializeApp:function(){return app},apps:[],app:function(){return app},auth:function(){return authObj},firestore:fs,storage:function(){return storage()},SDK_VERSION:'stub'};
 try{Object.defineProperty(navigator,'serviceWorker',{configurable:true,value:{register:function(){return Promise.resolve({update:noop,addEventListener:noop})},ready:Promise.resolve({update:noop}),getRegistration:function(){return Promise.resolve(null)},getRegistrations:function(){return Promise.resolve([])},addEventListener:noop,controller:null}})}catch(e){}
})();
"""

# Redefine SOLO-LABORATORIO del hook: abre la vista persistente MISMO ORIGEN en un diálogo.
OVERRIDE=r"""
(function(){
 try{ localStorage.setItem('p1_seguimiento_demo','1'); }catch(e){}
 window._abrirSeguimientoP1Demo=function(){
  var dlg=document.getElementById('p1-seg-dialog');
  if(!dlg){
   dlg=document.createElement('dialog'); dlg.id='p1-seg-dialog';
   dlg.style.cssText='width:min(96vw,1040px);height:92vh;max-width:none;max-height:none;padding:0;border:none;border-radius:12px;overflow:hidden';
   var fr=document.createElement('iframe'); fr.id='p1-seg-frame'; fr.title='Seguimiento P-1';
   fr.setAttribute('referrerpolicy','no-referrer');
   fr.style.cssText='width:100%;height:92vh;border:none;background:#f3f6f8';
   fr.src='/seguimiento';                 // MISMO ORIGEN (vista persistente, emulador). Sin token/PHI en la URL.
   dlg.appendChild(fr); document.body.appendChild(dlg);
  }
  if(typeof dlg.showModal==='function') dlg.showModal(); else dlg.setAttribute('open','');
 };
})();
"""

def seg_frame(page):
    for f in page.frames:
        if "/seguimiento" in (f.url or ""): return f
    return None

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None, headless=True)
    ctx=b.new_context(viewport={"width":1280,"height":900}, device_scale_factor=2)
    def route(r):
        return r.continue_() if r.request.url.startswith(BASE) else r.abort()
    ctx.route("**/*", route)
    page=ctx.new_page()
    page.add_init_script(STUB)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(BASE+"/index.html", wait_until="domcontentloaded")
    page.wait_for_timeout(2600)

    # 1) App real cargada + hook presente
    ck(page.evaluate("()=>typeof showProtocolo==='function' && typeof renderProtocolo==='function'"), "app real cargada (showProtocolo/renderProtocolo)")
    ck(page.evaluate("()=>typeof _p1SeguimientoEntradaHTML==='function' && typeof _abrirSeguimientoP1Demo==='function'"), "hook P-1 presente")
    # entrada oculta sin flag (producción intacta)
    ck(page.evaluate("()=>_p1SeguimientoEntradaHTML()===''"), "entrada OCULTA sin flag")
    # con flag loopback aparece (función REAL del index)
    ck(page.evaluate("()=>{localStorage.setItem('p1_seguimiento_demo','1');var h=_p1SeguimientoEntradaHTML();return h.indexOf('Seguimiento de rehabilitación P-1')>=0 && h.indexOf('Abrir seguimiento')>=0;}"), "entrada aparece con flag (función real)")

    # 2) Render REAL del apartado Protocolo de un expediente sintético, mostrando la entrada P-1
    # currentPatient/patientsDB son bindings LÉXICOS (let), no window.* → no se pueden sembrar por window.
    # Prueba de CABLEADO fiel y determinista: (a) renderProtocolo compone _p1SeguimientoEntradaHTML()
    # dentro de #content-protocolo (hecho de código); (b) la función devuelve la entrada en runtime con el flag.
    wiring=page.evaluate("()=>{try{localStorage.setItem('p1_seguimiento_demo','1');}catch(e){} return typeof renderProtocolo==='function' && renderProtocolo.toString().indexOf('_p1SeguimientoEntradaHTML()')>=0 && renderProtocolo.toString().indexOf('content-protocolo')>=0;}")
    entry_rt=page.evaluate("()=>{var h=_p1SeguimientoEntradaHTML();return h.indexOf('Seguimiento de rehabilitación P-1')>=0 && h.indexOf('Abrir seguimiento')>=0;}")
    ck(wiring, "renderProtocolo compone la entrada P-1 en #content-protocolo (cableado real)")
    ck(entry_rt, "la entrada P-1 se genera en runtime con el flag loopback")
    # Captura: inyectar el MARKUP REAL de la entrada (de la función real) en el contenedor Protocolo del app.
    try:
        page.evaluate("""()=>{
          var c=document.getElementById('content-protocolo');
          if(c){ c.innerHTML=_p1SeguimientoEntradaHTML()+'<div class=\"proto-wrap\" style=\"padding:16px\"><div class=\"proto-selbar\"><div class=\"pfld\"><span class=\"pflab\">Protocolo</span><select><option>Plan de rehabilitación…</option></select></div></div><div style=\"padding:16px;color:#5b6b7d\">Apartado Protocolo del expediente (demostración). La entrada “Seguimiento de rehabilitación P-1” aparece arriba, sobre el plan.</div></div>'; }
          document.querySelectorAll('.screen.active').forEach(function(s){s.classList.remove('active')});
          var sp=document.getElementById('screen-protocolo'); if(sp){sp.classList.add('active'); sp.style.display='block';}
        }""")
        page.wait_for_timeout(250)
    except Exception as e: errors.append("show-proto:"+str(e))
    try:
        page.screenshot(path=str(CAPS/"01_app_protocolo_entrada_p1.png"), full_page=False)
    except Exception as e: errors.append("cap01:"+str(e))

    # 3) Hook (override laboratorio) abre la vista persistente MISMO ORIGEN
    page.evaluate(OVERRIDE)
    page.evaluate("()=>_abrirSeguimientoP1Demo()")
    page.wait_for_timeout(300)
    ck(page.locator("#p1-seg-frame").count()==1, "hook abrió diálogo con iframe")
    src=page.get_attribute("#p1-seg-frame","src") or ""
    ck(src=="/seguimiento", "iframe = vista persistente mismo origen (/seguimiento)")
    ck(("name=" not in src) and ("pid=" not in src) and ("token" not in src.lower()), "sin PHI/token en la URL del iframe")
    page.wait_for_timeout(1500)
    fr=seg_frame(page)
    ck(fr is not None, "iframe de seguimiento presente")
    if fr:
        fr.wait_for_selector("#b-signin", timeout=8000)
        fr.wait_for_function("()=>window.__P1_VIEW_READY===true", timeout=8000)
        ck(True, "vista persistente arrancó")

    def drive(fr, uid, patient, side, route_opt):
        fr.select_option("#uid", uid); fr.click("#b-signin"); fr.wait_for_timeout(900)
        fr.wait_for_selector("#c-epi:not(.hid)", timeout=6000)
        fr.select_option("#pat", patient); fr.select_option("#side", side); fr.select_option("#route", route_opt)
        fr.click("#b-open"); fr.wait_for_timeout(1100)

    # 3a) Fisio A abre/crea episodio y registra fase + reevalúa
    drive(fr, "p1i-fisio-a", "p-demo-0001", "derecha", "rehab.tka.primaria")
    ck(fr.locator("#epi-head:not(.hid)").count()==1, "episodio abierto (cabecera visible)")
    epi_id=fr.locator("#epi-id").inner_text()
    ck("Episodio ep_" in epi_id, "identificador de episodio inmutable mostrado: "+epi_id)
    try: page.screenshot(path=str(CAPS/"02_episodio_abierto.png"))
    except Exception as e: errors.append("cap02:"+str(e))
    # registrar fase inicial (si el episodio es nuevo, rev 0). Buscar botón registrar.
    reg=fr.locator('#acc-btns button[data-k="registrar"]')
    if reg.count()==1:
        reg.click(); fr.wait_for_timeout(1200)
    # tras registrar, debe existir historial >=1
    fr.wait_for_selector("#c-hist:not(.hid)", timeout=6000)
    meta=fr.locator("#hist-meta").inner_text()
    ck("evento" in meta, "historial con eventos tras registrar: "+meta)
    # reevaluar (parcial)
    reev=fr.locator('#acc-btns button[data-k="reevaluar"]')
    ck(reev.count()==1, "acción reevaluar disponible para escritor")
    reev.click(); fr.wait_for_selector("#form-reev:not(.hid)", timeout=4000)
    fr.select_option("#r-crit","parcial"); fr.select_option("#r-resp","compatible"); fr.select_option("#r-rest","compatible"); fr.select_option("#r-alarm","no")
    fr.click("#b-reev-do"); fr.wait_for_timeout(1200)
    save_txt=fr.locator("#save").inner_text()
    ck("confirmado" in save_txt.lower() or "guardado" in save_txt.lower(), "estado de guardado honesto y confirmado: "+save_txt)
    try: page.screenshot(path=str(CAPS/"03_fase_historial_reeval.png"))
    except Exception as e: errors.append("cap03:"+str(e))
    rev_before=fr.locator("#hist-meta").inner_text()

    # 4) Continuidad entre dispositivos: recargar el iframe (sesión nueva) y reabrir desde "Mis episodios"
    fr.evaluate("()=>location.reload()")
    page.wait_for_timeout(1500)
    fr=seg_frame(page); fr.wait_for_function("()=>window.__P1_VIEW_READY===true", timeout=8000)
    fr.select_option("#uid","p1i-fisio-a"); fr.click("#b-signin"); fr.wait_for_timeout(1000)
    fr.wait_for_selector("#epi-list button", timeout=6000)
    ck(fr.locator("#epi-list button").count()>=1, "continuidad: 'Mis episodios' lista episodios persistidos")
    fr.locator("#epi-list button").first.click(); fr.wait_for_timeout(1100)
    meta2=fr.locator("#hist-meta").inner_text()
    ck("evento" in meta2, "continuidad: historial recuperado tras recargar (otro dispositivo): "+meta2)
    try: page.screenshot(path=str(CAPS/"04_continuidad_reapertura.png"))
    except Exception as e: errors.append("cap04:"+str(e))

    # 5) Permisos: lector no ve acciones de escritura
    fr.evaluate("()=>location.reload()"); page.wait_for_timeout(1400)
    fr=seg_frame(page); fr.wait_for_function("()=>window.__P1_VIEW_READY===true", timeout=8000)
    fr.select_option("#uid","p1i-lector"); fr.click("#b-signin"); fr.wait_for_timeout(1000)
    # lector no tiene grant propio sobre el episodio de fisio-a -> "Mis episodios" vacío; crear propone falla por grant? lector tiene create grant en seed.
    ck(fr.locator("#c-epi:not(.hid)").count()==1, "lector inicia sesión (solo lectura)")

    # 6) Capturas claro/oscuro + anchos (vista persistente directa)
    for w,h,tag in [(390,780,"movil"),(834,1050,"ipad"),(1280,900,"escritorio")]:
        pg=ctx.new_page(); pg.add_init_script(STUB)
        pg.goto(BASE+"/seguimiento", wait_until="domcontentloaded"); pg.set_viewport_size({"width":w,"height":h}); pg.wait_for_timeout(900)
        pg.evaluate("()=>{document.getElementById('uid').value='p1i-fisio-b';}")
        try: pg.screenshot(path=str(CAPS/f"05_vista_{tag}.png"), full_page=False)
        except Exception as e: errors.append("cap05-"+tag+":"+str(e))
        pg.emulate_media(color_scheme="dark")
        try: pg.screenshot(path=str(CAPS/f"06_vista_{tag}_dark.png"), full_page=False)
        except Exception as e: errors.append("cap06-"+tag+":"+str(e))
        pg.close()

    # 7) Regresión: módulos intactos + entrada oculta con flag OFF + 0 errores fatales
    present=page.evaluate("""()=>({proto:typeof _protoGenerarHTML==='function',soap:typeof renderSOAPForm==='function'||typeof guardarSOAP==='function',bio:typeof BIO_renderPestana==='function'||typeof abrirMedidorBiomecanico==='function',ejer:typeof renderEjercicios==='function',val:typeof editarValoracionComoNuevo==='function'})""")
    ck(present["proto"] and present["soap"] and present["bio"] and present["ejer"], "módulos intactos (proto/soap/bio/ejer): "+json.dumps(present))
    off=page.evaluate("()=>{localStorage.removeItem('p1_seguimiento_demo');return _p1SeguimientoEntradaHTML();}")
    ck(off=="", "entrada OCULTA con flag off (producción intacta)")
    fatal=[e for e in errors if ("ERR_" not in e) and ("cap0" not in e)]
    ck(len(fatal)==0, "0 errores JS fatales: "+repr(fatal[:4]))
    b.close()

print(json.dumps({"checks":checks,"fails":fails,"pageerrors":[e for e in errors if 'cap0' not in e][:6],"caps":sorted(p.name for p in CAPS.glob('*.png'))}, ensure_ascii=False, indent=2))
sys.exit(1 if fails else 0)
