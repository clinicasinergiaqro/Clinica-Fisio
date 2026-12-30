# P-1 · REV.03 — Persistencia longitudinal y permisos (laboratorio) — Evidencia

**Fecha:** 2026-12-29 · **Rama:** `claude/p1-integracion-expediente` · **PR:** #762 (draft)
**Base:** REV.02 `8259993` sobre `main` `a99112b` (v1-2026-12-28g).
**Sin merge, deploy, bump, pacientes reales, backend productivo ni credenciales reales. No se publica.**

Se implementó el paquete de ChatGPT en `demos/p1-persistencia/` (verificado byte a byte contra su
`SHA256SUMS.txt`) y se **ejecutó realmente** contra el emulador Firebase (Auth + Firestore). El núcleo
clínico REV.02 (catálogo/motor/seguimiento/registro + hook + preview) queda **byte-idéntico**.

## 1. Integridad del paquete
- ZIP `P1_REV03_PERSISTENCIA_PERMISOS_MASTER_SENIOR.zip` sha256 `d61e2195…` → **MATCH**.
- `SHA256SUMS.txt`: 8/8 archivos **OK**. Núcleo REV.02 sin tocar (verificado con `git diff 8259993`
  vacío para `index.html` y `demos/p1-integracion/`).

## 2. Entorno (pinned, lock dentro de la carpeta)
`node 22.23.5` · `JDK 21.0.13` · emulador Firestore **v1.22.0** (caché) · `firebase-admin@14.7.0` ·
`firebase-tools@15.40.0`. (`firebase-tools@16` exige JDK 25 → se fijó 15.40.0, compatible con JDK 21
y con el emulador v1.22.0.) `node_modules/` ignorado; `package.json`+`package-lock.json` commiteados.

## 3. Emulador (aislado, solo demo)
`firebase emulators:start --only auth,firestore --project demo-sinergia-p1 --config firebase.p1-demo.json`
→ Auth `127.0.0.1:9199`, Firestore `127.0.0.1:8181`, `singleProjectMode`, reglas
`allow read,write: if false`. Proyecto `demo-` = offline, sin credenciales. `assertLocal` bloquea
cualquier ejecución fuera de este proyecto/puertos.

## 4. Pruebas ejecutadas (reales)

| Suite | Resultado | Modo |
|---|---|---|
| `test-servicio-p1.js` | **454 PASS** | doble transaccional en memoria + HTTP loopback + verificación de token simulada |
| `test-emulador-real.js` | **140 PASS** | **Auth + Firestore emulados reales**; reinicio del proceso HTTP; 6 rutas |
| `test-emulador-extra.js` (añadido) | **49 PASS** | emulador real: integridad de ledger, create/delete directo, idempotencia, CAS, malformado, límite 50, aislamiento |
| **REV.02** registro / seguridad-UI / hook | **274 / 27 / 22** | re-ejecutadas; byte-idénticas |
| **REV.02** integridad / seguimiento / motor(cotejo) | **4 / 12 973 / 4 876** | núcleo congelado (sha256 `7dd76bb1…`) |
| Vista de laboratorio (Chromium real) | **4/4 escenarios, 0 errores JS** | fase/historial, bloqueo, «Sin permiso» (escritura lector), lectura sin rol denegada |

### Qué acredita `test-emulador-real.js` (140)
Sin token→401 · token forjado→401 · UID sin rol→403 · origen `null`→403 · escritura de lector→403 ·
inyección de `actor`→422 · alta→200 · **idempotencia**→`duplicate` · CAS erróneo→409 · **dos usuarios
concurrentes**→`[200,409]` · perdedor→409 / ganador→200 · alarma→**BLOQUEADO** · revalorar con alarma
`no_evaluado`→422 · aislamiento episodio/lado→rev 0 · otro caso→403 · 6 docs rev 4 (4 eventos) ·
**acceso directo a Firestore (GET/PATCH) con token nulo/escritor/lector→403** · **reinicio del proceso
HTTP → relectura rev 4 BLOQUEADO (persistencia)** · usuario deshabilitado → token revocado → 401.

### Qué añade `test-emulador-extra.js` (49)
Ledger **incompleto / cabecera no-exacta / huérfano / contenido corrupto → 503** y **replay exacto
byte a byte** al restaurar · create/delete/read directo a Firestore → 403 · mismo `eventId` distinto
payload → **DUPLICATE_CONFLICT 409** · CAS obsoleto → CONFLICT 409 · cuerpo no-JSON → 503 ·
content-type inválido → 415 · método/ruta → 404 · **límite 50 → DEMO_LIMIT 422 sin autoavance de
fase** · aislamiento ruta/caso/episodio/lado.

## 5. Vista de laboratorio (mismo origen)
`lab-view.html` (añadido) servido por `lab-server.js` (`:8361`, proxy servidor→servidor al backend
`:8271` y al Auth Emulator). El navegador habla **solo** con el mismo origen (sin CORS); el backend
conserva su chequeo de `origin`/`host` (un origen externo → 403). **Tokens solo en memoria**; nada se
pasa a ningún iframe. CSP estricta (`default-src 'none'; connect-src 'self'`). Textos exactos:
«Guardando…», «Guardado en laboratorio», «No guardado. Reintentar o recargar», «Sin permiso»; **nunca
falso éxito ni offline que avance** (tras guardar re-lee del servidor; identidad cambiada → aborta la
respuesta tardía). 3 capturas: fase/historial, bloqueo, «Sin permiso».

## 6. Defecto real hallado y corregido (no simulado)
Al conducir la vista, el primer `registrar_fase` devolvió **`REQUEST` 422**: la generación de
`eventId` en `lab-view.html` (archivo **mío**, no del paquete) usaba `Date.now().toString(36)`
→ minúsculas, pero el contrato exige `^DEMO-EVT-[A-Z0-9-]{1,45}$` (mayúsculas). **Corregido** a
`.toUpperCase()`; reproducido vía `curl` el 200 antes/después. Los módulos del paquete **no** se
tocaron. (Los 2 «console.error 403» en el harness son las respuestas **esperadas** de permiso que la
vista traduce a «Sin permiso».)

## 7. No ejecutado (declarado)
- **WebKit / Safari**: no disponible en el entorno (`/opt/pw-browsers/webkit-*` ausente). Chromium sí.
- **Dispositivos físicos** iPhone/iPad/Android: no testeables aquí.
- **Firebase de producción**: prohibido; no se tocó.
- **Ratificación clínica** y **autorización de publicación**: independientes.
- Identidad real / ACL por paciente/episodio: **solo diseñada** (`MAPEO_IDENTIDAD_REAL.md`), no habilitada.

## 8. Invariantes (aceptación)
Núcleo y app reales **byte-idénticos** (0 cambios a `index.html`, `demos/p1-integracion/`, SOAP,
Valoración V2, Exploración, HSR, PROTO_LIB, `_protoSel`, `planTto`, `saveDB`, medidor, ejercicios,
backend/reglas productivas, Firestore/Sheets/Storage reales). 6 rutas / 36 fases / 344 elementos sin
cambio. Persistencia acreditada con Auth + Firestore emulados, reinicio de proceso y dos usuarios;
**0** cruces, autoavance, sobrescritura, acceso directo, falsa autorización ni datos reales.

## 9. Reversibilidad
REV.03 es un commit nuevo sobre `8259993`; revertirlo restaura REV.02. **PR #760 intacto.** Detener el
laboratorio = matar los procesos (emulador/backend/lab-server); no deja rastro en producción. `demos/`
ignorado por Hosting.
