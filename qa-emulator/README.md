# QA autenticado NO productivo — lector 📋 Protocolos (Lote 17) con Firebase Emulator Suite

Entorno de prueba **aislado**, con **autenticación real (emulada)** y **datos exclusivamente sintéticos**. Resuelve el bloqueo de "QA autenticado" sin tocar producción: usa un proyecto **demo** (`demo-sinergia-qa`), que el emulador trata como demo y **nunca** conecta a la nube ni requiere credenciales reales.

> **No es producción.** No PR, no merge, no bump, no deploy. No usa cuentas de personal reales ni datos de pacientes. No crea recursos cloud ni billing.

## Qué valida
- **Auth (emulada, email/contraseña):** login positivo (fisio/supervisor), login negativo (correo sin rol → rechazado), logout.
- **Roles:** fisio NO ve Supervisión; supervisor SÍ. Negativas **reales** (no solo render de botones): writer permitido / no-writer denegado en Firestore, y lista blanca de campos clínicos aplicada (un campo no permitido se deniega).
- **Lector 📋 Protocolos:** catálogo de 5 bibliotecas, Ortopedia 27 áreas, apertura de los **17** candidatos, las **2 áreas residuales corregidas** (texto de seguridad nuevo), contenido clínico visible (dosis, YA PUEDE / TODAVÍA NO, banderas/urgencias), modo claro/oscuro, volver al catálogo.
- **Expediente sintético (migrado):** se abre con nombre y dx.
- **Aislamiento de red:** el arnés **aborta** cualquier request que no sea 127.0.0.1/localhost y verifica **0 requests completados a producción**.

## Requisitos
- Node ≥ 18, Python 3, **Java** (para el emulador de Firestore/Storage), Playwright + Chromium.
- Red a `registry.npmjs.org` (instala dependencias) y `storage.googleapis.com` (descarga el jar del emulador de Firestore la 1.ª vez).

## Cómo correrlo (desde esta carpeta)
```
npm install firebase@10.12.2 firebase-admin@12 firebase-tools@15      # dependencias (no van al repo)
npm run build                 # reconstruye la copia QA de la app en app/ (cableado de emuladores)
npm run emu                   # arranca Auth 9099 · Firestore 8080 · Storage 9199 · Hosting 5010  (dejar corriendo)
npm run seed                  # crea usuarios sintéticos + expedientes ficticios en el emulador
npm run rules                 # prueba directa de reglas Firestore (writer/no-writer)
npm run e2e                   # E2E de la app (navegador real) → evidence/e2e_report.json + capturas
npm run mobile                # capturas en viewport móvil (390px)
```
App servida en **http://127.0.0.1:5010** (origen local, aislado de producción).

## Usuarios sintéticos (solo emulador)
| correo | rol | contraseña (solo local) |
|---|---|---|
| supervisor.qa@demo-sinergia.test | supervisor + writer | QAtest-emulador-1234 |
| fisio1.qa@demo-sinergia.test | terapeuta/writer | QAtest-emulador-1234 |
| fisio2.qa@demo-sinergia.test | terapeuta/writer | QAtest-emulador-1234 |
| norol.qa@demo-sinergia.test | autenticado, SIN rol / no writer | QAtest-emulador-1234 |

(La contraseña es de **emulador local**, no es una credencial real ni un secreto.)

## Qué se adaptó para QA (y qué NO)
- `build_qa_app.py` copia el `index.html` de producción y aplica **solo**: SDK compat vendorizado localmente (gstatic está bloqueado en este entorno), `projectId` → `demo-sinergia-qa`, `useEmulator` de Auth/Firestore/Storage, `APPS_SCRIPT_URL=''` (backend externo neutralizado), redirección a `web.app` desactivada, registro de Service Worker desactivado, y usuarios QA añadidos a `ROLES_POR_CORREO`. **No** cambia la lógica clínica ni la de guardado.
- `firestore.rules`/`storage.rules` son copia de las de producción con los **correos de personal reemplazados por sintéticos** (misma semántica writer/supervisor y **todos los validadores idénticos**). No se desactivó ninguna regla.
- **No se tocan** los archivos de release del repo. Todo vive en esta carpeta, en una rama QA descartable.

## No emulable aquí (bloqueos reales)
- **Backend de "activos" (Google Apps Script / Sheets):** es un servicio externo; se **neutraliza** (sin llamadas). Los flujos de pacientes "activos" (altas por Sheet) no se ejercitan en el emulador; sí los migrados (Firestore).
- **Integraciones externas** (WhatsApp, correo, notificaciones, PDF/medidor CDNs): el arnés las **aborta** (fail-closed).
- **Velocidad real de subida/ejercicios y dispositivos físicos:** el emulador no equivale a la nube; la medición de velocidad y las pruebas iOS/Android reales las hace el equipo humano (ver checklist).

## Limpieza (rollback QA)
`Ctrl-C` al emulador. `rm -rf node_modules app evidence emu.log`. Los datos sintéticos viven solo en memoria del emulador (no persisten). No hay nada que limpiar en producción.
