"""Regresión del index.html REAL con el hook de integración P-1.
Stub de Firebase + SW neutralizado (NO toca producción): confirma que la app
sigue iniciando sin errores, que la entrada de seguimiento está OCULTA por defecto
(sin flag), que aparece con el flag, y que el candidato se abre en iframe sandbox
de origen nulo sin exponer datos. No inicia sesión ni toca pacientes reales."""
import json, os, threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]  # repo root
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(
    type("Q", (SimpleHTTPRequestHandler,), {"log_message": lambda *a: None}), directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
port = server.server_port
url = f"http://127.0.0.1:{port}/index.html"

STUB = r"""
(function(){
  var noop=function(){};
  var fakeUser={uid:'demo',email:'cfag1092@gmail.com',getIdToken:function(){return Promise.resolve('demo')},getIdTokenResult:function(){return Promise.resolve({claims:{}})}};
  var authObj={currentUser:null,onAuthStateChanged:function(cb){try{cb(null)}catch(e){}return function(){}},
    signOut:function(){return Promise.resolve()},useDeviceLanguage:noop,setPersistence:function(){return Promise.resolve()},
    sendPasswordResetEmail:function(){return Promise.resolve()},signInWithEmailAndPassword:function(){return Promise.resolve({user:fakeUser})},
    signInWithCustomToken:function(){return Promise.resolve({user:fakeUser})}};
  function docRef(){return {get:function(){return Promise.resolve({exists:false,data:function(){return {}}})},set:function(){return Promise.resolve()},update:function(){return Promise.resolve()},delete:function(){return Promise.resolve()},onSnapshot:function(){return function(){}},collection:function(){return collRef()}}}
  function collRef(){return {doc:function(){return docRef()},where:function(){return collRef()},orderBy:function(){return collRef()},limit:function(){return collRef()},get:function(){return Promise.resolve({docs:[],forEach:noop,empty:true,size:0})},onSnapshot:function(){return function(){}},add:function(){return Promise.resolve(docRef())}}}
  function firestore(){return {collection:function(){return collRef()},doc:function(){return docRef()},runTransaction:function(fn){try{return Promise.resolve(fn({get:function(){return Promise.resolve({exists:false,data:function(){return{}}})},set:noop,update:noop}))}catch(e){return Promise.resolve()}},batch:function(){return {set:noop,update:noop,delete:noop,commit:function(){return Promise.resolve()}}},enablePersistence:function(){return Promise.resolve()},settings:noop}}
  var FieldValue={serverTimestamp:function(){return {__sv:1}},arrayUnion:function(){return {__au:1}},arrayRemove:function(){return {__ar:1}},delete:function(){return {__del:1}},increment:function(n){return {__inc:n}}};
  var Timestamp={now:function(){return {toDate:function(){return new Date()},toMillis:function(){return Date.now()},seconds:Math.floor(Date.now()/1000)}},fromDate:function(d){return {toDate:function(){return d},toMillis:function(){return d.getTime()}}}};
  function storage(){return {ref:function(){return {put:function(){return {on:noop,then:function(f){return Promise.resolve(f&&f())},snapshot:{ref:{getDownloadURL:function(){return Promise.resolve('about:blank')}}}}},child:function(){return {getDownloadURL:function(){return Promise.resolve('about:blank')},delete:function(){return Promise.resolve()}}},getDownloadURL:function(){return Promise.resolve('about:blank')},putString:function(){return {then:function(f){return Promise.resolve(f&&f())}}}}}}}
  var fs=function(){return firestore()}; fs.FieldValue=FieldValue; fs.Timestamp=Timestamp;
  var app={auth:function(){return authObj},firestore:function(){return firestore()},storage:function(){return storage()},name:'[DEFAULT]'};
  window.firebase={initializeApp:function(){return app},apps:[],app:function(){return app},auth:function(){return authObj},firestore:fs,storage:function(){return storage()},SDK_VERSION:'stub'};
  try{Object.defineProperty(navigator,'serviceWorker',{configurable:true,value:{register:function(){return Promise.resolve({update:noop,addEventListener:noop,installing:null,waiting:null})},ready:Promise.resolve({update:noop}),getRegistration:function(){return Promise.resolve(null)},getRegistrations:function(){return Promise.resolve([])},addEventListener:noop,controller:null}})}catch(e){}
})();
"""

errors=[]; checks=0
def ck(v,m):
    global checks
    assert v,m
    checks+=1

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None, headless=True)
    ctx=b.new_context(viewport={"width":1280,"height":900})
    # Bloquear TODO lo externo (gstatic firebase, CDNs) para que el stub no se sobrescriba y no haya red real.
    def route(r):
        u=r.request.url
        if u.startswith(f"http://127.0.0.1:{port}/"):
            return r.continue_()
        return r.abort()
    ctx.route("**/*", route)
    page=ctx.new_page()
    page.add_init_script(STUB)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(url, wait_until="domcontentloaded")
    page.wait_for_timeout(2500)  # dejar correr initApp

    # 1) La app inició y tiene cuerpo renderizado (login o principal), sin excepción fatal de arranque.
    ck(page.locator("body").count()==1, "body present")
    ck(page.evaluate("()=>typeof showProtocolo==='function'"), "app code loaded (showProtocolo defined)")
    ck(page.evaluate("()=>typeof renderProtocolo==='function' && typeof _abrirSeguimientoP1Demo==='function'"), "hook functions present at runtime")

    # 2) Entrada de seguimiento OCULTA por defecto (sin flag).
    ck(page.evaluate("()=>_p1SeguimientoEntradaHTML()===''"), "entry hidden without flag (prod unchanged)")
    # 3) Con flag aparece.
    ck(page.evaluate("()=>{localStorage.setItem('p1_seguimiento_demo','1');var h=_p1SeguimientoEntradaHTML();localStorage.removeItem('p1_seguimiento_demo');return h.indexOf('Abrir seguimiento')>=0;}"), "entry appears with flag")

    # 4) Invocación directa sin flag no crea diálogo. Solo loopback explícito.
    page.evaluate("()=>_abrirSeguimientoP1Demo()")
    ck(page.locator("#p1-seg-dialog").count()==0,"direct call without flag fails closed")
    page.evaluate("()=>{localStorage.setItem('p1_seguimiento_demo','1');_abrirSeguimientoP1Demo();localStorage.removeItem('p1_seguimiento_demo')}")

    ck(page.locator("#p1-seg-dialog").count()==1, "dialog created")
    sb=page.get_attribute("#p1-seg-frame","sandbox")
    ck(sb=="allow-scripts", "iframe sandbox = allow-scripts (null origin, no same-origin)")
    ck(page.get_attribute("#p1-seg-frame","referrerpolicy")=="no-referrer","no parent referrer")
    src=page.get_attribute("#p1-seg-frame","src")
    ck("demos/p1-integracion/seguimiento-p1.html" in src, "iframe src = candidate under demos/ (ignored by Hosting)")
    ck(("name=" not in src) and ("nombre=" not in src) and ("pid=" not in src) and ("patient" not in src.lower()), "no PHI/patient in iframe src")

    # 5) El iframe del candidato carga y arranca dentro del sandbox (origen nulo) sin romper.
    page.wait_for_timeout(1500)
    fr=None
    for f in page.frames:
        if "seguimiento-p1.html" in (f.url or ""):
            fr=f; break
    ck(fr is not None, "candidate iframe present")
    if fr:
        try:
            fr.wait_for_selector("#exp", timeout=8000)
            txt=fr.locator("#foot").inner_text()
            ck("Candidato aislado" in txt or "candidato" in txt.lower(), "candidate booted inside null-origin sandbox")
        except Exception as e:
            ck(False, "candidate boot in sandbox: "+str(e))

    # 6) Otros módulos siguen presentes (no regresión de funciones compartidas).
    present=page.evaluate("()=>({soap:typeof renderSOAPForm==='function'||typeof guardarSOAP==='function',val:typeof showValoracion==='function'||typeof editarValoracionComoNuevo==='function',expl:typeof abrirExploracionClinica==='function'||document.body.innerHTML.indexOf('exploracion.html')>=0,bio:typeof BIO_renderPestana==='function'||typeof abrirMedidorBiomecanico==='function',ejer:typeof renderEjercicios==='function',proto:typeof _protoGenerarHTML==='function'})")
    ck(present["proto"], "protocolo engine intact")
    ck(present["soap"], "SOAP intact")
    ck(present["bio"], "medidor biomecánico intact")
    ck(present["ejer"], "ejercicios intact")

    # Filtrar errores benignos (recursos externos abortados a propósito no son pageerror; aquí solo van excepciones JS)
    fatal=[e for e in errors if "ERR_" not in e]
    ck(len(fatal)==0, "no fatal JS pageerrors during boot: "+repr(fatal[:5]))
    b.close()
server.shutdown()
print(json.dumps({"checks":checks,"pageerrors":errors,"present":present}, ensure_ascii=False, indent=2))
