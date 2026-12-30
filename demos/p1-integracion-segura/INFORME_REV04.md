# P-1 REV.04 — Candidato de integración clínica (seguimiento de rehabilitación)

**Base:** PR #762, commit `3a6fa2c` (REV.03 validada). **Rama:** `claude/p1-integracion-expediente`.
**Sin merge, sin deploy, sin bump, sin pacientes reales.** Todo sintético, solo emulador. `index.html` de producción **byte-idéntico** (diff vacío vs `3a6fa2c`). Núcleo congelado **byte-idéntico** (catálogo/motor/seguimiento/registro). PR #760 intacto.

---

## 1. Qué se entregó

1. **Correcciones exactas del paquete aplicadas** (bytes verificados vs manifiesto):
   - `demos/p1-persistencia/lab-view.html` (`52108ee1…`) — vista fail-closed endurecida (busy/ready, reconciliación de pendientes por `eventId+revision+actor`, latch de alarma, controles inertes, sin éxito ficticio, `bloquear` como acción propia).
   - `demos/p1-persistencia/lab-server.js` (`31b72ff7…`) — frontera del proxy: rechazo por `Host`/`Origin`/`Sec-Fetch-Site` + `Content-Type` antes de proxyar.
   - Suites nuevas del paquete: `test-ui-failclosed.js` (23), `test-proxy-boundary.js` (8).
   - `demos/p1-integracion-segura/identity-gate.js` (`1fc153e8…`) + `test-identity-gate.js` (47) — contrato ejecutable de identidad/ACL (no autenticación por sí solo).
   - `ratificacion/Fases_36_CONTROL_RATIFICACION.csv` (36) y `Elementos_344_CONTROL_RATIFICACION.csv` (344) — control de ratificación **con `Decision=PENDIENTE`** (sin auto-ratificar).

2. **Servicio integrado nuevo** (lo único que faltaba, construido por Code):
   - `servicio-integrado.js` — motor clínico que **reutiliza el motor congelado mediante un adaptador validado** (mapea cada identidad real paciente/episodio-UUID/lado/ruta a un contexto sintético fijo del motor, sin tocar sus reglas), **con ACL de identity-gate**, **ledger append-only sin el tope 50** (paginación), y **el sello REAL del actor** en cada evento (validado por forma con `historicalStampOK`) → la revocación posterior **nunca invalida ni borra** el historial.
   - `emulador-integrado.js` — backend HTTP (`:8272`) que resuelve TODA autorización **server-side en la misma transacción de Firestore** (lee staff/paciente/episodio/grant/aprobación) y llama a `gate.resolveAccess`. Endpoints: `/p1/propose` (crea episodio con **identificador inmutable `ep_<uuid v4>`**), `/p1/read` (paginado), `/p1/append`, `/p1/archive`, `/p1/episodes` (continuidad entre dispositivos).
   - `lab-setup-integrado.js` — siembra sintética (usuarios Auth `@fixture.invalid`, staff, pacientes **activo `p-…` y migrado `mig_pac_…`**, grants de creación, **aprobaciones por ruta = ratificación**; se deja `rehab.gtps.conservador` SIN ratificar para demostrar el bloqueo).

3. **Candidato integrado navegable** (expedientes sintéticos, Protocolo → Seguimiento P-1 persistente):
   - `candidato-server.js` — un mismo origen sirve la **app real** (`index.html`, copia servida **sin modificar el repo**), la **vista persistente `/seguimiento`** (emulador) y hace de proxy a `/p1/*`.
   - `integrado-view.html` — vista clínica fail-closed: sesión, abrir/crear episodio, consultar fase actual + historial paginado, registrar reevaluaciones, documentar criterios pendientes, consultar restricciones/bloqueos, archivar, continuidad entre consultas/dispositivos, permisos validados por servidor. Transporte conmutable (fetch mismo origen / `window.__P1_LOCAL`).
   - **Artifact owner-only navegable** (réplica autocontenida que corre el **motor real** con tienda **en memoria**, porque el visor del Artifact no alcanza el emulador).

---

## 2. Mapa EXACTO de integración (dónde entra en la app)

- **Punto de entrada único (ya existente, REV.01/02):** `index.html`, función `renderProtocolo()` (apartado **Protocolo** del expediente), línea donde compone el contenedor:
  `cont.innerHTML = _p1SeguimientoEntradaHTML() + _soapSeguridadHTML(p) + '<div class="proto-wrap">' + …`
  → La entrada **“🔬 Seguimiento de rehabilitación P-1”** se antepone al plan, para **cualquier** expediente abierto.
- **Compuerta de producción (intacta, inactiva por defecto):** `_p1SeguimientoDemoActivo()` exige host loopback (`localhost`/`127.0.0.1`/`[::1]`) **y** flag `p1demo=1` / `localStorage p1_seguimiento_demo`. En producción (otro host) devuelve `false` → la entrada **no aparece** y `_abrirSeguimientoP1Demo()` no hace nada. **No se modificó una sola línea de este hook.**
- **El candidato REV.04 no toca `index.html`.** El repunte a la vista persistente se hace **solo en laboratorio**, inyectando desde el navegador (driver / candidato-server) una redefinición de `window._abrirSeguimientoP1Demo` que abre `/seguimiento` (mismo origen, sin token/PHI en la URL). En producción el hook original sigue abriendo su iframe sandbox de origen nulo (REV.02), inerte.
- **Modelo de identidad inmutable:** episodio = `{patientId, episodeId (ep_<uuid v4>), side, routeId}`; `timelineKey = sha256([S,patientId,episodeId,side,routeId])`; **un activo por `{patientId, side, routeId}`** (`activeKey`). **Dos lados = dos seguimientos** (timelineKey distinto). **No migra ni modifica los motivos clínicos existentes** (es una colección aparte, sintética).

## 3. Plan de activación mínima y reversión

**Activación (laboratorio, reproducible):**
1. Emuladores: `firebase emulators:start --project demo-sinergia-p1 --config demos/p1-persistencia/firebase.p1-demo.json --only auth,firestore` (firebase-tools **15.40.0**, JDK 21).
2. Candidato navegable: `candidato-server.js` con el env del emulador (ver LEEME) → `http://127.0.0.1:8362` sirve la app + `/seguimiento` + proxy.
3. Entrada en la app: Protocolo → **Abrir seguimiento (prueba)** (solo loopback + flag). Réplica sin servidor: el Artifact owner-only.

**Reversión (orden, trazable):**
1. `git revert` del commit REV.04 (o `git reset` a `3a6fa2c`) → vuelve a REV.03. **No se borra historial real** (no hay ninguno; todo es sintético/emulador).
2. Detener emuladores y `candidato-server`. El Artifact owner-only puede eliminarse cuando se desee.
- **Kill-switch de la futura integración real (diseño):** la entrada ya está detrás de `_p1SeguimientoDemoActivo()` (flag + loopback). Para una futura prueba en real, (a) **off** = no activar el flag → oculto; (b) **solo-lectura** = emitir solo grants `reader` (identity-gate deniega `append`); (c) **retirar ratificación** = borrar la aprobación de la ruta → `NOT_AUTHORIZED` en acciones de fase, lectura intacta.

## 4. Matriz de pruebas (reales en este entorno)

| Suite | Checks | Modo |
|---|---:|---|
| identity-gate | 47 | contrato puro |
| ui-failclosed | 23 | doble DOM VM + red controlada |
| proxy-boundary | 8 | loopback HTTP real |
| **integrado-emulador** | **97** | **Auth + Firestore emulator reales** |
| candidato navegable (Chromium) | 22 | app real + vista persistente + emulador |
| servicio (REV.03) | 454 | en memoria |
| emulador-real (REV.03) | 140 | emulador real |
| emulador-extra (REV.03) | 49 | emulador real |
| registro / seguridad-ui / hook (REV.02) | 274 / 27 / 22 | node / VM |

**Escenarios cubiertos (97 + 22):** crear episodio (UUID inmutable) + archivo; consultar fase + historial; registrar reevaluaciones; documentar criterios pendientes (estado explícito); consultar restricciones y bloqueos; **sin autoavance** (REVIEW_FIRST; el avance solo aparece con la reevaluación de salida consignada en el servidor); **bloqueo inmediato por alarma** + revalorar; **51+ eventos + paginación** (sin tope 50); **lectores/supervisor sin grant** → ACCESS; **lector no escribe**; **historial legible tras revocación del actor** (pierde acceso futuro, su historial permanece íntegro); **carrera concurrente** → CAS/CONFLICT; **dos lados** independientes (0 cruces); **dos episodios** (archivar→reabrir); **activo + migrado** idénticos; **paciente borrado** → ACCESS; **sin id / identidad inválida** → 400; **ruta no ratificada** → NOT_AUTHORIZED; **cierre sin alta**; **reevaluación obsoleta** rechazada; **continuidad entre dispositivos** (recargar → “Mis episodios” → historial persistido); **persistencia tras recomposición del backend**; regresión de módulos (Protocolo/SOAP/medidor/Ejercicios) intactos y entrada oculta con flag off.

## 5. Límites honestos (NO declarados como hechos)

- **WebKit no está instalado** en este entorno → **no ejecutado**. Chromium sí (390/834/1280). La vista usa un **tema clínico fijo** (no implementa modo oscuro); las capturas con `prefers-color-scheme: dark` salieron idénticas a las claras.
- **Pruebas físicas** (iPhone/iPad/Android reales) **no ejecutadas**.
- La **fuerza Sinergia se mantiene 0–10** (sin conversión a %/MRC/Daniels); el motor/seguimiento no la tocan.

## 6. Pendientes humanos (separados, no auto-resueltos)

1. **Política de grants + sidecar de identidad real:** definir quién emite grants writer/reader/create y la fuente server-side autorizada (identity-gate es el contrato; el mapeo a Auth/roles/paciente reales lo decide la clínica).
2. **Ratificación clínica:** `Fases_36` (36) y `Elementos_344` (344) quedan en **PENDIENTE**; **no se auto-ratificó** ni se publicaron dosis no autorizadas.
3. **Validación física** (iOS/Android reales) y **WebKit**.
4. **Autorización independiente de publicación** (fuera del alcance técnico).
