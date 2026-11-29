# Auditoría funcional y clínica del SOAP — Clínica Sinergia

> **Alcance:** auditoría de SOLO LECTURA del SOAP real en producción (v1-2026-11-29d), hecha como si fuera un fisioterapeuta que documenta desde el celular. **No se modificó producción, ni expedientes, ni código.** Rama de trabajo: `claude/soap-funcional-auditoria` (desde main vigente). Las propuestas del final son para **discutir con ChatGPT antes de integrar**; ninguna está implementada.
>
> **Reglas que respeta toda propuesta:** conservar la estética aprobada (29d); no duplicar funciones que la app ya tiene; no tocar la ruta de guardado/sync/permisos/reglas sin releer la regla de integridad; activo = migrado; Android + iOS.

---

## 1. Resumen ejecutivo

El SOAP de Sinergia es **sólido en integridad** (guardado verificado, doble escritura Sheet+Firestore, cola durable, borrador local, autoría NOM-004 inmutable) y **rápido para MSK/trauma** (chips de 1 toque, picker de fuerza guiado, EVA por botón, dictado y IA). La etapa estética (29d) ya lo dejó cómodo en el celular (quick-nav S/O/A/P, auto-crecer, guardar flotante).

Las **oportunidades reales** no son de velocidad bruta (ya es rápido) sino de **calidad y coherencia de la información**:

1. **Tres vías para lo mismo (estructurar texto → SOAP):** dictado por voz, panel "Generar con IA" y un parser local por regex (legado). Comparten fin pero tienen cliente HTTP, preview y volcado **duplicados**. Simplificable a UNA sola vía con dos entradas (voz / texto).
2. **El SOAP no "conversa" con la Valoración inicial.** El fisio escribe "Progreso vs. objetivos" **sin ver los objetivos** fijados en la valoración, y escribe ROM/fuerza **sin ver los valores basales** para comparar hoy vs inicio. El objetivo solo aterriza, suave y editable, en otro campo (Plan próximas sesiones).
3. **El goniómetro de cámara está desconectado de la nota.** El ángulo medido se escribe en `valoracion.rom` del expediente, **no** en el campo O·ROM de la nota de hoy. El fisio mide y luego teclea el número a mano en la nota.
4. **El SOAP es MSK-céntrico.** Se adapta **solo a dermatofuncional**. Neuro, geriatría y pediatría reciben el mismo formulario de trauma con EVA y "Dolor" obligatorios y "Fuerza 10 = lado sano", que no encaja con esas poblaciones (confirmado simulando las 7 especialidades).
5. **Redundancias de datos:** la dosis de ejercicio vive en dos sitios (nota y rutina), `p.tratamiento` se auto-genera de las modalidades (campo derivado), y el ROM se guarda en cuatro lugares distintos sin un origen único.

Ninguna de estas es un bug de pérdida de datos; son de **diseño de información**. Abajo el detalle y las propuestas.

---

## 2. Cómo funciona hoy (mapa rápido)

**Entrada:** `nuevaSesionRapida(pid)` / `showNuevoSOAP()` → `renderSOAPForm()` (index.html ~L14453). `showNuevoSOAP` ya llama `_prellenarSoapNuevoDesdeExpediente()` (hereda objetivo y contraindicaciones de la valoración, suave).

**Secciones del formulario (en orden):**
- 📋 **Identificación** (solo lectura): Paciente · Sesión Nº · Diagnóstico (contexto) · Terapeuta.
- 🗂️ **Motivo de esta sesión** (si hay episodios) + 🆕 switch **Motivo nuevo** (inicia otro episodio aquí mismo).
- 🎤 **Dictado clínico** (colapsado): voz → IA estructura el SOAP.
- 📅 **Fecha de la consulta** (editable).
- 🟦 **S — Subjetivo:** EVA inicio (botones) · Dolor/contexto (+chips desencadenante) · Cambios que refiere (+chips tendencia) · Actividad física.
- 🟩 **O — Objetivo:** ROM (texto + chips de movimiento) · Fuerza muscular (texto + picker Región→Músculo→1-10→lado) · Hallazgos/pruebas · Foto/video de valoración etiquetada.
- 🟧 **A — Análisis:** Progreso vs. objetivos (+chips) · Respuesta inmediata (+chips) · Análisis clínico (con ejemplo permanente).
- 🟪 **P — Plan:** EVA final · Modalidades (grid por grupo) + detalle por modalidad · Ejercicios de hoy · Indicaciones para casa (+chips) · Precauciones/restricciones (+chips) · 🎯 **Plan próximas sesiones**.
- 📎 **Fotos/estudios** (3 de sesión + 4 al expediente + 📐 goniómetro).
- 👥 **¿Quién atendió?** (checkboxes).
- 🤖 **Asistente IA** (panel) + 📋 Copiar sesión anterior + 💡 Retro de redacción + Guardar/Cancelar.

**Validación (`guardarSOAP` ~L16214), nota nueva:** obligatorios = EVA inicio, Dolor (S), Cambios (S)*, Progreso (A)*, Respuesta (A), Análisis (A), Indicaciones (P), ≥1 Modalidad, ≥1 "¿Quién atendió?", EVA final (número o "No evaluado" con confirmación). *Cambios y Progreso se vuelven opcionales si es la 1ª nota de un **motivo nuevo**. ROM, Fuerza y Hallazgos **no** son obligatorios (aviso suave). Al faltar algo: desplaza y resalta en rojo el primer campo + lista todos.

**Guardado (integridad, fuerte):** doble escritura Sheet + Firestore, cola durable al fallar, offline detectado, `camposHist` anti-clobber, autoría `creadoPor` inmutable (NOM-004), espejo de media a Estudios, borrador local durante la escritura.

---

## 3. Hallazgos por área

### 3.1 Campos y clics rápidos (velocidad de captura)
- **Fuerte:** sistema de chips maduro — `chipsHTML` (reemplaza), `chipsAppendHTML`/`setCampoAppend` (agrega sin borrar, con dedup), picker de fuerza guiado `_FZ_MUS` (Región→Músculo→1-10→lado → escribe "Músculo 7/10 der"), ROM por toque (`_romInsertMov` deja el cursor antes del °), EVA por botón. 66 chips en el form MSK.
- **Oportunidad:** son **muchos** campos libres y **8 obligatorios**. En una sesión de seguimiento rápida el fisio repite datos que no cambiaron. Hay mecanismos de reutilización (abajo) pero el "camino feliz" de una nota de seguimiento aún pide re-escribir S/A completos.

### 3.2 Validaciones
- **Bien balanceado:** obligatorios cubren lo clínico-legal mínimo (dolor, progreso, respuesta, análisis, indicaciones, modalidades, autoría, EVA). ROM/fuerza/hallazgos opcionales con aviso (buena decisión: forzarlos inventaba datos).
- **Problema transversal:** **EVA y "Dolor" son obligatorios para TODAS las especialidades.** En pediatría (3 años, no auto-reporta dolor), neuro (medida = tono/función, no dolor) y algunos geriátricos el dolor no es el eje → el fisio pone un número de relleno o se atora. Ver §5.

### 3.3 Fuerza muscular
- Picker `Región→Músculo→1-10→lado`, "10 = lado sano/control (simetría)". Excelente para unilateral MSK.
- **Límite:** el marco "10 = lado sano" **no encaja** en bilateral/axial (gonartrosis bilateral, hipotonía axial pediátrica) ni en neuro (debilidad por lesión central, no comparable al contralateral sano). No hay alternativa (MRC/Daniels 0-5, tono Ashworth).

### 3.4 Movilidad (ROM)
- Texto libre + chips de movimiento + "▲ mejoró/= igual/▼ bajó vs previo".
- **ROM fragmentado en 4 lugares** sin origen único: `datosNota.o.rom` (texto de la nota), `valoracion.rom` (goniómetro / edición de valoración), `mediaObjetivo` (fotos etiquetadas "ROM"), y `p.biomecanica` (sesiones del medidor). Nada los unifica.

### 3.5 Hallazgos / pruebas
- Texto libre + chips derma cuando aplica. No obligatorio (correcto). Sin catálogo de pruebas especiales por región (existe en la biblioteca de Protocolos, pero no se ofrece aquí).

### 3.6 Modalidades y dosimetría
- Grid de checkboxes por grupo (`_renderModGrid`), lista canónica por especialidad (`MODALIDADES_GRUPOS` / `_DERMA`).
- **Detalle por modalidad = texto libre** (`tempModDetalles[name]`): no hay campos estructurados de dosis (intensidad, minutos, W·cm², Hz); se teclean a mano si el fisio los pone.
- **`p.tratamiento` es un campo DERIVADO/redundante:** `_updateModAutoTto` concatena modalidades+detalle a un textarea **oculto** `#f-ptratamiento`. Se guarda como `datosNota.p.tratamiento` aunque nadie lo escribe directo.

### 3.7 Ejercicios de la sesión
- Bloque "🏋️ Ejercicios trabajados hoy" en P (`_renderEjSesion`): se agregan grabando/subiendo o desde la biblioteca (`p.ejercicios`), con **dosis por sesión** (`dosisSesion`).
- **Redundancia de dosis:** la dosis vive en `tempEjerciciosSesion[].dosisSesion` (nota) **y** en `p.ejercicios[].dosis` (rutina), mientras el hint de "Indicaciones para casa" dice que la dosis vive en la pestaña Ejercicios y "NO se duplica aquí". Dos modelos de dosis conviviendo.
- Código posiblemente muerto: `_ejChipsHTML`/`_ejAplicar`/`_agregarLineaTratamiento` (líneas "Ejercicio: X" al tratamiento oculto) — parece legado, sin invocación activa clara.

### 3.8 Dictado e Inteligencia Artificial (la redundancia más grande)
Hay **tres** vías para convertir texto libre en SOAP:
1. **Dictado por voz** (`iniciarDictadoSOAPv22` → Web Speech local → `acomodarDictadoEnSOAP` llama al backend Claude `generarSoapIA` vía `callAppsScriptPrivado`) → preview `#dictado-preview` → `aplicarDictadoSOAP` → campos `f-*`.
2. **Panel "Generar con IA"** (texto tecleado → **su propio** `fetch` al **mismo** `generarSoapIA`, con cliente HTTP, idToken, timeout y reintento reimplementados) → preview `ia-prev-*` → `usarSoapIA` → campos `f-*`. El modo "Completo" manda contexto longitudinal rico (sesión anterior, tendencia EVA, banderas, plan); el dictado no manda ese contexto.
3. **Parser local por regex** (`estructurarTranscripcionSOAPv2` / `_v1_legacy`) — vía paralela sin IA, aparentemente huérfana.
- **Conclusión:** 1 y 2 hacen **lo mismo** (estructurar texto → SOAP con el mismo backend) con **cliente HTTP + preview + volcado DUPLICADOS**; 3 es legado. Es el punto de simplificación más claro.

### 3.9 Restricciones / seguridad
- `_soapSeguridadHTML` inyecta arriba del form implantes/condiciones/contraindicaciones/banderas/alergias desde `seguridadClinica` + `planTto.contraindicaciones` (caja roja/ámbar). **Muy bien.** El detector de contraindicaciones diario (otra función) alimenta esto.
- `f-pcontra` (precauciones vigentes) se prellena suave desde `planTto.contraindicaciones`. Bien.

### 3.10 Seguimiento de objetivos
- **Débil.** El campo A "Progreso vs. objetivos" tiene chips genéricos ("Evoluciona según lo esperado"…) pero **no muestra el objetivo real** (`dxFuncional.objetivosCP/LP`). El objetivo solo se hereda, suave y editable, al campo P "Plan próximas sesiones" (`_prellenarSoapNuevoDesdeExpediente`). No hay un "objetivo fijado → ¿ya se alcanzó?" a la vista.

---

## 4. Relación con la Valoración inicial y transmisión entre fisioterapeutas

**Qué SÍ hereda el SOAP de la valoración (hoy):**
- Dx médico/funcional en el encabezado (contexto).
- Caja de seguridad clínica (implantes/condiciones/contraindicaciones/alergias) [CONEXIÓN #1].
- Prellenado suave y editable de `f-objetivo-sesion` ← `objetivosCP` y `f-pcontra` ← `contraindicaciones` [CONEXIÓN #2].

**Qué NO hereda (huecos):**
- **No muestra los valores basales** (ROM/fuerza/EVA de `p.valoracion`) para comparar "hoy vs inicio".
- **No muestra los objetivos CP/LP junto a "Progreso vs objetivos"**, que es justo donde harían falta.
- El único comparativo es **"⧉ anterior"** (`traerCampoAnterior`), que trae el campo de la **nota anterior**, no de la valoración inicial.

**Transmisión entre fisioterapeutas (handoff) — lo bueno:**
- 🎯 **"Plan para las próximas sesiones"** (`objetivoSesion`): explícitamente "para que el que atienda la próxima cita sepa qué toca". Buen mecanismo.
- **"¿Quién atendió?"** (`atendidoPor`) + autoría `creadoPor` inmutable → trazabilidad correcta.
- **"⧉ anterior"** por campo + **"📋 Copiar sesión anterior"** (bloque) → continuidad.

**Transmisión — lo mejorable:**
- El **Plan próximas sesiones** de la cita pasada **no se muestra arriba** al abrir la nueva nota; hay que traerlo con "⧉ anterior". Un fisio distinto que cubre la cita no lo ve de entrada.
- **Dos mecanismos de reutilización se solapan** (`copiarSesionAnterior` = bloque que sobre-escribe sin confirmar los 12 campos; `traerCampoAnterior` = 1 campo, solo 7 ids, con confirmación). Coberturas distintas e inconsistentes (p. ej. "⧉ anterior" cubre `objetivoSesion` pero "Copiar" no; "Copiar" cubre Análisis/Respuesta pero "⧉" no).

---

## 5. Simulación por especialidad (7 pacientes ficticios, sin PHI)

Se sembraron 7 pacientes (ortopédico, postquirúrgico, deportivo, neurológico, geriátrico, pediátrico, dermatofuncional) en la réplica aislada y se abrió el SOAP de cada uno. **Resultado medido:**

| Especialidad | Secciones | Obligatorios | Grupos de modalidades | Adaptación |
|---|---|---|---|---|
| Ortopédico | S/O/A/P + estándar | **8** (EVA·Dolor·Cambios·Progreso·Respuesta·Análisis·EVA final·Indicaciones) | Agentes físicos · Terapia manual · Ejercicio | — |
| Postquirúrgico | idénticas | **8** idénticos | idénticos | — |
| Deportivo | idénticas | **8** idénticos | idénticos | — |
| **Neurológico** | idénticas | **8** idénticos | idénticos | **ninguna** |
| **Geriátrico** | idénticas | **8** idénticos | idénticos | **ninguna** |
| **Pediátrico** | idénticas | **8** idénticos | idénticos | **ninguna** |
| Dermatofuncional | idénticas | 8 (Dolor → "Molestia/sensación") | **Dermato / estética** | **sí** (única) |

**Hallazgo:** el SOAP se adapta **solo a dermatofuncional**. Neuro, geriatría y pediatría reciben el formulario MSK/trauma completo:
- **EVA y "Dolor" obligatorios** aunque no sean el eje (pediatría 3 años no auto-reporta; neuro mide tono/función).
- **ROM** con movimientos articulares MSK; **Fuerza "10 = lado sano"** no aplica a bilateral/axial/central.
- **Faltan campos propios:** tono/espasticidad (Ashworth) y equilibrio en neuro; riesgo de caídas/Tinetti/levántate-y-anda en geriatría; hitos del desarrollo en pediatría; escalas de independencia funcional (Barthel/FIM).
- (Captura real del SOAP de un paciente neuro adjunta: es el formulario de rodilla con EVA/Dolor/ROM/Clarke.)

No es un bug: es que la clínica creció a más especialidades que el molde MSK original. La adaptación por lente (como ya existe para derma vía `_esDerma`/`_soapAdaptarDerma`) es el patrón a extender.

---

## 6. Redundancias y código a revisar (inventario)

1. **Tres vías texto→SOAP** (dictado IA, panel IA, regex legado): fin común, cliente HTTP/preview/volcado duplicados. *(§3.8)*
2. **`copiarSesionAnterior` vs `traerCampoAnterior`:** se solapan, coberturas inconsistentes. *(§4)*
3. **Dosis de ejercicio duplicada:** `dosisSesion` (nota) vs `p.ejercicios[].dosis` (rutina). *(§3.7)*
4. **`p.tratamiento` derivado:** auto-generado de modalidades+detalle, campo oculto redundante. *(§3.6)*
5. **ROM en 4 almacenes** sin origen único. *(§3.4)*
6. **Goniómetro desconectado** de `datosNota.o.rom`. *(§3.4, §3.6)*
7. **Posible código muerto:** `_ejChipsHTML`/`_ejAplicar`/`_agregarLineaTratamiento`, parser regex v1/v2. *(verificar antes de tocar)*

---

## 7. Propuestas para discutir con ChatGPT (NINGUNA implementada)

> Reutilizan funciones que ya existen; conservan la estética 29d; no tocan la ruta de guardado; no duplican features. Orden por impacto/esfuerzo. Carlos + ChatGPT deciden cuáles y en qué orden.

### A) Conectar el SOAP con la Valoración (CALIDAD, alto impacto / bajo riesgo)
- **Tira "vs. inicio / objetivo" en la vista**, de solo lectura, junto a los campos donde importa: en **A·Progreso** mostrar `objetivosCP/LP` fijados en la valoración; en **O·ROM/Fuerza** mostrar el valor **basal** (`p.valoracion.rom/fuerza`) y, si existe, el de la nota anterior, para que el fisio escriba comparando. Reutiliza datos que ya se leen en otras vistas (expediente/reportes); es presentación, no nuevo dato.
- **Subir el "Plan próximas sesiones" de la cita anterior a la cabecera** de la nota nueva (banda informativa "lo que dejó pendiente la sesión pasada"), para que quien cubra la cita lo vea sin tener que traerlo.

### B) Unificar las vías de IA (SIMPLIFICAR, quita redundancia)
- **Una sola "Asistente de nota"** con dos entradas (🎤 voz / ⌨️ texto) que use **un** cliente HTTP, **un** preview y **un** volcado a `f-*`. Conservar el contexto longitudinal rico (el del panel "Completo") para ambas entradas. Retirar la 3ª vía regex si se confirma huérfana. Menos código, menos superficie de fallo, misma función.

### C) Goniómetro → campo O·ROM de la nota (REUTILIZAR, cierra una desconexión)
- Que medir el ángulo con la cámara **también** escriba (append, no pisa) el resultado en `datosNota.o.rom` de la nota de hoy, no solo en `valoracion.rom`. El fisio mide una vez y queda en la nota + en la valoración. Reutiliza el motor del medidor que ya existe.

### D) Adaptación por especialidad (CALIDAD, patrón ya probado con derma)
- Extender el patrón `_esDerma`/`_soapAdaptarDerma` a **lentes por especialidad** (neuro / geriátrico / pediátrico), que: re-rotulen lo que no aplique, **relajen la obligatoriedad de EVA/Dolor** cuando no sean el eje, y ofrezcan los campos propios de esa área (tono/equilibrio; caídas; hitos del desarrollo; independencia funcional). Sin crear un formulario nuevo: misma estructura S/O/A/P, distinta lente. La especialidad puede salir del dx o de un selector, como la modalidad trauma/derma.

### E) Camino rápido de seguimiento (VELOCIDAD, sin duplicar)
- Un **"seguimiento en 20 segundos"** que, para una nota de continuidad, pre-rellene lo que no cambió desde la nota anterior (modalidades, indicaciones, restricciones, plan) y deje al fisio solo confirmar + poner EVA inicio/final + respuesta. Unifica y reemplaza el solape `copiar` vs `⧉ anterior` con un solo gesto coherente, respetando que cada campo sea editable.

### F) Dosimetría estructurada opcional por modalidad (CALIDAD, opcional)
- En el detalle de cada modalidad, ofrecer micro-campos de 1 toque (minutos / intensidad / Hz) **además** del texto libre, alimentados por la biblioteca de Agentes Físicos que ya existe. Sin obligar. Mejora la calidad del dato de tratamiento sin escribir a mano.

### G) Limpieza (MANTENIMIENTO, bajo riesgo)
- Resolver la **duplicidad de dosis de ejercicio** (una sola fuente), y retirar el campo derivado `p.tratamiento`/código regex muerto **solo tras confirmar** que nada los usa. No urge; hacer con pruebas.

---

## 8. Qué NO proponemos tocar
- La **ruta de guardado/sync/cola/autoría** (es robusta; cualquier cambio ahí relee la regla de integridad de `CLAUDE.md`).
- La **estética 29d** (aprobada).
- Las **reglas de Firestore** salvo que una propuesta aceptada agregue un campo nuevo, y en ese caso **la regla se despliega ANTES** (lección del campo `modalidad`).

---

*Documento de auditoría — base para trabajar las propuestas con ChatGPT. Sin PHI. No desplegado. Generado en la rama `claude/soap-funcional-auditoria`.*
