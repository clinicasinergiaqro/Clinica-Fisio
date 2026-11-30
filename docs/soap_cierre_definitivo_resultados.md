# SOAP — Cierre definitivo · Resultados (P1–P5)

**Rama:** `claude/soap-funcional-auditoria` (NO fusionada, SIN desplegar, SIN bump de versión).
**Estética:** se conserva la 29d de producción. **Alcance:** SOLO correcciones de integridad pedidas por la revisión de ChatGPT; nada de funciones nuevas ni rediseño.
**Invariantes:** CERO cambios a `saveDB`, permisos (más allá de la ampliación aditiva de reglas de P1), sincronización, avisos, autoría ni esquema, salvo lo explícitamente pedido. Escala de fuerza SIEMPRE Sinergia 0–10 (sin Daniels/dinamometría/conversiones). Sin cambios a los algoritmos biomecánicos.
**Dónde se probó:** réplica aislada (`index.html` real + stub de Firebase + pacientes ficticios) + stub de `_fstDb` para el mapper de lectura FS + **Firebase Emulator** (`@firebase/rules-unit-testing`) para las reglas con pacientes ficticios activos y migrados. `vm.Script` 9/0 y `node --check` del módulo.

## Resolución de la revisión final de ChatGPT (bloqueo de persistencia + endurecimiento)

- **(A) `FST_guardarSesionFirestore` ya NO declara éxito completo tras el strip-retry.** Se centralizó el write en **`_setSesionDoc(ref, payload)`**: ante `permission-denied` reintenta sin los 5 campos y devuelve **`{parcial:true, camposPendientes}`** (el cuerpo se guarda; los campos quedan pendientes). Todas las rutas lo propagan: el guardado de nota nueva/edición (activo y migrado), el replay de las colas `COLA_SOAP_ACT` y `COLA_SYNC_HIST`. En `parcial` se **CONSERVA el snapshot íntegro en la cola** (reintento espaciado de 15 min, SIN escalar a FALLIDOS) y se muestra **sincronización pendiente** (nunca el ✅ completo). La nota migrada de edición ahora también lleva los 5 campos (payloadH, modo queue-safe: omite en vez de `delete()` porque se serializa a JSON) y el lector gatea `evaObs`/`evaMotivo` por `evaModo` (ignora un valor viejo que quede en el doc). Cuando las reglas se desplieguen, el próximo drenado completa la persistencia.
- **(C) Reglas más estrictas sin ampliar permisos.** `sesionNuevosCamposOK` ahora valida los VALORES de `evaObs` (`escala`/`puntaje` string con tope), además de las claves. `fuerzaEval` se acota a tipo (lista) y tamaño (≤60): las reglas de Firestore NO iteran listas, así que la validación por-elemento (claves, escala `sinergia-0-10`, puntuación 0–10|null) la hace la app en `_fzSanitizeParaFS` antes de escribir (defensa en profundidad, probada en el emulador). `enfoqueEspecialidad` string ≤40; `evaModo` enum de 3.
- **(D) Biomecánica — episodios no identificables NO se mezclan.** `_episodioVentana` marca `indet:true` cuando un paciente multi-episodio no tiene cómo acotar el episodio (snapshot archivado sin fechas, o episodio actual sin `fechaCreacion`); `_evolGonioSeries` devuelve `[]` en ese caso (no atribuye ninguna medición). Fuerza sigue comparándose solo con la MISMA escala (`sinergia-0-10`), nunca con referencias clínicas incompatibles. El instrumento de dolor (`evaObs`) se conserva.
- **(E) Reversión de la app NO borra los campos ya guardados.** Verificado: en FS, `set(merge:true)` nunca elimina campos que no se mandan (un `update` de "app vieja" sin los 5 campos los deja intactos — probado en el emulador); en el Sheet, la columna `soap` se parsea con `JSON.parse` (conserva claves desconocidas), no se reconstruye con esquema fijo → una app revertida las conserva.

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
| **Firebase Emulator (reglas, activos + migrados)** | **23/23 · 0 fallos** — crear, editar, leer desde otro cliente, reconexión (re-lectura), compat con cliente viejo, validación de tipo/valor/tamaño, seguridad (ajeno denegado), sin ampliar permisos, y reversión (app vieja no borra campos) |
| Cierre definitivo (réplica: P1–P4 + strip-retry parcial + episodio indeterminado) | **41/41 · 0 errores JS** |
| Regresión D1–D10 | **verde** (D2 y D3 actualizados al nuevo contrato: `referencia`→`puntuacionAnterior`; escala fuera de lista conservada al editar) |
| Regresión Fase C (C8 parte 1+2) | **44/44 verde** |
| `vm.Script` (9 bloques inline) | **9/0** |
| `node --check medidor-biomecanico.js` | **OK** |
| Reglas `config/firestore.rules` | balanceadas; validador `sesionNuevosCamposOK` (tipo/valor/tamaño); 5 campos en create+update |

**Suite de cierre (réplica aislada), 34/34:** payload observacional/no_evaluable/autoreporte + sanitizador (clamp 15→10, escala forzada, tope 60); **lectura FS migrado** rehidrata los 5 campos (stub de `_fstDb`); **merge de fuerza** end-to-end por la ruta real `editarSOAP`→`guardarSOAP` (recapturado se actualiza, no recapturado se conserva, no duplica); `puntuacionAnterior` vs `referencia`; borrador guarda/restaura fuerza; Wong-Baker/ESAS fuera de observacional, PAINAD dentro; score y avisos no penalizan observacional/no-evaluable documentado; ventana de episodio + exclusión de medición de otro episodio + paciente de un solo episodio ve todo; import ROM conserva fecha+método.

**Nota sobre las suites p1/p4/p6 (Etapa 2):** marcan FAIL, pero **idéntico en el baseline (HEAD) antes del cierre** → son tests antiguos superados por la D-suite (D5 rehízo el extractor del dictado; D3 cambió la evaluación del dolor; D8 endureció las comparativas). NO son regresiones del cierre. Las vigentes para esas áreas son d5/d3/d8 (verdes).

## Bloqueo final de ChatGPT — drenado parcial vs REPLAY-SEGURO (resuelto)

**Problema:** tras un guardado PARCIAL (cuerpo escrito, 5 campos nuevos stripeados por `permission-denied`), el doc de la sesión EXISTE pero SIN los campos nuevos. Las protecciones "fantasma create-vs-update" de los dos drenados (`drenarColaSoapHistorico` rama nueva y `drenarColaSoapActivo`) daban la nota por subida al ver que el doc existía → retiraban el pendiente de la cola sin completar nunca la escritura de los campos.

**Fix (solo `index.html`, sin tocar reglas, saveDB, sync, autoría ni esquema):** la existencia del doc ya NO basta. Helpers nuevos junto a `_setSesionDoc`:
- `_soapCamposNuevosFaltan(sesion, cloud)` → qué campos nuevos **significativos** tiene la nota y al doc le FALTAN (fuerzaEval no vacío; `evaModo` solo si es NO-default observacional/no_evaluable; evaObs solo observacional; evaMotivo solo no_evaluable; enfoqueEspecialidad no vacío). Un autoreporte sin fuerza/enfoque no tiene nada que completar.
- `_soapCamposNuevosSubset(sesion, faltan)` → payload de merge con SOLO los faltantes (sin `FieldValue.delete()`: aquí se COMPLETA, nunca se limpia → imposible borrar un valor clínico más reciente de otro equipo). No incluye s/o/a/p.
- `_soapCompletarFantasma(ref, cloud, sesion)` → si no falta nada, confirma como antes; si falta, escribe SOLO el subconjunto con `_setSesionDoc` (merge compatible, permitido por `sesionUpdateOK`). Si tras intentarlo SIGUE parcial (reglas aún viejas) → el llamador CONSERVA el pendiente; si completa → lo retira. Un `permission-denied` lo absorbe `_setSesionDoc` (strip→parcial, sin tirar la nota); solo un error de red se propaga al fail-safe de hoy.

Ambos drenados ahora: doc existe → completar faltantes → parcial ⇒ conservar pendiente / completo ⇒ confirmar (y en históricos recién entonces reparar el índice `fechasSesiones`). Nunca reescribe s/o/a/p ni duplica el doc.

**Prueba específica pedida (réplica aislada + Firestore mock gobernado por reglas), 28/28, 0 errores JS:** por paciente **ACTIVO y MIGRADO** — doc pre-sembrado como guardado parcial (cuerpo sin campos) + cola con el snapshot íntegro → **drenado 1 (reglas viejas):** doc sigue sin campos, nota CONSERVADA en cola, 1 solo doc; **drenado 2 (reglas viejas):** sigue pendiente, sin duplicar; **drenado 3 (reglas nuevas):** los 5 campos COMPLETADOS (fuerza saneada clamp 15→10 + escala forzada), cuerpo s/o/a/p INTACTO, cola VACÍA, exactamente 1 doc de sesión, índice del padre reparado (migrado). Caso de control: nota **autoreporte sin campos nuevos** se confirma aun con reglas viejas (no queda clavada) y no duplica.

**Regresión tras el fix:** `vm.Script` 9/0 · `node --check` módulo OK · suite de cierre réplica 41/41 · Emulador de reglas 23/23 (el caso "editar nota (update) + fuerzaEval" ya prueba que un update de SOLO campos nuevos es válido para las reglas — exactamente la forma de la escritura de completado).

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
