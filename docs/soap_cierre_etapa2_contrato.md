# SOAP — Cierre de Etapa 2 · Contrato de campos nuevos y persistencia

**Rama:** `claude/soap-funcional-auditoria` (NO fusionada, SIN desplegar, SIN bump).
**Regla de oro cumplida:** ningún campo NUEVO se manda a Firestore sin estar en la whitelist de reglas desplegada. Todos los campos nuevos o viven DENTRO de un contenedor ya permitido (`planTto`) o son **locales en FS** (no se incluyen en el payload de la sesión), igual que el campo `modalidad` del swap trauma/derma. Nada toca `saveDB`, permisos, sincronización, autoría ni las reglas de validación obligatorias salvo los cambios de EVA explícitamente autorizados (D3).

## Campos nuevos

### A) En la NOTA (`p.soap[i]`)
Son campos nuevos del objeto nota. En FS **no** entran a `FST_buildSesionPayload` (whitelist explícita) → son **locales en Firestore** (como `modalidad`). En pacientes **ACTIVOS** la nota completa viaja en la columna JSON `soap` del Sheet (JSON.stringify/parse) → **sí sincronizan cross-device y vuelven al recargar**. En **MIGRADOS** la nota vive solo en la subcolección FS por whitelist → quedan **locales** hasta whitelistear el campo (decisión de despliegue de Carlos).

| Campo | Tipo | Significado | Origen (D) |
|---|---|---|---|
| `fuerzaEval` | `Array<{grupo,musculo,lado,puntuacion(0–10\|null),noEvaluado,referencia(ant\|null),escala:'sinergia-0-10',fecha,obs}>` | Fuerza estructurada Sinergia 0–10 capturada con el picker. Aditiva: **conserva** el texto libre de O·Fuerza. Nunca se puebla parseando notas viejas. No usa Daniels/dinamometría. | D2 |
| `evaModo` | `'autoreporte'\|'observacional'\|'no_evaluable'` | Cómo se evaluó el dolor según la capacidad de comunicación del paciente. Ausente = `'autoreporte'` (compat total con notas viejas). | D3 |
| `evaObs` | `{escala, puntaje}` | Instrumento observacional (PAINAD/FLACC/Wong-Baker…) y su resultado. Solo cuando `evaModo==='observacional'`. **No** se convierte a EVA 0–10. | D3 |
| `evaMotivo` | `string` | Motivo explícito cuando `evaModo==='no_evaluable'`. | D3 |
| `enfoqueEspecialidad` | `string` (`ortopedia\|postquirurgica\|deportiva\|neurologica\|geriatrica\|pediatrica\|dermatofuncional`) | Lente de especialidad de ESA sesión. Permite recordar la lente del episodio en la siguiente sesión. | D4 |

**Invariante EVA (D3):** `evaI`/`evaF` siguen siendo `number | null`. En `observacional`/`no_evaluable` quedan `null` (ausencia honesta, **no** un número inventado). El **0 numérico** = dolor medido sin dolor, distinto de `null` = no medido. Reportes/gráficas ya ignoran `null` → una nota observacional/no-evaluable no mete números falsos al promedio ni a las series.

### B) En el PLAN del episodio (`p.planTto`)
`planTto` ya está whitelisteado (reglas `pacienteClinicoUpdateOK` + columna del Sheet + espejo FS + hidratación) y se **snapshotea por episodio** en `_archivarMotivoActual`.

| Campo | Tipo | Significado | Origen (D) |
|---|---|---|---|
| `planTto.enfoqueEspecialidad` | `string` | Lente canónica del episodio; se sella al abrir un **motivo nuevo**. Respaldo de `_espInicial` cuando no hay notas aún. | D4 |

## Matriz de persistencia por consumidor (verificada en la réplica, 7/7)

| Consumidor | `fuerzaEval` / `evaModo` / `evaObs` / `evaMotivo` / nota.`enfoqueEspecialidad` | `planTto.enfoqueEspecialidad` |
|---|---|---|
| **Guardar nota (nueva/edición)** | `datosNota` los adjunta; la edición conserva los previos si no se recapturan | — (se sella solo en motivo nuevo, ya en `camposHist`) |
| **Carga / round-trip (ACTIVO, columna `soap` del Sheet = JSON)** | ✅ sincroniza y vuelve (verificado por round-trip JSON) | ✅ (planTto en Sheet/FS) |
| **Carga (MIGRADO, subcolección FS por whitelist)** | ✅ **sincroniza** una vez desplegadas las reglas del CIERRE DEFINITIVO (P1: los 5 campos en `sesionCreateOK`/`sesionUpdateOK` + `sesionNuevosCamposOK`, y en `FST_buildSesionPayload` + `FST_fetchSesiones`). Antes de ese despliegue quedan locales sin romper nada (red de seguridad `permission-denied` reintenta sin ellos). | ✅ (planTto se hidrata) |
| **Snapshot de episodio (`_archivarMotivoActual`)** | las notas del episodio conservan sus campos (viven en la nota) | ✅ el snapshot conserva `planTto.enfoqueEspecialidad` |
| **Swap trauma/derma (`_cambiarModalidad`)** | ✅ intactos (viven en la nota; el swap solo voltea `valoracion.dermato.es`) | ✅ intacto |
| **Editor completo del expediente (merge `Object.assign` por campo)** | ✅ no toca las notas; conserva el resto de `valoracion` | ✅ `Object.assign` conserva `planTto` no tocado |
| **Fusión de duplicados (`claudeFusionarPacientes`, backend)** | las notas se mueven completas → los campos viajan; `planTto` se funde rellenando vacíos | ✅ |

## Activación en producción (gating) — ACTUALIZADO por el CIERRE DEFINITIVO
- **YA HECHO en el código (rama, sin desplegar):** los 5 campos están en el `hasOnly` de `sesionCreateOK`/`sesionUpdateOK` + validador `sesionNuevosCamposOK` (tipo/valor/tamaño) en `config/firestore.rules`, en `FST_buildSesionPayload` (sanitizados) y en `FST_fetchSesiones` (lectura). Con esto **MIGRADOS = ACTIVOS**.
- **ORDEN DE DESPLIEGUE OBLIGATORIO:** publicar PRIMERO `config/firestore.rules` (aditivas, backward-compatible) y DESPUÉS la app. Si se sube la app antes, la red de seguridad (`permission-denied` → reintento sin los 5 campos en `FST_guardarSesionFirestore`) evita que la nota se atore; los campos se toman al re-desplegar las reglas. Ver `docs/soap_cierre_definitivo_resultados.md`.
- `planTto.enfoqueEspecialidad` no requiere regla nueva (contenedor ya permitido).

## Pruebas de regresión (réplica aislada, `vm.Script` 9/0 en cada paso)
D1 16/16 · D2 14/14 · D3 13/13 · D4 6/6 · D5 17/17 (8 casos obligatorios de dictado) · D6 8/8 · D7 8/8 · D8 10/10 · D9 10/10 · D10 7/7 · regresión Fase C (C8) 44/44.
