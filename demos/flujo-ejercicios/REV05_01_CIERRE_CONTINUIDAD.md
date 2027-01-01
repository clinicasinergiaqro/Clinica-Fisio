# REV05 — Cierre de continuidad (flujo de ejercicios)

> **PR #768 sigue BORRADOR. SIN MERGE, SIN DEPLOY DE PRODUCCIÓN, SIN BUMP (sw.js/APP_VERSION intactos),
> SIN WIF, SIN información real de pacientes.** Solo la capa de captura/dosificación de ejercicios de
> `index.html` (no toca saveDB, otros módulos, backend en vivo ni reglas). Activo = migrado. iOS + Android.

## Punto de partida (confirmado por ChatGPT)
REV02 8/8 · REV03 9/9 · REV04 7/7 · WhatsApp 5/5 · Backend 21/21 = **50/50** con funciones reales del
candidato y mocks aislados. No se repitieron correcciones ya verificadas.

## Arnés de continuidad `REV05_CIERRE_CONTINUIDAD.cjs` — reproducido 0/4 ANTES, ahora 4/4
Correr: `node demos/flujo-ejercicios/harness/REV05_CIERRE_CONTINUIDAD.cjs index.html`

- **C01 — Confirmación verdadera de IndexedDB.** `idbSet` resuelve `true` (escrito), `false` (cuota/abort)
  o **`undefined`** (IndexedDB no disponible: `if(!db) return;`). El gate de despacho pasó de `_okJ===false`
  a **`_okJ!==true`**: sólo una confirmación POSITIVA cuenta como respaldo durable; `undefined`/`false`/
  rechazo/transacción abortada → avisa claro y NO despacha la subida. Nunca inicia una subida sin respaldo
  confirmado. (`_subirVariosEjercicios`.)
- **C02 — Reintento seguro (mecanismo unificado).** `_dbReintentarFila` pasó a `async`: antes de re-encolar
  RE-CONFIRMA el respaldo durable (`await _exJournalPut`); si no hay ACK positivo, deja la fila en `error`,
  avisa y NO despacha. Mismo criterio seguro en captura (C01), reintento y recuperación. La última dosis
  modificada se conserva porque «Guardar y grabar siguiente» journaliza cada fila (DOM→journal) antes de
  abrir la siguiente captura.
- **C03 — Aislamiento visual al cambiar de paciente.** Si la captura pertenece a OTRO paciente (el clip de
  A vuelve mientras B está activo), `_subirVariosEjercicios` ya NO abre ni rellena el dosificador sobre B:
  el clip se respalda (journal) y sube en 2.º plano bajo SU dueño (A) y A lo recupera al volver a su
  expediente. El archivo queda asociado sólo a A; la info de A no se muestra/edita sobre B; B continúa su
  atención. Aislamiento por paciente + usuario + operación. (REV04 ya conservaba el propietario de la subida;
  REV05 añade el aislamiento VISUAL.)
- **C04 — Recuperación mientras la subida está activa.** Al recuperar un ejercicio cuya subida sigue en
  curso se reconstruye la fila visible; la tarea ORIGINAL ahora SINCRONIZA su progreso/resultado con la fila
  que está en pantalla (helper `_sync` en `_exSubirUna`, por `nid`), de modo que termina `ok` con su video y
  dosis en vez de quedar eternamente en `encolado`. La protección antiduplicados (`_exEncolar` por
  `nid`/en-vuelo) garantiza UNA sola subida y UN solo ejercicio. Probado: A graba → cambia a B → vuelve a A
  ANTES de terminar → recupera → la subida finaliza → el ejercicio aparece listo con su video y su dosis.

## Regresión COMPLETA — todo verde
REV05 4/4 · REV04 7/7 · REV03 9/9 · REV02 8/8 · WhatsApp 5/5 · backend fixtures 21/21 · aislamiento 10/10 ·
recorrido 37/37 · recorrido_dosis 51/51 · rev01_p0 16/16 · rev01_acept 18/18 · express 25/25 · jornada 14/14 ·
flujo.spec 64/64 · guard.test 6/6 · guard-sin-replica OK · vm.Script 11/0 · `node --check sw.js` OK.
(Detalle en `REV05_06_MATRIZ_CONTINUIDAD.csv`.)

## Diseño y alcance — CONGELADOS
No se hizo otro rediseño. Se conservan: mejoras visuales, dosificación separada casa/hoy, favoritos,
grabación consecutiva, subida en 2.º plano. No se añadieron funcionalidades. Diff confinado a las funciones
de ejercicios (`_subirVariosEjercicios`, `_dbReintentarFila`/`_dbSubirFila`, `_exSubirUna`).

## Backend (propuesto, aislado, sin deploy)
`REV04_07_BACKEND_PROPUESTO.md`: el filtro `getEjerciciosPublicos` espeja la normalización por-campo del
marcador de dosis (Sheet y Firestore). Fixtures 21/21. Recomendado validar ambas rutas + compatibilidad +
proyección + reversión en entorno aislado. NO modificar Apps Script de producción sin autorización de Carlos.

## Pendiente físico (no testeable en sandbox)
Ver `REV05_05_CHECKLIST_FISICO.md`: cámara nativa, videos de prueba, subida real a Storage de PRUEBAS,
recuperación, dosificación, rutina del paciente, WhatsApp de prueba autorizado; medición separada de tiempo
humano / apertura de cámara / respaldo local / subida real / sincronización / WhatsApp, en iPhone, iPad y
Android. NUNCA producción ni pacientes reales.
