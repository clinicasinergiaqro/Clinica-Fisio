# Harness — réplica AISLADA de la app real (flujo de ejercicios)

Carga el **`index.html` REAL** con un **stub de Firebase** (sustituye SOLO los servicios externos:
Storage / Auth / Firestore) y maneja las funciones reales del flujo de ejercicios para validar la
integración **sin red, sin credenciales y sin tocar producción**. Es lo que pidió Carlos: "una réplica
aislada de la app real; el stub debe sustituir los servicios externos".

## Qué NO se reemplaza
Todo el código de la app es el real: `_subirVariosEjercicios`, `_abrirDosisBloque`, `_dbGuardarTodos`,
`subirMediaEjercicioAStorage`, `_grabarEjSesion`, `_ejEnRutina`, helpers, DOM, CSS. Solo se stubean:
- **Firebase** (`stub_firebase.js`): `firebase.initializeApp/storage/auth/firestore`. La subida de Storage
  es una UploadTask simulada con progreso real por bytes (la ve el watchdog real), controlable por
  `window.__STUB.upload = { stepMs, chunks, failPaths:[...] }` (failPaths fuerza error → prueba el reintento).
- **`saveDB`** (en el test): en memoria (registra las llamadas; `window.__FORCE_SAVE_FAIL` simula fallo).

## Archivos
- `stub_firebase.js` — el stub inyectado antes de los scripts del index (los `<script src=gstatic>` se
  bloquean con `page.route`).
- `recorrido.cjs` — **recorrido completo + pruebas** (Playwright) contra el index real. 37 asserciones.
- (ephemeral) `../pruebas/*` son del PROTOTIPO demo, no de la app real.

## Correr
```
node demos/flujo-ejercicios/harness/recorrido.cjs      # 37/37 contra el index.html real
```
Sirve el repo con `python3 -m http.server`, bloquea el SDK de gstatic + `sw.js`, inyecta el stub,
siembra un paciente y maneja el flujo. Sale con código ≠ 0 si alguna aserción falla.

## Qué valida (37/37, 0 pageerrors)
1. **Recorrido de 10 videos:** el dosificador abre **al instante** con las 10 filas mientras las subidas
   siguen en vuelo; `currentPatient.ejercicios` queda intacto hasta «Guardar»; lo tecleado durante la
   subida no se borra al completar; **dos dosis** independientes (🏠 casa `e.dosis` / 🏥 hoy `e.dosisHoy`);
   copia expresa ⇄; destino **Solo clínica** → `paraCasa:false`; la **rutina del paciente** (`_ejEnRutina`)
   excluye la clínica y **nunca** envía `dosisHoy`; guarda una sola vez con `camposHist:['ejercicios']`.
2. **Reintento individual:** una subida fallida queda en ⚠️; «Guardar» materializa solo las OK y conserva
   la fallida; reintentar la sube y se guarda sin perder la dosis.
3. **Guardado honesto:** si el guardado falla, el dato no se pierde (queda local) y no se finge éxito.
4. **Guardia de paciente:** cambiar de paciente durante la subida → no se adjunta al equivocado.
5. **Modo existente** (botón 💊): dosificar ejercicios ya guardados; actualiza casa + `dosisHoy` sin duplicar.
6. **Barra fija:** dosificar los seleccionados desde la barra inferior sin bajar por toda la lista.
7. **Grabar desde SOAP:** conserva **destino clínico** (`paraCasa:false, origen:'sesion'`), queda en la
   biblioteca, no entra a la rutina; **guardia de nota**: cambiar a otra nota del MISMO paciente durante
   la subida no contamina la nota nueva (riesgo #3).

## Límite / lo que ESTE harness NO mide
- No mide **velocidad de red real** (la subida es un stub). Eso requiere el entorno de
  `../ENTORNO_MEDICION_REAL.md` (backend de pruebas con acceso restringido + dispositivo físico) y los
  videos de `../videos_ficticios/`. Para esa medición, el harness se repunta al `firebaseConfig` del
  proyecto de PRUEBAS (en vez del stub) y se corre en el dispositivo.
- Chromium headless **no** reproduce el safe-area del notch de iOS (los `env(safe-area-inset-*)` del
  overlay/barra fija se ven en el iPhone real).
