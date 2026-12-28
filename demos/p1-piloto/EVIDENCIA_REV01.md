# P-1 Rehabilitación · Seguimiento de fase — EVIDENCIA REV.01 (Code)

**Rama:** `claude/p1-puente-rehab-piloto` (PR #760 draft) · **Alcance:** exclusivamente `demos/p1-piloto/` (ignorado por Firebase Hosting → **no se sirve en producción**).
**Sin merge, sin deploy, sin bump.** La ratificación clínica y la autorización de publicación siguen siendo decisiones **independientes**, no incluidas aquí.

El manifiesto y la evidencia originales del candidato P-1 (`SHA256SUMS.txt`, `EVIDENCIA_CODE.md`) se **conservan como historia**. Este documento y `SHA256SUMS_REV01.txt` son el registro del estado REV.01.

---

## 0. Qué es REV.01
Mapa visual del trayecto de rehabilitación + reevaluación **simulada**, sobre el piloto P-1. Es **navegación y registro ficticio**: no es conclusión clínica, prescripción, alta, automatización ni persistencia. El motor P-1 y el catálogo (344 elementos, 6 rutas, 36 fases, dosis, criterios y fuente) **no se alteran**.

## 1. Integridad del paquete REV.01 (Drive → ZIP)
- ZIP `P1_MASTER_SENIOR_SEGUIMIENTO_REV01_2026-12-28.zip` — sha256 `75dc97fd692cb7f3afb049171043cbb6bde078b264f21db60df1b0faf5d12011` (172 400 B).
- 8/8 hashes internos (`SHA256SUMS_REV01.txt` del ZIP) verificados **OK**.
- `SEGUIMIENTO_REV01.patch` sha256 `4ec2380e9866e04d255a9b58de695d7572b8ea32ed2b569cc0d339202dc55d81`.

## 2. Base exacta del parche
`git apply --check` → **aplica limpio**. Blobs **pre-parche** verificados contra lo que esperaba ChatGPT (misma base diffada):
| archivo | git-blob pre-parche | esperado |
|---|---|---|
| app-p1.js | `fe2545e1…` | `fe2545e1…` ✓ |
| preview-p1.html | `91e9c2c7…` | `91e9c2c7…` ✓ |
| test-dom-sintetico.js | `508b38ca…` | `508b38ca…` ✓ |

Patch `--numstat`: **3 modificados + 5 nuevos, 0 eliminaciones**, todo bajo `demos/p1-piloto/`:
`app-p1.js (+66/−16)`, `preview-p1.html (+4/−1)`, `test-dom-sintetico.js (+1/−1, solo carga de módulo)`, y nuevos `seguimiento-p1.js`, `test-seguimiento.js`, `test-dom-seguimiento.js`, `test-ui-seguimiento.py`, `SEGUIMIENTO_REV01.md`.

## 3. Preservación (verificada post-parche)
- **Catálogo y motor byte-idénticos:** `catalogo-p1.json` sha256 `7dd76bb1…767520` · `motor-p1.js` sha256 `b5dc33ee…00b3f` (iguales que el candidato base). El parche **no toca** ninguno.
- `test-dom-sintetico.js`: único cambio = añade `seguimiento-p1.js` a la lista de módulos cargados (**solo carga**).
- `preview-p1.html`: añade CSS `.phase-*` scopeado, el contenedor `#phase-quick` y `<script src="seguimiento-p1.js">` en orden; **CSP intacta** (`default-src 'none'; script-src 'self' 'unsafe-inline' file:; connect-src 'none'; …`).
- `SEGUIMIENTO_REV01.md` del parche = **byte-idéntico** al doc canónico del ZIP.

## 4. Auditoría de seguridad / bloqueos (lectura de código + pruebas)
- **Sin avance de fase automático.** `pickPhase` rechaza cambio con borrador activo; `evaluate()` **nunca** cambia la fase; los botones del mapa están **deshabilitados durante el borrador**. No hay vía de salto por clic, calendario (`surgeryDate` es "solo referencia", `validateContext`: "no selecciona fase"), avance parcial ni última fase.
- **Mapa honesto.** Fases previas → `anterior_sin_constancia`; posteriores → `posterior_no_evaluada`; nunca "cumplida" por posición/tiempo. Texto visible: *"La posición en la biblioteca no es un porcentaje de recuperación; ninguna fase anterior se da por cumplida."*
- **Criterio de salida literal.** Se reproduce completo con línea inicial/final de la fuente; solo se eliminan marcadores Markdown visuales (`**`, `- ` inicial). No fragmenta ni elimina condiciones clínicas.
- **Reevaluación simulada.** Estados explícitos; nada se autollena. Incompatible/parcial/no-cumple → `MANTENER_REEVALUAR`; `consignado`+compatibles+sin alarma → solo `CONSIDERAR_…` ("no significa permiso ni cambio automático" / "no equivale a alta").
- **Alarma / conflicto = bloqueo enclavado.** Seleccionar alarma = *Presentes* o restricciones = *Conflicto* dispara `holdDraft` **de inmediato** → `draft.status='BLOQUEADO'` + revisión invalidada. El **motor original** (sin modificar) rechaza `addItem`/`editItem`/`reviewMock` porque `draftMatches` exige `status==='BORRADOR'` → el bloqueo opera **incluso por invocación directa del motor**. Reinicio explícito reabre el formulario con alarma/conflicto/restricciones en **`unknown`** (no como negativos). Verificado por código **y** por `test-seguimiento.js` (addItem y reviewMock rechazados sobre borrador bloqueado) y por los DOM/UI.
- **Reevaluación atada al snapshot** (ruta, lateralidad, fase, fuente, objetivo, contexto, items); cualquier cambio invalida (`isCurrent`). Sin persistencia, red, pacientes, plan real ni mutación de permisos.

## 5. Pruebas ejecutadas por Code (todas con exit 0)
**Node:**
| suite | resultado |
|---|---|
| `test-p1.js` (CON fuentes baseline exactas) | **4876** aserciones · 311 elegibles / 33 excluidas / 512 negativas |
| `test-integridad.js` | **4/4** · sha256 `7dd76bb1…` · original=true · changed=false · deepFrozen=true |
| `test-dom-sintetico.js` | **56** checks (ahora también carga el módulo de seguimiento) |
| `test-seguimiento.js` | **12 973** aserciones · 6 rutas · 36 fases · **3 888** combinaciones · PASS |
| `test-dom-seguimiento.js` | **164** checks · 6 flujos (DOM doble sintético) |

Fuentes baseline para `test-p1.js` (blobs git de origin/main, verificados): `biblioteca_rehab_ortopedia.md` `1336475b…`, `protocolos.json` `25d5ebc4…`.

**Navegador real (Chromium `/opt/pw-browsers/chromium`):**
| suite | resultado |
|---|---|
| `test-ui.py` (original) | 6 rutas × 3 viewports · **61** checks · 0 externas · 0 page-errors |
| `test-ui-extendido.py` | **32/32** · 0 fail · 0 page-errors · 0 externas (los 2 "console_errors" = la CSP `connect-src 'none'` bloqueando un fetch de prueba deliberado = **prueba de aislamiento**) |
| `test-ui-seguimiento.py` | **84** checks · 6 rutas · 390/834/1280 · claro/oscuro · 0 externas · 0 errores · sin persistencia |

**Capturas reales revisadas** (390/834/1280 + oscuro): mapa de 6 fases, resumen superior, criterio de salida literal con líneas, reevaluación, bloqueo por alarma; sin overflow horizontal; coherencia visual y contraste correctos en claro y oscuro.

## 6. Preview portátil
`preview-portatil.html` regenerado de forma determinista desde `preview-p1.html` (inlinea catálogo→motor→seguimiento→app, escapes de fuente y CSP intactos). Resultado **byte-idéntico** al `PREVIEW.html` de ChatGPT del ZIP: sha256 `d12820259d…` (675 720 B). Arranque verificado en Chromium (6 rutas, `#phase-quick`, 0 page-errors, 0 externas, sin persistencia).
**Artifact privado (owner-only):** https://claude.ai/artifact/GRFz8Td2bzGVj3bxcEqZx1 — no se hace pública ninguna vista privada.

## 7. Delta de correcciones
**0 defectos** con impacto en comportamiento tras la reauditoría consolidada. La integración de ChatGPT es correcta y consistente con todas las restricciones; no fue necesario modificar el parche.

## 8. No ejecutado (declarado honesto)
- **Safari / WebKit** y **dispositivos físicos iPhone/iPad**: no disponibles en el entorno de ejecución. No ejecutados.
- Integración real en la app, persistencia, representación de historial por paciente y permisos reales: **fuera de alcance de REV.01**; requieren validación clínica humana y autorización independiente.

## 9. Restricciones respetadas
No se tocó SOAP, Valoración, HSR, Ejercicios, Exploración Clínica, PROTO_LIB, `planTto`, backend (`Codigo.gs`), reglas de Firebase ni producción. `git diff --name-only origin/main` = solo archivos nuevos/modificados bajo `demos/p1-piloto/`.

## 10. Reversión (exclusiva de REV.01)
Revertir **solo** el commit REV.01 de esta rama (o descartar la rama / cerrar el PR #760). No hay merge ni deploy; producción, datos, Firestore/Sheet/Storage **intactos**. El candidato P-1 base (commit 49a27a2) queda recuperable.
