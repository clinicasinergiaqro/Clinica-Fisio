# REV06.2 — Correcciones de cierre/reconexión + unificación de captura hacia Express

**Rama** `claude/ejercicios-express-rev06` · **PR #770 (BORRADOR)** · candidato previo `cf61d5e` (REV06.1).
**Sin producción · sin merge · sin deploy · sin bump · sin backend/reglas/otros módulos · sin pacientes reales.**
`index.html` sigue `v1-2027-01-01e` (no se bumpeó), `sw.js` idéntico (solo cambia `index.html`).
**Diff vs `origin/main` = SOLO `index.html`** (+317 / −48; el bloque Express `_ex*/_db*` + el enrutado de captura en `renderNuevoEjercicioForm`). No toca `saveDB`.

## 0) Reproducción ANTES de tocar código (como exige la orden)
Ejecutado `node REV061_TERMINAR_Y_RECONEXION.cjs index.html` contra el candidato `cf61d5e`
(blob `901668f1…`, verificado): **0/4** — idéntico a `RESULTADOS_4_CIERRE.txt` de ChatGPT. Los 6 previos seguían **6/6**.

## 1) Las 4 correcciones (sin relajar los contratos)
Todo vive en la ruta común de cierre `_exTerminarConservando` (una sola ruta para «Guardar pendientes y
terminar» y para finalizar sin listos), + `_exRecuperar`.

- **T01 — ACK positivo por fila; si falla, conservar UI + filas, sin anunciar éxito.**
  `_exTerminarConservando` pasó a **async**: hace el *snapshot* del DOM por fila, y **await-ea `_exJournalPut`
  de CADA fila**. Sólo concluye/cierra si TODAS confirman durabilidad (`=== true`). Si alguna devuelve
  `false`/`undefined`, **restaura** modo `subida` + filas, muestra aviso de error y **devuelve `false`**
  (la UI queda abierta). Nunca hay toast de éxito sobre un respaldo que no ocurrió.
  *Detalle técnico:* para no chocar con un `_dbCerrar` concurrente (que descarta el staging si el modo sigue
  en `subida`), el modo/filas se limpian **optimistamente y de forma síncrona** al entrar, y se **restauran**
  si el ACK falla. Así T01 (que await-ea) ve el estado restaurado, y S06 (que cierra síncrono) ve el modo ya
  en `existente` y no descarta nada.

- **T02 — capturar el DOM antes de cerrar, sin esperar al debounce.**
  El *snapshot* del DOM por fila (`_dbLeerFila`) ocurre **dentro de `_exTerminarConservando`, antes** de
  respaldar → la última dosis tecleada (p. ej. `4×12 · diario` puesta con los atajos) se respalda aunque el
  autoguardado (debounce 600 ms) no haya disparado. `_exFinalizarYEnviar` sin listos **devuelve** esa promesa.

- **T03 — recuperar offline YA conectado reanuda de inmediato.**
  En `_exRecuperar`, una fila `offline` con `navigator.onLine !== false` y **sin pausa explícita** se
  **re-encola de inmediato** (`_exEncolar` → sube) en vez de quedar a la espera de un evento `online` que
  nunca llega (porque ya está online). Sin conexión: queda en cola. Pausa explícita del fisio: se respeta.

- **T04 — aviso veraz, sin promesa de envío automático por WhatsApp.**
  El toast de terminar distingue **respaldo local** (hecho) · **subida a la nube** (al reconectar) · **envío
  al paciente** (queda pendiente de que el profesional lo confirme). Texto nuevo:
  *«✅ Consulta terminada — N ejercicio(s) respaldado(s) en este equipo. Se subirá(n) a la nube al reconectar;
  el envío al paciente queda pendiente de que lo confirmes.»* — ya no dice «se enviará al reconectar».

### Resultado
`REV061_TERMINAR_Y_RECONEXION.cjs index.html` → **4/4 PASS**. `REV06_CHATGPT_CIERRE.cjs` (los 6 previos) → **6/6**.
**10/10 contratos independientes de ChatGPT.** Ver `REV06.2_CONTRATOS_10de10.txt`.

## 2) Unificación de la captura hacia Express (experiencia clínica final)
En `renderNuevoEjercicioForm`, con una rama por `_esEdit`:
- **Captura NUEVA** (no edición): los 3 botones — **🎥 Grabar video · 📷 Tomar foto · 🖼️ Galería (uno o
  varios)** — enrutan a **Express** (`_subirVariosEjercicios`): se respalda en el journal durable, se
  **dosifica al instante** (atajos individuales y grupales), y se puede **grabar siguiente sin esperar a
  Storage**. El **dueño se fija al TAP** (`onclick → _exCapturaPid`, R04-03). Galería acepta **varios**.
  Acceso fijo a **grabar siguiente / finalizar / «guardar pendientes y terminar»** (barra del dosificador).
- **EDICIÓN de un ejercicio ya guardado**: los mismos botones siguen en **`handleEjMedia`** (reemplazan la
  media EN SU LUGAR) y **NO** muestran el lanzador Express. **Comportamiento de edición sin cambios.**

Verificado por *smoke* de navegador (`smoke_unif.cjs`) sobre el `index.html` real con stub: **11/11, 0
pageerrors** — nueva→Express (crea fila de staging, modo subida, abre dosificador, **NO** materializa directo
en `currentPatient.ejercicios`); edición→`handleEjMedia` + sin lanzador Express.

## 3) Regresión (ver `REV06.2_MATRIZ_REGRESION.txt`)
10/10 contratos · HALLAZGOS(fixed) 14/14 · REGRESION 18/18 · JORNADA 28/28 (estable 3/3 runs + prod) ·
flujo.spec 64/64 · guard.test 6/6 · guard-sin-replica OK · geometria 23/23 · vm.Script 11/11 · `sw.js` OK ·
smoke unificación 11/11. 0 pageerrors.

## 4) recorrido.cjs / recorrido_dosis.cjs — explicación individual (NO "verdes por equivalencia")
Ambos arneses Playwright salen con ✗ **idénticos en el candidato y en `origin/main`** (producción, 37 196
líneas, sin nada de REV06.x): recorrido **≈10✓/8–9✗**, recorrido_dosis **43✓/7✗** en los dos. ⇒ **mis ediciones
REV06.2 introducen CERO fallos nuevos.** Causa raíz, demostrada:

- **Arneses DESACTUALIZADOS.** Pulsan `_dbGuardarTodos()` y esperan que `currentPatient.ejercicios` quede
  materializado. Pero desde REV03/REV04 el botón primario de modo subida es **«Guardar y grabar siguiente»**
  (`_dbGuardarTodos` → `_exGrabarOtro`, respalda y abre la siguiente captura, **no materializa**); la
  materialización la hace **`_dbGuardarSubida`** (`currentPatient.ejercicios.push`). Los arneses asertan un
  contrato **superado** → `ejercicios = 0` → caen en cascada los checks dependientes (materializar 10, dos
  dosis, `camposHist`, `paraCasa`, rutina 9/10, guardado parcial, reintento conserva).
- **Prueba:** apuntando una COPIA del arnés a `_dbGuardarSubida()` (la función de materialización vigente),
  recorrido pasa de **8✗ → 2✗** y recorrido_dosis de **7✗ → 1✗**. Los 1–2 ✗ residuales son **carreras de
  reloj de la subida simulada** en este contenedor lento (p. ej. «las subidas siguen EN VUELO al abrir» /
  «la rutina son 9»), que **voltean de corrida a corrida** y dependen de que una subida simulada esté en
  vuelo o ya terminada en un `waitForTimeout` fijo — mismo fenómeno en prod (la diferencia de 8 vs 9 ✗ entre
  candidato y prod es justo ese check inestable).
- **Cobertura real de esas conductas (verde, determinista):** materializar-al-guardar, dos dosis casa/hoy,
  `camposHist:['ejercicios']`, exclusión de «solo clínica» de la rutina, guardado parcial y reintento-conserva
  están probadas por **flujo.spec 64/64** (usa hooks `window.__TEST`, subida determinista, sin reloj),
  **REV06_REGRESION 18/18**, **REV06_JORNADA 28/28** y los **10 contratos VM**.
- **No modifiqué los arneses `recorrido*.cjs`** (se dejan tal cual para que ChatGPT reproduzca el mismo rojo
  que yo). Actualizarlos a `_dbGuardarSubida()` es mantenimiento de arnés pendiente (quedan 2✗ y 1✗ de reloj),
  no tiene que ver con el código de la app.

## 5) Pendiente de validación EN VIVO (no testeable en el sandbox; lo hace Carlos)
Cámara nativa/MediaPipe, red real (WiFi vs datos), subida real a Storage end-to-end, reproducción del video
por el paciente, WhatsApp real (evidencia del proveedor), iPhone/iPad/Android. Ver `REV06.2_CHECKLIST_FISICO.md`.

## 6) Reversión / no-riesgo
Nada desplegado. Producción intacta (`v1-2027-01-01e`). Si algún día se promociona: rebasar sobre el main
vigente + **bump doble por encima de `-01e`** + merge del PR #770. Mientras: **borrador**.
