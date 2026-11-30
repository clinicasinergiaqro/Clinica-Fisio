# SOAP — Cierre definitivo · Resultados (P1–P5)

**Rama:** `claude/soap-funcional-auditoria` (NO fusionada, SIN desplegar, SIN bump de versión).
**Estética:** se conserva la 29d de producción. **Alcance:** SOLO correcciones de integridad pedidas por la revisión de ChatGPT; nada de funciones nuevas ni rediseño.
**Invariantes:** CERO cambios a `saveDB`, permisos (más allá de la ampliación aditiva de reglas de P1), sincronización, avisos, autoría ni esquema, salvo lo explícitamente pedido. Escala de fuerza SIEMPRE Sinergia 0–10 (sin Daniels/dinamometría/conversiones). Sin cambios a los algoritmos biomecánicos.
**Dónde se probó:** réplica aislada (`index.html` real + stub de Firebase + pacientes ficticios) + stub de `_fstDb` para ejercitar el mapper de lectura FS. `vm.Script` 9/0 y `node --check` del módulo.

## P1 · MIGRADOS = ACTIVOS (los campos nuevos sincronizan en ambos)

Campos nuevos de la nota: `fuerzaEval`, `evaModo`, `evaObs`, `evaMotivo`, `enfoqueEspecialidad`.

- **Reglas (`config/firestore.rules`) PREPARADAS (no desplegadas):** los 5 campos se agregaron al `hasOnly` de `sesionCreateOK` **y** `sesionUpdateOK`, más un validador nuevo **`sesionNuevosCamposOK()`** que valida **tipo / valor / tamaño** (evaModo ∈ {autoreporte,observacional,no_evaluable}; evaMotivo string ≤600; enfoqueEspecialidad string ≤40; evaObs map con solo {escala,puntaje}; fuerzaEval lista ≤60). Cada campo es **opcional** → una nota vieja que no lo trae **pasa** (clientes anteriores siguen funcionando). El shape por-elemento de `fuerzaEval` lo sanea la app (las reglas no iteran listas).
- **Escritura (`FST_buildSesionPayload`):** incluye los 5 campos, **sanitizados** (defensa en profundidad): `_fzSanitizeParaFS` acota claves/valores (puntuación 0–10 o null, escala forzada `sinergia-0-10`, tope 60); `evaModo` siempre (lectura determinística); `evaObs`/`evaMotivo` con `FieldValue.delete()` cuando no aplican → al editar una nota migrada de observacional a auto-reporte el campo viejo se **limpia**.
- **Lectura (`FST_fetchSesiones`):** rehidrata los 5 campos desde FS. Clave para **migrados** (la subcolección es su único almacén) y para la caché FST de activos. Notas viejas sin los campos → defaults honestos (`evaModo='autoreporte'`, sin fuerza/obs/motivo).
- **Red de seguridad de ORDEN DE DESPLIEGUE (`FST_guardarSesionFirestore`):** si las reglas aún no están publicadas y la app sí, el write rebota con `permission-denied`; en vez de atorar la nota (clase del bug Zara/modalidad) se **reintenta sin los 5 campos** → la nota se guarda igual (los campos quedan locales y, en activos, siguen viajando por el Sheet). Idempotente: el próximo guardado/edición ya los incluye una vez desplegadas las reglas.

**🔴 ORDEN DE DESPLIEGUE OBLIGATORIO:** publicar PRIMERO `config/firestore.rules` (ampliación aditiva, backward-compatible) y DESPUÉS la app. Ninguno de los dos se despliega sin autorización expresa de Carlos.

## P2 · FUERZA ESTRUCTURADA (merge, no reemplazo)

- **`datosNota.fuerzaEval` (bug señalado por ChatGPT):** al EDITAR una nota que ya tenía fuerza estructurada, ahora hace **MERGE** (upsert por grupo+músculo+lado): actualiza/agrega lo recapturado en esta sesión y **conserva** los grupos no tocados. Antes, capturar un músculo borraba los demás.
- **Distinguir referencia de tendencia:** la puntuación de la sesión previa se guarda en **`puntuacionAnterior`** (tendencia, informativa); **`referencia`** queda reservada a la referencia CLÍNICA comparativa (lado control / esperado) y por defecto **null** (ya no se auto-rellena con la previa). La evolución (P6) compara solo la MISMA escala.
- **Borrador:** `guardarBorradorSoap`/`aplicarBorradorSoap` guardan y restauran `_fzEvalBuffer` (fuerza ya capturada) y `_fzPend` (selecciones pendientes del picker) → una recarga a media nota no las pierde.

## P3 · EVALUACIÓN DEL DOLOR

- **Caras ≠ observacional:** `Wong-Baker` (y `ESAS`) salieron de la lista observacional (son AUTO-REPORTE: el paciente da el número 0–10). La lista observacional queda con instrumentos observacionales reales (PAINAD, FLACC, observación conductual, Otra). **Compat hacia atrás:** una nota vieja guardada con una escala fuera de la lista (p. ej. Wong-Baker) la conserva como opción al editar (no se borra el dato histórico).
- **Sin forzar observacional:** en neuro/geri/pedia la escala observacional es una **sugerencia** (texto suavizado), no una imposición; el paciente que sí puede auto-reportar usa EVA normal.
- **null ≠ cero (reportes/avisos/score):** `_scoreSoapCalidad` y el auto-revisor de notas incompletas (`_faltantesSoap`) consideran el dolor **documentado** también por escala observacional (con resultado) o "no evaluable" (con motivo) → una nota correcta por otro método ya no pierde puntos ni recibe el aviso de "revisar EVA". Las series/promedios ya ignoraban `null` (no meten números falsos). `evaI`/`evaF` siguen `number|null`; el 0 medido ≠ ausencia.

## P4 · BIOMECÁNICA

- **`_evolGonioSeries(p, ctx)` filtra por EPISODIO:** nuevo helper `_episodioVentana(p, epi)` (episodio actual → [fechaCreacion, ∞); archivado → [fechaInicio, fechaCierre] del snapshot). Una medición de OTRO episodio no se mezcla en la tendencia del actual; una sin fecha parseable solo entra si la ventana está abierta. Un paciente de un solo episodio ve todo (como antes).
- **`_romImportarSesion` verifica fecha:** si la medición no es del día de la consulta, **confirma** (se importa como REFERENCIA con su fecha y método, no como medición de hoy). La etiqueta conserva **fecha + método** (procedencia); la articulación/movimiento/lado ya viajaban en el texto. No bloquea; el fisio decide. Sin cambios de algoritmo.

## P5 · Validación y cierre

| Bloque | Resultado |
|---|---|
| Cierre definitivo (P1–P4) | **34/34 · 0 errores JS** |
| Regresión D1–D10 | **verde** (D2 y D3 actualizados al nuevo contrato: `referencia`→`puntuacionAnterior`; escala fuera de lista conservada al editar) |
| Regresión Fase C (C8 parte 1+2) | **44/44 verde** |
| `vm.Script` (9 bloques inline) | **9/0** |
| `node --check medidor-biomecanico.js` | **OK** (no se tocó) |
| Reglas `config/firestore.rules` | llaves/paréntesis/corchetes balanceados; validador presente; 5 campos en create+update |

**Suite de cierre (réplica aislada), 34/34:** payload observacional/no_evaluable/autoreporte + sanitizador (clamp 15→10, escala forzada, tope 60); **lectura FS migrado** rehidrata los 5 campos (stub de `_fstDb`); **merge de fuerza** end-to-end por la ruta real `editarSOAP`→`guardarSOAP` (recapturado se actualiza, no recapturado se conserva, no duplica); `puntuacionAnterior` vs `referencia`; borrador guarda/restaura fuerza; Wong-Baker/ESAS fuera de observacional, PAINAD dentro; score y avisos no penalizan observacional/no-evaluable documentado; ventana de episodio + exclusión de medición de otro episodio + paciente de un solo episodio ve todo; import ROM conserva fecha+método.

**Nota sobre las suites p1/p4/p6 (Etapa 2):** marcan FAIL, pero **idéntico en el baseline (HEAD) antes del cierre** → son tests antiguos superados por la D-suite (D5 rehízo el extractor del dictado; D3 cambió la evaluación del dolor; D8 endureció las comparativas). NO son regresiones del cierre. Las vigentes para esas áreas son d5/d3/d8 (verdes).

## Persistencia — matriz (activo vs migrado)

| Campo nuevo | ACTIVO | MIGRADO |
|---|---|---|
| `fuerzaEval`, `evaModo`, `evaObs`, `evaMotivo`, `enfoqueEspecialidad` | Columna `soap` del Sheet (round-trip JSON, verificado D10) **+** espejo FS (payload). Sincroniza y vuelve. | Subcolección FS (payload + lectura). **Sincroniza cross-device una vez desplegadas las reglas** de P1; antes de ese despliegue quedan locales sin romper nada (red de seguridad). |
| `planTto.enfoqueEspecialidad` | Contenedor ya permitido (Sheet + FS + hidratación + snapshot de episodio). | Igual (hidratado). |

**Límite honesto (no testeable en el sandbox):** el guardado end-to-end de **migrados** contra Firestore REAL y el despliegue de reglas se validan en producción con el procedimiento de abajo. En la réplica se verificó el payload (escritura), el mapper (lectura) y todo el resto de punta a punta.

## Despliegue y reversión (NO ejecutar sin autorización de Carlos)

**Orden de despliegue (obligatorio):**
1. Publicar `config/firestore.rules` (ampliación aditiva; clientes viejos siguen funcionando).
2. Desplegar la app: **bump doble** `sw.js` (CACHE) **y** `window.APP_VERSION` (index.html) al MISMO valor por ENCIMA de `-29d` (p. ej. `v1-2026-12-0Xa`), merge a `main` (squash). El bump NO se aplicó aún a propósito: se hace en el commit de deploy para que el chip de versión no mienta.
3. Verificar en vivo: una nota observacional/no-evaluable + fuerza en un migrado se guarda y se ve en otro equipo; un cliente viejo sigue guardando.

**Reversión:** `git revert` del commit de la app restituye `v1-2026-11-29d` sin tocar datos (las notas y los campos nuevos YA registrados se conservan: viven en la nota). **NO retirar las reglas ampliadas** mientras existan clientes que puedan seguir escribiendo esos campos (son aditivas e inofensivas para clientes viejos). Si se revierte la app antes de desplegar las reglas, no hay nada que revertir en reglas.

## Cómo probarlo
`SOAP_replica_CierreDefinitivo.zip` → abrir `index.html` en el celular (datos ficticios, sin nube). Ver `_LEEME.txt` dentro del zip.
