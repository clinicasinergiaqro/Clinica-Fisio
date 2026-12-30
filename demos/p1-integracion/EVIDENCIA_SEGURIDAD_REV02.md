# P-1 · Cierre de seguridad de la integración — REV.02 (candidato aislado)

**Fecha:** 2026-12-29 · **Rama:** `claude/p1-integracion-expediente` · **PR:** #762 (draft)
**Base del parche:** HEAD `159c955` (REV.01) sobre `main` `a99112b` (v1-2026-12-28g).
**Sin merge, sin deploy, sin bump, sin pacientes reales, sin backend, sin persistencia clínica.**

Esta ronda **no reconstruye** nada: aplica el parche de seguridad de ChatGPT
(`P1_INTEGRACION_SEGURIDAD_REV02.patch`, sha256 `37ee71ce…`) sobre la base verificada,
regenera el preview autocontenido con el generador original y re-audita. El núcleo
clínico (catálogo, motor, seguimiento, registro longitudinal, dosis) queda **byte-idéntico**.

## Defectos de la UI candidata (REV.02) y su corrección

1. **Bloqueo inmediato por alarma/conflicto.** Antes, `rev-alarm='si'` /
   `rev-restrictions='incompatible'` solo rellenaban el formulario: la fase previa
   positiva y el botón de avance seguían vivos hasta guardar la reevaluación. Ahora,
   al seleccionar alarma o conflicto se **registra el evento de bloqueo de inmediato**,
   se **eliminan** las acciones de avance/retroceso y se **descarta la evaluación local**
   (sin alterar el registro histórico). La nota de evidencia se guarda si ya se escribió,
   pero **no se exige** para bloquear. El bloqueo persiste durante la sesión.
2. **Invalidación de reevaluaciones obsoletas.** Cualquier edición de
   criterios/respuesta/restricción/alarma/evidencia **o del contexto** invalida la
   evaluación local; **no** hay reconstrucción de `previousDraft` desde defaults. El
   botón de avanzar solo se habilita si el snapshot actual coincide, los cuatro estados
   y la evidencia corresponden al registro, y el último resultado permite considerar la
   siguiente fase. **Nunca** hay avance automático; cambiar de episodio/actor exige una
   evaluación actual, no reutiliza una positiva histórica.
3. **Revaloración explícita del bloqueo.** Liberar el bloqueo de la misma fase exige
   alarma no reportada tras la nueva valoración, restricciones y respuesta compatibles,
   evidencia **y una casilla de confirmación ficticia**; editar invalida la casilla. La
   **nota sola no libera**. El motivo mostrado se toma del **último evento de bloqueo**
   (alarma vs conflicto de restricciones), nunca inventado.
4. **Historial completo.** Muestra la **evidencia textual** de la reevaluación, los
   **cuatro estados** y el **ID de evento** visible. Los motivos de avance y de retroceso
   usan campos **separados**.
5. **Acción obsoleta y hook de producción.** Los comandos quedan vinculados al sujeto
   completo, actor, **revisión de la vista y época de render**: una acción desprendida de
   un render anterior no reutiliza una identidad/revisión nueva. El registro se instancia
   **tras** la verificación SHA-256 + deep-freeze. El hook de producción
   (`_p1SeguimientoDemoActivo` / `_abrirSeguimientoP1Demo`) **falla cerrado**: solo
   actúa en host loopback (`localhost`/`127.0.0.1`/`[::1]`) **y** con flag; ni URL ni
   `localStorage` lo habilitan en otro host. El iframe conserva `sandbox="allow-scripts"`
   (origen nulo) y añade `referrerpolicy="no-referrer"`; el cierre valida `origin==='null'`
   + referencia de la ventana del iframe. Sin PHI, tokens ni datos clínicos en storage.

## Cambios aplicados (parche exacto, confinado)

| Archivo | Cambio |
|---|---|
| `demos/p1-integracion/app-registro.js` | +93 / −48 (lógica de bloqueo inmediato, invalidación, revaloración, historial, época de render) |
| `demos/p1-integracion/test-ui-registro.py` | +33 / −3 (6 rutas reales, bloqueo inmediato, revaloración, invalidación por evidencia/conflicto) |
| `demos/p1-integracion/test-regresion-index.py` | +5 / −1 (invocación directa bloqueada sin flag; activación solo loopback; no-referrer) |
| `demos/p1-integracion/test-registro-ui-seguridad.js` | nuevo (27 checks de seguridad de UI) |
| `demos/p1-integracion/test-hook-p1.js` | nuevo (22 checks del hook en VM) |
| `index.html` | +5 / −1, **exclusivamente el hook P-1** (líneas ~30212–30252): gate loopback + fail-closed + referrerpolicy + origin-null |

**Fixture de prueba:** `catalogo-p1.js` = `window.P1_CATALOGO=<catalogo-p1.json sin salto final>;`
(byte-idéntico al bloque que `build_portatil.py` incrusta; su JSON interno == catálogo
congelado, sha256 `7dd76bb1…`). Requerido por `test-registro-ui-seguridad.js`.

## Pruebas ejecutadas (reales en este entorno)

**Node**
- `test-integridad.js` → **4** (sha256 `7dd76bb1…`, `original:true`, `deepFrozen:true`).
- `test-p1.js` (motor, con cotejo de fuentes exactas) → **4876** assertions · 6 rutas · 36 fases · 311 elegibles · 33 excluidos · 512 negativos.
- `test-seguimiento.js` → **12 973** assertions · 6 rutas · 36 fases · 3888 combinaciones · PASS.
- `test-registro-p1.js` (contrato longitudinal) → **274** checks · 6 rutas · 138 eventos.
- `test-registro-ui-seguridad.js` → **FALLA sobre la base** (`app-registro.js` `910c4740…`,
  en "alarm holds immediately, without click") y **PASA 27/27 sobre el parche** (`740b0f72…`).
- `test-hook-p1.js` → **22** (VM sobre el hook extraído de `index.html` real).
- `vm.Script`: `index.html` **11/11** bloques inline, candidato `seguimiento-p1.html` **5/5**.
- Hook off/on: en host de producción, con flag forzado en URL **y** storage → `activo=false`,
  entrada vacía (ruta de producción intacta); solo loopback+flag activa.

**Navegador (Chromium real, loopback, sin red externa)**
- `test-ui-registro.py` → **67** checks · **6 rutas recorridas** (no 2) · 3 viewports (390/834/1280) ·
  claro/oscuro · `external: []` · `errors: []`.
- `test-regresion-index.py` → **18** checks · `pageerrors: []` · módulos intactos
  (SOAP, Valoración, Exploración, Biomecánico, Ejercicios, Protocolo) · invocación directa
  bloqueada sin flag · entrada oculta sin flag y visible con flag · iframe sandbox allow-scripts +
  no-referrer · sin PHI en `src`.

## Criterios de aceptación (verificados)

- **0** avances por revisión obsoleta/pendiente/alarma/conflicto.
- **0** liberaciones de bloqueo con nota sola.
- **0** cruces de identidad entre expedientes/episodios/lados/rutas.
- Historial y motivos correctos (evidencia + estados + eventId; motivo real alarma vs conflicto).
- **0** apertura fuera de loopback aun con flag presente en URL/storage.
- **0** datos clínicos reales, **0** backend, **0** regresiones de módulos.

## No ejecutado (declarado)

- Safari/WebKit y dispositivos físicos iOS/iPad/Android (sin motor/hardware en el entorno).
- Persistencia real / ACL server-side / emulador (contrato futuro diseñado, **no** habilitado).
- Pruebas contra Firebase de producción (prohibido).
- Ratificación clínica humana — independiente.

## Reversibilidad

El cierre es un único commit de seguridad sobre `159c955`. Revertirlo restaura REV.01;
**PR #760 intacto**. El hook de `index.html` es el único cambio servible y vive apagado en
producción (gate loopback + flag). La carpeta `demos/` está ignorada por Firebase Hosting.

## Invariantes respetados

No se tocó SOAP, Valoración, Exploración clínica, HSR, PROTO_LIB, `planTto`, `saveDB`,
backend (`Codigo.gs`), reglas de Firebase ni pacientes reales. Escala de fuerza 0–10 sin
conversión. Núcleo clínico byte-idéntico (catálogo/motor/seguimiento/registro).
