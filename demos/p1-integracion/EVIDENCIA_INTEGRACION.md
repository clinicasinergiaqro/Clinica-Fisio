# P-1 · Integración al expediente (Protocolo → Seguimiento de rehabilitación) — EVIDENCIA (Code)

**Rama:** `claude/p1-integracion-expediente` desde **main vigente `a99112b` (v1-2026-12-28g)**, independiente del PR #760 (que queda intacto).
**Candidato NO publicado.** Sin merge, sin deploy, sin bump. La ratificación clínica humana y la autorización de publicación son **independientes**, no incluidas aquí. Expedientes 100 % sintéticos; sin red, sin backend, sin persistencia clínica real.

**Alcance del cambio:** `index.html` gana **un hook mínimo, apagado por defecto** (+42/−1); todo lo demás vive en `demos/p1-integracion/`, carpeta **ignorada por Firebase Hosting → no se sirve en producción**.

---

## 1. Qué es
Sección independiente **"Seguimiento de rehabilitación P-1"** dentro de la navegación de Protocolo del expediente: fase registrada, historial de fases/reevaluaciones, criterios pendientes, restricciones vigentes, próxima fase por valorar, bloqueos de seguridad y **seguimiento por episodio y lateralidad**. Es navegación y registro **ficticio**; no es prescripción, alta, autenticación real ni guardado en el expediente.

## 2. Integridad del paquete de ChatGPT
- ZIP `P1_MASTER_SENIOR_INTEGRACION_REGISTRO_CANDIDATO_2026-12-28.zip` sha256 `f37c7b6d…` · 4/4 hashes internos **OK**.
- `registro-p1.js` `41374bb4…` · `test-registro-p1.js` `594bf609…` (coinciden con `SHA256SUMS.txt` del ZIP).

## 3. Preservación del núcleo P-1 (verificado)
- `catalogo-p1.json` `7dd76bb1…767520`, `motor-p1.js` `b5dc33ee…00b3f`, `seguimiento-p1.js` `b1dec71d…` — **byte-idénticos** al piloto REV.01. El contrato no altera el motor ni el catálogo (344 elementos / 6 rutas / 36 fases intactos).

## 4. Contrato longitudinal (`registro-p1.js`) — auditoría
- **Identidad sintética estable** (caseId + episodeId + side + routeId); NUNCA nombre, índice posicional ni ID de paciente. Bloquea cruce de episodio/lado/caso/ruta (`STALE_SUBJECT`).
- **Append-only** con `eventId` idempotente (rechazo de duplicado), **revisión optimista** (`expectedRevision` → `CONFLICT`), fuente/versión/actor/timestamp simulado por evento.
- **Roles de SIMULACIÓN** (escritor/lector), no autenticación: el lector no escribe (`ACCESS`).
- Registro inicial puede ser **fase intermedia** sin inferir previas cumplidas. Reevaluación atada al snapshot; **no cambia de fase**. Alarma/conflicto → **bloqueo persistente**; solo una nueva valoración explícita compatible de la misma fase libera la simulación (sin avance ni alta).
- **Cambio de fase** explícito: adyacente, con reevaluación de salida vigente (`CONSIDERAR_REEVALUACION_SIGUIENTE`) no obsoleta, motivo y confirmación; sin saltos ni alta automática. Retroceso explícito conservado; **salir de una fase ≠ cumplirla**. Toda edición de contexto invalida la revisión previa.
- El historial muestra **"documentada previamente"**, nunca "superada/cumplida".
- Solo memoria: un `createRegistry` nuevo no tiene persistencia. No exporta ni guarda en backend.

## 5. Candidato navegable (Code) y aislamiento
- `app-registro.js` (UI) + `seguimiento-p1.html` **autocontenido** (catálogo+motor+seguimiento+registro+app inline; generador `build_portatil.py`). Diseño MASTER SENIOR (reusa la base del piloto; `estilo-base.css`).
- **Fixtures sintéticos**: 2 expedientes opacos (α/β), 6 identidades = las 6 rutas × ambos lados × 3 episodios. Sin nombre, PHI ni índice de paciente. "Por confirmar" si no hay dato documentado.
- Banner permanente **"Historial de prueba — no guardado en el expediente"**. Arranque fail-closed (integridad SHA-256 + deepFrozen, igual que REV.01).
- **Hook en index.html**: entrada en el apartado Protocolo **oculta por defecto**; aparece solo con flag de prueba (`localStorage p1_seguimiento_demo=1` o `?p1demo=1`). Abre un **iframe `sandbox="allow-scripts"` de ORIGEN NULO** (sin `allow-same-origin`) cuyo `src` apunta a `./demos/p1-integracion/seguimiento-p1.html?emb=1&po=<origen>` — **sin currentPatient, nombre, PHI ni tokens**. La ruta bajo `demos/` (ignorada por Hosting) hace el acceso **inerte en producción**. No usa `planTto`, `_protoSel`, `saveDB`, Sheet, Storage ni Firestore.

## 6. Pruebas ejecutadas por Code (todas exit 0)
| suite | resultado |
|---|---|
| `node test-registro-p1.js` | **274** comprobaciones · 6 rutas · 138 eventos (cronología, duplicado, CONFLICT, cruce episodio/lado/caso/ruta, bloqueos, última fase, retroceso, lector sin escritura, inmutabilidad) |
| `node test-seguimiento.js` (REV.01, mismas fuentes) | **12 973** aserciones · PASS |
| `node test-integridad.js` (REV.01) | **4/4** · sha256 `7dd76bb1…` · deepFrozen |
| `python test-ui-registro.py` (Chromium) | **35** · 6 rutas visitadas, 390/834/1280, claro/oscuro, 0 externas, 0 page-errors, sin persistencia, sin globals filtrados |
| `python test-regresion-index.py` (index.html REAL + stub Firebase) | **16** · 0 page-errors al iniciar · entrada oculta sin flag / visible con flag · iframe sandbox origen-nulo con src al candidato y sin PHI · **candidato arranca dentro del sandbox** · SOAP/Valoración/Exploración/medidor/ejercicios/Protocolo intactos |
| `vm.Script` bloques inline `index.html` | **11/11** |
| `vm.Script` bloques inline del candidato | **5/5** |

**Delta de defectos:** 1 cosmético (el mapa mostraba "Fase undefined" porque `registry.view` no expone `position`) → **corregido** (índice del arreglo). Sin otros defectos.

**Capturas reales** (candidato y expediente sintético): 390/834/1280 + oscuro; mapa 6 fases, historial cronológico, "documentada previamente", bloqueos; sin overflow; coherencia MASTER SENIOR en claro y oscuro.

## 7. No regresión (verificado)
`git diff origin/main` = solo `index.html` (+42/−1, hook gated y aditivo) + archivos nuevos bajo `demos/p1-integracion/`. Entrada apagada por defecto → `renderProtocolo` produce salida **idéntica** en producción (`_p1SeguimientoEntradaHTML()===''`). Funciones nuevas con nombre único. Boot real sin page-errors y módulos compartidos intactos (SOAP, Valoración, Exploración clínica, HSR/Protocolo, medidor biomecánico, ejercicios).

## 8. No ejecutado (declarado)
- **Safari/WebKit** y **dispositivos físicos iPhone/iPad**: no disponibles en el entorno.
- **Persistencia real / ACL server-side / emulador**: fuera de alcance del candidato (se diseñó el contrato futuro, sin habilitarlo): namespace por ID opaco, esquema versionado, append-only, autorización aprobada por usuario, transacción por revisión esperada, timestamp confiable, auditoría; **sin** `planTto`/`saveDB`/Sheet/Storage/Firestore de producción.

## 9. Reversión (exclusiva de esta integración)
Revertir el/los commit(s) de esta rama (o cerrarla). **PR #760 intacto, main y datos reales intocados.** No hay merge ni deploy.
