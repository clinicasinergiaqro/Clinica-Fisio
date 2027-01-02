# REV06 — Informe de auditoría (Ejercicios Express)

**Base:** producción `v1-2027-01-01e` (merge PR #769, commit `9ee255b`).
**Rama de revisión:** `claude/ejercicios-express-rev06` (PR **borrador**, sin merge/deploy/bump).
**Alcance del diff:** SÓLO `index.html` (funciones del flujo de ejercicios `_ej*/_ex*/_db*`) — `+175 / −29`. `sw.js` y `window.APP_VERSION` **sin tocar** (`v1-2027-01-01e`). Harness nuevos bajo `demos/` (excluido del Hosting). CERO backend en vivo, CERO reglas, CERO otros módulos.

## §3 — Reproducción y corrección de los 7 hallazgos de ChatGPT

Harness reproducible: `demos/flujo-ejercicios/harness/REV06_HALLAZGOS.cjs` (maneja las funciones REALES de `index.html`, stub de Firebase, IndexedDB real del navegador).
- `EXPECT=bug` contra producción → **12 OK** (confirma los hallazgos).
- `EXPECT=fixed` contra la rama → **14 OK** (confirma los fixes).

| # | Hallazgo | Veredicto | Corrección |
|---|----------|-----------|------------|
| H1 | Lote mixto 3 videos + 2 fotos → 5 filas, 2 subidas simultáneas, 3 en cola | **Correcto** (no era bug) | Verificado: concurrencia `_exMaxConc=2` → 2 subiendo / 3 encolado. |
| H2 | Dosificación grupal e individual funcional | **Correcto** | Verificado grupal (`_dbAplicar`) + edición individual por fila. |
| H3 | `_dbRowHTML` no contiene atajos individuales | **Bug → corregido** | Cada fila gana un `<details> 💊 Atajos de dosis (casa)` con el mismo motor compartido (`_dbPickerDosisHTML` → `db-casa-<nid>`): 6 favoritos + frecuencia sin obligar a escribir; colapsado para tarjeta compacta; permite modificar la excepción individual. |
| H4 | Panel grupal después de las tarjetas | **Diseño intencional** | Confirmado: en modo subida el panel grupal va colapsado en `<details>` DESPUÉS de las tarjetas (prioriza el ejercicio recién capturado, §2). Con los atajos por fila (H3) ya no hace falta subir al panel para el caso común. |
| H5 | `_subirVariosEjercicios` rechaza videos offline antes del respaldo IndexedDB | **Bug → corregido** | Se elimina el rechazo temprano. Sin conexión la captura se ACEPTA, se respalda en el journal durable (IndexedDB) y se ENCOLA con estado distinto **📴 pendiente de conexión**; al volver la red `_exReanudarOffline` (listener `online`) la reanuda sola. |
| H6 | `_dbGuardarTodos` abre la siguiente captura sin confirmar la persistencia de las últimas dosis | **Bug → corregido** | `_dbGuardarTodos` (modo subida) pasa a `async`: `await _exJournalPut` por fila y sólo `_exGrabarOtro()` si TODAS confirman durabilidad (`=== true`); si alguna falla, avisa y NO avanza. |
| H7 | `_dbGuardarSubida` anuncia "guardado" (verde) antes del ACK de `saveDB` | **Bug → corregido** | Antes del ACK el estado es NEUTRO ("💾 respaldado en este equipo — sincronizando…"); el ✅ verde "sincronizado en el expediente" se emite SÓLO tras `saveDB` (`ok && guardados≠0`). Encolado sin red → aviso honesto, no verde. |

## §4/§5 — Protección antipérdida y notificaciones (implementado)

- **Respaldo de Blob + metadatos ANTES de transferir** (confirmación positiva `=== true` del journal; ya en REV05, conservado).
- **Autoguardado incremental**: cada cambio de dosificación en una fila (nombre/casa/hoy/indicaciones/destino) se vuelca al journal durable con debounce 600 ms (`_exAutoguardarFila`, `oninput` por fila) → lo tecleado sobrevive al cierre/recarga/desalojo iOS a media edición.
- **Captura offline aceptada + encolada + reanudación automática** (H5).
- **Distinción pausar / reintentar / descartar**:
  - **⏸ Pausar** (`_exPausarFila`): detiene la transferencia PERO conserva la fila y su respaldo durable → reanudable con **▶ Reanudar**. No terminal, no borra.
  - **🔄 Reintentar / ▶ Reanudar** (`_dbReintentarFila`): re-encola (limpia pausa/cancelación) y vuelve a subir. **Re-encolado diferido**: si se reintenta/reanuda una fila cuya subida aún está EN VUELO, se difiere y el `finally` la vuelve a encolar → el reintento nunca se pierde (cerró una pérdida real detectada en la jornada, paciente 12).
  - **🗑️ Descartar** (`_exDescartarFila`): acción IRREVERSIBLE (borra el respaldo de este equipo) → **siempre pide confirmación**.
- **Estados por archivo, persistentes e inequívocos**: ⏳ en cola · ☁️ subiendo N% (porcentaje real) · 📴 pendiente de conexión · ⏸ pausado · ✅ subido · ⚠️ no subió (🔄) · 🗑️ descartado.
- **Indicador GLOBAL de pendientes** (`_exIndicadorGlobal`): chip flotante cuando el dosificador está cerrado y hay subidas en 2º plano; cuenta SÓLO operaciones del **paciente activo** → nunca expone a otro paciente.
- **Sin verde prematuro** (H7): ningún ✅ significa un guardado que aún no ocurrió.
- **Aislamiento por paciente** (REV05 C03 + dueño por fila R03/R04) conservado y verificado en la jornada (0 cruces).

## §6/§7 — Validación

- **Jornada 20 pacientes × 5 ejercicios** (`REV06_JORNADA.cjs`, **28 OK / 0 FAIL**): dosis grupal + excepción individual + "solo clínica" por paciente; corte de conexión (paciente 7: 5 capturas offline respaldadas y reanudadas); cancelar + reintentar (paciente 12). Resultado: **cada paciente con EXACTAMENTE sus 5, 0 pérdidas, 0 duplicados, 0 cruces entre pacientes**.
- **Benchmark de concurrencia 1/2/3** (`REV06_JORNADA.cjs`, **SIMULADO** — subida simulada por el stub, NO tiempo de red real): 6 videos simulados → conc 1: 526 ms · conc 2: 266 ms · conc 3: 185 ms (paralelismo efectivo).
- **Suites previas preservadas**: `flujo.spec` 64/64, `guard.test` 6/6, `guard-sin-replica` OK, `geometria` 23/23, `vm.Script` 11/11. `recorrido.cjs` / `recorrido_dosis.cjs` producen resultado **byte-idéntico** a producción (`diff` vacío) → el REV06 no altera su comportamiento (su artefacto de timing de subida en el contenedor de pruebas es el mismo que en producción y no depende de este cambio).

## Límites honestos (no testeable en sandbox)

- Cámara nativa real, MediaPipe, red real (WiFi vs datos), subida real a Firebase Storage end-to-end, envío real por WhatsApp (evidencia del proveedor), y dispositivos físicos iPhone/iPad/Android: pendientes de validación EN VIVO (checklist físico adjunto). El benchmark de concurrencia es relativo/simulado, NO tiempo de transferencia real.
- No se tocó el backend en vivo ni las reglas. El parche de publicación del backend (normalización de marcador de dosis) sigue PROPUESTO/aislado, fuera de alcance de esta revisión.
