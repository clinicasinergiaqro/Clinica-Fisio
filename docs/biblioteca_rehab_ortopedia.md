# Biblioteca de rehabilitación — Ortopedia, traumatología y deporte — Clínica Sinergia
### Protocolos por fases, criterios de retorno y pruebas diagnósticas (evidencia internacional 2021–2026)

Autor clínico de referencia: Carlos Fernando Aranda González. Este documento **NO sustituye el criterio del fisioterapeuta tratante ni la indicación del cirujano**: es un andamio para ubicar en qué fase va el paciente, qué está permitido y qué no, y **si va en tiempo o desfasado**. Es el equivalente ortopédico de `docs/biblioteca_protocolos.md` (MSK/HSR) y `docs/biblioteca_dermatofuncional.md`.

> **Reglas de oro (transversales a todo el documento):**
> - **Progresar por CRITERIOS, no por calendario.** Los tiempos (semanas/meses) son orientativos para detectar desfases; el paso de fase lo da el cumplimiento de metas objetivas (ROM, fuerza/LSI, control, ausencia de derrame/dolor).
> - **En post-quirúrgico manda el cirujano.** Carga, ROM y plazos se verifican contra el protocolo del cirujano tratante; aquí va el rango convencional vs acelerado cuando existe.
> - **La carga (ejercicio terapéutico) es el motor; los agentes físicos son coadyuvantes.**
> - Monitoreo del dolor transversal (semáforo verde/ámbar/rojo, como en la biblioteca MSK).
> - **Descartar banderas rojas SIEMPRE primero** (sobre todo en columna: cauda equina, mielopatía cervical, fractura, cáncer, infección) antes de tratar.

> **Nota de método (honestidad sobre las cifras):** la evidencia se reunió con búsqueda web extendida de guías y consensos 2021–2026 (y fuentes fundacionales citadas por nombre). En el entorno de investigación **el acceso directo a los PDF primarios estuvo bloqueado**, así que varios números finos (grados exactos de ROM, semanas, sensibilidad/especificidad) provienen de resúmenes de las fuentes y están marcados **[verificar]**. Antes de fijar un número como estándar de la clínica, confírmalo contra la fuente primaria citada. Las cifras de pruebas especiales originales suelen venir infladas por el autor de la prueba; se dan rangos y se prioriza el metaanálisis independiente (p. ej. Hegedus 2012 en hombro, Sokal 2022 en rodilla).

### Índice de secciones (orden cabeza → pie)
- **PARTE 0** — Perfil de diagnósticos de la clínica (auditoría 2026-11-02)
- **PARTE 0b** — Seguridad clínica transversal (agentes físicos / implantes)
- **🧍 COLUMNA LUMBAR** — lumbalgia · radiculopatía/ciática · estenosis · espondilólisis · post-qx
- **🦴 COLUMNA CERVICAL Y DORSAL** — cervicalgia · latigazo (WAD) · radiculopatía · cefalea cervicogénica · dorsalgia · hipercifosis · escoliosis
- **💪 HOMBRO** — SLAP · manguito rotador · inestabilidad / Bankart
- **🦾 CODO** — epicondilalgia lateral/medial · post-fractura/luxación · LCU/Tommy John · túnel cubital
- **🖐️ MUÑECA Y MANO** — túnel carpiano · De Quervain · radio distal · escafoides · TFCC · dedo en gatillo · rizartrosis
- **🕺 CADERA** — prótesis (THA) · labrum acetabular / pinzamiento (FAI)
- **🦵 RODILLA** — ligamentos (LCA) y menisco · prótesis (TKA/UKA)
- **🧩 CARTÍLAGO** — lesiones osteocondrales (rodilla y astrágalo)
- **🦶 TOBILLO Y PIE** — esguince lateral · sindesmal · Broström · Aquiles · (pie no traumático: fascitis plantar, tibial posterior, Morton, hallux)
- **🏃 DEPORTE** — isquiotibiales · aductores/ingle · pantorrilla · cuádriceps · LCM · MTSS

---
## PARTE 0 — Perfil de diagnósticos de la clínica (auditoría 2026-11-02)

Para que la biblioteca apunte a lo que de verdad se trata, se auditó la base completa: **3,443 expedientes (385 activos + 3,058 históricos/migrados)** leyendo el texto de `dx` + `motivo.dxMedico`/`zonaPrincipal`/`padecimiento` + `dxFuncional.dxClinico` (conteo multi-etiqueta por palabras clave; es un **piso**, no exacto). Carga por categoría en toda la base:

| # | Categoría (señal clínica) | Expedientes |
|---|---|---|
| 1 | **Columna lumbar / lumbalgia / hernia-ciática** | ~439 |
| 2 | **Mano / muñeca / túnel carpiano / dedos** | ~227 |
| 3 | **Cadera (bursitis/tendinitis/glúteo medio/trocantérico/psoas)** | ~226 |
| 4 | **Fractura (cualquier región)** | ~196 |
| 5 | **Cervical / cuello** | ~151 |
| 6 | **Dorsal / torácica / escoliosis** | ~136 |
| 7 | **Menisco** | ~124 |
| 8 | **Femoropatelar / rotuliano** | ~104 |
| 9 | **Hombro – manguito rotador** | ~101 |
| 10 | **Cartílago / osteocondral / OCD** | ~76 |
| 11 | Post-quirúrgico (genérico, sin región fina) | ~71 |
| 12 | Pantorrilla / gastrocnemio / sóleo | ~67 |
| 13 | Fascitis plantar / pie | ~65 |
| 14 | Tendón de Aquiles | ~63 |
| 15 | Tobillo – esguince lateral | ~62 |
| 16 | Aductor / pubalgia / ingle | ~56 |
| 17 | Cuádriceps / recto femoral | ~53 |
| 18 | Isquiotibiales | ~45 |
| 19 | **LCA / cruzado anterior** | ~41 |
| 20 | Gonartrosis / artrosis de rodilla | ~37 |
| 21 | Epicondilitis / codo | ~31 |
| 22 | **Hombro – SLAP / labrum** | ~31 |
| 23 | **Labrum / FAI de cadera** | ~28 |
| 24 | Neurológico | ~23 |
| 25 | Ligamentos de rodilla (LCM/LCL/LCP) | ~19 |
| 26 | Hombro – inestabilidad / Bankart / luxación | ~15 |
| 27 | Coxartrosis / artrosis de cadera | ~12 |
| 28 | Hombro – capsulitis / congelado | ~10 |
| 29 | Tobillo – sindesmal | ~10 |
| — | **Prótesis / artroplastia de rodilla (codificada como tal)** | ~3 |
| — | **Prótesis / artroplastia de cadera (codificada como tal)** | ~1 |

**Lecturas clave (para decidir qué protocolizar):**
- **Lo más voluminoso es COLUMNA** (lumbar + cervical + dorsal ≈ 726) **y MANO/MUÑECA (~227)** → por eso esta versión AÑADE columna lumbar, cervical/dorsal y muñeca/mano a la biblioteca.
- **Rodilla** es el gran bloque articular (menisco + femoropatelar + cartílago + LCA + gonartrosis + ligamentos ≈ **401**).
- **Cadera** como región es grande (~226 de partes blandas + 28 labrum/FAI + 12 coxartrosis).
- **Hombro** ≈ 172 (manguito domina), **tobillo/pie** ≈ 200 (fascitis + Aquiles + esguince), **codo** ≈ 31.
- **Reality-check de lo pedido por Carlos:** *osteocondral/cartílago* **sí es un bloque real (~76)**; *labrum/FAI de cadera* **también (~28)**. En cambio *prótesis de rodilla/cadera* salen **casi en cero por diagnóstico codificado** — eso es **sub-captura, no realidad** (van codificadas por región). La clínica sí los ve; la biblioteca los cubre igual.
- **Hallazgo transversal importante:** **~45% de los expedientes NO tienen un diagnóstico estructurado limpio** (el texto más repetido es *"no cuenta con diagnóstico médico referido"*, 309 veces; ~1,400 con texto que no resuelve a categoría + ~350 vacíos). Esto confirma el pendiente del **formulario de alta (mecanismo/dx que no se capturan)** y es justo lo que la pestaña **📋 Protocolo** (semáforo "qué falta") está para empujar. *La valoración de diagnósticos también es una valoración de la CALIDAD de captura.*

> Fuente del conteo: `claudeGetPacientes` (385 activos) + `claudeGetHistoricos` (3,058) leídos 2026-11-02. Conteo **agregado y anónimo** (sin nombres). El detalle por paciente es PHI y no va al repo; si se quiere, se genera por la conexión y se entrega por canal privado.

---
## PARTE 0b — Seguridad clínica transversal (agentes físicos / implantes)

Vale para TODO post-quirúrgico con material y para cualquier paciente con los flags de `seguridadClinica`. **Ligar siempre con `_soapSeguridadHTML`/`seguridadClinica` de la app** (alerta de metal ya existe, PR #419):
- **Metal / osteosíntesis / prótesis / tornillos / anclas / placas:** **NO** radiofrecuencia, diatermia, **tecarterapia térmica**, ni **ultrasonido térmico** sobre el material. Usar agentes **atérmicos** y **lejos** del implante. (La electroestimulación de superficie — TENS/NMES para activar músculo o analgesia — **NO** es diatermia térmica y **sí puede usarse**; basta con no colocar los electrodos directamente sobre el implante.)
- **Marcapaso / DAI / neuroestimulador:** NO diatermia/onda corta/RF/tecar ni electroterapia cerca del dispositivo (crítico en columna cervical/dorsal por la cercanía torácica).
- **Esqueleto inmaduro / placas de crecimiento (fisis) abiertas (niños y adolescentes):** NO ultrasonido terapéutico ni diatermia/onda corta sobre la fisis abierta (precaución clásica de electroterapia en menores); preferir agentes atérmicos y el ejercicio. Aplica p. ej. a la espondilólisis del adolescente y a la OCD juvenil.
- **TVP / TEP:** vigilancia ALTA en inmovilización y post-op de miembro inferior (cadera, rodilla, Aquiles). Pantorrilla dolorosa + edema + calor → descartar TVP (urgencia).
- **Anticoagulación** (frecuente post-op), **embarazo**, **cáncer/oncológico** → precauciones estándar de agentes físicos (ver tamiz de contraindicaciones y la caja de seguridad del expediente).
- **Infección periprotésica / articular:** fiebre + calor/eritema/drenaje → urgencia, suspender y derivar.

---
## 🧍 COLUMNA LUMBAR (lumbalgia, radiculopatía, estenosis, espondilólisis y post-quirúrgico)

> **Qué es esto:** material de REFERENCIA para el fisio. Sirve para ubicar en qué **fase/clasificación** va el paciente, qué **restricciones** aplican, qué **banderas rojas** vigilar y si el paciente **va en tiempo**. NO es prescripción automática ni reemplaza el razonamiento clínico: cada plan se individualiza (edad, deporte/gesto, comorbilidades, seguridad clínica) y la progresión es **por CRITERIOS, no por calendario**. El diagnóstico lumbar es el más frecuente de la clínica (~439 expedientes), por eso se documenta a fondo.
>
> **Alcance de esta área (referencia complementaria):** cubre el **triaje**, las **banderas rojas**, la **radiculopatía/hernia con su decisión quirúrgica y la rehabilitación POST-quirúrgica** (post-microdiscectomía / post-fusión), la **estenosis**, la **espondilólisis** y la **seguridad de agentes físicos**. El **manejo conservador del dolor lumbar inespecífico y la lumbociática** vive en el protocolo MASTER SENIOR **«🧍 COLUMNA LUMBAR — dolor lumbar inespecífico y lumbociática (manejo conservador, adultos)»** de esta misma biblioteca: esta área **NO es un segundo plan conservador de lumbociática**, sino el material de referencia complementario que lo acompaña.
>
> **Relación con la app:** liga con la pestaña 📋 Protocolo (semáforo "qué falta"), con `_soapSeguridadHTML`/`seguridadClinica` (alerta de metal/marcapaso/anticoagulación) y con la biblioteca MSK `docs/biblioteca_protocolos.md` (P6 lumbar HSR). Última revisión de evidencia: 2026-11-02 (guías 2016–2026).

---

### 0. Cómo usar este documento

1. **Triaje primero** (§2): ¿es dolor lumbar común, radicular, o hay sospecha de patología seria?
2. **Descarta banderas rojas SIEMPRE** (§3) — tienen prioridad sobre todo lo demás.
3. Clasifica y estratifica riesgo (§4 amarillas, §5 STarT Back / clasificación por tratamiento).
4. Ubica el **cuadro** (§7–§10) y su **fase por criterios**; usa el **timeline de hitos** para ver si va en tiempo.
5. Revisa **seguridad de agentes físicos** (§11) y captúrala en `seguridadClinica` para que la alerta salte sola.

**Regla de lenguaje (anti-nocebo):** el 90–95% del dolor lumbar NO tiene una lesión estructural identificable que explique los síntomas (Lancet LBP Series 2018). La columna es **fuerte y adaptable**; dolor ≠ daño. Evita frases que asustan e inmovilizan.

| ❌ NO decir | ✅ Mejor decir |
|---|---|
| "Tienes la columna desgastada/degenerada" | "Son cambios normales con la edad, como las canas; aparecen también en gente sin dolor" |
| "Tu columna está inestable/desalineada/fuera de lugar" | "Tu espalda es estable; está sensible y protegida en este episodio" |
| "La hernia te va a dañar más si te mueves" | "El movimiento controlado nutre y ayuda a que mejore; duele pero no daña" |
| "No cargues nada, cuídate" | "Vamos a cargar de forma gradual; evitar todo movimiento alarga la recuperación" |
| "Esto es para toda la vida" | "La mayoría mejora en semanas; puede repetir, y sabrás cómo manejarlo" |

---

### 1. Principios de la rehabilitación lumbar moderna (consenso 2016–2026)

Coinciden NICE NG59, ACP 2017, JOSPT/APTA CPG 2012/2021, WHO 2023 y la serie del Lancet 2018:

- **NO reposo en cama.** Es contraproducente. **Mantenerse activo** y continuar actividades normales dentro de lo tolerable es la primera indicación.
- **Educación + autocuidado** en TODAS las etapas: naturaleza benigna y favorable del cuadro, tranquilizar (sin minimizar), mantener actividad, manejo de recaídas (NICE NG59 rec 1.2.1).
- **Ejercicio graduado** como intervención central (grupal o individual: puede ser biomecánico, aeróbico, mente-cuerpo o combinación; la elección según preferencias y capacidades — NICE NG59 rec 1.2.2). No hay un ejercicio "superior": el mejor es el que el paciente hará.
- **Terapia manual** (manipulación, movilización, masaje) solo **como COADYUVANTE dentro de un paquete que incluye ejercicio** (NICE NG59), nunca sola ni como tratamiento principal.
- **Enfoque biopsicosocial** y estratificado por riesgo: menos es más en bajo riesgo; intensificar en alto riesgo (ACP 2017: empezar por lo no farmacológico; WHO 2023: cuidado holístico, centrado en la persona, no estigmatizante).
- **Agentes físicos electrofísicos NO son el motor** (ver §11): las guías NO respaldan ultrasonido, TENS, interferencial, tracción ni fajas como tratamiento efectivo del dolor lumbar común (NICE NG59 recomienda NO ofrecerlos; WHO 2023 recomendación condicional en contra de US y TENS). **La carga/ejercicio es el motor; los agentes físicos son coadyuvantes de analgesia de corto plazo, nunca sustituto del rehab activo.**

---

### 2. Triaje diagnóstico inicial — 3 grupos (Quebec Task Force / guías)

Toda lumbalgia se clasifica primero en una de tres cajas (recomendado por NICE, ACP, JOSPT):

1. **Dolor lumbar INESPECÍFICO (común)** — ~90–95% de los casos. Sin radiculopatía ni bandera roja. → §7.
2. **Dolor lumbar con componente RADICULAR** (radiculopatía / ciática, estenosis con claudicación neurógena). → §8, §9.
3. **Sospecha de PATOLOGÍA ESPECÍFICA/seria** (banderas rojas: fractura, cáncer, infección, cauda equina, inflamatoria/espondiloartritis, aneurisma). → §3, derivar.

> **Clave:** la mayoría NO necesita imagen ni etiqueta estructural para tratarse bien.

---

### 3. 🚩 BANDERAS ROJAS — patología seria (PRIORIDAD ABSOLUTA)

Son raras pero graves. **Ninguna bandera aislada confirma nada** (muchas tienen bajo valor diagnóstico — Downie et al., *BMJ* 2013); lo que pesa es la **combinación** y el **contexto**. Ante sospecha real: **no trates, deriva.**

#### 3.1 Síndrome de CAUDA EQUINA — URGENCIA QUIRÚRGICA (lo más crítico)
Compresión de las raíces de la cola de caballo. **Es la emergencia que no se puede pasar por alto.**
- **Anestesia en silla de montar** (pérdida/cambio de sensibilidad en periné, genitales, zona perianal, cara interna de muslos).
- **Disfunción vesical**: retención urinaria nueva, dificultad para orinar, incontinencia por rebosamiento, pérdida de la sensación de llenado.
- **Disfunción intestinal**: incontinencia fecal, pérdida del tono/sensación anal.
- **Déficit motor bilateral** o progresivo en piernas; disfunción sexual nueva.
- **La intensidad del dolor NO marca la urgencia** — pueden coexistir con poco dolor.
- **Acción:** derivación HOY a urgencias/neurocirugía para **RM urgente** y descompresión. No esperar, no "segunda cita". El pronóstico empeora cuanto más tarda; la retención completa es el estadio de peor recuperación `[verificar]`.

#### 3.2 FRACTURA vertebral
- Trauma significativo (caída de altura, accidente) — o trauma MENOR en hueso frágil.
- **Uso prolongado de corticoides**; osteoporosis conocida; edad avanzada; mujer posmenopáusica.
- Dolor que aumenta al cargar peso; contusión/abrasión visible tras trauma.
- Prevalencia ~1% en atención primaria (mediana ~3.6% por revisión Cochrane) `[verificar]`. Los indicadores con mayor valor: edad mayor, corticoides prolongados, trauma significativo, contusión — en **combinación** (Downie 2013) `[verificar LRs exactos]`.

#### 3.3 CÁNCER / metástasis
- **Antecedente de cáncer** (es el indicador con más peso).
- Pérdida de peso inexplicada; **dolor nocturno** que no cede en reposo; dolor constante/progresivo que no mejora.
- Edad >50 años; malestar general.
- Prevalencia <1% en primaria (~0.5%). La mayoría de banderas individuales para cáncer tienen poco valor; el antecedente oncológico es la que sí sube la probabilidad (Henschke Cochrane; Downie 2013) `[verificar]`.

#### 3.4 INFECCIÓN (espondilodiscitis, absceso)
- Fiebre, escalofríos, sudores nocturnos.
- Inmunosupresión (diabetes, VIH, fármacos); **uso de drogas IV**; cirugía/procedimiento espinal reciente, catéter, bacteriemia.
- Dolor constante, progresivo, que no cede.

#### 3.5 DÉFICIT NEUROLÓGICO PROGRESIVO
- Debilidad **que empeora** (p. ej. **pie caído/foot drop** por L5), hipoestesia creciente, varios miotomas.
- **Pie caído rápidamente progresivo** = valoración quirúrgica en **días** (idealmente 24–48 h según algunas fuentes) `[verificar ventana exacta]`. Debilidad **estable y leve** generalmente NO es urgencia quirúrgica, pero sí vigilancia y derivación programada.

#### 3.6 ANEURISMA AÓRTICO ABDOMINAL (AAA)
- Varón >65, fumador, hipertenso, ateroesclerosis.
- Dolor lumbar/abdominal profundo, pulsátil, no mecánico (no cambia con postura/movimiento); masa abdominal pulsátil. Dolor súbito e intenso = urgencia vascular.

#### 3.7 Tabla resumen — qué hacer
| Sospecha | Señales clave | Acción |
|---|---|---|
| **Cauda equina** | Silla de montar, retención/incontinencia, déficit bilateral | **Urgencias HOY** (RM urgente) |
| **Déficit progresivo / pie caído** | Debilidad que empeora | Derivación urgente (días) |
| **Fractura** | Trauma, corticoides, osteoporosis, edad | Imagen + derivar |
| **Cáncer** | Antecedente oncológico, dolor nocturno, baja de peso | Derivar para estudio |
| **Infección** | Fiebre, inmunosupresión, drogas IV | Derivar (labs/imagen) |
| **AAA** | Varón mayor fumador, dolor pulsátil no mecánico | Urgencia vascular |

> **Registro en la app:** captura estos hallazgos en `seguridadClinica.banderasRojas` / `banderasDetalle` para que la caja 🛑 salte en el expediente y en el editor de notas.

---

### 4. 🟡 BANDERAS AMARILLAS — predictores psicosociales de cronicidad

Son los **mejores predictores de que un dolor agudo se vuelva crónico y discapacitante** (mejores que los hallazgos de imagen). Identificarlas cambia el abordaje (más educación, exposición gradual, apoyo cognitivo-conductual) — NO son "el paciente exagera".

- **Miedo-evitación** del movimiento/actividad (kinesiofobia): "si me duele me estoy dañando".
- **Catastrofización** (rumiar, magnificar, sentirse indefenso ante el dolor).
- **Creencias dañinas** sobre la espalda ("está dañada", "frágil").
- **Ánimo bajo / depresión / ansiedad**; retraimiento social.
- **Expectativa de que solo lo pasivo funciona** (masaje, aparatos) y baja expectativa de recuperación.
- **Factores laborales**: insatisfacción, baja expectativa de volver al trabajo, conflicto, baja laboral prolongada (los mejores predictores del estatus laboral).

Evidencia: kinesiofobia, creencias de miedo-evitación y catastrofización se asocian a **mayor duración de baja laboral y discapacidad**; depresión/ansiedad predicen discapacidad a largo plazo (revisiones 2010–2022) `[verificar magnitudes]`. El marco "yellow flags" ha sido matizado ("Rethinking yellow flags", 2010): úsalas para dirigir el apoyo, no para etiquetar.

**Herramienta práctica → STarT Back (§5.1).**

---

### 5. Estratificación de riesgo y clasificación por tratamiento

#### 5.1 STarT Back Screening Tool (Keele / Hill et al.)
Cuestionario de **9 ítems** que estratifica en **bajo / medio / alto riesgo** de mala evolución (discapacidad) y asigna cuidado ajustado al riesgo.
- **Puntaje total ≤3 → BAJO riesgo.** Total ≥4 → riesgo elevado; el **subpuntaje psicosocial** (últimos 5 ítems) separa: subpuntaje 0–3 → **MEDIO**; ≥4 → **ALTO** `[verificar corte exacto]`.
- **Vía de cuidado ajustada:**
  - **Bajo:** educación, tranquilizar, mantener activo, autocuidado; mínima intervención.
  - **Medio:** fisioterapia estándar (ejercicio + manual coadyuvante + función).
  - **Alto:** fisioterapia + abordaje de obstáculos psicosociales (cognitivo-conductual, exposición gradual, educación en dolor).
- Valor pronóstico: medio y alto riesgo tuvieron ~130% y ~186% más riesgo de discapacidad al año vs bajo riesgo `[verificar]`. La distribución varía por población (en una cohorte ~59% bajo / 29% medio / 11% alto) `[verificar]`.

#### 5.2 Clasificación basada en tratamiento (Treatment-Based Classification, Delitto 1995; Fritz/Cleland/Childs 2007; revisión Alrwaily/Bise/Delitto 2015–2016)
Agrupa por hallazgos de exploración, no por tiempo. Cuatro categorías; cuando el paciente cae en varias, **prioridad: preferencia direccional → manipulación → estabilización**:

1. **Preferencia direccional / ejercicio específico** (McKenzie/MDT): el movimiento repetido (casi siempre **extensión**) **centraliza** los síntomas. → §6.3.
2. **Manipulación/movilización** (regla de predicción: dolor reciente <16 días, sin síntomas distales a la rodilla, baja creencia de miedo-evitación, hipomovilidad segmentaria, cadera con buena rotación interna) `[verificar ítems]`.
3. **Estabilización / control motor** (regla de Hicks/Fritz: SLR ≥91°, **prueba de inestabilidad en prono +**, **movimientos aberrantes**, edad <40; 3 de 4 → alta probabilidad de responder). → §6.5.
4. **Tracción** (subgrupo pequeño: signos radiculares que NO centralizan). Evidencia débil.

> La TBC es el sistema de clasificación más investigado en fisioterapia, pero la asignación a subgrupos tiene fiabilidad moderada (acuerdo ~77–84%) `[verificar]`. Úsala como mapa, no como dogma.

---

### 6. Evaluación clínica y pruebas

> **Advertencia transversal:** ninguna prueba aislada confirma/descarta por sí sola. Las pruebas neurológicas individuales tienen **sensibilidad limitada**; los **reflejos son más específicos que sensibles** (mejores para "confirmar" que para "descartar"). Interpreta en conjunto (patrón coherente raíz + neurodinamia + síntomas).

#### 6.1 Examen neurológico por raíz (las hernias L4-L5 y L5-S1 son las más frecuentes → evaluar L4–S1)
| Raíz | Motor (debilidad) | Reflejo | Sensibilidad (dermatoma) | Tamiz funcional |
|---|---|---|---|---|
| **L4** | Cuádriceps (extensión de rodilla) + tibial anterior (dorsiflexión de tobillo) | **Rotuliano (patelar)** ↓ | Cara anteromedial de muslo/rodilla → maléolo medial | — |
| **L5** | **Extensor del hallux (EHL)** + dorsiflexión / extensores de dedos; glúteo medio | **No hay reflejo fiable** (algunos usan isquiotibial medial) | Dorso del pie, 1er espacio interdigital, cara lateral de pierna | **Caminar en talones** |
| **S1** | **Flexores plantares (gastrocnemio-sóleo)**; flexión plantar; glúteo mayor | **Aquíleo** ↓ | Planta y borde lateral del pie, talón | **Caminar en puntas** |

- **Pie caído (foot drop)** = debilidad de dorsiflexión → típicamente **L5** (vigilar progresión → §3.5).
- Busca un **patrón dermatomal coherente** con la raíz sospechada; hallazgos dispersos sugieren otra causa.

#### 6.2 Pruebas neurodinámicas (tensión neural)
| Prueba | Qué busca | Sensibilidad | Especificidad |
|---|---|---|---|
| **SLR / Lasègue** (elevar pierna recta, + si reproduce dolor radicular 30–70°) | Compresión raíz L5/S1 (ciática) | **ALTA** (clásico ~0.85–0.91; meta-análisis reciente la baja a <0.80) | **BAJA** (~0.26–0.28) `[verificar]` |
| **SLR CRUZADO** (elevar pierna SANA reproduce dolor en la pierna sintomática) | Hernia significativa con compresión radicular | **BAJA** (~0.25–0.35) | **ALTA** (~0.85–0.90) → si +, muy sugestivo | 
| **Slump test** (sedente, flexión de columna+cuello+rodilla) | Tensión neural lumbosacra | **ALTA** (~0.84, Majlesi 2008) | ~0.83 `[verificar]` |

- **Interpretación práctica:** SLR negativo ayuda a **descartar** radiculopatía (sens alta); SLR **cruzado** positivo ayuda a **confirmar** hernia con compresión (esp alta). El **Slump** es la más sensible para tensión neural.
- Nota: el meta-análisis reciente (2026) concluye que SLR y cruzado tienen **precisión diagnóstica baja** para dolor radicular lumbosacro aislado — úsalos dentro del cuadro clínico, no solos `[verificar]`.

#### 6.3 Centralización / preferencia direccional (McKenzie / MDT)
- **Centralización** = con movimientos repetidos (casi siempre extensión), el dolor **retrocede de la pierna hacia la línea media lumbar**. Es un **signo de BUEN pronóstico** y de que el paciente responderá a ejercicio direccional (asociación consistente con mejor dolor, función, retorno al trabajo y menos uso de servicios — revisiones sistemáticas).
- **Periferalización** (el dolor baja/se irradia más) = evitar esa dirección.
- En radiculopatía discogénica la evidencia específica es más limitada/mixta (vs estabilización), pero la centralización sigue siendo pronóstica. Evaluar preferencia direccional en TODA lumbalgia.

#### 6.4 Pruebas de estenosis lumbar (claudicación neurógena)
| Prueba / signo | Hallazgo | Precisión |
|---|---|---|
| **Prueba de banda sin fin en 2 etapas** (nivel vs 15° inclinación) | Síntomas antes al caminar en plano; más tiempo y mejor tolerancia en inclinación (flexión); recuperación lenta tras plano | Sens ~0.50 (revisión) a ~0.77 (estudio original); **Esp ~0.92–0.95** → buena para confirmar `[verificar]` |
| **Signo del "carrito de súper"** / mejora al inclinarse adelante o sentarse | Alivio en flexión, peor en extensión/bipedestación | Clínico, apoya el dx |
| **Prueba de la bicicleta (Van Gelderen)** | Pedalear inclinado tolera más que caminar erguido (dato clásico para diferenciar de claudicación vascular) | `[verificar sens/esp — no obtenida]` |
| Más útiles combinados | Sin dolor al sentarse, banda en 2 etapas, Romberg anormal (⚠️ el adormecimiento **perineal/en silla de montar** NO es signo de estenosis: es bandera de **cauda equina** → §3.1) | Ninguno fuerte aislado |

#### 6.5 Control motor / inestabilidad clínica
- **Prueba de inestabilidad en prono (PIT):** sens ~0.61, esp ~0.57 (débil para "diagnosticar" inestabilidad estructural), **pero útil como parte de la regla para predecir respuesta a estabilización** (§5.2). `[verificar]`
- **Movimientos aberrantes** (arco doloroso, "escalada" con las manos sobre los muslos al reincorporarse — Gowers, inversión del ritmo lumbopélvico): componente de la regla de estabilización.
- La **extensión lumbar pasiva (PLET)** es la de reliability/utilidad más consistente en revisión reciente `[verificar]`.
- **Tests de resistencia del tronco** (McGill: puente lateral, flexores, extensores; **Biering-Sørensen** para extensores) sirven de línea base y meta funcional; los cortes de Biering-Sørensen (~<176 s predice riesgo) vienen de población masculina y predicen riesgo futuro, **no** aptitud de alta `[verificar]`.

#### 6.6 Imagen: por qué correlaciona MAL con los síntomas (clave anti-nocebo)
Los hallazgos "degenerativos" en RM son **enormemente frecuentes en personas SIN dolor** (Brinjikji et al., *AJNR* 2015, 3,110 asintomáticos):
- **Degeneración discal:** 37% a los 20 años → 96% a los 80.
- **Abombamiento (bulge) discal:** 30% a los 20 → 84% a los 80. `[verificar cifras exactas de tabla]`
- → Un hallazgo en RM **no es necesariamente la causa del dolor**; muchos son incidentales.

**Cuándo SÍ pedir imagen (guías):** sospecha de bandera roja (cauda equina, fractura, cáncer, infección), déficit neurológico progresivo, o cuando el resultado cambiará el manejo (p. ej. candidato a cirugía). En lumbalgia inespecífica sin banderas: **NO imagen de rutina** (aumenta sobrediagnóstico, cirugía y nocebo, sin mejorar resultados — ACP 2017, NICE NG59, Lancet 2018).

---

### 8. Hernia lumbar con radiculopatía — decisión quirúrgica y rehabilitación POST-quirúrgica (microdiscectomía · fusión)

#### 8.3 Cuándo DERIVAR a cirugía (microdiscectomía)
- **URGENTE/emergente:** cauda equina (§3.1) → quirófano; **déficit motor severo o rápidamente progresivo** / pie caído progresivo → valoración en días.
- **Electiva (indicación relativa):** dolor radicular **invalidante que NO mejora** tras **~6–12 semanas** de conservador bien conducido, con hernia concordante en imagen y correlación clínica. La debilidad motora es la indicación más consistente.
- **Evidencia (para contextualizar, no para asustar):**
  - **SPORT** (Weinstein et al., *JAMA* 2006; 501 pacientes, radiculopatía >6 sem + hernia confirmada): cirugía da **alivio del dolor de pierna más rápido**; ambos grupos mejoran y el conservador "alcanza" hacia el año en promedio; mucho cruce (~30% del grupo no quirúrgico pasó a cirugía) `[verificar]`.
  - **Ciática persistente 4–12 meses** (*NEJM* 2020): microdiscectomía superior a cuidado conservador en intensidad de dolor a 6 meses `[verificar]`.
  - Mensaje clínico: operar **acelera** el alivio del dolor de pierna en el subgrupo que no mejora; no "repara" más que el tiempo en quienes iban a mejorar. Pacientes que claramente mejoran NO deben operarse.

#### 8.4 Rehabilitación POST-microdiscectomía

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Rehabilitación tras microdiscectomía lumbar. El ejercicio suele iniciar ~4–6 semanas (sin consenso del momento óptimo); el programa domiciliario ≈ supervisado en eficacia.
>
> **⛔ Contraindicaciones / cuándo derivar:** Los protocolos y restricciones los fija el equipo quirúrgico — confírmalos antes de progresar. Avisar al cirujano ante déficit neurológico nuevo o progresivo.
>
> **⚠️ Precauciones:** Fase de protección (~0–4/6 sem): evitar flexión repetida/cargada, levantamiento y rotación cargada. Retorno laboral: sedentario ~2 sem, manual/pesado ~6–8 sem [verificar]. "Manda el cirujano": confirmar restricciones. Respetar seguridad de agentes físicos (§11).
> Protocolos varían por cirujano. Confirma restricciones con el equipo quirúrgico.
- **Inicio de ejercicio:** la evidencia (Cochrane 2003) respalda que **programas de ejercicio que inician a las ~4–6 semanas** mejoran función y retorno al trabajo a corto plazo, sin diferencia a largo plazo vs programas suaves; algunos protocolos inician **ejercicio suave/movilidad inmediato** (mejora movilidad y retorno más temprano) y otros sugieren mejores resultados iniciando ~12 sem — **no hay consenso del momento óptimo** `[verificar]`. Programas **domiciliarios = supervisados** en eficacia.
- **Fases (criterio-dependientes):**
  - **0–4/6 sem (protección):** marcha progresiva, control de dolor, higiene de columna, movilidad neural suave, activación de core de baja carga; evitar flexión repetida/cargada, levantamiento, rotación cargada.
  - **~4–6 sem (fortalecimiento):** estabilización lumbar dinámica (reduce dolor, mejora movilidad y acelera retorno al trabajo); fortalecimiento de extensores; progresión de carga.
  - **Avanzada:** reacondicionamiento, patrón de levantamiento (bisagra de cadera), retorno a trabajo/deporte.
- **Retorno al trabajo:** sedentario ~2 semanas; manual/pesado ~**6–8 semanas**; restricción de levantamiento pesado hasta ~6–8 sem `[verificar]`.

#### 8.5 Rehabilitación POST-FUSIÓN lumbar (artrodesis)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Rehabilitación tras fusión lumbar (artrodesis). Más conservadora que la microdiscectomía porque hay que proteger la consolidación ósea; la fisioterapia formal suele iniciar ~6–12 semanas.
>
> **⛔ Contraindicaciones / cuándo derivar:** MUY dependiente del cirujano, número de niveles y consolidación — confirma SIEMPRE las restricciones con el equipo quirúrgico. Avisar ante déficit neurológico nuevo o signos de no-unión.
>
> **⚠️ Precauciones:** Precauciones BLT (flexionar/levantar/rotar) restringidas ~6–12 sem. Fase temprana: levantamiento limitado (~2–4.5 kg [verificar]), evitar flexión/rotación cargadas e impacto; sin correr/saltar/alto impacto hasta ~3 meses. Faja, restricción de NSAIDs y estimulador óseo según cirujano. "Manda el cirujano". Respetar seguridad de agentes físicos (§11).
> **MUY dependiente del cirujano, número de niveles y consolidación ósea. Confirma SIEMPRE las restricciones.** Más conservador que la microdiscectomía porque hay que proteger la consolidación.
- **Precauciones BLT** (Bending/Lifting/Twisting — flexionar, levantar, rotar): se restringen típicamente **~6 a 12 semanas** `[verificar por protocolo]`.
- **Fase temprana (≈0–6/12 sem):** caminar + programa domiciliario suave; **levantamiento limitado ~2–4.5 kg (5–10 lb)** `[verificar]`; evitar flexión/rotación cargadas e impacto; conducir cuando esté sin opioides y sin debilidad de pierna (~2–4 sem). Fisioterapia formal suele iniciar **6–12 sem**.
- **Fase media (≈6–12 sem a 3–6 meses):** suben límites de carga gradualmente; se introduce **resistencia ligera ~8–12 sem**; aún se evita levantamiento pesado y rotación forzada; sin correr/saltar/alto impacto hasta ~3 meses `[verificar]`.
- **Fase tardía / retorno:** trabajo pesado **3–6 meses o más** (a veces restricciones permanentes); **recuperación funcional completa 6–12 meses** `[verificar]`.
- Nota: uso de faja, restricción de NSAIDs (por su posible efecto en consolidación) y estimulador óseo dependen del cirujano.

---

### 9. CUADRO C — ESTENOSIS del canal lumbar (claudicación neurógena)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Adulto mayor con dolor/pesadez/adormecimiento en glúteos y piernas al caminar o estar de pie (extensión) que **alivia al sentarse o inclinarse adelante (flexión)**. Manejo conservador multimodal (terapia manual + ejercicio) antes de cirugía.
>
> **⛔ Contraindicaciones / cuándo derivar:** Diferenciar de claudicación vascular (ésta no alivia con flexión; valorar pulsos, prueba de la bicicleta §6.4). Derivar a valoración quirúrgica si claudicación invalidante que no responde o déficit neurológico progresivo; cauda equina = urgencia. Los esteroides epidurales NO son efectivos.
>
> **⚠️ Precauciones:** Progresar por criterios. Trabajar en **FLEXIÓN** (flexión lumbar, bicicleta estática, marcha inclinada); **evitar extensión lumbar sostenida/provocadora y cargas en extensión**. Respetar seguridad de agentes físicos (§11).

**Cuadro clínico:** adulto mayor; dolor/pesadez/adormecimiento en glúteos y piernas **al caminar o estar de pie (extensión)**, que **alivia al sentarse o inclinarse adelante (flexión)**. Diferenciar de claudicación vascular (ésta alivia solo con detenerse, no con flexión; pulsos; prueba de bicicleta §6.4).

**Evidencia de manejo conservador:** la mejor síntesis (revisión Cochrane actualizada) halló **evidencia de calidad moderada de que un abordaje MULTIMODAL (terapia manual + ejercicio, con o sin educación) es efectivo**, y que los **esteroides epidurales NO son efectivos**; el resto de intervenciones no quirúrgicas tiene evidencia insuficiente. El ejercicio domiciliario prescrito **no superó** a solo consejo/educación en un estudio. El ejercicio **en flexión** y en bici tiene base **teórica** (reduce la lordosis → abre el canal) más que ensayos fuertes `[verificar]`. Las guías igual recomiendan conservador antes de cirugía.

#### Fases por criterios
- **FASE 1 — Alivio sintomático / tolerancia a la marcha** (criterio: claudicación limita caminar). Metas: aumentar distancia de marcha sin síntomas, controlar dolor. ✅ **Ejercicio y posiciones en FLEXIÓN** (flexión lumbar, estiramiento de flexores de cadera/isquiotibiales según tolerancia), **bicicleta estática** (tolera mejor por postura flexionada), marcha con descansos / marcha inclinada (carrito), terapia manual coadyuvante, acondicionamiento aeróbico. ❌ Extensión lumbar sostenida/provocadora; cargas en extensión.
- **FASE 2 — Reacondicionamiento** (criterio: mejor tolerancia). Metas: fuerza de core y miembros inferiores, resistencia aeróbica, control postural (ligera retroversión pélvica funcional). ✅ Fortalecimiento global, progresión de marcha/bici, equilibrio.
- **FASE 3 — Mantenimiento / función** (criterio: función objetivo lograda). Programa domiciliario sostenible; manejo de recaídas.
- **Derivar a valoración quirúrgica (descompresión):** claudicación invalidante que no responde a conservador, o déficit neurológico progresivo; cauda equina = urgencia.

#### Timeline de hitos
| Momento | Hito | Si NO → |
|---|---|---|
| 4–6 sem | Más distancia de marcha, menos claudicación | Revisar adherencia, componente vascular, dx |
| 8–12 sem | Función y marcha claramente mejores | Si invalidante persiste → valoración quirúrgica |

---

### 10. CUADRO D — ESPONDILÓLISIS / ESPONDILOLISTESIS (deportista adolescente)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Lumbalgia del adolescente deportista por gestos de **extensión + rotación repetida** (gimnasia, clavados, fútbol americano, tenis, danza, vóley). Espondilólisis (defecto de la pars) ± espondilolistesis; la mayoría se maneja sin cirugía y regresa a su deporte (retorno ~4–5 meses [verificar]).
>
> **⛔ Contraindicaciones / cuándo derivar:** No volver al deporte con dolor. Valorar/derivar ante dolor persistente que no responde o progresión del deslizamiento; descartar banderas rojas de la región (§3). Mandan los **criterios clínicos**, no la curación radiográfica.
>
> **⚠️ Precauciones:** Progresar por criterios. Fase temprana: suspender el gesto provocador (extensión/rotación), trabajar control motor en posición **neutra/antilordótica**; evitar extensión/rotación cargada. Ortesis (TLSO) según equipo (evidencia inconsistente). Respetar seguridad de agentes físicos (§11).

**Contexto:** causa frecuente de lumbalgia en adolescente deportista (gestos de **extensión + rotación repetida**: gimnasia, clavados, fútbol americano, tenis, danza, vóley). Espondilólisis = defecto de la pars; puede progresar a espondilolistesis (deslizamiento). **La mayoría se maneja sin cirugía y regresa a su deporte.**

**Evidencia:** manejo conservador centrado en rehabilitación; **retorno al deporte promedio ~4–5 meses** (≈4.3–4.6 meses conservador; ~6.7 meses si requiere cirugía) `[verificar]`. **Bracing (ortesis TLSO): evidencia inconsistente** — puede aliviar a corto plazo pero resultados a largo plazo similares con o sin ortesis; no es obligatorio. **Inicio TEMPRANO de fisioterapia (tan pronto como ~6 sem) se asoció a retorno más rápido sin más eventos adversos** `[verificar]`. La curación radiográfica **no** predice fiablemente la recuperación funcional → **mandan los criterios clínicos**.

#### Fases (criterio, no calendario)
- **FASE 1 — Reposo deportivo relativo + control de dolor** (criterio: dolor con extensión). Metas: dolor-free en actividades diarias. ✅ Suspender el gesto provocador (extensión/rotación), control de dolor, iniciar control motor en **posición neutra/antilordótica**, movilidad de cadera/isquiotibiales; (± ortesis según equipo). ❌ Extensión/rotación cargada; volver al deporte con dolor.
- **FASE 2 — Estabilización / control motor** ("isolated → integrated"). Metas: control lumbopélvico, fuerza de core (transverso, multífidos, glúteos), resistencia del tronco en neutro, corregir déficits (flexibilidad de cadera, mecánica). ✅ Progresión de estabilización, cadena posterior, patrón de bisagra de cadera.
- **FASE 3 — Readaptación y retorno al deporte** ("return to sport training"). Metas: tolerar carga deportiva específica sin dolor. ✅ Progresión gradual a gestos deportivos, pliometría/impacto controlado, reintroducción progresiva de extensión según tolerancia.

#### Criterios de RETORNO al deporte
- **Sin dolor** en actividades y en el gesto deportivo; **ROM completo e indoloro** de columna y cadera + ROM específico del deporte; fuerza/resistencia de core adecuadas; progresión deportiva completada sin síntomas. **No se exige curación radiográfica.**

---

### 11. 🛡️ Seguridad de agentes físicos (coadyuvantes) — liga a `seguridadClinica`

> **Recordatorio de jerarquía:** en columna lumbar, **la carga/ejercicio + educación son el tratamiento; los agentes físicos son COADYUVANTES de analgesia a corto plazo.** Las guías (NICE NG59, WHO 2023) **no respaldan** US, TENS, interferencial, tracción ni fajas como tratamiento efectivo del dolor lumbar; úsalos con criterio, limitados, nunca como sustituto del rehab activo ni prolongados. **TENS** puede dar analgesia transitoria a algunos pacientes (razonable como puente para moverse), reconociendo su evidencia limitada.

#### Contraindicaciones / precauciones por agente
| Condición del paciente | NO aplicar / precaución |
|---|---|
| **Marcapaso / DAI (desfibrilador)** | **NO** electroterapia (TENS/EEM/Russian), **NO** diatermia/onda corta, **NO** tecar/radiofrecuencia; precaución con US cerca del dispositivo. Mantener distancia de equipos de onda corta (~3 m) `[verificar]`. |
| **Material de osteosíntesis / fusión / implante metálico** (placas, tornillos, clavos, prótesis, jaula de fusión) | **NO** radiofrecuencia / tecar térmica / onda corta / **US térmico** sobre el material (se sobrecalienta). US a dosis atérmica es el único que suele permitirse sobre metal, con cautela `[verificar]`. Ejercicio y TENS a distancia sí. |
| **Embarazo** | **NO** aplicar electroterapia, onda corta, US ni tecar sobre **abdomen / zona lumbosacra / pelvis**. (TENS en parto es excepción). |
| **Cáncer / tumor** (zona a tratar) | **NO** aplicar energía (US, calor, tecar, electro) **sobre tejido maligno o sospechoso**. El antecedente oncológico pasado no es por sí mismo la contraindicación; lo es tratar la zona del tumor. Ante dolor lumbar + antecedente oncológico → §3.3. |
| **Anticoagulación / trastorno de sangrado / TVP o riesgo** | Precaución con calor profundo/tecar; **TENS** contraindicado si TVP/riesgo de desprender trombo `[verificar]`. |
| **Alteración de la sensibilidad / piel lesionada / infección local** | NO calor/US/electro sobre zona anestésica o con herida/infección. |
| **Epilepsia** | Precaución con estimulación. |

#### Enganche con la app
- Captura implantes, marcapaso, anticoagulación, cáncer, embarazo, etc. en **`seguridadClinica`** (`implantes`/`implantesDetalle`, `condiciones`/`condicionesObs`, `contraindicaciones`, `banderasRojas`) para que **`_soapSeguridadHTML`** dispare la caja 🛑/⚠️ en el expediente y en el editor de notas (patrón ya existente, PR #419). Si el dato vive en texto libre (p. ej. "metal en columna" en antecedentes), **trasládalo a `seguridadClinica`** para que la alerta salte sola.

---

### 12. Fuentes

**Guías fundacionales (citar por nombre):**
- **NICE NG59** — *Low back pain and sciatica in over 16s: assessment and management* (2016; enmiendas 2020 y 2026). https://www.nice.org.uk/guidance/ng59 — mantenerse activo, educación/autocuidado, ejercicio (grupal), terapia manual solo con ejercicio; NO ofrecer tracción, acupuntura, US, PENS, TENS, interferencial, fajas, ortesis. `[2026: amendment y retiro de recomendaciones de terapia psicológica — verificar]`
- **ACP 2017** — Qaseem A, et al. *Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain.* *Ann Intern Med* 2017 (M16-2367). https://www.acpjournals.org/doi/10.7326/M16-2367 — no farmacológico primero; crónico: ejercicio, rehab multidisciplinar, MBSR, tai chi, yoga, control motor, TCC.
- **JOSPT / APTA CPG (Academy of Orthopaedic Physical Therapy):** Delitto A, George SZ, et al. *Low Back Pain.* *JOSPT* 2012;42(4):A1-57. doi:10.2519/jospt.2012.42.4.A1 — y **Revisión 2021:** George SZ, et al. *Interventions for the Management of Acute and Chronic Low Back Pain: Revision 2021.* *JOSPT* 2021;51(11):CPG1-CPG60. doi:10.2519/jospt.2021.0304. https://www.jospt.org/doi/10.2519/jospt.2021.0304
- **WHO 2023** — *WHO guideline for non-surgical management of chronic primary low back pain in adults in primary and community care settings* (dic 2023). https://www.ncbi.nlm.nih.gov/books/NBK599210/ — educación, actividad, biopsicosocial; recomendación condicional EN CONTRA de US, TENS, fajas, relajantes.
- **Serie Lancet Low Back Pain 2018:** Hartvigsen J, et al. *What low back pain is and why we need to pay attention* (PIIS0140-6736(18)30480-X); Foster NE, et al. *Prevention and treatment of low back pain* (PMID 29573872); Buchbinder R, et al. *Low back pain: a call for action* (PMID 29573871).

**Estratificación y clasificación:**
- **STarT Back** — Hill JC, et al. (Keele); ECA en *Lancet* 2011 (PMC3208163). https://pmc.ncbi.nlm.nih.gov/articles/PMC3208163/
- **Clasificación basada en tratamiento (TBC)** — Delitto A, et al. 1995; Fritz JM, Cleland JA, Childs JD. *Subgrouping Patients With Low Back Pain.* *JOSPT* 2007. https://www.jospt.org/doi/pdf/10.2519/jospt.2007.2498 ; revisión Alrwaily/Bise/Delitto 2015–2016.

**Dolor crónico / enfoque biopsicosocial:**
- **RESTORE trial** — Kent P, O'Sullivan P, et al. *Cognitive functional therapy … (RESTORE).* *Lancet* 2023. doi:10.1016/S0140-6736(23)00441-5; seguimiento a 3 años 2025. https://www.medscape.com/viewarticle/cognitive-functional-therapy-offers-sustained-relief-chronic-2025a1000ldo
- CFT (marco) — Vibe Fersum/O'Sullivan; *Phys Ther* 2018 (ptj/98/5/408).

**Banderas rojas e imagen:**
- **Downie A, et al.** *Red flags to screen for malignancy and fracture in patients with low back pain: systematic review.* *BMJ* 2013 (PMID 24335669 / PMC3898572). https://pubmed.ncbi.nlm.nih.gov/24335669/
- **Henschke N, et al.** Cochrane — red flags for malignancy (CD008686).
- Revisión actualizada de banderas para fractura vertebral (2023, PMC10448864).
- **Brinjikji W, et al.** *Systematic Literature Review of Imaging Features of Spinal Degeneration in Asymptomatic Populations.* *AJNR* 2015;36(4):811. https://www.ajnr.org/content/36/4/811

**Radiculopatía / hernia / cirugía:**
- **SPORT** — Weinstein JN, et al. *Surgical vs Nonoperative Treatment for Lumbar Disk Herniation (SPORT).* *JAMA* 2006. https://jamanetwork.com/journals/jama/fullarticle/204281
- **Ciática 4–12 meses** — *Surgery versus Conservative Care for Persistent Sciatica Lasting 4 to 12 Months.* *NEJM* 2020. https://www.nejm.org/doi/full/10.1056/NEJMoa1912658
- Reabsorción discal — revisiones narrativas 2024–2025 (MDPI 2673-4087/7/2/30; PMC12890389).
- **Rehab post-discectomía** — Cochrane 2003 (*Rehabilitation following first-time lumbar disc surgery*, PMID 12567020); síntesis de 55 ECA / 4,311 pacientes 2025 (S2772529425000578); metanálisis timing 2024 (PMC11084320) `[verificar]`.

**Pruebas clínicas:**
- SLR / Slump — Majlesi J, et al. *The Sensitivity and Specificity of the Slump and the SLR Tests in Patients With Lumbar Disc Herniation.* 2008 (PMID 18391677). Metanálisis SLR 2026 (S2468781226001827) `[verificar]`.
- Banda sin fin 2 etapas — Fritz JM, et al. 1997; revisión De Schepper et al. 2013 `[verificar]`.
- Inestabilidad / control motor — Hicks GE, Fritz JM, et al. (regla de estabilización); revisión JOSPT 2011 (10.2519/jospt.2011.3457); scoping review 2025 (PMC12550962).
- Examen por raíz — StatPearls / Stanford Medicine 25 / BPAC.

**Estenosis y espondilólisis:**
- Estenosis — revisión Cochrane de tratamiento no quirúrgico de claudicación neurógena (PMID 35046008 / 23996271).
- Espondilólisis adolescente — revisiones en *Clin Sports Med* / *Phys Med Rehabil* (S1040738320300216; 10.1007/s40141-026-00544-7); revisión sistemática de retorno al deporte (S1466853X18303456) `[verificar tiempos]`.

**Agentes físicos:**
- Contraindicaciones de onda corta/US/TENS — electrotherapy.org; revisiones de contraindicaciones de diatermia; guías de NMES/TENS `[verificar: fuentes secundarias]`.

---

### 13. Incertidumbres [verificar]

Números a confirmar contra la fuente primaria antes de fijarlos como estándar de la clínica (metodología en la «Nota de método» del inicio):

1. **NICE NG59 — enmienda 2026** (retiro de recomendaciones de terapia psicológica, enfoque estratificado por riesgo): proviene de un resumen de búsqueda; contrasta con que ACP/WHO/Lancet respaldan el modelo biopsicosocial para dolor crónico. **Verificar el texto vigente en nice.org.uk/guidance/ng59** antes de citar el retiro como definitivo.
2. **Cortes exactos de STarT Back** (≤3 bajo; subpuntaje ≥4 alto) y sus odds de discapacidad.
3. **Sens/esp finas de SLR, SLR cruzado, Slump** (varían mucho entre estudios; el metanálisis 2026 baja la precisión del SLR). Rango dado, no valor único.
4. **Banda sin fin 2 etapas** (sens ~0.50–0.77, esp ~0.92–0.95) y **bicicleta/stoop test** (no obtuve sens/esp).
5. **Likelihood ratios de banderas rojas de Downie 2013**; prevalencias de fractura/cáncer citadas por rango.
6. **Cifras exactas de Brinjikji** por década (degeneración 37→96%, bulge 30→84%).
7. **Timings post-microdiscectomía y post-fusión** (semanas, kg/lb de levantamiento, BLT 6–12 sem): **altamente dependientes de cirujano/protocolo**; confirmar con el equipo quirúrgico de cada paciente. Conversiones lb→kg aproximadas.
8. **Tiempos de retorno al deporte en espondilólisis** (~4–5 meses) y utilidad real del bracing: evidencia mayormente de estudios narrativos/retrospectivos, sin ECA fuertes.
9. **Efecto del RESTORE** a 3 años (cifras de 2025, no del paper primario 2023).
10. **Ventana quirúrgica del pie caído** (24–48 h vs días): de fuentes secundarias; verificar contra guía NASS o documento L&I.
11. **Contraindicaciones de agentes físicos:** varias fuentes son secundarias/vendedores; confirmar con el manual del fabricante del equipo y guía vigente (distancia de 3 m para onda corta, US atérmico sobre metal, TENS y trombosis).

---
## 🧍 COLUMNA LUMBAR — dolor lumbar inespecífico y lumbociática (manejo conservador, adultos)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión (Rev02), 2026-12-10. Consulta profesional para el fisioterapeuta; no es hoja de paciente, no es prescripción automática y no autoriza progresión por fecha. Aplicable a adultos con dolor lumbar de manejo CONSERVADOR. No cubre el posoperatorio de columna (microdiscectomía, descompresión, fusión), que exige ruta propia y orden del cirujano, ni los cuadros con sospecha de cauda equina o déficit neurológico severo/progresivo, que son emergencia y se derivan de inmediato (ver 🚩). La mayoría de los cuadros son dolor lumbar INESPECÍFICO (mecánico), de buen pronóstico; una minoría tiene componente RADICULAR (lumbociática). El cribado de banderas rojas es obligatorio y precede a todo lo demás. Las dosis, el semáforo y las ventanas son propuestas orientativas del laboratorio, no un paquete validado en ensayos. Mensaje rector respaldado por evidencia: dolor no es igual a daño; el movimiento y la carga graduada son el tratamiento, los agentes físicos solo ayudan a moverse.

### Primero — clasificar el cuadro y cribar banderas rojas

Antes de elegir ejercicio: (1) descartar banderas rojas (ver sección 🚩, prevalece sobre todo); (2) decidir si el dolor es mecánico o radicular, porque cambia el manejo; (3) de forma opcional, y solo si el equipo está entrenado en su uso e interpretación (no como automatismo), estimar el riesgo psicosocial de cronificación (p. ej. STarT Back) para ajustar la intensidad del abordaje educativo/conductual. No se solicita imagen de rutina en el dolor lumbar inespecífico: no se correlaciona bien con el dolor y puede reforzar creencias que empeoran el pronóstico; se reserva para sospecha de patología grave o déficit relevante.

| Fenotipo | Qué lo define | Qué cambia en el manejo |
|---|---|---|
| Lumbalgia mecánica (inespecífica) — el más común | Dolor en la espalda baja que NO baja de la rodilla; sin déficit neurológico; varía con posición/actividad; buen pronóstico. | Movimiento temprano, control motor del core, carga graduada y educación anti-nocebo; evitar reposo en cama y la imagen de rutina. |
| Lumbociática / radicular (nervio irritado) | Dolor que irradia por debajo de la rodilla en un patrón de dermatoma, con frecuencia parestesias, adormecimiento o debilidad; a veces signo de tensión neural (elevación de pierna recta positiva). | Buscar la dirección/postura que CENTRALIZA el síntoma (lo acerca a la línea media o a la espalda = buena señal) y evitar la que PERIFERALIZA (lo baja por la pierna); progresión de carga y control como en la mecánica, respetando la respuesta del síntoma distal; deslizamientos neurales suaves si procede; vigilar el déficit motor. Distinguir el déficit neurológico: leve y ESTABLE (seguimiento) vs leve NUEVO/reciente (valoración médica pronta) vs severo, agudo o PROGRESIVO (emergencia → 🚩). |
| Alto riesgo psicosocial / sensibilización (STarT Back alto, miedo-evitación, catastrofización) | Discapacidad desproporcionada al hallazgo físico, creencias de daño, dolor persistente o recurrente. | Reforzar educación en dolor, exposición gradual a los movimientos temidos, abordaje cognitivo-funcional y, si procede, manejo multicomponente; la dosis física es secundaria al cambio de conducta/creencia. El cribado de riesgo (STarT Back) es opcional y requiere equipo entrenado. |
| Estenosis / claudicación neurógena (frecuente en el adulto mayor) | Dolor en piernas al caminar o estar de pie que alivia al sentarse o flexionar el tronco. | Trabajo en tolerancia a la flexión, bicicleta y marcha por intervalos; no forzar extensión sostenida ni tiempos de pie prolongados tempranos. Diferenciar de la claudicación VASCULAR (ver nota en la sección de lumbociática) y derivar si se sospecha causa vascular. |

Agentes físicos (resumen; detalle y seguridad en la matriz): el movimiento, la carga graduada y la educación son el tratamiento. Las guías (NICE NG59) **no ofrecen ultrasonido, TENS ni tracción** para la lumbalgia o la ciática; la terapia manual/manipulación solo tiene cabida **dentro de un paquete que incluya ejercicio**, no de forma aislada. Como analgesia puente para FACILITAR el movimiento (política de la clínica, D), pueden usarse TECAR en modo atérmico o láser, nunca como tratamiento. Seguridad esencial: nada de radiofrecuencia, diatermia ni térmico sobre material de osteosíntesis si hubo cirugía de columna; precaución con anticoagulación, cáncer activo, embarazo, marcapaso/dispositivo electrónico y alteración de la sensibilidad.

### Semáforo del dolor y respuesta a 24 h

Propuesta clínica para este protocolo, pendiente de aprobación. En dolor lumbar la seguridad NO se mide por la intensidad del dolor: dolor ≠ daño, y la molestia que mejora con la actividad es buena señal. Los indicadores que PRIMAN sobre el EVA son la CENTRALIZACIÓN frente a la PERIFERALIZACIÓN del síntoma distal, los hallazgos neurológicos, la tolerancia/respuesta a 24 h y las banderas rojas, que prevalecen sobre cualquier color. Los cortes numéricos (los del original) son orientación, no autorización, y no se promete una bajada lineal del dolor.

| Nivel | Decisión |
|---|---|
| VERDE 0–3/10 | Molestia leve que cede en el día; sin que el dolor baje MÁS por la pierna (no periferaliza) y sin aumento sostenido al día siguiente. Mantener o progresar UNA variable si se cumplen criterios. |
| AMARILLO 4–5/10 | Molestia que persiste o progreso dudoso a 24 h. Mantener, no subir carga; ajustar volumen, rango o velocidad; revisar técnica, sueño, estrés y creencias. No progresar mientras persista la reacción. |
| ROJO >5/10 o periferalización | Dolor que no cede, PERIFERALIZACIÓN (el dolor baja más por la pierna) o brote sostenido a 24 h: suspender el ejercicio provocador, bajar un escalón y reevaluar. Un **déficit neurológico NUEVO, severo o progresivo** —o cualquier bandera roja— NO es "bajar un escalón": interrumpe la sesión y se deriva de inmediato (ver 🚩), con EVA alta o baja. |

### Mapa por fases — hitos orientativos

Las semanas son guía; se avanza por criterios, no por calendario. En dolor recurrente o persistente, ubicar al paciente por irritabilidad/tolerancia/capacidad más que por la fecha.

| Fase | Semanas orientativas | Objetivo |
|---|---|---|
| Fase 1 — calmar y mover | sem 1–2 | Bajar la irritabilidad, educar y moverse sin provocar; preservar actividad. |
| Fase 2 — control motor | sem 3–6 | Control del core y tolerancia a posiciones; reintroducir el patrón de carga. |
| Fase 3 — fuerza graduada | sem 7–10 | Fuerza de cadena posterior y global; subir carga en escalones con buena técnica. |
| Fase 4 — carga y gesto | sem 11–14 | Tolerancia a la carga y al gesto real (levantar, cargar, estar sentado). |
| Fase 5 — readaptación | sem 15+ | Readaptación a la actividad, el trabajo o el deporte por exposición gradual. |

### SEM 1–2 — Calmar y mover (Fase 1 · irritabilidad alta)

**Apoyo / actividad:** Normal. Nada de reposo en cama prolongado; mantener la actividad dentro de lo tolerable y volver pronto a la rutina. En componente radicular, encontrar y usar la postura que centraliza y evitar la que periferaliza.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y respuesta; no es una rutina acumulativa._
>
> **Educación y control del dolor**
>
> - **Educación en dolor y tranquilización** — Explicar dolor ≠ daño, pronóstico favorable, valor del movimiento y por qué no se pide imagen de rutina; acordar metas de actividad. Dosificación individualizada.
> - **Higiene de carga y ritmo de actividad** — Alternar posturas, pausas activas, caminar fraccionado; evitar tanto el reposo como el sobreesfuerzo en el pico de dolor. Dosificación individualizada.
>
> **Control motor del core (baja carga)**
>
> - **Respiración diafragmática con activación abdominal profunda** — En supino, activación suave sin aguantar la respiración ni abombar; aprender a graduar tensión.
>     - Series × repeticiones: 2–3 × 8–10
>     - Sostén: 5–10 s
> - **Báscula pélvica** — Movilidad lumbopélvica suave buscando el rango cómodo, sin provocar dolor distal.
>     - Series × repeticiones: 2 × 10
>
> **Movilidad suave**
>
> - **Gato–camello** — Flexo-extensión lumbar activa en rango indoloro; herramienta de movilidad y desensibilización.
>     - Series × repeticiones: 2 × 10
> - **Caminata fraccionada** — Caminar como analgesia activa y acondicionamiento base, en tramos tolerables a lo largo del día.
>     - Duración: 5–10 min por tramo
>     - Frecuencia: varias veces al día según tolerancia
>
> **Componente radicular (si aplica)**
>
> - **Preferencia direccional / centralización** — Identificar el movimiento o postura que acerca el síntoma a la espalda (con frecuencia extensión repetida en decúbito prono, pero NO universal) y usarlo con frecuencia; abandonar la dirección que periferaliza. Dosificación individualizada por respuesta.
>
> **🚫 TODAVÍA NO**
>
> No reposo en cama prolongado. No posturas ni cargas que BAJEN el dolor por la pierna (periferalización). No cargar pesado ni hacer fuerza en el pico de dolor. No forzar un rango que dispare el síntoma distal.

- **Criterios para avanzar:** Irritabilidad en descenso, dolor que no periferaliza, control del core básico logrado, tolerancia a movilidad y marcha fraccionada, y respuesta estable a 24 h.

### SEM 3–6 — Control motor y tolerancia a posiciones (Fase 2)

**Apoyo / actividad:** Normal. Reintroducir progresivamente las posiciones y tareas que el dolor había limitado, con buen control del tronco.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y respuesta; no es una rutina acumulativa._
>
> **Control motor del core**
>
> - **Bicho muerto (dead-bug)** — Supino, mover brazos/piernas contrarios manteniendo el tronco estable y la columna neutra; progresar de brazos solos a tren inferior.
>     - Series × repeticiones: 2–3 × 6–10 por lado
>     - Tempo: controlado, sin perder el neutro
> - **Perro-pájaro (bird-dog)** — Cuadrupedia, extender brazo y pierna contrarios sin rotar la pelvis ni hundir la zona lumbar.
>     - Series × repeticiones: 2–3 × 6–10 por lado
>     - Sostén: 2–5 s
> - **Puente de glúteo** — Elevar pelvis con empuje de glúteo, sin hiperextender ni usar la zona lumbar como palanca.
>     - Series × repeticiones: 2–3 × 10–12
> - **Plancha / plancha lateral — progresión por tiempo** — Isometría de core en apoyo tolerado (rodillas si procede), columna neutra; construir resistencia por sostén.
>     - Series × tiempo: 2–3 × 15–30 s
>
> **Patrón de carga (ligero)**
>
> - **Bisagra de cadera con espalda neutra** — Practicar el patrón de flexión de cadera manteniendo la columna neutra, sin carga o con carga muy ligera.
>     - Series × repeticiones: 2–3 × 8–10
> - **Sentadilla a caja / cajón** — Dominar el patrón de sentarse-levantarse con control, altura que no dispare el síntoma.
>     - Series × repeticiones: 2–3 × 8–10
>
> **Cadera y glúteo**
>
> - **Abducción de cadera / almeja con banda** — Fortalecer glúteo medio para dar soporte lumbopélvico; pelvis estable.
>     - Series × repeticiones: 2 × 10–15
>
> **Componente radicular (si aplica)**
>
> - **Deslizamiento neural (slider) del nervio ciático** — Movilización SUAVE e indolora que alterna tensión en un extremo y relajación en el otro; NO reproducir el dolor distal ni dejar síntomas que persistan después (sliders antes que tensores, sin tensión agresiva); solo si mejora o mantiene la centralización. Propuesta coadyuvante (B).
>     - Series × repeticiones: 1–2 × 8–10
>     - Frecuencia: 1–2 veces/día según respuesta
>
> **🚫 TODAVÍA NO**
>
> No cargas pesadas con la espalda redondeada. No giros bruscos cargados. No tensar el nervio hasta reproducir dolor en la pierna. No subir carga mientras el control del tronco falle o el síntoma periferalice.

- **Criterios para avanzar:** Control del core mantenido bajo movimiento de las extremidades, tolerancia a sentarse y a posiciones antes limitantes, patrón de bisagra y sentadilla con buena técnica, y sin periferalización.

### SEM 7–10 — Fuerza graduada de cadena posterior y global (Fase 3)

**Apoyo / actividad:** Normal. La carga es el motor del tratamiento: subir en escalones pequeños con buena técnica.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y respuesta; no es una rutina acumulativa._
>
> **Cadena posterior**
>
> - **Peso muerto rumano ligero (bisagra con carga)** — Flexión de cadera con columna neutra y carga progresiva, dejando un par de repeticiones en reserva; el ejercicio clave para tolerar levantar.
>     - Series × repeticiones: 2–3 × 8–12
>     - RPE: 5–7/10
> - **Puente / empuje de cadera con carga** — Progresar de peso corporal a carga externa controlando el neutro.
>     - Series × repeticiones: 3 × 8–12
>
> **Fuerza global**
>
> - **Sentadilla con carga** — Progresar rango y carga según tolerancia, tronco controlado; variante (goblet, caja) según déficit.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 5–7/10
> - **Remo (horizontal) con carga** — Fuerza de espalda y patrón de tirón; tronco estable.
>     - Series × repeticiones: 3 × 10–12
>
> **Core y cadera (progresión)**
>
> - **Isometrías de core progresivas (plancha / lateral / anti-rotación)** — Aumentar sostén o palanca; añadir anti-rotación (press Pallof) si se domina.
>     - Series × tiempo: 2–3 × 20–40 s
> - **Fuerza de cadera multiplanar** — Abducción/extensión con banda o carga para soporte lumbopélvico.
>     - Series × repeticiones por dirección: 2–3 × 10–12
>
> **Acondicionamiento**
>
> - **Aeróbico de base** — Caminata, bicicleta o elíptica; tolerancia general y control de carga semanal.
>     - Duración: 20–30 min
>     - Frecuencia: 3–5 días/semana
>
> **🚫 TODAVÍA NO**
>
> No máximos sin técnica. No subir carga y volumen a la vez. No progresar sobre un brote reactivo a 24 h. No reintroducir el gesto laboral/deportivo pesado todavía.

- **Criterios para avanzar:** Bisagra y sentadilla con carga tolerada y técnica estable, fuerza y resistencia de core y cadena posterior en progreso objetivo, y sin brote sostenido a 24 h.

### SEM 11–14 — Tolerancia a la carga y al gesto (Fase 4)

**Apoyo / actividad:** Normal. Simular con carga progresiva las tareas reales del paciente (levantar del suelo, cargar, estar sentado o de pie).

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y respuesta; no es una rutina acumulativa._
>
> **Patrones cargados específicos**
>
> - **Levantamiento desde el suelo (peso muerto / desde soportes)** — Patrón de recogida real con carga graduada; progresar altura de inicio y carga.
>     - Series × repeticiones: 3 × 5–8
>     - RPE: 6–8/10
> - **Cargar y transportar (farmer carry / maletín)** — Tolerancia a sostener y desplazar carga con tronco controlado.
>     - Series × distancia: 3 × 20–40 m
>     - Series × tiempo (alternativa): 3 × 20–30 s
> - **Empuje / tirón de pie con carga** — Press, remo o jalón integrando el tronco bajo carga de miembro superior.
>     - Series × repeticiones: 3 × 8–12
>
> **Tolerancia a posición**
>
> - **Exposición gradual a sentarse / estar de pie / inclinarse** — Aumentar progresivamente el tiempo de la postura provocadora como tarea de tolerancia, sin esperar ausencia total de molestia. Dosificación individualizada por tolerancia.
>
> **Core bajo carga**
>
> - **Anti-flexión / anti-rotación con carga** — Press Pallof, paseos de granjero asimétricos y progresiones de plancha dinámica.
>     - Series × repeticiones: 3 × 8–12
>     - Series × tiempo (alternativa): 3 × 30–45 s
>
> **🚫 TODAVÍA NO**
>
> No volver al esfuerzo máximo laboral o deportivo antes de tolerar la carga progresiva del gesto. No cargar con dolor que periferaliza. No progresar a pesar de un brote sostenido al día siguiente.

- **Criterios para avanzar:** Tolera el gesto real con carga progresiva sin brote sostenido a 24 h, buena técnica de levantamiento y tolerancia a las posturas de su día.

### SEM 15+ — Readaptación a la actividad, trabajo o deporte (Fase 5)

**Apoyo / actividad:** Normal. Retorno gradual por exposición al requerimiento real; mantener fuerza y acondicionamiento como prevención de recurrencia.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y respuesta; no es una rutina acumulativa._
>
> **Gesto específico y simulación**
>
> - **Simulación del gesto laboral o deportivo con carga progresiva** — Reproducir la demanda real (levantar repetido, cargar, rotar, impacto según deporte) subiendo volumen e intensidad por escalones. Dosificación individualizada por gesto y tolerancia.
> - **Acondicionamiento específico** — Resistencia y capacidad de trabajo para sostener la jornada o el entrenamiento; progresar carga semanal con cuidado, según la demanda del gesto.
>     - Duración: 20–40 min
>
> **Fuerza de mantenimiento**
>
> - **Fuerza global de mantenimiento** — Bisagra, sentadilla, tirón/empuje y core; mantener como hábito preventivo tras el alta.
>     - Series × repeticiones: 3 × 6–12
>     - Frecuencia: 2–3 días/semana
>
> **🚫 TODAVÍA NO**
>
> No volver al gesto real pleno sin tolerar antes su carga en simulación. No abandonar la fuerza y el acondicionamiento tras el alta (previene la recurrencia). No usar una sesión sin dolor aislada como prueba de alta.

- **Criterios para avanzar / alta:** Realiza su trabajo o deporte sin un brote sostenido al día siguiente, fuerza y resistencia de core y cadena posterior suficientes para el gesto, y plan de mantenimiento/prevención acordado.

### Lumbociática (componente radicular) — qué cambia en el manejo

No es una ruta separada de ejercicios sino un MODIFICADOR que se aplica dentro de las fases. Puntos clave:

- **Centralización como brújula:** buscar activamente la dirección/postura que acerca el síntoma a la línea media o a la espalda (buena señal) y usarla con frecuencia; evitar la que lo baja por la pierna (periferalización). La dirección preferente es individual (con frecuencia extensión, pero no siempre); se determina por la respuesta, no por protocolo.
- **Deslizamientos neurales:** útiles como coadyuvante (B) para el dolor cuando se toleran; se trabajan SIN tensión agresiva y SIN reproducir el dolor distal (sliders antes que tensores), solo si no periferalizan, y se suspenden si dejan síntomas que persisten después de la sesión.
- **Progresión de carga:** la fuerza y el control motor se construyen igual que en la mecánica, respetando la respuesta del síntoma en la pierna a 24 h.
- **Historia natural y expectativa:** la mayoría de las radiculopatías lumbares mejoran con manejo conservador en semanas a pocos meses; conviene explicarlo para reducir el miedo.
- **Gradación del déficit neurológico:** un déficit leve y ESTABLE se sigue dentro del plan; un déficit leve NUEVO/reciente requiere valoración médica pronta (no esperar semanas); un déficit motor severo, agudo o PROGRESIVO, o la sospecha de cauda equina, son emergencia y se derivan de inmediato, sin demorar con pruebas ni ejercicio (ver 🚩).
- **Estenosis / claudicación neurógena (adulto mayor):** se maneja en tolerancia a la flexión (bici, marcha por intervalos), sin forzar extensión sostenida. Diferenciarla de la claudicación VASCULAR: la neurógena alivia al flexionar/sentarse y suele conservar pulsos; la vascular alivia al DETENERSE de pie, aparece a una distancia de marcha bastante fija y cursa con pulsos disminuidos/factores de riesgo cardiovascular. Ante sospecha vascular, derivar para valoración; no es una ruta de ejercicio nueva.

### Criterios de retorno (trabajo, levantamiento y deporte)

El tiempo y una sola prueba nunca autorizan por sí solos; la autorización integra tolerancia, fuerza, función, exposición gradual y confianza.

| Dominio | Criterio |
|---|---|
| Tolerancia | Aguanta estar sentado, de pie y cargar sin que aumente el dolor de la pierna ni aparezca brote sostenido a 24 h. |
| Fuerza y resistencia | Fuerza y resistencia de core y cadena posterior suficientes para el gesto; sin déficit neurológico relevante. |
| Función / gesto | Ejecuta el gesto real (levantar, cargar, rotar, impacto según caso) con técnica y sin brote sostenido al día siguiente. |
| Exposición y confianza | Progresión completada por escalones, miedo-evitación controlado y plan de prevención de recurrencia acordado. |

### Valoración, fuerza Sinergia 0–10 y diagnóstico funcional

No autogenerar hallazgos. Registrar solo lo evaluado; indicar "no evaluado" y el motivo cuando una prueba no proceda (irritabilidad alta, sospecha de bandera roja).

| Dominio | Registro |
|---|---|
| Dolor y comportamiento | EVA en reposo y en actividad; localización y si el dolor es LOCAL o IRRADIA por debajo de la rodilla; CENTRALIZA o PERIFERALIZA con el movimiento; respuesta inmediata y a 24 h. El dolor no es la única medida de progreso y no prima sobre la periferalización ni los hallazgos neurológicos. |
| Clasificación | Mecánico vs radicular; preferencia direccional si se identifica; riesgo psicosocial (p. ej. STarT Back, cribado opcional con equipo entrenado) y banderas amarillas (miedo-evitación, catastrofización). |
| Cribado neurológico | Fuerza por miotoma, reflejos y sensibilidad por dermatoma; signos de tensión neural (elevación de pierna recta, slump) con interpretación prudente. Distinguir el déficit: leve ESTABLE (seguimiento dentro del plan) de leve NUEVO (valoración médica pronta) y de severo/agudo o PROGRESIVO (emergencia). Cribado de cauda equina ante síntomas de alarma (esfínteres, silla de montar, déficit bilateral). |
| Movilidad y control | Movilidad lumbopélvica y de cadera en rango indoloro; calidad del control del tronco en bisagra, sentadilla y transferencias; no forzar rangos que periferalicen. |
| Fuerza Sinergia 0–10 | Por grupo y lado donde aplique (glúteos, cadera multiplanar, extensores/flexores de tronco, isquiosurales); referencia clínica válida = 10, 5/10 ≈ estimación del 50% de dicha referencia. No es MRC/Daniels, dinamometría ni índice de simetría medido, y no asume contralateral sano. La RESISTENCIA del core se mide mejor con pruebas de sostén cronometradas (plancha, plancha lateral, resistencia de extensores) que con una cifra 0–10. |
| Función | Tolerancia a sentarse/estar de pie/caminar, patrón de levantamiento, carga transportada y gesto real; cuestionarios de discapacidad (p. ej. Roland-Morris u Oswestry) si se dispone. |

### Reglas de dosificación y progresión de carga

- **La carga es el motor; los agentes físicos son coadyuvantes.** Elegir típicamente 4–8 tareas por sesión según fase y déficit, no una cuota obligatoria. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto.
- **Fuerza progresiva** habitualmente 2–3 días/semana con recuperación; control motor y movilidad pueden ser más frecuentes, incluso diarios a baja carga.
- **Progresar UNA variable a la vez** (carga, volumen, rango o velocidad), nunca varias de golpe ni al fallo en fase irritable. RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva (en fases de construcción, dejar un par de repeticiones en reserva, fuera de trabajo de fuerza máxima). Las dosis de este catálogo son PROPUESTAS (B) a ratificar por Carlos, no obligatorias.
- **Gestionar el brote (flare):** un aumento transitorio que vuelve al basal en 24 h es aceptable y no indica daño; un brote sostenido o periferalización obliga a bajar un escalón. Registrar respuesta inmediata y a 24 h.
- **Dolor ≠ progreso del dolor:** no se promete una bajada lineal; el objetivo es recuperar función y tolerancia. Si no hay cifra apropiada, dosificación individualizada; no inventar.

### Agentes físicos — matriz de decisión

Adyuvantes, nunca sustitutos del ejercicio y la educación. Las guías de práctica clínica (NICE NG59) desaconsejan los agentes pasivos como TRATAMIENTO del dolor lumbar y la ciática; su único papel razonable es facilitar el movimiento a corto plazo. Revisar sensibilidad, perfusión, anticoagulación, dispositivos electrónicos, piel, infección, embarazo y material de fijación si hubo cirugía de columna.

| Modalidad | Decisión y seguridad |
|---|---|
| Educación + ejercicio + carga graduada | Tratamiento de primera línea (no es un "agente"): es lo que modifica el curso. Todo lo demás es coadyuvante. |
| Calor superficial / termoterapia | Alivio sintomático a corto plazo para facilitar movilidad; evitar sobre piel con alteración sensitiva, inflamación aguda marcada o cirugía reciente. |
| TENS | NO se ofrece para la lumbalgia ni la ciática: NICE NG59 lo desaconseja como tratamiento. No usarlo para "tratar" ni para enmascarar signos de alarma. |
| Ultrasonido terapéutico | NO se ofrece para el dolor lumbar: NICE NG59 lo desaconseja como tratamiento. No sobre material de fijación o tejido reciente sin verificación. |
| Tracción | NO se ofrece para el dolor lumbar ni la ciática: NICE NG59 la desaconseja. |
| TECAR / radiofrecuencia / diatermia | Solo modo atérmico como coadyuvante analgésico puntual para facilitar movimiento (política de la clínica, D; no es evidencia de eficacia); NO térmico/RF sobre material de osteosíntesis de columna, marcapaso/dispositivo, embarazo o cáncer activo. No sustituye ejercicio; modo atérmico no es garantía de compatibilidad. |
| Láser / fotobiomodulación | No rutinario; solo como analgesia puente con objetivo definido y manual verificado (política de la clínica, D); evitar zona tumoral, infección o piel comprometida. |
| Punción seca | Solo si hay punto gatillo pertinente, cribado y autorización; no de rutina. Sin ventosas ni acupuntura (las guías desaconsejan la acupuntura para dolor lumbar). |
| Manipulación / movilización espinal | Puede ofrecerse SOLO dentro de un paquete que incluya ejercicio; no como tratamiento aislado ni sustituto; cribar banderas rojas y contraindicaciones antes. |
| Masaje / presoterapia | Masaje solo como parte de un paquete con ejercicio; evitar con sospecha de TVP (ver 🚩), isquemia o insuficiencia circulatoria; no sustituye carga activa. |

No modificar las políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no ha sido comprobada. No usar agentes para ocultar signos de complicación.

### 🚩 Banderas rojas y actuación

Cribado obligatorio en todas las sesiones; prevalecen sobre cualquier criterio o semáforo, con EVA alta o baja. Suspender la intervención y documentar. La ausencia de una bandera no la descarta para siempre: reevaluar.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Síndrome de cauda equina | Adormecimiento en silla de montar (entrepierna/periné), retención o incontinencia urinaria o fecal reciente, déficit neurológico bilateral o rápidamente progresivo, o disfunción sexual nueva: es una emergencia quirúrgica. Suspender, NO demorar con pruebas ni ejercicio y acudir a urgencias de inmediato. (URGENCIA) |
| Déficit neurológico severo, agudo o rápidamente progresivo | Pérdida rápida de fuerza en la pierna o el pie (se vence, tropieza, pie caído) o déficit que crece: suspender, NO demorar con pruebas ni ejercicio, no cargar la zona afectada y acudir a urgencias o valoración especializada de inmediato (no es "mismo día" ni "bajar un escalón"). (URGENCIA) |
| Aneurisma de aorta abdominal (sospecha de rotura/disección) | Dolor lumbar o abdominal desgarrante, súbito e intenso, con colapso/síncope, hipotensión o masa pulsátil, sobre todo con factores de riesgo cardiovascular: activar servicios de emergencia (911); no movilizar ni aplicar agentes. (URGENCIA) |
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope o hipoxemia (puede seguir a una TVP de la pierna): activar servicios de emergencia (911); no trasladar por medios propios. (URGENCIA) |

#### ROJO — suspender y derivar (valoración urgente / el mismo día)

| Sospecha | Hallazgos y actuación |
|---|---|
| TVP (trombosis venosa profunda) | Hinchazón unilateral nueva de la pierna, dolor o sensibilidad en pantorrilla/muslo, calor o enrojecimiento, en especial cuando el "síntoma de pierna" podría no ser radicular: suspender la sesión y derivar a evaluación médica urgente el mismo día, idealmente inmediata, sin esperar a la próxima cita. No masaje, estiramiento, ejercicio provocador, calor ni presoterapia. No usar la maniobra de Homans ni descartar por ausencia de dolor. |
| Fractura vertebral | Dolor tras golpe o caída fuerte, o en paciente con osteoporosis, uso crónico de corticoides o edad avanzada: no movilizar agresivamente ni cargar; derivar para valoración e imagen el mismo día. |
| Malignidad / tumor | Antecedente de cáncer, pérdida de peso inexplicada, dolor nocturno constante que no cede con el reposo ni con la postura, edad >50 años o dolor que no mejora en varias semanas: suspender progresión y derivar para valoración. |
| Infección espinal | Fiebre con dolor de espalda, inmunosupresión, uso de drogas intravenosas, infección reciente o dolor nocturno con compromiso del estado general: derivar para valoración el mismo día. |

**⚠️ ÁMBAR:** déficit neurológico leve ESTABLE (en seguimiento), periferalización persistente pese a manejo adecuado, dolor que no progresa en varias semanas, o alta discapacidad psicosocial sin mejoría: reevaluar, ajustar el plan y coordinar derivación pronta. Un déficit leve NUEVO/reciente (aunque parezca estable) merece valoración médica pronta, no esperar semanas; si el déficit es severo o progresivo, es emergencia (bloque de arriba). No forzar el movimiento que periferaliza ni usar agentes para enmascarar el cuadro.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización, si IRRADIA bajo la rodilla, si CENTRALIZA o PERIFERALIZA, respuesta a 24 h, función percibida, banderas (incluida alarma de cauda equina, déficit progresivo y síntomas de TVP/EP) y creencias/miedos relevantes. |
| O | Cribado neurológico si procede (gradando déficit estable/nuevo/progresivo), movilidad y control del tronco, fuerza Sinergia por grupo/lado y pruebas de resistencia del core, tolerancia a posiciones y patrón de levantamiento; preferencia direccional si se evaluó. |
| A | Fenotipo (mecánico/radicular), fase e irritabilidad, déficits reales, riesgo psicosocial, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, carga, series, repeticiones, tiempo, RPE, dirección preferente, educación y tarea de casa; diferenciar clínica/casa y registrar la respuesta. |

Antes de cada sesión, confirmar ausencia de banderas rojas, la respuesta previa y el criterio para cada actividad. En el alta, documentar objetivos alcanzados y plan de mantenimiento/prevención de recurrencia; el alta de vida diaria no equivale a autorización para el esfuerzo máximo laboral o deportivo.

### Fuentes

- George SZ, Fritz JM, Silfies SP, et al. Interventions for the Management of Acute and Chronic Low Back Pain: Revision 2021 (CPG de la Academy of Orthopaedic Physical Therapy). J Orthop Sports Phys Ther. 2021;51(11):CPG1-CPG60. https://pubmed.ncbi.nlm.nih.gov/34719942/ — sustenta ejercicio, educación, clasificación/preferencia direccional y abordaje por déficit; no valida las dosis de este catálogo. Identidad verificada; no se leyó el texto completo (WebFetch bloqueado). (A)
- NICE NG59. Low back pain and sciatica in over 16s: assessment and management (2016, actualizado 2020). https://www.nice.org.uk/guidance/ng59/chapter/Recommendations — mantenerse activo, cribado de riesgo (STarT Back) con equipo entrenado, no imagen de rutina; NO ofrece tracción, ultrasonido, TENS, PENS ni interferencial, ni acupuntura, como tratamiento; manipulación/masaje solo dentro de un paquete con ejercicio; excluye de su alcance el déficit progresivo y la cauda equina. Identidad verificada por la URL de la resolución; no se leyó el texto completo. (A)
- Finucane LM, Downie A, Mercer C, et al. International Framework for Red Flags for Potential Serious Spinal Pathologies. J Orthop Sports Phys Ther. 2020;50(7):350-372. doi:10.2519/jospt.2020.9971. https://pubmed.ncbi.nlm.nih.gov/32438881/ — marco de banderas rojas para cauda equina, fractura, malignidad e infección; la evidencia diagnóstica de cada bandera aislada es limitada, razonar en conjunto. (A)
- Hartvigsen J, Hancock MJ, Kongsted A, et al. What low back pain is and why we need to pay attention (Lancet Low Back Pain Series 1). Lancet. 2018;391(10137):2356-2367. https://pubmed.ncbi.nlm.nih.gov/29573870/ ; Foster NE, Anema JR, Cherkin D, et al. Prevention and treatment of low back pain: evidence, challenges, and promising directions (Series 2). Lancet. 2018;391(10137):2368-2383. https://pubmed.ncbi.nlm.nih.gov/29573872/ — marco biopsicosocial, dolor ≠ daño, sobreuso de imagen/opioides/inyecciones/cirugía. (A)
- Hayden JA, Ellis J, Ogilvie R, Malmivaara A, van Tulder MW. Exercise therapy for chronic low back pain. Cochrane Database Syst Rev. 2021;9:CD009790. https://pubmed.ncbi.nlm.nih.gov/34580864/ — el ejercicio probablemente reduce el dolor frente a no tratamiento/placebo (certeza moderada); no hay un tipo claramente superior. (A)
- Saragiotto BT, Maher CG, Yamato TP, et al. Motor control exercise for chronic non-specific low-back pain. Cochrane Database Syst Rev. 2016;(1):CD012004. https://pubmed.ncbi.nlm.nih.gov/26742533/ — el ejercicio de control motor supera a la intervención mínima, pero sin ventaja clara sobre otras formas de ejercicio ni sobre terapia manual. (A)
- May S, Aina A. Centralization and directional preference: a systematic review. Man Ther. 2012;17(6):497-506. https://pubmed.ncbi.nlm.nih.gov/22695365/ — la centralización/preferencia direccional es un factor pronóstico positivo; su valor como modificador de tratamiento y su fiabilidad son más débiles. (A/B)
- Hill JC, Whitehurst DGT, Lewis M, et al. Comparison of stratified primary care management for low back pain with current best practice (STarT Back). Lancet. 2011;378(9802):1560-1571. https://pubmed.ncbi.nlm.nih.gov/21963002/ — cribado pronóstico y atención estratificada por riesgo; bien validado en atención primaria. (A/B)
- WHO guideline for non-surgical management of chronic primary low back pain in adults in primary and community care settings. Ginebra: OMS; 2023. https://www.who.int/publications/i/item/9789240081789 — educación, ejercicio y atención multicomponente biopsicosocial; empezar por lo menos invasivo; recomendaciones condicionales. (A)
- Kent P, Haines T, O'Sullivan P, et al. Cognitive functional therapy with or without movement sensor biofeedback versus usual care for chronic, disabling low back pain (RESTORE): randomised controlled trial. Lancet. 2023;401(10391):1866-1877. https://pubmed.ncbi.nlm.nih.gov/37146623/ — exposición gradual y abordaje cognitivo-funcional con mejoras grandes y sostenidas; la exposición gradual es un componente, no la intervención completa. (A/B)
- NICE NG158. Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (2020). https://www.nice.org.uk/guidance/ng158/chapter/recommendations — diagnóstico urgente de TVP según probabilidad clínica (ultrasonido); fundamenta la conducta de sospecha de TVP/EP de este protocolo. Identidad verificada por la URL de la resolución. (A)

**Nota interna (pendientes y trazabilidad, oculta del lector):** revisión de literatura dirigida, no revisión sistemática completa. WebFetch estuvo bloqueado en el entorno; el contenido se basa en resúmenes verificados por búsqueda y en las URL de identidad verificada aportadas por la resolución Rev02; los números finos NO se fijan en el cuerpo del lector. Las dosificaciones, el semáforo (cortes del original ≤3 / 4–5 / >5), los cortes numéricos y las ventanas por fase son propuestas (B) para validación de Carlos.
- RETIRADA de la bibliografía activa (T4 / 13.8): la cita "McKenzie Method/MDT, metaanálisis 2025, PMID 39383118" (sin autor, no verificable en este entorno) se retira del cuerpo y de las fuentes; se registra solo como "evidencia emergente pendiente de verificación", sin usarse como fundamento. La preferencia direccional/centralización del protocolo se apoya en May & Aina 2012 y en el CPG JOSPT 2021 (A/B), que sí tienen identidad verificada.
- PENDIENTES de verificar contra texto completo (no usados como fundamento numérico): la actualización 2018 de May & Aina (revista/autoría a confirmar, por eso no se cita aquí); y la evidencia de neuromovilización en radiculopatía lumbar (alta heterogeneidad), que sustenta los deslizamientos neurales SOLO como coadyuvante (B), nunca como pilar.
- No autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener esta bibliografía oculta del lector según convención; no incluir enlaces privados de Drive/Docs.
- Guía original Sinergia: Guia_Master_Lumbar_SemanaSemana (2 páginas), referencia interna de Drive. Se conservan los dos fenotipos (mecánico vs radicular), la educación anti-nocebo (dolor ≠ daño), el control del core, la carga graduada por criterios, el semáforo con sus cortes y las señales de alarma del original; se eleva a registro profesional, se robustece el cribado de banderas rojas (cauda equina y déficit severo/progresivo marcados como emergencia inmediata y con "no demorar con pruebas ni ejercicio"; aneurisma con colapso/síncope activa 911; TVP y EP por el transversal T2; fractura, malignidad, infección), se hace explícita la lógica de centralización/periferalización por encima del EVA, se alinean los agentes físicos con NICE NG59 (no ofrecer US/TENS/tracción; terapia manual solo en paquete; TECAR atérmica/láser solo como analgesia puente, política de la clínica D), se distingue el déficit neurológico estable/nuevo/progresivo, se añade la nota diferenciada estenosis neurógena vs claudicación vascular y se deja STarT Back como cribado opcional con equipo entrenado.
## 🦴 COLUMNA CERVICAL Y DORSAL/TORÁCICA (cervicalgia, latigazo, radiculopatía, cefalea, dorsalgia, escoliosis)

> **Propósito y alcance.** Material de **referencia** para el equipo de fisioterapia (Clínica Sinergia). Sintetiza la mejor evidencia internacional 2015-2026 (guías fundacionales citadas por nombre). **NO es prescripción automática:** cada plan se individualiza por paciente, se razona por **criterios clínicos** (no por calendario) y se contrasta con `seguridadClinica` del expediente. Los números finos van marcados **[verificar]** contra la fuente primaria antes de usarlos en una decisión. La regla de oro: **primero descartar banderas rojas, después tratar.**

---

### 0. Principios transversales (aplican a TODO el documento)

> **Aplican las reglas de oro del inicio del documento** (progresar por criterios > calendario · la carga/ejercicio es el motor · semáforo del dolor · banderas rojas primero). Lo **específico de cuello y dorsal**:

- **En cuello crónico el motor es la FUERZA** cérvico-escápulo-torácica y de MMSS (la evidencia más sólida — Cochrane, Gross 2015); los agentes físicos son coadyuvantes.
- **No collarín prolongado ni inmovilización rutinaria:** el collarín blando prolongado **empeora** el pronóstico en cervicalgia y latigazo. Mantenerse activo, tranquilizar y recuperar movimiento temprano.
- **Monitoreo del dolor:** en cuadros radiculares, vigilar **centralización vs. periferización** (el síntoma que "sube" hacia la columna = buena señal; el que "baja" por el brazo = mala) y la **respuesta a 24 h**.
- **Seguridad primero:** antes de manipular/traccionar columna cervical, **descartar banderas vasculares y mielopatía** (§1-§2); respetar implantes/metal, marcapaso, embarazo, anticoagulación, cáncer (`seguridadClinica`, §11).

---

### 1. BANDERAS ROJAS CRÍTICAS (cribado obligatorio antes de tratar)

#### 1.1 Mielopatía cervical (mielopatía espondilótica / degenerativa cervical, DCM) — **la más importante en cuello**
Compresión de la médula espinal. **Es la bandera roja que más se escapa en fisioterapia** y una **contraindicación a la manipulación y a la tracción cervical**.

**Síntomas de sospecha:**
- **Torpeza/pérdida de destreza de manos** (abrochar botones, escribir, soltar objetos).
- **Alteración de la marcha y el equilibrio** (marcha "a lo ebrio", caídas, ensanchar la base).
- Parestesias difusas en manos/pies, a veces bilaterales; signo de Lhermitte.
- En fases avanzadas: alteración esfinteriana (urgencia/retención) — **urgente**.

**Signos a buscar (sens/esp aproximadas — reportes muy variables [verificar]):**
| Signo | Sensibilidad | Especificidad |
|---|---|---|
| Alteración de la marcha | ~91% | moderada |
| Hiperreflexia | ~85% | moderada |
| Signo de Hoffmann | ~31-89% (meta: ~83-89%) | ~41-100% |
| Signo de Babinski | ~7-36% | ~93-100% (muy específico) |
| Marcha en tándem | ~66% | ~84% |

> **Lectura:** Babinski y clonus son **muy específicos** (positivo = fuerte sospecha) pero poco sensibles (negativo NO descarta). La **marcha** y la **hiperreflexia** son lo más sensible. Un **clúster** (desviación de marcha + Hoffmann + supinador invertido + Babinski + edad >45 años) es útil para apoyar el diagnóstico (Cook et al.).

**Conducta:** sospecha razonable → **derivar a valoración neuro-quirúrgica / RM**, **NO manipular, NO traccionar, NO forzar extensión cervical**. Ejercicio suave de control y educación mientras se deriva; marcarlo en `seguridadClinica`.

#### 1.2 Patología vascular del cuello (disección de arteria cervical / insuficiencia vertebrobasilar)
**Marco de referencia:** *IFOMPT International Framework* (2020, publicado en JOSPT 2022, Rushton et al.). Reemplazó el término "disfunción arterial cervical (CAD)" por **"patologías vasculares del cuello"**. Es **informativo, no prescriptivo**: obliga a razonamiento clínico antes de cualquier terapia manual/tracción cervical.

**Las "5 D y 3 N" (signos clásicos):** *Dizziness* (mareo/vértigo), *Diplopía*, *Disartria*, *Disfagia*, *Drop attacks* (caídas súbitas sin pérdida de conciencia) + *Nistagmo*, *Náusea*, *Numbness* (entumecimiento facial / adormecimiento perioral). **Advertencia del marco:** estos signos suelen ser **tardíos y poco específicos**; no esperar a tenerlos todos.
- Pista temprana de disección: **cefalea/cervicalgia nueva, intensa, inusual** ("la peor de mi vida", en latigazo o tras trauma menor), a veces con Horner.
- El **mareo** aparece en una proporción relevante de disecciones vertebrales/carotídeas [verificar % exacto].
- **Mareo cervicogénico vs. vascular:** el vascular aparece con la **rotación/extensión** mantenida y **no mejora** con movimiento repetido; se acompaña de otras D/N. Ante duda → derivar.

**Conducta:** sospecha de disección/evento vascular en curso → **urgencia médica**, no manipular/traccionar. El marco **ya no recomienda** las pruebas pre-manipulativas de posición sostenida (rotación-extensión) por su pobre valor predictivo; el cribado es por **historia + factores de riesgo + examen neurológico**, no por una maniobra provocadora.

#### 1.3 Fractura / inestabilidad cervical
- **Trauma:** usar reglas de decisión validadas para decidir imagen: **Canadian C-Spine Rule** (Stiell) — sensibilidad ~**99%** (90-100%), especificidad baja (~1-77%) [verificar]; y **NEXUS** (Hoffman) — sensibilidad ~**90%** (83-100%), especificidad menor. Ambas son muy sensibles (un negativo bien aplicado descarta lesión clínicamente importante). Ante mecanismo de alto riesgo, déficit neurológico o dolor axial intenso post-trauma → **inmovilizar y derivar** (equivale a WAD grado IV, ver §4).
- **Artritis reumatoide con subluxación atlanto-axoidea (C1-C2):** riesgo de inestabilidad y compresión medular. En AR de larga evolución, **NO manipular cuello**; cautela con la flexión cervical forzada; buscar signos mielopáticos. Marcar en `seguridadClinica`.
- Otras: Down, espondilitis anquilosante, post-radioterapia cervical, osteoporosis severa.

#### 1.4 Cáncer / infección / dolor no mecánico (cervical y dorsal)
Sospechar ante: dolor **nocturno que no cede con el reposo ni la postura**, **pérdida de peso no explicada**, antecedente de **cáncer**, **fiebre/escalofríos** o factores de riesgo de infección (inmunosupresión, uso de drogas IV), dolor **progresivo no mecánico** (no modula con movimiento), síntomas constitucionales, edad de inicio atípica. → **Derivar** para estudio.

#### 1.5 Banderas rojas específicas de columna DORSAL/TORÁCICA
La región torácica es **zona de referencia de dolor visceral**: ante dolor dorsal atípico, descartar primero causa no músculo-esquelética.
- **Cardíaco:** dolor precordial/interescapular con esfuerzo, irradiación a brazo izquierdo/mandíbula, disnea, sudoración → **urgencia**.
- **Aórtico (disección/aneurisma):** dolor "desgarrante" súbito, interescapular, con compromiso hemodinámico → **urgencia**.
- **Pulmonar/pleural:** dolor pleurítico (aumenta con la inspiración), disnea, tos, hemoptisis (TEP, neumotórax, neumonía).
- **Gastrointestinal:** esofágico, biliar (refiere a escápula derecha), pancreático (dorso), úlcera.
- **Herpes zóster:** dolor en banda dermatómica antes de la erupción.
- **Fractura por compresión osteoporótica** (ver §1.5): dolor dorsal agudo en mujer posmenopáusica/adulto mayor, a veces tras esfuerzo trivial; dificultad para acostarse en decúbito supino o sentarse en silla dura; pérdida de talla/cifosis progresiva. Buscar también malignidad si hay banderas de §1.4.

---

### 2. Evaluación y pruebas clínicas (con sensibilidad/especificidad)

> **Principio:** ninguna prueba aislada confirma o descarta; se razona en **clústeres** y a la luz de la historia. Pruebas **específicas** (esp. alta) ayudan a **confirmar** (regla "SpPin"); pruebas **sensibles** (sens. alta) ayudan a **descartar** (regla "SnNout").

#### 2.1 Radiculopatía cervical — Clúster de Wainner (Wainner et al. 2003)
Cuatro componentes: **(1)** rotación cervical activa hacia el lado sintomático **< 60°**, **(2)** **Spurling** positivo, **(3)** **distracción cervical** positiva, **(4)** **ULTT-A** (sesgo mediano) positivo.

| Prueba / combinación | Sensibilidad | Especificidad | +LR |
|---|---|---|---|
| **Spurling** (compresión + extensión/inclinación al lado sintomático, reproduce dolor radicular) | ~**30-50%** (baja) | ~**83-93%** (alta) | — |
| **Distracción cervical** (alivia el dolor radicular al traccionar) | ~44% | ~90% | — |
| **ULTT-A / test de Elvey** (tensión neural MMSS, sesgo mediano) | ~**97%** (alta) | ~22% (baja) | — |
| Rotación hacia el lado < 60° | ~89% | ~49% | — |
| **Clúster 3 de 4 positivos** | ~0.39 | ~0.94 | ~6.1 |
| **Clúster 4 de 4 positivos** | ~0.24 | ~0.99 | ~30 (prob. post-test ~90%) |

> **Lectura clínica:** el **Spurling** es muy útil para **confirmar** (positivo pesa mucho; negativo no descarta). El **ULTT-A** es muy útil para **descartar** (negativo hace improbable la radiculopatía). 3-4 pruebas positivas elevan mucho la probabilidad. Números varían según fuente → **[verificar]** contra Wainner 2003.

#### 2.2 Cefalea cervicogénica — Test de flexión-rotación cervical (CFRT; Hall & Robinson)
Paciente en supino, columna en **flexión máxima** (bloquea C2-C7 y aísla C1-C2), se rota la cabeza a cada lado.
- **Normal:** ~**40-44°** por lado. **Positivo:** rotación **< 32°** hacia el lado restringido, o reproducción del dolor conocido.
- **Precisión reportada (un estudio principal):** sensibilidad ~**91%**, especificidad ~**90%** [verificar]; otros reportan ~90%/88% en examinadores expertos.
- **Advertencia (perspectiva 2023):** su valor puede estar **sobreestimado**; quizá sea mejor **modificador del efecto del tratamiento** que prueba diagnóstica pura de C1-C2 (patrón oro = bloqueo zigapofisario). La técnica importa: **si no hay flexión completa, no se aísla C1-C2**.

#### 2.3 Flexores profundos del cuello — Test de flexión craneocervical (CCFT; Jull, Falla, O'Leary)
Prueba de **control motor y resistencia** de los flexores cervicales profundos (longus colli/capitis) con biofeedback de presión (manguito a 20 mmHg, incrementos de 2 mmHg hasta 30). Los pacientes con dolor de cuello/latigazo muestran **menor activación profunda y sobreactividad compensatoria del ECM/superficiales**. Guía el entrenamiento de control motor (base del tratamiento en cervicalgia con alteración de coordinación y en cefalea cervicogénica).

#### 2.4 Mielopatía cervical
Hoffmann, Babinski, clonus, hiperreflexia, marcha en tándem, supinador invertido, Romberg (ver tabla §1.1). Son **signos de cribado de bandera roja**, no de tratamiento fisioterapéutico.

#### 2.5 Escoliosis — Cribado
- **Test de Adams (flexión anterior del tronco):** evidencia la **giba** (rotación vertebral); prueba de tamizaje más sensible que el escoliómetro pero con tasa de derivación variable.
- **Escoliómetro (ángulo de rotación del tronco, ATR):** umbral habitual de derivación **≥ 7°** (correlaciona ~**20°** de Cobb) [verificar]; umbral más bajo (5-6°) en niños con sobrepeso/obesidad (la grasa enmascara la giba). La radiografía con **ángulo de Cobb** es el estándar diagnóstico y de seguimiento (error de medición ±3-5° — un cambio < 5° puede ser ruido de medición).

---

### Región CERVICAL
### 3. Cervicalgia mecánica inespecífica y clasificación por el *Neck Pain CPG* (Blanpied et al. 2017, JOSPT)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Dolor de cuello mecánico (modula con movimiento/postura), sin signos radiculares ni banderas rojas; cae casi siempre en la categoría 1 (déficit de movilidad, §3.1) o 2 (control motor/coordinación, §3.2) del *Neck Pain CPG*.
>
> **⛔ Contraindicaciones / cuándo derivar:** Descartar primero banderas rojas (§1): mielopatía, patología vascular/disección, fractura/inestabilidad, cáncer/infección → derivar, no tratar. Si hay dolor radiante (radicular) → §10; cefalea cervicogénica → §5.
>
> **⚠️ Precauciones:** Cribado de seguridad OBLIGATORIO antes de cualquier manipulación/tracción cervical (§1, §11). NO collarín/inmovilización ni reposo (empeoran). La FUERZA cérvico-escápulo-torácica es el motor; agentes físicos coadyuvantes. Progresar por criterios y tolerancia a 24 h. Respetar `seguridadClinica` (metal, marcapaso, embarazo, anticoagulación, cáncer).

El *Neck Pain Clinical Practice Guideline* (revisión 2017, JOSPT 47(7):A1-A83) clasifica el dolor de cuello en **4 categorías** ligadas a la CIF, cruzadas por **agudeza** (agudo/subagudo/crónico). Cada categoría tiene intervenciones emparejadas. **La cervicalgia mecánica inespecífica cae casi siempre en la categoría 1 o 2.**

#### 3.1 Cuello con DÉFICIT DE MOVILIDAD

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Dolor de cuello localizado con limitación de ROM y patrón mecánico, **sin signos radiculares ni rojos** (categoría 1 del *Neck Pain CPG*). Base: terapia manual cervical Y torácica + ejercicio de movilidad y fortalecimiento cérvico-escápulo-torácico.
>
> **⛔ Contraindicaciones / cuándo derivar:** Si aparecen signos radiculares, de mielopatía o banderas rojas (§1) → reevaluar y derivar antes de manipular/traccionar.
>
> **⚠️ Precauciones:** Cribado de seguridad antes de terapia manual/manipulación cervical y torácica (§1, §11). En irritabilidad alta: movilización suave, ROM tolerable, isométricos; evitar estiramiento agresivo y cargas altas. NO reposo, collarín ni pasividad total. Avanzar por criterios (sin recaída a 24 h). `seguridadClinica`.
Dolor localizado, limitación de ROM, patrón mecánico, sin signos radiculares ni rojos.
- **Qué SÍ:** **terapia manual cervical Y torácica** (movilización/manipulación — con cribado de seguridad §1) + **ejercicio de movilidad y fortalecimiento cérvico-escápulo-torácico**; educación para mantenerse activo. En agudo, manipulación/movilización torácica + ejercicio es razonable.
- **Qué NO:** reposo, collarín, pasividad total, apoyarse solo en agentes físicos.
- **Enfoque por fases/criterios:**
  - **Fase 1 (irritabilidad alta):** metas = control del dolor, restaurar movimiento indoloro, educación. SÍ: movilización suave, ROM activo en rango tolerable, isométricos suaves, termoterapia/TENS como coadyuvante. NO: estiramiento agresivo, cargas altas. **Criterio de avance:** dolor en reposo controlado y ROM funcional en aumento sin recaída a 24 h.
  - **Fase 2 (control motor y carga):** metas = **CCFT/flexores profundos**, resistencia escapular, normalizar ROM. SÍ: entrenamiento de resistencia de flexores profundos, fortalecimiento progresivo, terapia manual según respuesta. **Criterio de avance:** control motor adecuado, fuerza/resistencia que tolera actividad diaria.
  - **Fase 3 (fuerza y función):** fortalecimiento cérvico-escápulo-torácico y de MMSS con carga creciente, gesto laboral/deportivo, ergonomía. **Alta:** dolor mínimo/ausente, ROM y fuerza funcionales, autogestión con programa domiciliario, retorno a actividad.
- **Hitos orientativos:** la mayoría de las cervicalgias agudas mejoran en **semanas**; si no hay progreso a ~6 semanas, reevaluar clasificación y banderas.

#### 3.2 Cuello con ALTERACIONES DEL CONTROL MOTOR Y LA COORDINACIÓN (incluye WAD — latigazo; ver §4)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Dolor de cuello con pobre control cérvico-escapular, hipersensibilidad y a veces mareo cervicogénico; típico tras latigazo (categoría 2 del *Neck Pain CPG*; WAD → §4).
>
> **⛔ Contraindicaciones / cuándo derivar:** Descartar banderas rojas (§1) y fractura/inestabilidad en el contexto traumático (WAD IV → urgencia, §4). No sobre-estudiar con imagen en ausencia de banderas.
>
> **⚠️ Precauciones:** NO collarín/inmovilización, reposo ni mensajes alarmistas (empeoran el pronóstico). Peso en control motor (CCFT/flexores profundos), exposición gradual al movimiento y manejo de la hipersensibilidad/factores psicosociales. Avanzar por tolerancia y control, no por tiempo. Cribado de seguridad antes de manual/tracción (§1, §11).
Dolor con pobre control cérvico-escapular, hipersensibilidad, a veces mareo cervicogénico; típico tras latigazo.
- **Qué SÍ:** **educación y tranquilización** (recuperación esperada, mantenerse activo, volver a la actividad normal), **ejercicio de coordinación/control motor** (flexores profundos — CCFT), **fortalecimiento**; en crónico, abordaje **multimodal** (manual + ejercicio ± TENS), y educación en dolor.
- **Qué NO:** collarín/inmovilización, reposo, mensajes alarmistas (empeoran el pronóstico), sobre-estudiar con imagen en ausencia de banderas.
- **Fases/criterios:** igual estructura que §3.1 pero con **mayor peso en control motor, exposición gradual al movimiento y manejo de la hipersensibilidad/factores psicosociales**. Avanzar según tolerancia y control, no por tiempo.

#### 3.3 Cuello con CEFALEA (cervicogénica) → ver §5

#### 3.4 Cuello con DOLOR RADIANTE (radicular) → ver §10 (radiculopatía)

> **Ejercicio para cervicalgia — qué dice Cochrane (Gross et al. 2015, CD004250):** evidencia de **calidad moderada** a favor del **fortalecimiento** cérvico-escápulo-torácico y de MMSS (mejoría de dolor moderada-grande a corto plazo); la **resistencia aislada** da efecto leve; **estiramiento o resistencia como única intervención** tienen efecto mínimo. **Combinar fuerza + resistencia/estiramiento** es beneficioso. **La dosis óptima es desconocida** (JOSPT 2020: aumentar volumen en clínica no mejora claramente el resultado) → dosificar por tolerancia y progresión.

---

### 4. Latigazo cervical / Whiplash-Associated Disorders (WAD)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Trastornos asociados al latigazo cervical, grados I–III de la Quebec Task Force (dolor/rigidez cervical ± signos músculo-esqueléticos o neurológicos tras aceleración-desaceleración). Manejo **activo y temprano**.
>
> **⛔ Contraindicaciones / cuándo derivar:** **WAD IV** (fractura/luxación) = urgencia → inmovilizar y derivar; aplicar reglas de trauma (Canadian C-Spine Rule / NEXUS, §1.3) ante mecanismo de alto riesgo, déficit neurológico o dolor axial intenso. Estratificar riesgo temprano (WhipPredict) e intensificar en alto riesgo.
>
> **⚠️ Precauciones:** NO collarín/inmovilización (empeora), reposo prolongado ni mensajes catastrofistas. Base: educación + tranquilización ("act as usual"), ejercicio específico de cuello y de coordinación/control motor, ejercicio para el mareo si lo hay, analgesia simple. En crónico, abordar factores psicosociales. Cribado de seguridad antes de manual/tracción (§1, §11).

#### 4.1 Clasificación de la Quebec Task Force (Spitzer 1995)
| Grado | Hallazgos |
|---|---|
| **0** | Sin queja cervical, sin signos físicos |
| **I** | Dolor/rigidez cervical, **sin signos físicos** |
| **II** | Dolor cervical **+ signos músculo-esqueléticos** (↓ROM, puntos dolorosos) |
| **III** | Dolor cervical **+ signos neurológicos** (reflejos ↓, debilidad, déficit sensitivo) |
| **IV** | Dolor cervical **+ fractura o luxación** → **urgencia, inmovilizar y derivar** |

En WAD IV (y sospecha de fractura) aplicar reglas de trauma (**Canadian C-Spine Rule / NEXUS**, §1.3).

#### 4.2 Manejo (grados I-III): **activo y temprano**
- **Qué SÍ (base de la evidencia):** **educación + tranquilización** (recuperación esperada favorable, "act as usual"), **mantenerse activo**, **ejercicio cervical específico** y de **coordinación/control motor** (flexores profundos), **ejercicio para el mareo** si lo hay, analgesia simple. En crónico: multimodal, ejercicio + manejo de factores psicológicos.
- **Qué NO:** **collarín/inmovilización** (empeora), reposo prolongado, mensajes catastrofistas. (El *Neck Pain CPG* ubica el WAD en la categoría de "alteración del control motor/coordinación".)
- *Guías de referencia:* **TRACsa/Australia** (originalmente 2008; actualización SIRA 4ª ed. en proceso 2023 [verificar estado final]) — recomienda como más efectivos en agudo: **educación + ejercicio específico de cuello y de mareo + analgesia simple**; menor consenso sobre fisioterapia multimodal, inmovilización y fármacos neuromoduladores.

#### 4.3 Pronóstico y evitar la cronificación
- **Curso natural (Sterling, JOSPT 2016):** ~**50%** se recupera, ~**25%** queda con dolor/discapacidad **moderada-grave persistente**, ~**25%** con molestias leves [verificar].
- **Regla de predicción clínica WhipPredict (Ritchie, Sterling et al. 2013, *Pain*):** combina **Neck Disability Index (NDI)**, **síntomas de hiperexcitación (hyperarousal)** y **edad**.
  - **Mayor riesgo de discapacidad crónica mod/grave:** edad **≥ 35 años**, **NDI ≥ 40%**, presencia de hiperexcitación (> 6 en subescala PDS) [verificar cortes].
  - **Mejor pronóstico de recuperación completa:** edad **≤ 35 años** y **NDI ≤ 32%**.
- **Otros predictores de mala evolución:** alta intensidad de dolor inicial, discapacidad inicial alta, síntomas de estrés postraumático, **catastrofización**, baja autoeficacia, **hiperalgesia al frío**, expectativas negativas de recuperación, afrontamiento pasivo.
- **Implicación clínica:** estratificar riesgo temprano; en alto riesgo, intervención más intensiva/temprana y abordaje de factores psicosociales; en bajo riesgo, educación + actividad suele bastar.

---

### 5. Cefalea cervicogénica (breve)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Cefalea referida desde estructuras cervicales altas (**C1–C3**), típicamente unilateral "de lado fijo", que se reproduce con posturas/movimientos del cuello o presión sobre la columna cervical alta. Evaluar con CFRT (§2.2) y CCFT (§2.3).
>
> **⛔ Contraindicaciones / cuándo derivar:** No tratar como migraña/cefalea tensional sin examinar el cuello. Si no responde, replantear el diagnóstico. Descartar banderas rojas y vasculares/mielopáticas antes de tratar la cervical alta (§1).
>
> **⚠️ Precauciones:** NO manipular sin cribado vascular/mielopático (§1, §11). Combinar **terapia manual de columna cervical alta** (movilización/SNAG C1–C2) **+ ejercicio** (fortalecimiento/resistencia cérvico-escapular y flexores profundos) — la combinación supera a cualquiera sola. `seguridadClinica`.

Cefalea referida desde estructuras cervicales altas (**C1-C3**), típicamente unilateral, "de lado fijo", que se desencadena/reproduce con posturas o movimientos del cuello y con presión sobre la columna cervical alta.
- **Evaluación clave:** **CFRT** (§2.2, restricción C1-C2), examen de columna cervical alta, **CCFT** (control de flexores profundos frecuentemente deficiente).
- **Qué SÍ (Neck Pain CPG, categoría "con cefalea"):** **terapia manual de columna cervical alta** (movilización/SNAG C1-C2 — con cribado de seguridad §1) **+ ejercicio** (fortalecimiento/resistencia cérvico-escapular y flexores profundos). La combinación manual + ejercicio tiene mejor soporte que cualquiera sola.
- **Qué NO:** manipular sin cribado vascular/mielopático; tratar como migraña/cefalea tensional sin examinar el cuello.
- **Criterios de avance/alta:** ↓ frecuencia e intensidad de la cefalea, ↑ rotación en CFRT, control motor restaurado, autogestión. Si no responde, replantear diagnóstico (migraña, cefalea tensional, mixta).

---

### 6. Rehabilitación post-quirúrgica cervical (breve) — ACDF / discectomía

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Rehabilitación tras cirugía cervical (ACDF / discectomía). Rol del fisio: control motor de flexores profundos, movilidad torácica y escapular, reacondicionamiento, ergonomía y educación.
>
> **⛔ Contraindicaciones / cuándo derivar:** Las restricciones exactas las fija el cirujano (patrón general de educación al paciente, NO guía formal — [verificar] con su protocolo). Vigilar y avisar al cirujano ante déficit neurológico nuevo, disfagia persistente o signos de no-unión.
>
> **⚠️ Precauciones:** Fase temprana (~0–4 sem): proteger la fusión, collarín según indicación, evitar flexión/rotación brusca, no cargar peso; caminar y movilidad suave desde temprano. Deportes de contacto/alto impacto varios meses después y con autorización del cirujano; fusiones multinivel se prolongan. "Manda el cirujano". Respetar seguridad de agentes físicos (§11).

> **Las restricciones exactas las fija el cirujano; lo de abajo es un patrón general de fuentes de educación al paciente, NO una guía formal — [verificar] con el protocolo del cirujano.**

- **Fase temprana (~0-4 semanas):** proteger la fusión; **collarín según indicación del cirujano**; evitar flexión/rotación brusca; **no cargar peso** (límites típicos bajos, p. ej. no levantar más de unos pocos kg); caminar y movilidad suave desde temprano. Trabajo de escritorio suele reanudarse en **~2-4 semanas**.
- **Fase intermedia (~6 semanas-3 meses):** se reintroduce actividad física progresiva según consolidación; fisioterapia para **control, fuerza suave y función**; evaluar retorno laboral.
- **Fase avanzada (~3-6 meses):** retorno gradual al nivel previo; **deportes de contacto/alto impacto** varios meses después y con **autorización del cirujano**; fusiones multinivel se prolongan (a veces requiere TC para confirmar fusión).
- **Rol del fisio:** control motor de flexores profundos, movilidad torácica y escapular, reacondicionamiento, ergonomía, educación. Vigilar banderas (déficit neurológico nuevo, disfagia persistente, signos de no-unión) → avisar al cirujano.

---

### Región DORSAL / TORÁCICA
### 7. Dorsalgia mecánica y disfunción costovertebral

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Dolor torácico de patrón mecánico (modula con movimiento, postura y respiración profunda), reproducible a la palpación de articulaciones costovertebrales/costotransversas o segmentos torácicos.
>
> **⛔ Contraindicaciones / cuándo derivar:** **Primero descartar dolor visceral referido y fractura (§1.5):** cardíaco, aórtico, pulmonar/pleural, gastrointestinal, herpes zóster, fractura por compresión osteoporótica → derivar/urgencia según el caso. No manipular sin descartar osteoporosis/fractura/causa visceral.
>
> **⚠️ Precauciones:** Cribado de seguridad antes de movilización/manipulación torácica (§1, §11). Combinar **terapia manual torácica + ejercicio activo** (la manual sola no supera al placebo). No apoyarse solo en terapia manual pasiva ni en reposo prolongado. Avanzar por tolerancia e ↓ irritabilidad. `seguridadClinica`.

Dolor torácico de patrón mecánico (modula con movimiento, postura, respiración profunda), reproducible a la palpación de articulaciones costovertebrales/costotransversas o segmentos torácicos. **Primero descartar dolor visceral referido y fractura (§1.5).**
- **Evidencia (baja certeza):** datos específicos de dorsalgia son escasos. Lo mejor soportado es la **combinación de terapia manual torácica + ejercicio activo a corto plazo** (la terapia manual **sola** no supera claramente al placebo; **añadida al ejercicio** sí mejora sobre ejercicio solo). La terapia manual torácica también ayuda a corto plazo en dolor de cuello y hombro (síndrome subacromial) como coadyuvante.
- **Qué SÍ:** movilización/manipulación torácica (con cribado), **ejercicio de movilidad torácica** (extensión, rotación), **fortalecimiento de extensores y estabilizadores escapulares**, reeducación respiratoria/costal, educación postural y de actividad.
- **Qué NO:** apoyarse solo en terapia manual pasiva; reposo prolongado; manipular sin descartar osteoporosis/fractura/visceral.
- **Fases/criterios:** (1) control del dolor + movilidad indolora → (2) control motor y carga progresiva de extensores/escápula → (3) fuerza y gesto funcional/laboral. **Avance** por tolerancia y ↓ irritabilidad; **alta** con dolor mínimo, movilidad y fuerza funcionales, autogestión.

### 8. Hipercifosis postural

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Aumento de la cifosis torácica (postural en jóvenes; en adultos mayores, hipercifosis senil por debilidad de extensores ± fracturas vertebrales). Base del tratamiento: fortalecimiento de extensores + entrenamiento postural (evidencia SHEAF, 6 meses).
>
> **⛔ Contraindicaciones / cuándo derivar:** Distinguir **postural reductible** de **estructural** (Scheuermann, fracturas, degenerativa) — no suponer que siempre es reductible sin examinar. Descartar osteoporosis/fractura (§1.5) y malignidad si hay banderas.
>
> **⚠️ Precauciones:** No cargar en flexión agresiva si hay sospecha de osteoporosis/fractura. En adulto mayor, integrar prevención de caídas. La cifosis recidiva si se abandona el ejercicio (sostener la autogestión). Respetar seguridad de agentes físicos (§11).

Aumento de la cifosis torácica (postural en jóvenes; en adultos mayores, hipercifosis senil asociada a debilidad de extensores ± fracturas vertebrales). Distinguir **postural reductible** de **estructural** (Scheuermann, fracturas, degenerativa).
- **Evidencia:** **ensayo SHEAF (Katzman et al. 2017, Osteoporos Int):** programa de **6 meses de fortalecimiento espinal + entrenamiento postural** redujo medidas radiográficas y clínicas de cifosis en adultos mayores. Programas más cortos (3 meses) mejoran la medida clínica pero no siempre la radiográfica. Revisión sistemática: **ejercicio de extensores espinales (y yoga) puede reducir la cifosis**; evidencia aún limitada, datos de caídas preliminares.
- **Qué SÍ:** **fortalecimiento de extensores torácicos**, entrenamiento postural, movilidad torácica en extensión, estiramiento de pectorales/flexores, propiocepción postural; en adulto mayor, integrar prevención de caídas.
- **Qué NO:** suponer que es siempre reductible sin examinar; cargar en flexión agresiva si hay sospecha de osteoporosis/fractura (§1.5).
- **Criterios de avance/alta:** ↑ fuerza de extensores, ↑ conciencia y control postural, ↓ cifosis clínica, autogestión mantenida (la cifosis recidiva si se abandona el ejercicio).

### 9. Escoliosis

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Desviación lateral de la columna confirmada por radiografía (ángulo de Cobb). El fisio trabaja en **equipo con el ortopedista** (SOSORT): cribado/derivación, ejercicios específicos (PSSE), apoyo durante el corsé, educación y adherencia. Ver EIA (§9.1) y adulto (§9.2).
>
> **⛔ Contraindicaciones / cuándo derivar:** El fisio **no sustituye** la vigilancia ortopédica. Derivar a valoración quirúrgica según umbrales de Cobb/madurez (§9.1) o ante déficit neurológico progresivo/claudicación. Cribado con escoliómetro ≥7° (§2.5) → derivar.
>
> **⚠️ Precauciones:** Mantener la vigilancia radiográfica de progresión (Cobb, Risser). No prometer "corrección" en curvas estructurales rígidas; no usar ejercicios genéricos simétricos como si fueran PSSE. Respetar seguridad de agentes físicos (§11).

> **Diagnóstico y seguimiento por radiografía (ángulo de Cobb) y madurez esquelética (Risser).** El fisio **no sustituye** la vigilancia ortopédica; trabaja en equipo. Sociedad de referencia: **SOSORT** (*Society on Scoliosis Orthopaedic and Rehabilitation Treatment*).

#### 9.1 Escoliosis idiopática del adolescente (EIA)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Escoliosis idiopática en el adolescente **en crecimiento**. Conducta por Cobb y madurez (SOSORT 2016 [verificar cortes]): <15–20° observación ± PSSE; ~20–40° (Risser 0–3, con progresión/riesgo) corsé + PSSE. Ejercicios específicos (PSSE): Schroth, SEAS.
>
> **⛔ Contraindicaciones / cuándo derivar:** Derivar a cirugía (valoración) con Cobb >40–45° en crecimiento o curva progresiva; ~45–60° corsé muy rígido/yeso para intentar evitar cirugía. El fisio no sustituye la vigilancia ortopédica.
>
> **⚠️ Precauciones:** Mantener la vigilancia radiográfica de progresión; el alta del corsé la marca el ortopedista (por madurez: Risser/menarquia + estabilidad de la curva). No prometer corrección en curvas rígidas; no usar ejercicios genéricos simétricos como PSSE. Trabajar con el ortesista durante el corsé; cuidar adherencia y soporte psicosocial (imagen corporal).
**Umbrales de manejo (SOSORT 2016, Negrini et al.; marco orientativo por Cobb y madurez) [verificar cortes exactos]:**
| Cobb (de pie) | Conducta general |
|---|---|
| **< 15-20°** | Observación ± **ejercicios específicos (PSSE)**; vigilancia de progresión |
| **~20-40°** (Risser 0-3, en crecimiento, con progresión/riesgo) | **Corsé** (p. ej. Chêneau) **+ PSSE** |
| **~45-60°** | Corsé muy rígido/yeso para intentar evitar cirugía |
| **> 40-45°** (en crecimiento) / progresivo | **Derivar a cirugía** (valoración) |

- **Ejercicios específicos de fisioterapia para escoliosis (PSSE):** métodos **Schroth** y **SEAS** (Scientific Exercise Approach to Scoliosis), entre otros. Buscan **autocorrección 3D activa, elongación axial, estabilización en la postura corregida y reeducación respiratoria**, integrados en las AVD.
  - **Evidencia:** **Schroth añadido al cuidado estándar** mejora el ángulo de Cobb frente a cuidado estándar solo (Schroth PSSE, PLOS ONE 2016); **Schroth durante el corsé** fue superior a corsé solo en Cobb, rotación del tronco y calidad de vida (estudio preliminar). Series con **Chêneau + SEAS** reportan efectividad ~83% [verificar]. La calidad global aún es limitada/heterogénea.
  - **Filosofía SOSORT:** prioriza **resultados centrados en el paciente** (calidad de vida, función, estética) además del Cobb; la Scoliosis Research Society centra el Cobb como desenlace primario.
- **Rol del fisio:** cribado y derivación (escoliómetro ≥7°, §2.5), **PSSE**, trabajo conjunto con el ortesista durante el corsé, educación, adherencia, soporte psicosocial (imagen corporal).
- **Qué NO:** prometer "corrección" en curvas estructurales rígidas; usar ejercicios genéricos simétricos como si fueran específicos; descuidar la vigilancia radiográfica de progresión.
- **Criterios de avance/alta:** por madurez esquelética (Risser, menarquia) y estabilidad de la curva en radiografías seriadas; el alta del componente de corsé la marca el ortopedista.

#### 9.2 Escoliosis del adulto (idiopática evolucionada y **degenerativa "de novo"**)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Escoliosis del adulto (idiopática evolucionada o **degenerativa "de novo"**). El objetivo es **controlar dolor y discapacidad y preservar función**, no frenar una curva en crecimiento; el balance sagital suele correlacionar más con los síntomas que la curva coronal. Programa individualizado.
>
> **⛔ Contraindicaciones / cuándo derivar:** No esperar corrección estructural. Derivar a cirugía si dolor/discapacidad refractarios, déficit neurológico progresivo o desbalance sagital marcado. No ignorar banderas rojas (claudicación neurógena, déficit progresivo).
>
> **⚠️ Precauciones:** Con desbalance sagital, fortalecimiento de extensores con énfasis en **resistencia** + reeducación de la marcha; PSSE (Schroth/SEAS) como complemento. Corsé solo en casos dolorosos seleccionados (adherencia baja). Avanzar/dar de alta por **mejoría funcional y de síntomas**, no por el ángulo. Respetar seguridad de agentes físicos (§11).
El objetivo cambia: **no es frenar una curva en crecimiento sino controlar dolor y discapacidad y preservar función**; el **balance sagital** suele correlacionar más con los síntomas que la curva coronal.
- **Evidencia:** limitada, estudios pequeños/heterogéneos; éxito del tratamiento conservador modesto (cifra histórica ~27% [verificar]). Cohorte prospectiva: ejercicio/fisioterapia **↓ dolor y ↑ calidad de vida/función** en escoliosis degenerativa del adulto.
- **Qué SÍ:** programa **individualizado**; cuando hay **desbalance sagital**, **fortalecimiento de extensores con énfasis en resistencia** y reeducación de la marcha; PSSE (Schroth/SEAS) como complemento; manejo del dolor, acondicionamiento general, educación. Corsé en casos dolorosos seleccionados (adherencia suele ser baja).
- **Qué NO:** esperar corrección estructural; ignorar banderas rojas (claudicación neurógena, déficit progresivo → derivar).
- **Criterios de avance/alta:** por **mejoría funcional y de síntomas** (no por el ángulo). Derivar a cirugía si dolor/discapacidad refractarios, déficit neurológico progresivo o desbalance sagital marcado.

### 10. Radiculopatía cervical (ubicada aquí por completitud; es cuadro CERVICAL)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Compresión/irritación de raíz cervical (hernia discal, espondilosis/estenosis foraminal): dolor radicular ± signos sensitivos/motores/reflejos en el dermatoma/miotoma. Historia natural generalmente favorable con manejo conservador multimodal. Evaluar con el clúster de Wainner (§2.1).
>
> **⛔ Contraindicaciones / cuándo derivar:** **SIEMPRE cribar mielopatía (§1.1)** — puede coexistir; NO traccionar/manipular sin descartar mielopatía y banderas vasculares. Derivar/cirugía ante déficit neurológico progresivo, signos de mielopatía o dolor intratable pese a ~6–12 sem de conservador adecuado; urgente si marcha nueva alterada, disfunción esfinteriana o progresión rápida.
>
> **⚠️ Precauciones:** Progresar por criterios monitoreando **centralización vs. periferización** e irritabilidad. Fase irritable: posturas/ejercicios que **centralizan**, "sliders" suaves, tracción suave si alivia; evitar "tensioners" agresivos y maniobras que **periferizan**; NO reposo/collarín. Cribado de seguridad antes de manual/tracción (§1, §11). `seguridadClinica`.

Compresión/irritación de raíz cervical (hernia discal, espondilosis/estenosis foraminal). Dolor radicular + posibles signos sensitivos/motores/reflejos en el dermatoma/miotoma.
- **Evaluación:** clúster de Wainner (§2.1); **siempre cribar mielopatía (§1.1)** — radiculopatía y mielopatía pueden coexistir.
- **Historia natural:** generalmente **favorable** con manejo conservador (mejoría espontánea frecuente); la cifra de "~90% asintomáticos/leves a largo plazo" proviene de cohortes antiguas y fuentes secundarias → **[verificar], tratar con cautela**.
- **Qué SÍ (Neck Pain CPG + revisiones):** **abordaje multimodal** — **ejercicio** (movilidad, fortalecimiento, estabilización), **terapia manual** cervical y torácica (mejor combinada con ejercicio), **neurodinámica/deslizamientos neurales** (soporte de confianza moderada), **tracción cervical** (evidencia **mixta**: un metaanálisis halló que **añadir tracción mecánica al ejercicio** ↓ dolor y discapacidad, sobre todo a largo plazo; otras revisiones piden más evidencia). Educación y analgesia. Monitorear **irritabilidad** y ajustar.
- **Qué NO:** traccionar/manipular sin descartar mielopatía y banderas vasculares; forzar maniobras que **periferizan** el síntoma; reposo/collarín.
- **Enfoque por fases/criterios:**
  - **Fase 1 (irritabilidad alta):** metas = ↓ dolor radicular, posiciones de descarga, **centralizar** el síntoma. SÍ: ejercicios/posturas que centralizan, deslizamientos neurales suaves ("sliders"), tracción suave si alivia, terapia manual torácica, educación. NO: tensión neural agresiva ("tensioners"), ejercicios que periferizan. **Avance:** síntoma centralizado y estable, ↓ irritabilidad.
  - **Fase 2 (control y carga):** fortalecimiento cérvico-escápulo-torácico, control motor (flexores profundos), progresión de neurodinámica, movilidad. **Avance:** fuerza/control funcional, tolerancia creciente.
  - **Fase 3 (función/retorno):** fuerza con carga, gesto laboral/deportivo, ergonomía. **Alta:** dolor mínimo, sin déficit progresivo, función restaurada, autogestión.
- **Cuándo derivar / cirugía:** **déficit neurológico progresivo** (debilidad que empeora), **signos de mielopatía**, **dolor intratable pese a ~6-12 semanas** de tratamiento conservador adecuado; urgente si marcha nueva alterada, disfunción esfinteriana o progresión rápida (AAPMR; políticas de pagadores exigen ~6 semanas de conservador) [verificar contra NASS/AAOS].

---

### 11. Seguridad de agentes físicos y precaución con MANIPULACIÓN/TRACCIÓN CERVICAL

#### 11.1 Manipulación y tracción cervical — precauciones (ligar a `seguridadClinica`)
**Antes de cualquier terapia manual de alta velocidad o tracción cervical, cribar OBLIGATORIAMENTE las banderas rojas de §1:** **mielopatía (§1.1)** y **patología vascular / disección (§1.2)** son **contraindicación** de manipulación (evitar también tracción y extensión forzada → urgencia médica); **fractura/inestabilidad (§1.3)** (trauma reciente, AR con subluxación C1-C2, osteoporosis severa, EA, Down) y **cáncer/infección (§1.4)** → **no manipular**, derivar antes de tratar. El marco **IFOMPT 2020 ya no recomienda** pruebas pre-manipulativas posicionales: el cribado es por historia + riesgo + examen neurológico.

**Sobre el riesgo de la manipulación cervical (manipulación de alta velocidad, HVLA):**
- Los **eventos adversos benignos** (dolor transitorio, rigidez) son **frecuentes**; los **graves (ACV por disección) son raros** (revisión de alcance 2017).
- La **causalidad** manipulación→ACV **sigue en debate**; estudios poblacionales (p. ej. cohorte Medicare, Cassidy/Kosloff) sugieren **riesgo absoluto muy bajo** y asociación posiblemente **circunstancial** (pacientes con una disección en curso consultan por el dolor que esta ya produjo). Cifra histórica "~1/20,000" es antigua y no verificada [verificar]. **Conclusión práctica:** ante signos de disección, **no manipular** y derivar; preferir técnicas de menor riesgo (movilización de baja velocidad, ejercicio) cuando el beneficio de HVLA no es claro; consentimiento informado.

#### 11.2 Agentes físicos — contraindicaciones y precauciones (inventario de la clínica)
Los agentes son **coadyuvantes**. Respetar siempre `seguridadClinica` (la alerta de metal/implantes ya existe en la app). Reglas clave aplicables a columna cervical/dorsal:
- **Material quirúrgico / osteosíntesis / implantes metálicos / prótesis:** **NO** radiofrecuencia/diatermia, **NO Tecar térmica (resistiva/capacitiva en modo térmico)**, **NO ultrasonido térmico** sobre el material. (La energía se concentra en el metal → quemadura/daño.) Usar modos atérmicos lejos del material si procede.
- **Marcapaso / desfibrilador (DAI):** **NO electroterapia (TENS/EEM/corrientes)**, **NO Tecar/radiofrecuencia/diatermia** sobre tórax/cuello ni cerca del dispositivo. Contraindicación crítica cervical/dorsal por la cercanía torácica.
- **Embarazo:** evitar agentes sobre columna lumbar/abdomen/pelvis y en general modalidades no probadas; cautela con Tecar/RF, ultrasonido térmico, ondas de choque, electroterapia sobre tronco.
- **Cáncer activo / tumor en la zona:** no aplicar agentes que estimulen circulación/metabolismo sobre la zona tumoral (Tecar, US, láser, ondas de choque) salvo indicación específica; precaución general.
- **Anticoagulación / trastorno de coagulación:** cautela con técnicas que puedan generar hematoma (punción seca, ondas de choque, masaje profundo).
- **Zona cervical anterior:** evitar presión/electroestimulación sobre seno carotídeo, laringe, ganglios; cuidado con electrodos en cuello anterior.
- **Ondas de choque:** no sobre tejido agudo/desgarro agudo, no sobre pulmón (tórax), no en coagulopatía/embarazo/tumor.
- **MEP / punción seca:** requieren consentimiento; precaución en anticoagulados, zonas con implante, embarazo.
- **Radiculopatía/dolor neuropático:** priorizar ejercicio/neurodinámica; agentes solo para control sintomático puntual.

> **Flujo clínico recomendado:** al abrir el expediente, revisar la caja de **seguridad clínica** (`_soapSeguridadHTML` / `seguridadClinica`). Si hay implante/metal, marcapaso, anticoagulación, cáncer o embarazo, **configurar los agentes físicos en consecuencia** y dejarlo registrado. Si el dato clínico de riesgo vive en texto libre (p. ej. un tumor en antecedentes), **capturarlo en `seguridadClinica`** para que la alerta salte.

---

### Fuentes (guía / autor / año + enlace)

**Cervical — guías y clasificación**
- Blanpied PR, et al. **Neck Pain: Revision 2017. Clinical Practice Guidelines (JOSPT).** 2017. https://www.jospt.org/doi/10.2519/jospt.2017.0302 · PDF Orthopaedic Section: https://www.orthopt.org/uploads/content_files/files/Neck%20Pain%20CPG%20-%20Revision%202017.pdf
- Rushton A, et al. **International IFOMPT Cervical Framework** (consenso 2020; publicado JOSPT 2022). https://www.jospt.org/doi/10.2519/jospt.2022.11147 · Documento IFOMPT (2020, add. 2023): https://www.ifompt.org/wp-content/uploads/2026/09/IFOMPT-cervical-framework-final-2020-Add-2023.pdf · Resumen Physiopedia: https://www.physio-pedia.com/International_Framework_for_Examination_of_the_Cervical_Region

**Latigazo / WAD**
- Spitzer WO, et al. **Quebec Task Force on Whiplash-Associated Disorders** (clasificación 0-IV). 1995. Resumen: https://chiro.org/Whiplash/FULL/Quebec_Task_Force/definition.htm
- Ritchie C, Sterling M, et al. **Derivation of a clinical prediction rule (WhipPredict).** *Pain* 2013. https://recover.centre.uq.edu.au/files/81/Derivation%20of%20a%20CPR_Ritchie%20et%20al%202013.pdf
- Sterling M. **Recovery Pathways and Prognosis After Whiplash Injury.** JOSPT 2016. https://www.jospt.org/doi/10.2519/jospt.2016.6918
- **TRACsa / Guías australianas de whiplash (SIRA).** https://www.ipts.org.il/_Uploads/dbsAttachedFiles/whiplash.pdf · https://mywhiplash.com.au/content/managing-whiplash-your-patients · Physiopedia WAD: https://www.physio-pedia.com/Whiplash_Associated_Disorders

**Radiculopatía cervical**
- Wainner RS, et al. **Clúster para radiculopatía cervical** (2003). Resumen Physiotutors: https://www.physiotutors.com/wiki/cluster-of-wainner/ · Spurling: https://www.physiotutors.com/wiki/spurlings-test-cervical-radicular-syndrome/
- Romeo A, et al. **Traction added to PT for cervical radiculopathy: meta-analysis.** https://www.researchgate.net/publication/322282018
- Australian Physiotherapy Association. **Cervical radiculopathy** (manejo/derivación). https://australian.physio/inmotion/cervical-radiculopathy
- AAPM&R. **Cervical Radiculopathy** (indicaciones de cirugía). https://now.aapmr.org/cervical-radiculopathy/

**Cefalea cervicogénica / flexión-rotación**
- Hall T, Robinson K. **Diagnostic validity of the cervical flexion-rotation test in C1/2 CGH.** *Man Ther* 2007. https://www.sciencedirect.com/science/article/abs/pii/S1356689X06001111
- **Perspective on the CFRT in PT management of CGH** (2023, PMC). https://pmc.ncbi.nlm.nih.gov/articles/PMC9730562/

**Flexores profundos / control motor**
- Jull G, Falla D, O'Leary S, et al. **Craniocervical Flexion Test** y entrenamiento de flexores profundos. Revisión sistemática DCF (BMC Musculoskelet Disord 2018): https://link.springer.com/article/10.1186/s12891-018-2324-z
- Gross A, et al. **Exercises for mechanical neck disorders (Cochrane, CD004250).** 2015. https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD004250.pub5/full · Dosis (JOSPT 2020): https://www.jospt.org/doi/10.2519/jospt.2020.9155

**Mielopatía cervical**
- **Degenerative Cervical Myelopathy: Recognition and Management.** AAFP 2020. https://www.aafp.org/afp/2020/1215/p740
- Jiang Z, Davies B, et al. **Value of clinical signs in DCM: systematic review/meta-analysis** (AO Spine RECODE-DCM) 2024. https://journals.sagepub.com/doi/10.1177/21925682231209869

**Trauma / reglas de decisión**
- Stiell IG, et al. **Canadian C-Spine Rule**; Hoffman JR, et al. **NEXUS.** Metaanálisis comparativo: https://pmc.ncbi.nlm.nih.gov/articles/PMC10568954/ · Comparación (Ann Emerg Med): https://www.annemergmed.com/article/S0196-0644(03)01361-1/fulltext

**Post-quirúrgico cervical (ACDF) — educación al paciente [verificar]**
- Complete Orthopedics: https://www.cortho.org/spine/acdf-recovery/ · Neurosurgeons of NJ: https://www.neurosurgeonsofnewjersey.com/blog/acdf-physical-therapy/

**Torácica / dorsalgia**
- **Thoracic Manual Therapy With or Without Exercise** (revisión sistemática de ECA) 2025. https://pmc.ncbi.nlm.nih.gov/articles/PMC12523727/ · Physiopedia (cérvico-torácica): https://www.physio-pedia.com/Manual_Techniques_for_the_Cervicothoracic_Spine

**Hipercifosis**
- Katzman WB, et al. **SHEAF RCT: spine-strengthening + posture training** (Osteoporos Int 2017). https://link.springer.com/article/10.1007/s00198-017-4109-x

**Escoliosis**
- Negrini S, et al. **2016 SOSORT guidelines** (y 2011). https://d-nb.info/1154649695/34 · https://link.springer.com/article/10.1186/1748-7161-7-3
- **Schroth PSSE añadido al cuidado estándar** (PLOS ONE 2016): https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0168746 · Schroth + corsé (RCT): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6615154/
- **Escoliosis degenerativa del adulto — cohorte prospectiva:** https://pmc.ncbi.nlm.nih.gov/articles/PMC11079735/ · Rehabilitación (IntechOpen): https://www.intechopen.com/chapters/63594
- **Cribado (escoliómetro/Adams):** CHOP https://www.chop.edu/news/screening-scoliosis · Punto de corte escoliómetro (PubMed 9306527): https://pubmed.ncbi.nlm.nih.gov/9306527/

**Fractura vertebral osteoporótica (torácica)**
- **NOGG — Management of symptomatic osteoporotic vertebral fractures (Section 8).** https://www.nogg.org.uk/full-guideline/section-8-management-symptomatic-osteoporotic-vertebral-fractures · Physiopedia: https://www.physio-pedia.com/Osteoporotic_Vertebral_Fractures

**Seguridad de la manipulación cervical**
- Cassidy JD / Kosloff T, et al. **Riesgo de ACV tras manipulación cervical (cohorte).** https://www.sciencedirect.com/science/article/pii/S016147541400267X
- **Risks of manual treatment of the spine: scoping review** (2017). https://link.springer.com/article/10.1186/s12998-017-0168-5

---

### Incertidumbres [verificar]

- **Latigazo — guía vigente:** la actualización australiana (SIRA 4ª ed., ~2023) aparecía en **borrador**; confirmar edición final y recomendaciones graduadas en el sitio de SIRA/TRACsa antes de citarla como definitiva.
- **Neck Pain CPG:** el de 2017 (Blanpied) sigue siendo el de referencia; confirmar si existe una revisión posterior y los **grados de evidencia (A/B/C)** por subgrupo en el documento completo.
- **SOSORT:** los cortes de Cobb para corsé/cirugía/PSSE provienen del marco 2016 (y 2011); verificar si hay **actualización 2024-2025** y los umbrales exactos (varían con Risser/progresión).
- **Cifras de precisión diagnóstica** (Spurling, distracción, ULTT, CFRT, Hoffmann/Babinski, escoliómetro, CCR/NEXUS): rangos **muy variables entre fuentes**; contrastar con el estudio primario antes de usarlas en una decisión.
- **WhipPredict:** cortes de NDI (≤32 / ≥40), edad (35) e hiperexcitación (>6 PDS) y proporciones de recuperación (~50/25/25) tomados de fuentes secundarias y del estudio de derivación 2013 → verificar validación externa en el *Pain* original.
- **Radiculopatía cervical — historia natural:** la cifra "~90% recuperados" se apoya en cohortes antiguas/fuentes secundarias; tratar como orientativa.
- **Escoliosis del adulto:** "éxito conservador ~27%" y la efectividad de PSSE son de evidencia limitada/heterogénea.
- **ACDF:** tiempos y restricciones provienen de educación al paciente de cirujanos, **no de guía formal**; el protocolo real lo fija el cirujano.
- **Riesgo de ACV por manipulación cervical:** causalidad no resuelta; "~1/20,000" es cifra histórica no verificada.
- **IFOMPT — % de mareo en disección** y detalles de los signos "5D/3N": tomados de resúmenes secundarios; verificar contra el documento IFOMPT 2020.

> **Nota final de uso clínico:** este documento es el equivalente cervical/dorsal de la biblioteca de protocolos de la clínica. Sirve como **fundamento y checklist de razonamiento** (clasificar → cribar banderas rojas → tratar por criterios → vigilar seguridad de agentes y manipulación). **No** genera prescripción automática; el fisio individualiza y documenta, ligando siempre con `seguridadClinica`.

---
## 💪 HOMBRO — manguito rotador (conservador y reparación quirúrgica)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión (Rev02), 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos con dolor de hombro relacionado con el manguito rotador tratado de forma conservadora (tendinopatía / síndrome de pinzamiento / desgarro no quirúrgico) y a adultos con manguito reparado quirúrgicamente. Son DOS problemas distintos con límites de ROM y carga que NO se comparten: la tendinopatía no operada NO es una reparación. Definir primero la ruta, porque cambia el plan por completo. En lo operado prevalece la orden del cirujano sobre el cabestrillo, los límites de rotación externa e interna y de elevación, el momento de iniciar el movimiento activo y la fuerza activa, y las restricciones por subescapular, tenodesis del bíceps y tamaño / calidad de la reparación; las ventanas de este documento son orientativas, no autorizaciones por fecha. La evidencia de ejercicio como primera línea (guía JOSPT 2025) corresponde al manguito NO operado; no se extrapola al reparado, cuyo plan lo gobierna la orden del cirujano. Las dosis son propuestas orientativas del laboratorio (etiqueta B), no un paquete validado en ensayos. SLAP / labrum, inestabilidad glenohumeral, artroplastia (prótesis parcial, total o invertida) y desgarros irreparables / artropatía del manguito requieren ruta individual y NO están cubiertos aquí. Confirmar el procedimiento real (tendones reparados, tamaño del desgarro, calidad tisular, subescapular y bíceps asociados) antes de elegir la ruta.

### Primero — definir la ruta y qué proteger

Registrar lado dominante, ocupación y gesto deportivo/laboral, tiempo de evolución, dolor nocturno, arco doloroso y fuerza de rotadores. La decisión inicial determina todo el plan.

| Ruta | Cómo se reconoce y qué gobierna el plan |
|---|---|
| Conservador (sin cirugía) | Dolor al subir el brazo (arco doloroso), con frecuencia dolor nocturno al acostarse sobre el hombro. Se trata con carga progresiva del manguito y control de la escápula, evitando al inicio las posiciones que pinzan. No hay restricción de reparación; el plan avanza por tolerancia y criterios, no por calendario. |
| Manguito reparado (post-operado) | Se suturó el tendón al hueso. Hay que proteger la reparación: cabestrillo el tiempo indicado, primero movimiento pasivo, nada de contracción activa contra resistencia del tejido reparado hasta autorización. El plan avanza por fases que gobierna el cirujano, no por el dolor. |

**Diferencial de seguridad entre rutas (no mezclar):** en el conservador, el dolor tolerable dentro del semáforo guía la progresión. En el reparado, el dolor NO es la guía: aunque no duela, activar o estirar el tejido reparado antes de tiempo tira de la sutura. No usar el semáforo del conservador para probar un movimiento restringido en el operado. La tendinopatía no operada y el manguito reparado no comparten límites ni dosis.

### Reparación quirúrgica — qué se reparó (condiciona la ruta B)

Lo registra el cirujano en su informe; de ello dependen los límites exactos de ROM y el calendario. No inferir permisos del dolor bajo ni de la semana.

| Hallazgo del informe | Consideración clínica (confirmar con el cirujano) |
|---|---|
| Tamaño del desgarro (pequeño / mediano / grande / masivo) | A mayor tamaño, protección más prolongada y progresión más lenta; el riesgo de re-rotura con movilización temprana aumenta en desgarros grandes/masivos y con infiltración grasa. Las ventanas de la ruta B se alargan en estos casos según el cirujano. |
| Calidad tisular / infiltración grasa (Goutallier) | Tejido de mala calidad = cicatrización más frágil; mayor cautela con el movimiento activo y la carga tempranos. |
| Subescapular reparado (manguito anterior) | Limitar la rotación externa pasiva temprana (estira la reparación anterior) y la rotación interna resistida/activa durante las primeras semanas; la mano a la espalda se difiere. El límite exacto de rotación externa y el tiempo los fija el cirujano. |
| Bíceps asociado (tenodesis / tenotomía de la porción larga) | Con tenodesis, restringir la flexión y la supinación de codo activas/resistidas y el brazo de palanca largo las primeras semanas (en algunos protocolos ~6 semanas y la carga pesada aún más tiempo, a modo de ejemplo; el tiempo exacto lo fija el cirujano). No cargar el bíceps aunque el hombro lo tolere. Con tenotomía suele ser menos restrictivo; confirmar. |
| Fijación y tensión de la reparación | Pueden modificar los límites de ROM permitidos (elevación, rotaciones); usar los del informe, no un protocolo genérico. |

**Según la orden del cirujano (no de este documento):** el tiempo de cabestrillo, los límites de rotación externa e interna y de elevación (pasiva primero, luego activa), el momento de iniciar el movimiento activo y la fuerza activa/resistida del tendón reparado, y las restricciones por subescapular, tenodesis del bíceps y tamaño/calidad de la reparación se toman SIEMPRE del informe y la orden del cirujano. Las ventanas de la ruta B son orientativas; no autorizan por fecha. Si falta alguno de estos límites, no iniciar/progresar esa actividad y contactar al cirujano.

**Regla de cirugías concomitantes:** cuando coexisten varios procedimientos (p. ej. manguito + subescapular + tenodesis), aplicar el protocolo MÁS restrictivo de todos y coordinarlo con el cirujano antes de progresar.

### Semáforo del dolor y respuesta a 24 h

Propuesta clínica (etiqueta B) para la ruta CONSERVADORA, pendiente de aprobación; misma lógica que el monitoreo de carga del tendón —una molestia leve que cede se tolera sin indicar daño—, sin generalizarla a toda lesión. Diferencia molestia tolerable de complicación. No promete evolución lineal del dolor. Conserva los cortes del documento original del fisioterapeuta. En la ruta REPARADA el dolor NO mide la seguridad de la sutura: prevalecen las restricciones de la fase y la orden del cirujano. Las banderas rojas prevalecen sobre cualquier nivel de EVA.

| Nivel | Decisión (ruta conservadora) |
|---|---|
| VERDE 0–3/10 | Molestia leve tolerable que no crece durante el ejercicio y cede en 24 h, con técnica y función conservadas, sin dolor nocturno nuevo ni pérdida de fuerza al día siguiente. Mantener o progresar una variable si cumple criterios. |
| AMARILLO >3–5/10 | Molestia que persiste tras la sesión, dolor creciente durante el ejercicio, función peor o reacción a 24 h: no subir carga ni rango; reducir volumen, rango o resistencia y revisar técnica y respuesta. Reevaluar antes de progresar. |
| ROJO >5/10 | Dolor alto, dolor nocturno que empeora semana a semana o pérdida de fuerza: suspender la actividad provocadora y reevaluar. Dolor súbito, incapacidad de elevar el brazo o caída del brazo al bajarlo exigen valoración aunque el EVA sea bajo. |

Un 4/10 no es permiso automático para subir carga, ni un dolor aislado de 5–6/10 una emergencia médica: decide la tendencia (¿crece?, ¿reacción a 24 h?) y, por encima del número, las banderas rojas. Si el umbral entra en conflicto con una fase, usar criterio cualitativo.

### Conservador (Ruta A) — mapa de fases

Las semanas son orientativas; se avanza por criterios y tolerancia, no por calendario.

| Mesociclo | Semanas | Objetivo |
|---|---|---|
| M1 | sem 1–3 | Analgesia y activación del manguito sin pinzamiento. |
| M2 | sem 4–8 | Fuerza de rotadores y escápula en rango medio. |
| M3 | sem 9–14 | Fuerza por encima del hombro. |
| M4 | sem 15–18 | Potencia y función específica. |
| M5 | sem 19+ | Readaptación al gesto deportivo o laboral. |

### RUTA A · SEM 1–3 (M1) — Analgesia y activación sin pinzamiento

**Apoyo / muletas:** Brazo de uso normal para actividades indoloras. Evitar dormir sobre el hombro y subir el brazo con dolor.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Manguito — activación**
>
> - **Isométricos de rotadores** — Rotación externa e interna contra la pared o con liga ligera, en rango neutro (codo al costado), intensidad submáxima sin dolor.
>     - Series × sostén: 4–5 × 20–45 s
>     - Intensidad: submáxima, indolora
>     - Frecuencia: diaria según tolerancia
> - **Elevación indolora por debajo del arco doloroso** — Movimiento activo libre en el rango que no pinza; no forzar hacia el arco doloroso.
>     - Series × repeticiones: 2 × 10
>
> **Control escapular**
>
> - **Retracción escapular** — Juntar los omóplatos sentado o de pie, sin encoger el trapecio superior; sostener y soltar.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 3–5 s
> - **Activación de serrato** — Empujar la pared (protracción con el codo extendido) o "punch" supino, sin dolor.
>     - Series × repeticiones: 2–3 × 10
> - **Trapecio inferior** — Activación en prono o con liga baja, deprimiendo y retrayendo el omóplato; rango corto indoloro.
>     - Series × repeticiones: 2 × 10
>
> **Movilidad y complemento**
>
> - **Péndulos de Codman** — Dejar colgar el brazo y mecerlo con relajación, círculos pequeños, sin contracción del manguito.
>     - Duración: 1–2 min
> - **Movilidad de codo, muñeca y cuello** — Mantener movilidad distal y cervical mientras el hombro se protege. Dosificación individualizada.
> - **Agentes para analgesia** — Según matriz; adyuvantes para facilitar el ejercicio, no sustituyen la carga. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No subir el brazo por encima de la cabeza con dolor (arco de pinzamiento), no cargar peso con el brazo elevado, no "empty can" (lata vacía) resistido ni rotación forzada dolorosa, no dormir sobre el hombro.

- **Criterios para avanzar:** Dolor en descenso y tolerancia a los isométricos sin reacción a 24 h, control escapular básico y buena activación del manguito en rango neutro.

### RUTA A · SEM 4–8 (M2) — Fuerza de rotadores y escápula en rango medio

**Apoyo / muletas:** Uso normal del brazo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Manguito y rotadores**
>
> - **Rotación externa con liga** — Codo al costado (toalla bajo la axila opcional), rango medio controlado, sin compensar con el tronco.
>     - Series × repeticiones: 2–3 × 10–15
>     - Tempo: 2–3 s por fase
> - **Rotación interna con liga** — Codo al costado, rango medio; en subescapular sintomático empezar suave.
>     - Series × repeticiones: 2–3 × 10–15
> - **"Full can" en rango medio** — Elevación en el plano de la escápula con pulgar arriba, por debajo del nivel que pinza; progresar rango según tolere.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Escápula y tirón**
>
> - **Remo** — Con liga o polea, retrayendo el omóplato, sin encoger el trapecio superior.
>     - Series × repeticiones: 2–3 × 10–12
> - **Serrato y trapecio inferior progresivos** — Progresar rango y resistencia según tolere.
>     - Series × repeticiones: 2–3 × 10–12
>
> **🚫 TODAVÍA NO**
>
> No press militar pesado, dominadas ni fondos. No rango alto cargado si pellizca. No gesto deportivo/lanzamiento.

- **Criterios para avanzar:** Fuerza de rotadores y escápula tolerada en rango medio sin dolor nocturno nuevo, buen control del omóplato y elevación indolora hasta ~90° en el plano escapular.

### RUTA A · SEM 9–14 (M3) — Fuerza por encima del hombro

**Apoyo / muletas:** Uso normal del brazo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza sobre la cabeza**
>
> - **Elevación cargada progresiva** — Ampliar el rango por encima del hombro con carga ligera y control, sin dolor de pinzamiento.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 5–7/10
> - **Press controlado** — En el rango tolerado, progresar carga antes que altura si pellizca al final.
>     - Series × repeticiones: 3 × 8–12
> - **Jalón (pull)** — Jalón al pecho o dominada asistida, control escapular.
>     - Series × repeticiones: 3 × 8–12
>
> **Progresión de carga**
>
> - **Escalones chicos de carga del manguito** — Subir resistencia de rotadores en pequeños incrementos; una variable a la vez.
>     - Series × repeticiones: 3 × 10–12
>
> **🚫 TODAVÍA NO**
>
> No lanzamientos ni gesto deportivo máximo todavía. No cargas máximas que comprometan la técnica o reproduzcan el dolor.

- **Criterios para avanzar:** Fuerza por encima de la cabeza tolerada sin dolor ni reacción a 24 h, rango completo funcional e indoloro y simetría de fuerza de rotadores en progreso.

### RUTA A · SEM 15–18 (M4) — Potencia y función específica

**Apoyo / muletas:** Uso normal del brazo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Potencia y cadena**
>
> - **Pliometría de brazo** — Lanzar y atrapar un balón contra la pared o con compañero, progresar de rango medio a amplio y de velocidad baja a alta.
>     - Series × repeticiones: 3 × 8–10
> - **Trabajo de cadena cinética** — Integrar piernas-core-brazo (lanzamientos con rotación de tronco, patrones diagonales).
>     - Series × repeticiones: 3 × 8–10
>
> **🚫 TODAVÍA NO**
>
> No competir ni ejecutar el gesto máximo antes de tolerar la pliometría con buen control. No progresar bajo fatiga que deteriore la técnica.

- **Criterios para avanzar:** Tolera pliometría y trabajo de cadena sin dolor ni reacción, con control escapular bajo velocidad y fatiga.

### RUTA A · SEM 19+ (M5) — Readaptación al gesto

**Apoyo / muletas:** Uso normal del brazo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Gesto específico**
>
> - **Drills del deporte o del trabajo** — Progresión de volumen, velocidad, complejidad y fatiga hacia el gesto real; retorno gradual. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No volver a la competencia o al gesto laboral máximo sin cumplir los criterios de retorno.

- **Criterios para avanzar:** Cumple los criterios de retorno (fuerza, ausencia de dolor, función) y tolera el gesto específico progresivo sin reacción.

### Reparación quirúrgica (Ruta B) — mapa de fases

Las ventanas son orientativas y las fija el cirujano; se alargan en desgarros grandes/masivos o tejido de mala calidad. Lo que NO se rompe en las primeras semanas: respetar el cabestrillo el tiempo indicado; primero el hombro se mueve pasivo (que lo muevan o con el otro brazo), sin que el paciente active el músculo reparado; nada de fuerza contra resistencia ni llevar la mano a la espalda hasta autorización.

| Ventana | Hito (lo que la persona logra) |
|---|---|
| SEM 0–6 | Cabestrillo + movimiento pasivo protegido. |
| SEM 6–12 | Movimiento activo-asistido → activo sin peso. |
| SEM 12–16 | Inicio de la fuerza (con autorización del cirujano). |
| MES 4–6 | Fuerza por encima de la cabeza. |
| MES 6+ | Retorno por criterios y autorización del cirujano. |

**Sobre la ventana de retorno:** el documento original mapeaba el retorno hacia los 4–6 meses; aquí se consigna como MES 6+ porque es una ventana ORIENTATIVA de reparación que depende del tamaño del desgarro, la calidad tisular, la demanda del deporte/gesto y la orden del cirujano, y con frecuencia se extiende más allá de 6 meses en desgarros grandes/masivos. No es una liberación por fecha: cumplir el plazo no autoriza por sí solo el retorno.

### RUTA B · SEM 0–6 — Proteger la reparación

**Apoyo / muletas:** Cabestrillo el tiempo que indique el cirujano. Los límites de ROM pasivo (elevación y, sobre todo, rotación externa si hubo subescapular) los fija el cirujano.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movimiento protegido**
>
> - **Péndulos de Codman** — Dejar colgar el brazo y mecerlo con relajación, sin activar el manguito. Dosificación individualizada.
> - **Movimiento pasivo en rango permitido** — Que el fisioterapeuta o el otro brazo muevan el hombro dentro del rango de elevación y rotación que autorizó el cirujano; sin que el paciente jale el músculo reparado. Dosificación individualizada.
>
> **Distal y agarre**
>
> - **Movilidad de codo, muñeca y mano** — Dentro de lo permitido; si hubo tenodesis del bíceps, sin flexión ni supinación de codo activas/resistidas.
>     - Series × repeticiones: 2–3 × 10
> - **Apretar la mano (pelota)** — Mantener fuerza de agarre sin tensar el hombro.
>     - Series × repeticiones: 2–3 × 10–15
>
> **🚫 TODAVÍA NO**
>
> No mover el hombro de forma activa (que el paciente jale el músculo reparado). No cargar peso ni apoyarse con ese brazo. No llevar la mano a la espalda ni rotación interna forzada (riesgo sobre el subescapular). No rotación externa pasiva ni elevación más allá del límite del cirujano (estira la reparación anterior). Clave: en estas semanas el tendón solo está sostenido por la costura; activar el músculo o estirar el tejido tira de la reparación.

- **Criterios para avanzar:** Herida estable, ROM pasivo en progreso dentro de lo permitido, dolor controlado y autorización del cirujano para iniciar movimiento activo-asistido.

### RUTA B · SEM 6–12 — Recuperar el movimiento (AAROM → AROM)

**Apoyo / muletas:** Retirar el cabestrillo solo cuando lo indique el cirujano.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad activa-asistida → activa**
>
> - **Activo-asistido con polea o el otro brazo** — Elevación y rotaciones asistidas en el rango permitido; progresar a activo sin peso según tolerancia y autorización.
>     - Series × repeticiones: 2–3 × 10
> - **Activo sin peso** — Elevación y rotaciones activas sin resistencia, primero en decúbito y luego sentado/de pie según control.
>     - Series × repeticiones: 2–3 × 10
>
> **Escápula**
>
> - **Control escapular** — Seguir con retracción, serrato y trapecio inferior sin cargar el manguito reparado.
>     - Series × repeticiones: 2–3 × 10
>
> **🚫 TODAVÍA NO**
>
> No fuerza contra resistencia del manguito ni cargar peso. No forzar el rango final. No rotación interna a la espalda si el subescapular no está autorizado. No flexión/supinación de codo resistidas si hubo tenodesis del bíceps.

- **Criterios para avanzar:** Movimiento activo en progreso con buen ritmo escápulo-humeral, sin dolor ni compensación marcada y con autorización del cirujano para iniciar la fuerza activa.

### RUTA B · SEM 12–16 — Inicio de la fuerza

**Apoyo / muletas:** Uso normal del brazo. La fuerza activa/resistida del tendón reparado se inicia SOLO con autorización del cirujano, no por la semana.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Manguito — fuerza inicial**
>
> - **Isométricos y banda de rotadores** — Iniciar la fuerza activa solo con autorización del cirujano; empezar por isométricos submáximos y progresar a rotación externa/interna con liga ligera en rango medio, una variable a la vez.
>     - Series × repeticiones: 2–3 × 10–15
> - **Fortalecer escápula** — Remo y control escapular con resistencia progresiva.
>     - Series × repeticiones: 2–3 × 10–12
>
> **🚫 TODAVÍA NO**
>
> No pesos altos por encima de la cabeza. No cargas máximas ni gesto deportivo/laboral. No iniciar la fuerza activa del tendón reparado sin autorización del cirujano.

- **Criterios para avanzar:** Fuerza del manguito y la escápula tolerada en rango medio sin dolor nocturno nuevo ni reacción a 24 h, y rango activo funcional.

### RUTA B · MES 4–6 — Fuerza por encima de la cabeza

**Apoyo / muletas:** Uso normal del brazo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza sobre la cabeza y función**
>
> - **Fuerza por encima de la cabeza progresiva** — Ampliar rango y carga por encima del hombro con control; progresar carga antes que altura.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 5–7/10
> - **Función específica** — Reintroducir tareas laborales o deportivas ligeras según el cirujano; retorno gradual.
>     - Series × repeticiones: 3 × 8–12
>
> **🚫 TODAVÍA NO**
>
> No gesto deportivo/laboral máximo ni lanzamiento antes del visto bueno del cirujano y de cumplir criterios.

- **Criterios para avanzar:** Fuerza por encima de la cabeza tolerada, rango completo funcional e indoloro, y autorización del cirujano para progresar a potencia/retorno.

### RUTA B · MES 6+ — Retorno (gobierna el cirujano)

**Apoyo / muletas:** Uso normal; retorno gradual con autorización. MES 6+ es una ventana orientativa, no una liberación por fecha; depende del tamaño del desgarro, la calidad tisular, la demanda del deporte/gesto y la orden del cirujano.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Potencia y retorno**
>
> - **Pliometría de brazo progresiva** — Lanzar/atrapar balón de rango medio a amplio, solo tras tolerar la fuerza por encima de la cabeza y con autorización. Dosificación individualizada.
> - **Exposición progresiva al gesto** — Drills del deporte o del trabajo con progresión de volumen, velocidad y fatiga; decisión compartida con el cirujano. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No contacto, lanzamiento máximo ni gesto laboral pesado sin criterios y autorización del cirujano. No abandonar la fuerza y la prevención tras el alta.

- **Criterios para avanzar:** Cumple los criterios de retorno (abajo), con autorización del cirujano y tolerancia a la exposición progresiva real.

### Criterios de retorno (deportivo / laboral)

Tiempo y una sola prueba NUNCA bastan por separado. En lo operado, el retorno lo autoriza el cirujano. Sin cumplir criterios, no hay retorno al gesto máximo.

| Dominio | Criterio propuesto |
|---|---|
| Fuerza | Rotación externa e interna recuperadas respecto al lado no afectado (el documento original propone ≥90%). La escala clínica Sinergia 0–10 NO mide simetría instrumentada ni la sustituye. Para deporte por encima de la cabeza / lanzamiento o retorno de alto riesgo, medir la fuerza con un método objetivo (dinamometría/isocinético) o derivar; no certificar aptitud desde la escala clínica. |
| Dolor | Sin dolor nocturno y sin dolor al subir el brazo. |
| Función | Mano por encima de la cabeza sin dolor; cuestionario de función (p. ej. SPADI) en mejora. |
| Específico | Para deportes por encima de la cabeza / lanzamiento, pruebas específicas del gesto, tolerancia a volumen y fatiga, y plazos más largos (con frecuencia mayores en lanzadores); coordinar con el cirujano y, si aplica, el equipo deportivo. |

No equiparar una extremidad contralateral desentrenada con un objetivo cumplido (puede inflar la simetría): una debilidad bilateral puede dar un falso 100%. No basta el test funcional ni un solo salto/prueba; valorar fuerza absoluta, calidad de movimiento, tolerancia, confianza y autorización quirúrgica. No aplicar pruebas provocativas de fuerza máxima antes de la autorización.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor | EVA en reposo y en actividad, localización, arco doloroso, dolor nocturno, respuesta inmediata y a 24 h. |
| Herida y seguridad (operado) | Evolución de la herida, calor, secreción, signos de infección; revisar órdenes y restricciones del cirujano. |
| ROM | Elevación, abducción, rotación externa e interna, activa y pasiva por separado, con posición y grados; respetar los límites quirúrgicos. No forzar el rango restringido. Registrar ritmo escápulo-humeral y compensaciones. |
| Fuerza Sinergia 0–10 | Por grupo y lado (rotadores externos, rotadores internos, supraespinoso/deltoides, estabilizadores escapulares); referencia clínica válida = 10, 5/10 ≈ estimación del 50% de dicha referencia. No es MRC/Daniels, dinamometría ni LSI/índice de simetría medido. No asumir el lado contrario sano. Registrar "no evaluado" y el motivo si la prueba está restringida (p. ej. en fase protegida del operado). |
| Pruebas especiales | Solo si pertinentes y autorizadas (no en fase protegida del operado): arco doloroso, pruebas de pinzamiento y de integridad del manguito según criterio clínico; registrar irritabilidad. No reproducir dolor innecesariamente. |
| Función | Mano por encima de la cabeza, alcance a la espalda (según autorización), tareas del gesto deportivo/laboral; cuestionario de función (p. ej. SPADI) si se usa. |

### Reglas de dosificación y ligas

Elegir típicamente 4–6 tareas por sesión según fase y déficit (no cuota obligatoria). Fuerza progresiva habitualmente 2–3 días/semana con recuperación; movilidad y activación pueden ser más frecuentes. RPE = esfuerzo percibido 0–10. Progresar una variable cada vez (carga, rango, velocidad o volumen), no entrenar al fallo en fases protegidas; registrar respuesta inmediata y a 24 h. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, escribir "Dosificación individualizada"; no inventar. Todas las dosis son propuestas (B) y requieren ratificación clínica.

| Parámetro | Aplicación |
|---|---|
| Liga para rotadores | Codo al costado, toalla bajo la axila opcional (favorece el rango medio y la activación), rango controlado sin compensar con el tronco; la resistencia se gradúa por la distancia/tensión de la liga. |
| "Full can" vs "empty can" | Preferir "full can" (pulgar arriba, plano escapular) en rango medio; evitar "empty can" (lata vacía) resistido temprano por provocar pinzamiento. |
| Rango por encima del hombro | Diferenciar rango medio inicial de la carga por encima de la cabeza; ampliar altura solo cuando el rango medio es indoloro y controlado. |
| Palanca del bíceps (operado con tenodesis) | Evitar brazo de palanca largo en flexión/supinación de codo durante la restricción; progresar desde palanca corta sin resistencia. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio, que es el tratamiento central. La evidencia de agentes en el dolor del manguito es limitada o desfavorable; indicar solo con objetivo concreto y por tiempo acotado. Revisar herida, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos y material de la reparación.

| Modalidad | Decisión y seguridad |
|---|---|
| Ejercicio progresivo | Primera línea en el conservador (fuerza progresiva del manguito + control escapular), según la guía de tendinopatía NO operada; eje también de la recuperación del operado, pero bajo las ventanas y la autorización del cirujano (no se extrapola la evidencia de la tendinopatía al reparado). Los agentes lo acompañan, no lo reemplazan. |
| Láser / fotobiomodulación | Puede aportar analgesia a corto plazo; objetivo definido, manual verificado y protección ocular. No rutinario ni sustituto del ejercicio. Evitar sospecha de infección, zona tumoral y herida no autorizada. |
| Crioterapia (hielo) | Selectiva tras la sesión para dolor; 10–15 min orientativos con barrera y vigilancia cutánea. Evitar hipersensibilidad al frío e incapacidad de monitorizar. |
| Ultrasonido terapéutico | Evidencia escasa en tendinopatía no calcificada del manguito; no rutinario. No aplicar sobre las anclas/tejido reciente de la reparación sin verificación específica; el metal no equivale a contraindicación universal pero tampoco es permiso de uso. Pulsado atérmico para dolor local es opción de bajo rendimiento. |
| TENS | Analgesia selectiva para facilitar la función; evidencia insuficiente. Piel íntegra y sensibilidad adecuada; no enmascarar alarmas. |
| TECAR / radiofrecuencia / diatermia | NO aplicar en modo térmico sobre las anclas de la reparación, material de fijación, prótesis ni marcapaso; el modo atérmico no es garantía. No extrapolar compatibilidad de onda corta a TECAR. En el conservador, solo atérmica para analgesia y con validación del equipo. |
| Ondas de choque | No sobre reparación reciente. En el conservador, solo con indicación independiente (p. ej. tendinopatía calcificante) y valoración especializada; no para tendinopatía no calcificada de rutina. |
| Calor superficial | Selectivo en tejido estable para dolor/rigidez; evitar sobre tejido agudo, herida o alteración sensitiva. |

Seguridad transversal: precaución con anticoagulación, cáncer activo, embarazo y sospecha de trombosis. No modificar las políticas de seguridad del equipo; la compatibilidad de los equipos específicos de Sinergia no ha sido comprobada. No usar agentes para ocultar signos de complicación. Sin ventosas ni acupuntura de rutina; punción seca solo si pertinente, cribada y autorizada.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender la intervención y documentar. Las banderas rojas prevalecen independientemente del EVA y de la fase.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hipoxemia o deterioro respiratorio (puede seguir a una trombosis de brazo): llamar 911; no enviar conduciendo. (URGENCIA) |
| Infección profunda con deterioro sistémico | Hombro caliente, hinchado y con fiebre/escalofríos, más confusión, colapso o disnea: activar 911; no demorar. (URGENCIA) |
| Compromiso neurovascular agudo | Mano fría, pálida o azulada, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza o sensibilidad, o dolor desproporcionado: acudir a urgencias de inmediato. (URGENCIA) |
| Lesión aguda grave / trauma | Caída o trauma con deformidad, dolor súbito intenso o incapacidad súbita de mover el brazo: no cargar ni probar; acudir a urgencias de inmediato. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Re-rotura (operado) o rotura nueva | No puede elevar el brazo o se le "cae" al bajarlo (pseudoparálisis), con pérdida de fuerza o chasquido tras un esfuerzo: suspender, proteger y contactar al cirujano el mismo día. |
| Infección de herida (operado) | Secreción nueva o persistente, pus, dehiscencia, enrojecimiento en expansión, dolor/calor progresivo: contactar al cirujano el mismo día; urgencias si no hay acceso. No esperar a la fiebre. |
| Déficit neurológico nuevo | Hormigueo o pérdida de fuerza en el brazo o la mano: suspender y valorar el mismo día. |
| Trombosis venosa de miembro superior | Hinchazón unilateral nueva del brazo, dolor, pesadez o red venosa marcada; puede no doler. Suspender la sesión y derivar a valoración médica urgente el mismo día (idealmente de inmediato): no masaje, estiramiento, ejercicio provocador, calor ni presoterapia; no usar el signo de Homans ni descartar por ausencia de dolor. Si aparece disnea o dolor torácico, activar 911 (ver embolia pulmonar). |

**⚠️ ÁMBAR:** dolor nocturno que empeora semana a semana, pérdida progresiva de rango o fuerza, o falta de progreso sostenida: reevaluar y coordinar pronto con el médico/cirujano. No forzar el rango ante dolor agudo inexplicado. No esperar al siguiente mes para comunicar un deterioro.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización, arco doloroso, dolor nocturno, síntomas mecánicos, respuesta a 24 h, función percibida y nuevas órdenes del cirujano. |
| O | ROM activo/pasivo por plano, ritmo escápulo-humeral, fuerza Sinergia por grupo/lado, pruebas autorizadas, herida y restricciones vigentes. |
| A | Ruta y fase orientativa, restricciones activas, déficits reales, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, rango, resistencia, posición de liga, series, reps, tiempo, RPE, asistencia y educación; diferenciar clínica/casa y la respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión, confirmar la ruta, las órdenes del cirujano (en el operado), la seguridad, la respuesta previa y el criterio para cada actividad. En el alta, documentar objetivos alcanzados y plan de mantenimiento; el alta de vida diaria no equivale a autorización deportiva/laboral.

### Fuentes

**Verificada en identidad (DOI/PMID comprobados; no se afirma haber leído el texto completo):**

- Rotator Cuff Tendinopathy: Diagnosis, Nonsurgical Medical Care, and Rehabilitation — Clinical Practice Guideline (JOSPT, 2025). DOI 10.2519/jospt.2025.13182 · PMID 40165544 · https://pubmed.ncbi.nlm.nih.gov/40165544/ . Guía del manguito **NO quirúrgico** (tendinopatía / dolor de hombro relacionado con el manguito): sustenta el ejercicio (fuerza progresiva + control motor) como primera línea, e indica que ultrasonido y ondas de choque NO son útiles en la tendinopatía no calcificada y que la evidencia de TENS es insuficiente. **No se extrapola al manguito reparado**, cuyo plan lo gobierna la orden del cirujano. No valida las dosis de este catálogo.
- NICE NG158 — Venous thromboembolic diseases: diagnosis, management and thrombophilia testing. https://www.nice.org.uk/guidance/ng158/chapter/recommendations . Diagnóstico urgente de TVP/EP; sustenta derivar el mismo día ante sospecha y escalar a 911 ante síntomas de embolia pulmonar. No ordena inmovilizar; el tratamiento lo dirige el médico.

**Pendientes de verificar (identidad no confirmada en este entorno; WebFetch bloqueado; NO fundamentan cifras del cuerpo):**

- Diagnosing, Managing, and Supporting Return to Work of Adults With Rotator Cuff Disorders — CPG (JOSPT, 2022), https://www.jospt.org/doi/full/10.2519/jospt.2022.11306 . Marco de rehabilitación activa orientada a la tarea y educación; no recomienda la descompresión subacromial para la tendinopatía.
- LaFrance et al. Exercise Therapy for Rotator Cuff–Related Shoulder Pain según el principio FITT: revisión sistemática con metaanálisis (JOSPT, 2024), https://www.jospt.org/doi/10.2519/jospt.2024.12453 . Apoya el ejercicio; control motor comparable o superior al ejercicio inespecífico.
- Desmeules et al. Efficacy of therapeutic ultrasound for rotator cuff tendinopathy: systematic review and meta-analysis, https://pubmed.ncbi.nlm.nih.gov/25824429/ . El ultrasonido terapéutico no superó a placebo/consejo ni añadió beneficio al ejercicio.
- Early versus delayed mobilization for arthroscopic rotator cuff repair (small to large tear): meta-analysis of RCTs (BMC Musculoskeletal Disorders, 2023), https://bmcmusculoskeletdisord.biomedcentral.com/articles/10.1186/s12891-023-07075-5 . La movilización pasiva temprana mejora ligeramente el rango a corto plazo sin diferencia clara en la integridad de la reparación; cautela en desgarros grandes.
- Early Versus Delayed Passive Range of Motion After Rotator Cuff Repair: systematic review and meta-analysis, https://pubmed.ncbi.nlm.nih.gov/25296646/ . Sin diferencia de re-rotura en desgarros pequeños/medianos; mayor riesgo con movilización pasiva temprana en desgarros grandes (>5 cm), particularmente con reparación de doble hilera.
- Biceps Tenodesis — protocolo de rehabilitación institucional (Ohio State University Sports Medicine, 2020). Ejemplo de protocolo quirúrgico que restringe la activación aislada del bíceps / flexión-supinación resistidas ~6 semanas y la carga alta ~8 semanas, con límite temprano de rotación externa; los tiempos VARÍAN por cirujano (decisión del cirujano, no estándar universal). Identidad no verificada en este entorno.

**Retiradas (no usar como fundamento):**

- Revisión sistemática de ondas de choque / fotobiomodulación / ultrasonido / electroterapia en dolor del manguito (PMCID antes citado como "PMC13692517") — **retirada**: el identificador es inverosímil para el año declarado (los PMCID crecen de forma aproximadamente cronológica), posible error de transcripción o cita no existente. El cuerpo no depende de ella (el mensaje "agentes no rutinarios / láser de señal más favorable" lo sostiene la guía JOSPT 2025). No reintroducir sin verificar el identificador real.
- Otley et al. Return to Sport After Shoulder Stabilization Procedures (Arthroscopy Sports Med Rehabil, 2022) — **retirada de la bibliografía activa**: desarrollada para la **inestabilidad** del hombro (fuera del alcance de este protocolo) y origen de cocientes ER/IR y cortes de simetría (p. ej. 66–75 %, 85–90 %) no verificados; no se usa como fundamento del retorno del manguito. El criterio de fuerza que se conserva (≥90 %) proviene del documento original del fisioterapeuta y se marca como medida INSTRUMENTADA, no universal.

**Nota interna (Rev02):** revisión de literatura dirigida, no revisión sistemática completa; WebFetch/curl bloqueados en el entorno → solo se confirmó la identidad (DOI/PMID) de JOSPT 2025 (PMID 40165544) y NICE NG158 (enlace verificado en las resoluciones); el resto se marca "pendiente de verificar". Las dosis, el semáforo, los rangos por fase y las ventanas son propuestas (etiqueta B) para validación de Carlos y del equipo quirúrgico; las restricciones y límites de ROM del operado (cabestrillo, rotación externa/interna, elevación, subescapular, tenodesis, tamaño/reparación e inicio de la fuerza activa) los decide el cirujano (etiqueta C); la escala Sinergia 0–10 y el candado de agentes térmicos son política de la clínica (etiqueta D). No es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB; mantener la bibliografía oculta del lector según convención. Guía original Sinergia: Guía Master Senior del hombro / manguito rotador (3 páginas), referencia interna. Se conservan las dos rutas (conservador M1–M5 y reparado por fases que gobierna el cirujano), el "cómo tratar" (carga del manguito + control escapular), el semáforo, los agentes por fase, los criterios de retorno y las señales de alarma. Cambios de Rev02: se reforzó que todos los límites del operado (cabestrillo, RE/RI, elevación, subescapular, tenodesis, tamaño/reparación, inicio de la fuerza activa) se toman de la orden del cirujano y no de las ventanas; se aclaró que la tendinopatía no operada no es una reparación y que la evidencia de ejercicio de la guía JOSPT 2025 (no quirúrgica) no se extrapola al operado; se mantuvo MES 6+ como ventana orientativa de reparación (no liberación por fecha); se retiró el PMCID dudoso y la fuente de inestabilidad (Otley 2022) con sus cocientes/cortes no verificados; se reencuadró el criterio de fuerza (≥90 % del original, instrumentado, no universal; medir objetivamente o derivar en alto riesgo); se añadió la embolia pulmonar como emergencia (911) y se reforzó la actuación ante trombosis de miembro superior (NICE NG158); se acortó la píldora textual de la fase 12–16 (T6) para evitar overflow en móvil.
## 💪 HOMBRO — labrum y estabilidad (SLAP e inestabilidad anterior/posterior), guía por tipo

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión (Rev02), 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos con lesión del labrum superior (**SLAP**) o **inestabilidad glenohumeral** (anterior tipo Bankart o posterior), tratados de forma **conservadora** o **quirúrgica**. Las dosis (series, repeticiones, sostén, tiempos) son propuestas orientativas del laboratorio, no un paquete validado en ensayos; confírmelas y ajústelas a cada paciente. **En lo operado, la orden del cirujano prevalece** sobre estos tiempos y límites. **Lo primero es tipificar la lesión y la dirección**, porque las restricciones son DISTINTAS y NO se transfieren entre un tipo y otro: lo que protege un SLAP (el ancla del bíceps) no es lo que protege una inestabilidad anterior (la posición de abducción + rotación externa) ni una posterior (flexión + aducción + rotación interna y la carga hacia atrás). Si hay desgarro del manguito rotador asociado o cirugía concomitante no cubierta aquí, usar la ruta correspondiente y coordinar con el cirujano. Confirmar el diagnóstico y el procedimiento real antes de elegir el protocolo.

### Primero — ¿qué tipo es y qué se protege? (de esto depende TODO)

Registrar: diagnóstico y dirección de inestabilidad (anterior / posterior / multidireccional), lado y dominancia, demanda deportiva (lanzador / contacto / sobrecabeza), mecanismo (traumático vs microtraumático/degenerativo), número de episodios (primera luxación vs recidivante), pérdida ósea referida, y si es **conservador u operado** (y qué cirugía). **Si una restricción crítica, el tiempo de cabestrillo o el límite de rotación/abducción se desconoce en un operado, contactar al cirujano antes de iniciar o progresar.** No inferir permisos por la semana, por el dolor bajo ni por el tipo de lesión solamente.

| Tipo / dirección | Qué es y QUÉ SE PROTEGE (restricción propia, no transferible) |
|---|---|
| **SLAP (labrum superior, ancla del bíceps)** | Despegue del labrum superior donde se ancla el bíceps. Dolor profundo, chasquido/enganche, molestia al lanzar o con el brazo por encima de la cabeza (típico del lanzador). **Proteger el ancla del bíceps:** al inicio cuidado con la fuerza de bíceps (flexión de codo o supinación del antebrazo contra resistencia) y con la rotación externa forzada por encima de la cabeza — tiran del ancla. |
| **Inestabilidad ANTERIOR (Bankart)** | El hombro se "zafa" hacia adelante (luxación/subluxación) y se lesiona el labrum anteroinferior. Hay **aprensión** en abducción + rotación externa (brazo separado, mano hacia atrás, posición de lanzar); también tensa la cápsula anterior llevar el brazo a **extensión / extensión horizontal** (la mano por detrás del plano del cuerpo). **Proteger evitando esa posición (ABER) y la extensión / extensión horizontal** al inicio; trabajar con el codo pegado al cuerpo. |
| **Inestabilidad POSTERIOR** | El hombro se desplaza hacia atrás; se lesiona el labrum/cápsula posterior. La posición provocadora es la **OPUESTA a la anterior: flexión + aducción horizontal + rotación interna**, y la **carga axial hacia atrás** (empujar, lagartija, press de banca). **Proteger evitando flexión+aducción+rotación interna y el empuje** al inicio; elevar en plano de la escápula, no en flexión pura. |

**¿Conservador u operado?** Muchos SLAP (sobre todo degenerativos) y las primeras luxaciones de baja demanda se manejan sin cirugía con resultado razonable; la cirugía reduce la recidiva, sobre todo en deportistas jóvenes de contacto o con pérdida ósea. **La decisión —y qué cirugía— es del cirujano:** reparación de Bankart (a veces con remplissage), **Latarjet** si hay pérdida ósea; en SLAP, reparación del labrum o **tenodesis del bíceps**. La edad, la demanda (lanzador) y la patología asociada (p. ej. manguito) son **modificadores que el cirujano pondera, no reglas que decidan por sí solas** la técnica. En lanzadores, la evidencia disponible no muestra ventaja clara de la reparación del SLAP frente al manejo no quirúrgico o la tenodesis; el tema está sin resolver y no justifica, por sí mismo, elegir una técnica por la edad o por ser lanzador (ver Fuentes).

**Ampliación de alcance — pendiente de ratificación humana:** el manejo de la inestabilidad **posterior** y las rutas quirúrgicas de **Latarjet** y **tenodesis del bíceps** se marcan como ampliación de alcance, pendiente de ratificación humana. Se conserva la separación de rutas y los límites del cirujano; no se trasladan permisos entre procedimientos.

| Decisión crítica | Clasificación |
|---|---|
| "Primero tipificar (SLAP / anterior / posterior) y saber si es conservador u operado" | (A) respaldada por fuente: la posición provocadora y las restricciones difieren por dirección; los protocolos de reparación anterior y posterior son opuestos. |
| Conservador como opción de primera línea en primera luxación de baja demanda / SLAP degenerativo | (A) respaldada: la cirugía reduce la recidiva, pero muchas primeras luxaciones de baja demanda evolucionan de forma razonable sin cirugía; en SLAP de lanzador el manejo no quirúrgico retorna al menos tanto como la cirugía. Cifras finas no cotejadas contra el texto completo (ver Fuentes). |
| Tiempos y límites exactos de rotación/abducción/cabestrillo en operado | (C) decisión del cirujano; los protocolos publicados varían mucho. |
| Dosis (series/reps/sostén) de este catálogo | (B) propuesta clínica orientativa del laboratorio, no validada. |

**Precaución (el error más peligroso): NO mezclar las restricciones de un tipo con las de otro.** En una inestabilidad anterior el riesgo es la abducción + rotación externa; en una posterior es justo lo contrario (flexión + aducción + rotación interna y el empuje); en un SLAP el riesgo es la carga del bíceps y la rotación externa forzada por encima de la cabeza. Aplicar la restricción equivocada puede dejar expuesta la lesión. Ante cualquier duda del tipo o de la dirección, tratar de forma protectora y confirmar el diagnóstico antes de progresar.

**Agentes físicos (acompañan, NO sustituyen la carga):** la fuerza del manguito y el control de la escápula son el tratamiento; los aparatos solo acompañan (ver la matriz más abajo).

### Semáforo del dolor y respuesta (la lógica manda, no el número)

Propuesta clínica (B/D), pendiente de aprobación. El semáforo ORDENA la decisión por la **respuesta** (síntoma tolerable que no crece, técnica y función conservadas, sin reacción relevante a 24 h), no por un número aislado. **El dolor NO mide la seguridad del ancla reparada, del injerto ni la estabilidad.** Un **episodio de que el hombro se "zafa" (subluxación/luxación), la aprensión que reaparece, el dolor nocturno nuevo que empeora o la pérdida de fuerza/sensibilidad PREVALECEN sobre cualquier EVA** y obligan a frenar y valorar; la urgencia se decide por los hallazgos clínicos, no por el número. No usar el semáforo para "probar" una posición o actividad prohibida. **En el operado, las restricciones de fase y la orden del cirujano prevalecen sobre cualquier nivel del semáforo** (un verde NO autoriza salir del rango permitido). Umbral distinto del tendinopático tipo Silbernagel: aquí el rector es la estabilidad y la posición, no solo el dolor. Un 4/10 no es permiso automático de progresar; un >6/10 aislado no es, por sí solo, una emergencia médica.

| Nivel | Qué observar y decisión (umbral orientativo — conservador RUTA A / operado RUTA B) |
|---|---|
| VERDE — seguir / progresar | Molestia tolerable que NO crece; técnica y función conservadas; sin dolor nocturno nuevo ni reacción al día siguiente. Mantener o progresar UNA sola variable si cumple criterios. **(≤4/10 conservador · 0–3/10 operado.)** |
| AMARILLO — con calma | Molestia que dura o aumenta, función peor o reacción a 24 h: reducir carga, rango, velocidad o abandonar la posición provocadora; revisar técnica; no progresar mientras persista. **(>4–6/10 conservador · >3–5/10 operado.)** |
| ROJO — frenar y valorar | Suspender la actividad provocadora y valorar. Dolor nocturno que empeora, un episodio de que se "zafa", aprensión marcada, chasquido con bloqueo o pérdida de fuerza/sensibilidad exigen valoración (y derivación) aunque la EVA sea baja. **(>6/10 conservador · >5/10 operado.)** |

---

### RUTA A — Conservador (sin cirugía): línea de tiempo

Hitos orientativos; la progresión real es por criterios, no por calendario. La base del tratamiento es fuerza del manguito + control de la escápula + propiocepción, cuidando al inicio la posición de riesgo propia del tipo. Las ventanas (M1–M5) provienen de la guía original Sinergia y son orientativas.

| Ventana | Hito |
|---|---|
| M1 · sem 1–3 | Calmar el dolor y activar manguito y escápula sin provocar la posición de riesgo. |
| M2 · sem 4–8 | Fuerza de rotadores y escápula en rango medio + propiocepción. |
| M3 · sem 9–14 | Fuerza en rango creciente; entrar de a poco a la posición de riesgo controlada. |
| M4 · sem 15–18 | Potencia, pliometría de brazo y control en la posición de riesgo. |
| M5 · sem 19+ | Readaptación al gesto (lanzar / deporte de contacto) por criterios. |

### RUTA A · SEM 1–3 (M1) — Calmar y activar sin provocar

**Apoyo / cabestrillo:** Normal; cabestrillo solo unos días si la luxación fue reciente y así se indicó. No inmovilizar de más.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, dirección de la lesión y criterios; no es una rutina acumulativa._
>
> **Manguito rotador — isométricos en rango neutro (codo al costado)**
>
> - **Rotación externa isométrica** — Contra la pared o con liga, codo pegado al cuerpo, en rango neutro y sin dolor.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5 s
> - **Rotación interna isométrica** — Igual, sin reproducir la posición de riesgo del tipo.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5 s
>
> **Escápula (control del omóplato)**
>
> - **Retracción escapular** — Juntar los omóplatos sin encoger el trapecio superior; rango cómodo.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 3–5 s
> - **Serrato (empuje a la pared / protracción)** — Empujar la pared "más allá" sin dolor, sin elevar el hombro.
>     - Series × repeticiones: 2–3 × 10
>
> **Movilidad y analgesia**
>
> - **Movilidad suave en rango cómodo** — Pendulares y movilidad dentro de lo que no provoca; agentes para analgesia según la matriz.
>     - Dosificación individualizada
>
> **Resto del cuerpo (no toca el hombro lesionado)**
>
> - **Core y tren inferior** — Mantener la forma física sin cargar ni posicionar el hombro en riesgo. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No llevar el brazo a la posición que provoca (ver abajo según el tipo). No cargar peso con el brazo elevado ni lanzar. No dormir sobre el hombro si duele. **SLAP:** evitar la fuerza de bíceps (flexión de codo o supinación de la palma contra resistencia) y la rotación externa forzada por encima de la cabeza — tiran del ancla. **Inestabilidad anterior:** evitar la abducción + rotación externa (brazo separado, mano hacia atrás) y la extensión / extensión horizontal (mano por detrás del cuerpo); trabajar con el codo pegado al cuerpo. **Inestabilidad posterior:** evitar flexión + aducción horizontal + rotación interna y el empuje (lagartija, press de banca).

- **Criterios para avanzar:** Dolor en descenso, sin dolor nocturno nuevo, activación de manguito y escápula sin reproducir la posición de riesgo, tolerancia a isométricos.

### RUTA A · SEM 4–8 (M2) — Fuerza en rango medio + estabilidad

**Apoyo / cabestrillo:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, dirección de la lesión y criterios; no es una rutina acumulativa._
>
> **Manguito rotador — dinámico en rango medio**
>
> - **Rotación externa con liga (codo al costado, toalla bajo la axila)** — Rango medio, control concéntrico-excéntrico, sin llegar a la posición de riesgo.
>     - Series × repeticiones: 2–3 × 12–15
>     - Tempo de retorno: 2–3 s
> - **Rotación interna con liga (codo al costado)** — Rango medio; en inestabilidad posterior, dosificar con cautela y sin aducción + rotación interna.
>     - Series × repeticiones: 2–3 × 12–15
> - **"Full can" (elevación en plano escapular, pulgar arriba)** — Hasta donde no provoque; en inestabilidad posterior preferir el plano escapular a la flexión pura.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Escápula**
>
> - **Serrato anterior y trapecio inferior** — Remo bajo, "punch" de serrato, deslizamientos en pared; rango progresivo según tolere.
>     - Series × repeticiones: 2–3 × 10–12
> - **Remo con liga** — Retracción con control, sin encoger el trapecio superior.
>     - Series × repeticiones: 2–3 × 12
>
> **Propiocepción / estabilidad**
>
> - **Estabilizaciones rítmicas con la mano apoyada** — Pequeños empujes multidireccionales que el hombro aguante firme, en rango seguro (mano en pared o balón).
>     - Series × tiempo: 2–3 × 20–30 s
>
> **🚫 TODAVÍA NO**
>
> No press por encima de la cabeza pesado, dominadas ni fondos. No cargar la posición de riesgo. **SLAP:** introducir bíceps solo muy suave si no duele; nada de supinación contra resistencia fuerte todavía. **Inestabilidad anterior:** progresar la rotación externa poco a poco sin llegar a la aprensión; aún sin abducción alta + rotación externa ni extensión / extensión horizontal forzadas. **Inestabilidad posterior:** aún sin aducción horizontal + rotación interna cargada ni empuje pesado.

- **Criterios para avanzar:** Fuerza de rotadores y escápula en rango medio sin dolor, estabilizaciones toleradas, sin episodios de aprensión ni "zafadura".

### RUTA A · SEM 9–14 (M3) — Rango creciente y trabajo por encima del hombro

**Apoyo / cabestrillo:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, dirección de la lesión y criterios; no es una rutina acumulativa._
>
> **Fuerza en rango creciente**
>
> - **Rotación externa/interna progresando el ángulo (hacia 90° de abducción en plano escapular)** — Subir el ángulo solo si no hay aprensión ni dolor; control antes que rango.
>     - Series × repeticiones: 3 × 10–12
> - **Elevación cargada controlada** — Press en plano escapular con carga ligera, rango tolerado.
>     - Series × repeticiones: 3 × 8–12
> - **Trabajo por encima del hombro (inicio)** — Solo si no hay aprensión ni dolor; progresar rango y carga por separado.
>     - Series × repeticiones: 2–3 × 10
>
> **Cadena y escápula**
>
> - **Cadena piernas–core–brazo** — Patrones integrados de empuje/tracción en rango seguro, control escapular mantenido.
>     - Series × repeticiones: 2–3 × 8–12
>
> **🚫 TODAVÍA NO**
>
> No lanzamientos ni gesto deportivo máximo todavía. **SLAP:** sumar fuerza de bíceps de forma progresiva, sin supinación máxima resistida brusca. **Inestabilidad anterior:** entrar a la abducción + rotación externa (y a la extensión / extensión horizontal) de forma controlada y progresiva — control antes que rango. **Inestabilidad posterior:** introducir aducción horizontal + rotación interna y empuje de forma gradual y controlada, sin reproducir el desplazamiento.

- **Criterios para avanzar:** Rango creciente sin aprensión, fuerza de rotadores en progresión, tolerancia al trabajo por encima del hombro sin síntomas a 24 h.

### RUTA A · SEM 15–18 (M4) — Potencia y control en la posición de riesgo

**Apoyo / cabestrillo:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, dirección de la lesión y criterios; no es una rutina acumulativa._
>
> **Potencia y control excéntrico**
>
> - **Pliometría de brazo (lanzar y atrapar un balón)** — De menos a más amplitud; empezar bilateral/corto y progresar, aterrizaje/recepción controlados.
>     - Series × repeticiones: 2–3 × 6–10
> - **Control excéntrico en la posición de lanzar** — Desaceleración controlada en abducción + rotación externa (anterior) o en la posición del gesto; supervisado, sin provocar.
>     - Series × repeticiones: 2–3 × 8
>     - Tempo excéntrico: 3 s
>
> **Cadena cinética**
>
> - **Trabajo de cadena piernas–core–brazo** — Transferencia de fuerza al gesto; patrones específicos a velocidad submáxima.
>     - Series × repeticiones: 2–3 × 6–8
>
> **🚫 TODAVÍA NO**
>
> No competir ni gesto máximo antes de tolerar la pliometría y el control excéntrico en la posición propia del tipo. No progresar velocidad y amplitud a la vez.

- **Criterios para avanzar:** Tolera pliometría y control excéntrico en la posición de riesgo sin aprensión, dolor ni síntomas a 24 h; fuerza y control adecuados.

### RUTA A · SEM 19+ (M5) — Readaptación al gesto

**Apoyo / cabestrillo:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, dirección de la lesión y criterios; no es una rutina acumulativa._
>
> **Retorno progresivo al gesto**
>
> - **Programa de lanzamiento progresivo / gesto del deporte** — Progresión por etapas de distancia/intensidad; retorno gradual por criterios.
>     - Dosificación individualizada
> - **Fuerza de mantenimiento y prevención** — Manguito, escápula y cadena; mantener carga progresiva.
>     - Series × repeticiones: 3–4 × 6–12
>     - Frecuencia: 2–3 días/semana
>
> **🚫 TODAVÍA NO**
>
> No volver (sobre todo a contacto o a lanzar al máximo) sin cumplir los criterios de retorno. No abandonar el trabajo de fuerza y prevención tras el alta.

- **Criterios para avanzar:** Cumple los criterios de retorno (ver sección de criterios); progresión gradual a participación y rendimiento.

---

### RUTA B — Operado (reparación de labrum / tenodesis del bíceps / Latarjet): candados por cirugía y línea de tiempo

**La orden del cirujano prevalece.** Respetar el cabestrillo el tiempo indicado; primero movilidad en el rango permitido sin forzar; nada de fuerza resistida ni llevar el brazo a la posición protegida hasta la autorización. **Cada cirugía protege algo DISTINTO** — no transferir sus restricciones. Los tiempos de los protocolos publicados varían mucho (todos (C) decisión del cirujano; dosis (B)).

| Cirugía | Qué se protege y restricción propia (confirmar con el cirujano) |
|---|---|
| **Reparación de SLAP (ancla del bíceps)** | Nada de **bíceps activo ni resistido** (flexión de codo ni supinación contra resistencia) hasta que el cirujano lo autorice — tira del ancla recién cosida. Algunos protocolos restringen el bíceps aislado y las cargas compresivas ~6–8 semanas como referencia; el tiempo real lo define el cirujano. (C) |
| **Tenodesis del bíceps** | Proteger el sitio de la tenodesis: evitar **flexión activa de codo y supinación activa** al inicio (referencia ~6 semanas) y la **carga resistida de bíceps** algunas semanas más (referencia ~8–10 semanas); movilidad pasiva de codo/antebrazo temprana. Los tiempos los define el cirujano. (C) |
| **Reparación de Bankart ANTERIOR** | Proteger el labrum anteroinferior: **rotación externa limitada** las primeras semanas, **evitar abducción + rotación externa (ABER) y la extensión / extensión horizontal**; cabestrillo las primeras semanas. **Los grados exactos de rotación y las semanas los define el cirujano** (varían ampliamente entre protocolos). (C) |
| **Reparación de Bankart POSTERIOR** | Lo OPUESTO a la anterior: proteger el labrum/cápsula posterior → **sin rotación interna, aducción horizontal (cross-body) ni empuje/carga axial** hasta la autorización; elevar en plano escapular, no en flexión pura. **Los grados y las semanas los define el cirujano** y varían mucho entre protocolos; como referencia institucional (NO regla universal), algunos limitan la flexión a ~90° al inicio y difieren la rotación interna/aducción/carga ~8–12 semanas. (C) |
| **Latarjet (tope óseo de coracoides)** | Proteger la **unión ósea del injerto** y el **subescapular** (split o tenotomía del abordaje): **rotación externa limitada**, **evitar ABER hasta la unión ósea confirmada por imagen** y retrasar la **rotación interna resistida** (subescapular). **No autorizar deporte de contacto sin confirmación quirúrgica/radiológica de consolidación**; los tiempos los define el cirujano. (C) |

Las ventanas son orientativas y **gatilladas por la autorización del cirujano**, no por el calendario. La fuerza se diferencia en dos pasos: **activación/isométricos SUBMÁXIMOS** primero y **fuerza RESISTIDA progresiva** después (resuelve la ambigüedad del hito "empieza la fuerza").

| Hito (lo que la persona logra) | ¿Cuándo, aprox.? (orientativo; lo gatilla el cirujano) |
|---|---|
| Cabestrillo + movilidad protegida (rotación/arco limitados según cirugía) | Sem 0–4 (a veces 6) |
| Activo-asistido → activo, recuperar rango; isométricos SUBMÁXIMOS | Sem 4–12 |
| Fuerza RESISTIDA progresiva | ~Sem 12–16 (Latarjet: tras unión ósea confirmada) |
| Fuerza en rango completo y por encima de la cabeza | ~Mes 3–4 en adelante, según autorización |
| Lanzamiento por etapas / deporte de contacto | Lanzamiento por intervalos desde ~4–6 meses y contacto ~6 meses, por criterios y autorización (Latarjet: tras unión confirmada) |

### RUTA B · SEM 0–4 — Proteger la reparación

**Apoyo / cabestrillo:** El tiempo que indique el cirujano (con frecuencia ~6 semanas en estabilizaciones y Latarjet; varía).

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, cirugía y autorización; no es una rutina acumulativa._
>
> **Distal (fuera del hombro)**
>
> - **Movilidad de codo, muñeca y mano; apretar pelota** — Mantener circulación y función distal, dentro de lo permitido por la cirugía.
>     - Series × repeticiones: 2–3 × 10–15
>
> **Hombro — solo lo autorizado**
>
> - **Pendulares suaves** — Relajados, en rango permitido, sin provocar la posición protegida.
>     - Dosificación individualizada
> - **Movilidad pasiva en el rango permitido** — Que se lo muevan dentro de los límites del cirujano; sin forzar el rango final.
>     - Dosificación individualizada
>
> **Resto del cuerpo (no toca el hombro operado)**
>
> - **Core y tren inferior** — Entrenar lo que no compromete la reparación; sin apoyar ni cargar con el brazo operado.
>     - Dosificación individualizada
> - **Cuidado de la cicatriz** — Cuando la herida lo permita, sin presión sobre la incisión.
>     - Dosificación individualizada
>
> **🚫 TODAVÍA NO**
>
> No mover el hombro activo contra resistencia. No llevar el brazo a la posición protegida ni cargar/apoyarse con ese brazo. **SLAP reparado / tenodesis:** nada de bíceps activo (no doblar el codo contra resistencia ni girar la palma). **Bankart anterior:** nada de rotación externa, abducción + rotación externa (ABER) ni extensión / extensión horizontal. **Bankart posterior:** nada de rotación interna, aducción horizontal (cross-body) ni empuje. **Latarjet:** respetar los límites de rotación del cirujano, evitar ABER hasta la unión ósea confirmada y nada de rotación interna resistida (subescapular).

- **Criterios para avanzar:** Herida estable, dolor controlado, movilidad pasiva progresando dentro del rango permitido y autorización del cirujano para activo-asistido.

### RUTA B · SEM 4–12 — Recuperar el movimiento

**Apoyo / cabestrillo:** Según el cirujano, dejar el cabestrillo. En esta ventana el trabajo de fuerza es **activación / isométricos SUBMÁXIMOS**; la **fuerza resistida progresiva** se inicia en la fase siguiente, siempre según la autorización del cirujano.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, cirugía y autorización; no es una rutina acumulativa._
>
> **Movilidad progresiva**
>
> - **Activo-asistido → activo sin peso** — Con el otro brazo o polea → activo, recuperar rango poco a poco dentro de lo permitido.
>     - Series × repeticiones: 2–3 × 10
> - **Control de escápula** — Retracción, serrato y trapecio inferior en rango seguro.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Isométricos suaves (según cirugía)**
>
> - **Isométricos de rotadores en rango neutro** — Submáximos, codo al costado, sin reproducir la posición protegida; introducir según autorización.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5 s
>
> **🚫 TODAVÍA NO**
>
> No fuerza contra resistencia pesada ni forzar el rango final. No la posición de riesgo. **SLAP reparado:** empezar bíceps solo muy suave cuando el cirujano lo autorice. **Tenodesis:** sin carga resistida de bíceps hasta ~8–10 semanas. **Bankart anterior:** rotación externa progresiva, sin llegar a la aprensión. **Bankart posterior:** rotación interna y aducción horizontal progresivas solo según el cirujano (a menudo tras ~10–12 semanas), sin empuje cargado. **Latarjet:** progresar rotación según unión del injerto; rotación interna resistida diferida.

- **Criterios para avanzar:** Rango recuperándose dentro de lo permitido sin aprensión, control escapular, autorización para iniciar fuerza.

### RUTA B · SEM 12–16 — Empezar la fuerza (fuerza resistida progresiva)

**Apoyo / cabestrillo:** Normal. Las ventanas son orientativas; la fuerza resistida se progresa **según la autorización del cirujano** (en Latarjet, tras unión ósea confirmada), no por calendario.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, cirugía y autorización; no es una rutina acumulativa._
>
> **Fuerza progresiva del manguito y la escápula**
>
> - **Isométricos → banda de rotadores en rango medio** — Progresión de resistencia, control concéntrico-excéntrico, sin posición de riesgo.
>     - Series × repeticiones: 3 × 12–15
>     - Tempo de retorno: 2–3 s
> - **Fortalecer la escápula** — Serrato, trapecio inferior, remo; base del hombro estable.
>     - Series × repeticiones: 3 × 10–12
> - **Bíceps progresivo (solo si autorizado)** — En SLAP reparado/tenodesis, iniciar carga de bíceps de forma gradual únicamente tras la autorización del cirujano.
>     - Series × repeticiones: 2–3 × 10–12
>
> **🚫 TODAVÍA NO**
>
> No pesos altos por encima de la cabeza ni la posición de lanzar cargada. No la posición protegida cargada. Mantener las restricciones propias de cada cirugía hasta la autorización.

- **Criterios para avanzar:** Fuerza de rotadores y escápula en progresión sin dolor ni aprensión, rango funcional, autorización para rango completo y trabajo por encima del hombro.

### RUTA B · MES 4–6 — Fuerza completa y retorno

**Apoyo / cabestrillo:** Normal; progresión por criterios y autorización, no por calendario.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, cirugía y autorización; no es una rutina acumulativa._
>
> **Fuerza en rango completo y por encima de la cabeza**
>
> - **Fuerza progresiva en rango completo** — Manguito, escápula y cadena; control en la posición de riesgo propia del tipo, progresando carga sin reacción.
>     - Series × repeticiones: 3–4 × 6–12
>     - RPE: 6–8/10
>
> **Potencia y gesto**
>
> - **Pliometría de brazo** — De menos a más; aterrizaje/recepción controlados; progresar volumen antes que amplitud.
>     - Series × repeticiones: 2–3 × 6–10
> - **Programa de lanzamiento / gesto del deporte** — Progresión por etapas; retorno según el cirujano (contacto típicamente ~6 meses; Latarjet tras unión confirmada por imagen).
>     - Dosificación individualizada
>
> **🚫 TODAVÍA NO**
>
> No contacto ni lanzar al máximo antes de cumplir los criterios Y del visto bueno del cirujano, aunque hayan pasado los meses. No subir volumen e intensidad a la vez. En Latarjet, no contacto sin unión ósea confirmada.

- **Criterios para avanzar:** Cumple los criterios de retorno (ver sección), con autorización del cirujano.

---

### Criterios para retorno al gesto y al deporte — hay que cumplir TODO

Las ventanas son orientativas; el tiempo es necesario, no suficiente, y no sustituye a los criterios. No existe un criterio objetivo único validado para la estabilización de hombro: el consenso de Berna 2022 ordena la decisión en varios dominios (salud, cargas, tolerancia a la carga, fuerza/rango, función/deporte y preparación psicológica) y señala la falta de evidencia de alta calidad; propone iniciar con ejercicio de cadena cerrada y baja carga en inestabilidad anterior. El tiempo de retorno suele situarse alrededor de ~5–6 meses (y ~6 meses o más para contacto), como referencia práctica dependiente del procedimiento y del cirujano, NO como alta universal. No certificar aptitud deportiva a partir de la escala Sinergia 0–10.

- **Fuerza:** rotación externa e interna comparables al lado sano. El **≥90% de simetría es una referencia habitual de algunas baterías, NO un alta universal** (no hay un umbral objetivo bien implementado y validado para estabilización de hombro). Para el retorno de alto riesgo (contacto, lanzamiento), **medir la fuerza con un método objetivo válido o derivar**, sin asumir sano el contralateral: un lado contralateral desentrenado infla la simetría y una debilidad bilateral puede dar un falso 100%. La escala Sinergia 0–10 no certifica simetría.
- **Estabilidad:** sin aprensión en la posición de riesgo propia del tipo (abducción + rotación externa —y extensión / extensión horizontal— en anterior; flexión + aducción + rotación interna y empuje en posterior); sin episodios de subluxación/luxación.
- **Función:** brazo por encima de la cabeza y gesto del deporte sin dolor; cuestionario de hombro en mejora. En lanzadores: **programa de lanzamiento por intervalos, progresado por criterios y respuesta (no por calendario)**; no se exige rango completo para iniciar la participación, pero sí restaurarlo antes del retorno pleno.
- **Preparación psicológica:** la escala SIRSI (Shoulder Instability-Return to Sport after Injury) es una medida **OPCIONAL de confianza/preparación**; úsela para informar la conversación, **no como un corte numérico de alta** (no fijar un umbral tipo ≥55 como criterio). Los atletas que retornan tienden a mayor preparación psicológica, pero el valor aislado no autoriza el retorno.
- **Si fue operado:** visto bueno del cirujano; **en Latarjet, no autorizar deporte de contacto sin unión ósea del injerto confirmada por imagen**; el deporte de contacto suele ubicarse ~6 meses, según el cirujano.

No equiparar una sola prueba con el alta. Una extremidad contralateral desentrenada puede inflar la simetría. Si faltan mediciones objetivas, derivar/coordinar evaluación. La autorización considera también la exposición gradual al entrenamiento, la fatiga, las tareas específicas, la confianza y el riesgo de reinjuria.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor y síntomas | EVA en reposo y actividad; dolor nocturno; localización; chasquido/enganche/bloqueo; sensación de "zafadura" o aprensión; respuesta inmediata y a 24 h. El episodio de inestabilidad y la aprensión prevalecen sobre el número. |
| Seguridad / neurovascular | Estado neurovascular distal (sensibilidad y fuerza de mano, pulso); descartar lesión nerviosa (axilar, plexo). En operado: herida, calor, secreción, fiebre. |
| ROM | Elevación, rotación externa e interna y aducción horizontal, activo y pasivo por separado; registrar el límite quirúrgico. Evaluar GIRD (déficit de rotación interna) y arco total en el lanzador. No forzar más allá de las restricciones ni reproducir la posición de riesgo. |
| Fuerza Sinergia 0–10 | Por grupo y lado: rotadores externos e internos, manguito, deltoides, estabilizadores escapulares (serrato, trapecios), bíceps según cirugía/tipo. Referencia clínica válida = 10; 5/10 ≈ estimación del 50% de esa referencia. No es MRC/Daniels, no es dinamometría/isocinético ni LSI; no asumir contralateral sano. Registrar "no evaluado" y motivo si está restringida. Un 9/10 clínico NO autoriza deporte. |
| Estabilidad y control | Observar discinesia escapular, control de la cabeza humeral y aprensión; NO aplicar pruebas provocativas de inestabilidad (aprensión/recolocación/carga-desplazamiento) sobre una reparación reciente ni sin autorización. |
| Función / deporte | Tareas por encima de la cabeza, gesto específico, tolerancia a la fatiga; cuestionarios (p. ej. Kerlan-Jobe en lanzadores; SIRSI como medida opcional de preparación psicológica, sin usar un corte numérico como criterio de alta) cuando disponibles. No certificar simetría con la escala clínica. |

### Progresión de la posición de riesgo y de la carga (regla práctica para todo el protocolo)

- **Control antes que rango, y rango antes que carga y velocidad.** Se entra a la posición de riesgo propia del tipo de forma gradual y controlada, al final; nunca se "prueba" cargada ni rápida antes de dominarla despacio.
- **Banda del manguito:** empezar con el **codo pegado al cuerpo** (toalla bajo la axila) en rango neutro; progresar el ángulo (hacia 90° de abducción en **plano escapular**, no en abducción pura) solo cuando no haya aprensión ni dolor. En inestabilidad posterior preferir el plano escapular a la flexión pura para no cargar el labrum posterior.
- **Posición de riesgo por tipo:** anterior = abducción + rotación externa (ABER) y extensión / extensión horizontal; posterior = flexión + aducción horizontal + rotación interna y el empuje; SLAP = carga del bíceps y rotación externa forzada por encima de la cabeza. No usar la progresión de un tipo para otro.
- **En lo operado**, el arco permitido, el tiempo de cabestrillo y el momento de introducir resistencia los define el cirujano; la unión ósea del Latarjet gatea el contacto.

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio. La fuerza del manguito y el control de la escápula son el tratamiento; los aparatos solo acompañan. Revisar piel, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos y, en operado, el material de fijación/ancla.

| Modalidad | Decisión y seguridad |
|---|---|
| Crioterapia | Útil tras la sesión y en fase irritable, 10–15 min orientativos, barrera y vigilancia cutánea; evitar hipersensibilidad al frío, isquemia o incapacidad de monitorizar. |
| Láser / fotobiomodulación | Analgesia como adyuvante, objetivo definido y manual verificado, protección ocular; evitar sospecha de infección, zona tumoral y herida/ancla no autorizada. |
| TENS | Analgesia selectiva para facilitar la función, piel íntegra y sensibilidad adecuada; no enmascarar dolor nocturno, aprensión ni signos de alarma. |
| Ultrasonido terapéutico | Pulsado si hay dolor local como adyuvante; **no térmico ni sobre las anclas de la reparación/tope óseo recientes** sin verificación específica. El metal no equivale a contraindicación universal, pero tampoco es permiso de uso. |
| TECAR / radiofrecuencia / diatermia | **No aplicar radiofrecuencia, diatermia ni TECAR térmica sobre las anclas de la reparación, el injerto/tope óseo, prótesis o marcapaso** sin validación específica de equipo, material, modalidad, estado tisular e indicación. El modo atérmico no es garantía. No extrapolar compatibilidad de onda corta a TECAR. |
| Ondas de choque | No aplicar sobre reparación/reconstrucción reciente; solo con indicación independiente y valoración especializada. |
| Calor superficial | Evitar en fase aguda/reactiva, herida o alteración sensitiva/perfusional; selectivo en tejido estable para preparar la movilidad. |
| NMES/EMS | Opcional para reeducar manguito/escápula si contracción visible/tolerable, piel íntegra y autorización; sin reproducir la posición protegida. |

Precaución (seguridad): **nada de radiofrecuencia, diatermia, TECAR térmica ni ultrasonido térmico sobre las anclas de la reparación, prótesis o marcapaso**; precaución con anticoagulación, cáncer activo, embarazo y trombosis. No modificar las políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no ha sido comprobada. No usar agentes para ocultar signos de complicación (episodio de inestabilidad, dolor nocturno creciente, infección).

### 🚩 Banderas rojas y actuación

En todas las fases; suspender la intervención y documentar. Las banderas rojas prevalecen sobre cualquier EVA o semáforo.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Luxación aguda / no reducida | Deformidad, bloqueo del movimiento, dolor intenso tras trauma con el hombro "fuera de lugar": no movilizar ni forzar; acudir a urgencias para reducción médica. (URGENCIA) |
| Compromiso neurovascular | Mano fría, pálida o azulada, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza/sensibilidad en brazo o mano, o dolor desproporcionado: acudir a urgencias de inmediato. (URGENCIA) |
| Lesión nerviosa aguda | Parálisis o "brazo muerto" **PERSISTENTE**, caída de muñeca/mano, anestesia tras luxación/trauma (lesión del plexo o del nervio axilar): no cargar ni probar; valoración urgente. (URGENCIA) |
| Infección sistémica grave (operado) | Hombro caliente e hinchado con fiebre/escalofríos y mal estado general, confusión o colapso: activar 911. (URGENCIA) |
| Embolia pulmonar (riesgo por inmovilización/cabestrillo postoperatorio) | Disnea súbita, dolor torácico, síncope o hipoxemia: llamar 911; no conducir. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Infección / herida (operado) | Hombro caliente e hinchado, secreción nueva o persistente, pus, dehiscencia, enrojecimiento en expansión, dolor/calor progresivo, fiebre: contactar al cirujano el mismo día; urgencias si no hay acceso. No esperar a que la fiebre sea alta. |
| Nuevo episodio de inestabilidad | El hombro se vuelve a "zafar" (luxación/subluxación) o el brazo se "muere" TRANSITORIAMENTE al lanzar ("dead arm" que cede): suspender, proteger y valoración el mismo día; retroceder de fase. (Un "brazo muerto" PERSISTENTE con parálisis/anestesia es urgencia neurológica — ver arriba.) |
| Trombosis venosa (sospecha) | Hinchazón, dolor/sensibilidad o calor en el brazo o la región (más con cabestrillo o inmovilización prolongada); puede no doler. Suspender ejercicio, masaje, estiramiento, calor y presoterapia; derivar a valoración médica urgente el mismo día. No usar Homans ni descartar por ausencia de dolor. |
| Déficit neurológico nuevo | Hormigueo, adormecimiento o pérdida de fuerza en el brazo o la mano que no cede: suspender y derivar. |
| Bloqueo mecánico doloroso | Chasquido con bloqueo o enganche que no cede: suspender, proteger y valorar. |

**⚠️ ÁMBAR:** pérdida de fuerza o de rango que no mejora o empeora, aprensión persistente, dolor nocturno que no cede, o falta de progreso: reevaluar y coordinar pronto con el cirujano. No forzar el rango ni la posición de riesgo si hay dolor agudo inexplicado o aprensión. No esperar al siguiente mes para comunicar un deterioro.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización, dolor nocturno, síntomas mecánicos (chasquido/bloqueo), sensación de "zafadura"/aprensión, respuesta a 24 h, función percibida y nuevas órdenes médicas. |
| O | Tipo y dirección (SLAP/anterior/posterior) y, si operado, cirugía y arco permitido; ROM A/P por plano, fuerza Sinergia por grupo/lado, control escapular, herida si evaluada; pruebas solo autorizadas. |
| A | Tipo/dirección y ruta (conservador u operado + cirugía), fase orientativa y restricciones, déficits reales, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, posición (codo al costado / plano escapular / ángulo), resistencia, series, reps, sostén, tempo, RPE, asistencia y educación; diferenciar clínica/casa y la respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión confirmar tipo/dirección, ruta, órdenes del cirujano, seguridad, respuesta previa y criterio para cada actividad. En el alta documentar objetivos alcanzados y plan de mantenimiento; el alta de vida diaria no equivale a autorización deportiva.

### Fuentes

- 2022 Bern Consensus Statement on Shoulder Injury Prevention, Rehabilitation, and Return to Sport for Athletes at All Participation Levels (JOSPT 2022), DOI 10.2519/jospt.2022.10952, PMID 34972489, https://www.jospt.org/doi/10.2519/jospt.2022.10952 . Identidad verificada por búsqueda web (2026-12-10); texto completo NO abierto (WebFetch a dominios de evidencia bloqueado). Sustenta: decisión de retorno por dominios; falta de evidencia de alta calidad; iniciar con cadena cerrada de baja carga en inestabilidad anterior; en lanzadores no se exige rango completo para participar pero sí restaurarlo antes del retorno pleno. Cifras finas NO cotejadas contra el texto completo.
- REGUIDE — Development of a rehabilitation guideline for patients undergoing an arthroscopic Bankart repair after traumatic anterior shoulder dislocation, focusing on diminishing apprehension: an international Delphi-based consensus study (JOSPT 2024), DOI 10.2519/jospt.2024.12106, PMID 38506709, https://www.jospt.org/doi/10.2519/jospt.2024.12106 . Identidad verificada por búsqueda web (2026-12-10); texto completo no abierto. Sustenta: exposición graduada a posiciones de aprensión, entrenamiento en posiciones que provocan estabilidad anterior y educación psicosocial en el Bankart reparado. 27 intervenciones de consenso Delphi; no es ECA.
- ASSET — The American Society of Shoulder and Elbow Therapists' Consensus Rehabilitation Guideline for Arthroscopic Anterior Capsulolabral Repair of the Shoulder (JOSPT 2010), https://www.jospt.org/doi/10.2519/jospt.2010.3186 . Marco por etapas: inmovilización relativa ~6 semanas; fase 3 ~semana 12; pliometría/rango final solo si el paciente lo necesita. Guía más antigua, no específica por procedimiento.
- Otley et al. Return to Sport After Shoulder Stabilization Procedures: A Criteria-Based Testing Continuum to Guide Rehabilitation and Inform Return-to-Play Decision Making (Arthroscopy, Sports Medicine, and Rehabilitation, 2022; Nivel V, opinión de expertos), PMC8811525. Identidad verificada por búsqueda web (2026-12-10); texto completo no abierto. Sustenta la ausencia de criterios objetivos bien implementados más allá de simetría gruesa de fuerza/rango y el marco temporal de ~6 meses; la batería y los tiempos se individualizan.
- Preparación psicológica para el retorno al deporte tras estabilización de hombro — papel de la escala SIRSI. Revisión sistemática 2025, PMID 41049672 (https://pubmed.ncbi.nlm.nih.gov/41049672/); escala original SIRSI validada (Gerometta et al., PMID 28707114). Identidad verificada por búsqueda web (2026-12-10); texto completo no abierto. Sustenta: la SIRSI es la medida de preparación psicológica más usada y los atletas que retornan tienden a mayor preparación; **se usa como medida opcional de confianza, SIN un corte numérico de alta** (el ≥55 de Rev01 se RETIRÓ: no se usa como criterio y la cita PMC12154531 no se pudo verificar → retirada por no verificable, T4).
- Mathew & Lintner. Superior Labral Anterior to Posterior (SLAP) Tear Management in Athletes (Open Orthopaedics Journal, 2018), PMID 30197712, PMC6110067, https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6110067/ . Identidad verificada por búsqueda web (2026-12-10); texto completo no abierto. Revisión narrativa: en lanzadores el retorno al lanzamiento es más frecuente con manejo no quirúrgico que con cirugía; el tratamiento está sin resolver. No justifica elegir técnica por edad o por ser lanzador (modificadores, no decisión).
- Return to Play Following Nonsurgical Management of SLAP Tears: A Systematic Review (JSES 2022), https://www.jshoulderelbow.org/article/S1058-2746(22)00148-3/fulltext . El manejo no quirúrgico exitoso se asoció a más sesiones de terapia (~20 vs ~8); factores de fracaso: mayor edad, pitcher, inicio traumático, test de compresión-rotación positivo, lesión del manguito asociada y mayor duración de síntomas. Programas no estandarizados.
- Hu et al. Arthroscopic Bankart Repair vs Conservative Treatment for First-Time Traumatic Anterior Shoulder Dislocation: Systematic Review and Meta-analysis (Eur J Med Res, 2023), DOI 10.1186/s40001-023-01160-0, PMC10373227, https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10373227/ . Identidad verificada por búsqueda web (2026-12-10); texto completo no abierto. La cirugía reduce la recidiva (re-luxación ~7.5% vs ~37.8%); el manejo conservador es razonable en baja demanda. El contexto favorece individualizar por paciente/demanda; el cirujano decide.
- Protocolos institucionales de estabilización posterior de hombro (p. ej. MOON / Universidad de Iowa, https://orthopedics.medicine.uiowa.edu/sites/orthopedics.medicine.uiowa.edu/files/2024-08/MOON%20Post%20Stab%20PT%20Protocol.pdf ; OrthoArizona; sistemas universitarios). Búsqueda web 2026-12-10: coinciden en PROTEGER la posición posterior (evitar flexión + aducción horizontal + rotación interna y carga) y en limitar el arco al inicio, pero **los grados y las semanas VARÍAN ampliamente** (p. ej. flexión ~90° al inicio, cabestrillo ~6 sem, rotación interna/aducción diferidas ~8–12 sem en algunos; rotación interna libre ~sem 10 en otros). **No hay un cronograma universal** → rige la orden del cirujano. Protocolos institucionales, no ECA; URLs no abiertas (identidad no cotejada individualmente).
- Posterior Shoulder Instability (Physiopedia), https://www.physio-pedia.com/Posterior_Shoulder_Instability . Recurso terciario (no revisado por pares); manejo conservador: educación para evitar flexión + aducción + rotación interna. Usado solo como apoyo cualitativo, no como fuente de cifras.
- Protocolos quirúrgicos de reparación de SLAP, tenodesis del bíceps, Bankart y Latarjet (handouts institucionales/quirúrgicos revisados por búsqueda): coinciden en inmovilización ~4–6 semanas; en tenodesis evitar flexión/supinación activas ~6 semanas y carga de bíceps hasta ~8–10 semanas; en SLAP reparado restricción de bíceps ~8 semanas; en Latarjet protección de la unión ósea (~6–12 semanas) y del subescapular, contacto ~5–6 meses tras unión. Son protocolos específicos de cirujano, con tiempos variables → todos (C) decisión del cirujano; cifras [verificar].

**Nota interna (Rev02, 2026-12-10):** revisión de literatura dirigida, NO revisión sistemática completa. En esta ronda se verificó la **identidad** (título/autor/año/DOI o PMID) de Bern 2022 (PMID 34972489), REGUIDE (PMID 38506709), PMC8811525 (Otley 2022), PMC6110067 (Mathew & Lintner 2018, PMID 30197712), PMC10373227 (Hu 2023) y la SIRSI (PMID 41049672) por **búsqueda web**; **ningún texto completo se abrió** (WebFetch a pmc/pubmed/jospt bloqueado por red del entorno) → toda cifra fina queda SIN cotejar contra el documento. **Se RETIRÓ la cita PMC12154531 (no verificable, T4)** y el **corte SIRSI ≥55** como criterio; la SIRSI queda como medida opcional de confianza. **Se reemplazó la URL única de protocolo posterior** por la constatación (verificada por búsqueda) de que los cronogramas posteriores VARÍAN entre protocolos → sin arco ni semanas universales. Dosificaciones, semáforo y ventanas son propuestas (B) para validación de Carlos y del equipo quirúrgico; los tiempos y límites del operado son (C) decisión del cirujano. No es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener la bibliografía en la fuente maestra, oculta del lector según convención.
- Guía original Sinergia: Guia_Master_Hombro — labrum y estabilidad (SLAP e inestabilidad), guía por tipo (4 páginas), referencia interna de Drive, autoría Lic. Carlos Fernando Aranda González (Céd. Prof. 10940863). Se conservan la tipificación (SLAP / inestabilidad anterior), las rutas conservadora (M1–M5) y operada, las restricciones por tipo, los agentes físicos "acompañan, no sustituyen", los criterios de retorno y las señales de alarma. **Cambios Rev02 (resoluciones 09.1–09.6 + T1–T7):** (1) candado ANTERIOR ampliado a **extensión / extensión horizontal** además de ABER (09.2); (2) candado POSTERIOR y arco/semanas presentados como referencia institucional que VARÍA, **sin 10–12 sem ni arco universal** (09.3); (3) **Latarjet: evitar ABER hasta unión ósea y NO contacto sin consolidación confirmada** (09.4); (4) **timeline reconciliada** diferenciando activación/isométricos submáximos (sem 4–12) de fuerza resistida (~sem 12–16), gatilladas por el cirujano (09.5 / MEDIO-1); (5) edad/lanzador son **modificadores, no deciden** la cirugía/tenodesis (09.6); (6) **SIRSI opcional sin corte ≥55**; (7) lanzamiento **por intervalos y criterios**, no calendario; (8) **semáforo dividido** conservador (≤4/>4–6/>6) vs operado (0–3/>3–5/>5) con la lógica por respuesta (T1), y override del operado (orden del cirujano prevalece); (9) fuerza de retorno de alto riesgo por **medición objetiva/derivación**, ≥90% no es alta universal (T3); (10) **banderas: EP→911 y TVP mismo día** (T2), "dead arm" separado en transitorio (inestabilidad) vs persistente con parálisis/anestesia (urgencia neurológica); (11) limpieza de citas (retirada PMC12154531, identidades verificadas por búsqueda, texto completo no abierto, T4). Se mantiene que la orden del cirujano prevalece y que las restricciones NO se transfieren entre tipos.
## 🦾 CODO — epicondilalgia, post-fractura/luxación, LCU/Tommy John, bursitis olecraniana y túnel cubital

> **Material de referencia, NO prescripción automática.** Las fases se avanzan por **CRITERIOS** (dolor, ROM, fuerza, tolerancia a la carga), no por calendario; los tiempos son hitos orientativos. Individualizar por edad, demanda deportiva/laboral, tipo de tejido, manejo conservador vs post-quirúrgico y `seguridadClinica`. Evidencia 2021–2026 + fundacionales citados por nombre. Los números finos marcados **[verificar]** provienen de resúmenes y deben cotejarse con el texto completo.

### 0. Principios transversales de la rehabilitación de codo

> **Aplican las reglas de oro del inicio** (criterios > calendario · la carga es el motor · semáforo del dolor). Lo **específico del codo**:

- **El motor cambia por cuadro:** en las tendinopatías (epicondilalgias) es la **CARGA progresiva**; en trauma (fractura/luxación) es el **movimiento activo temprano controlado**. Los agentes físicos son coadyuvantes.
- **El codo es muy propenso a la RIGIDEZ y a la osificación heterotópica (OH):** (1) movilizar pronto y de forma controlada tras trauma; (2) **NO forzar con estiramiento pasivo agresivo** (empeora la OH y la rigidez).
- **Recuperar la EXTENSIÓN es prioridad** tras trauma: el codo tiende a quedar en **flexo** (déficit de extensión), lo más incapacitante funcionalmente.
- **Termómetro de la tendinopatía:** la **rigidez/dolor matutino** y el dolor a las 24 h post-carga mandan; dolor **estable ≤3–5/10 que no empeora a las 24 h** = progresar; dolor creciente, hinchazón o pérdida de ROM = retroceder.
- **ROM normal del codo (goniometría):** extensión 0° / flexión ~140–150°; pronación ~80–85° / supinación ~85–90°. **Arco funcional (Morrey):** flexión 30°–130° y 50°–50° de pronosupinación cubren la mayoría de las AVD → objetivo mínimo realista.

---

### 2. Epicondilalgia MEDIAL (codo de golfista; tendinopatía de la masa flexora-pronadora)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Tendinopatía de la masa flexora-pronadora (codo de golfista, epicondilalgia medial), en el origen flexor-pronador común; análoga a la lateral pero menos frecuente. Diagnóstico principalmente clínico; ~85–95% responden a conservador [verificar].
>
> **⛔ Contraindicaciones / cuándo derivar:** Clave diferencial = coexistencia frecuente con neuropatía del nervio cubital → SIEMPRE explorar el cubital; si hay síntomas cubitales, tratar también el túnel cubital (sección 7). Corticoide con las mismas reservas que en la lateral (empeora a largo plazo). Imagen/electrodiagnóstico reservados a duda, sospecha de cubital o fracaso terapéutico.
>
> **⚠️ Precauciones:** Mismo esquema que la lateral = carga progresiva de flexores-pronadores (isométrico → excéntrico → concéntrico-excéntrico → HSR) + abordar contribuyentes proximales. NO estiramiento ni valgo provocador agresivo si hay irritación cubital; evitar maniobras que compriman el cubital. No retornar al swing/lanzamiento antes de fuerza simétrica (prensión indolora ≥90% contralateral).

Análoga a la lateral pero en el origen flexor-pronador común (epicóndilo medial). Menos frecuente. **Clave diferencial: coexistencia frecuente con afectación del nervio cubital** (síndrome del túnel cubital) → siempre explorar el cubital.

#### Diagnóstico clínico
Diagnóstico **principalmente clínico**: dolor con **flexión resistida de muñeca y pronación resistida del antebrazo**, más dolor a la palpación **5–10 mm distal y anterior al epicóndilo medial** (origen flexor común). El **test de Polk** ayuda a diferenciar medial vs lateral. Las pruebas provocadoras son útiles pero **carecen de validación estandarizada** → juicio clínico (revisión UK de epicondilitis medial 2024; revisión "current concepts" 2025). Imagen (eco/RM/electrodiagnóstico) reservada a duda diagnóstica, sospecha de cubital o fracaso terapéutico. Las **calcificaciones** se asociaron a más dolor, antecedente de infiltración y **neuropatía cubital combinada** [verificar].

#### Manejo
- **~85–95% responden a tratamiento conservador** [verificar]; recuperación típica 3–6 meses.
- Mismo esquema que la lateral: **carga progresiva de flexores-pronadores** (isométrico → excéntrico → concéntrico-excéntrico → HSR). Protocolo representativo (ensayo registrado 2026, NCT07582510): sem 1–2 isométricos 4–5×30–45 s; sem 3–4 excéntrico 3×15; sem 5–6 concéntrico-excéntrico 3–4×10–12; sem 7–8 HSR ~70–85% 1RM [verificar].
- **Manejo de carga** (la lesión aparece cuando intensidad/frecuencia/volumen exceden la capacidad de recuperación) + abordar **contribuyentes proximales** (columna torácica rígida, manguito débil, mecánica de golf/lanzamiento que vuelca fuerza al codo).
- Educación, ergonomía; ortesis de contrafuerza medial como coadyuvante; corticoide con las **mismas reservas** que en la lateral (empeora a largo plazo).
- **Si hay síntomas cubitales** (parestesias 4º–5º dedo, Tinel/flexión positivos): tratar también el túnel cubital (sección 7) y evitar maniobras que lo compriman.

#### Fases por criterios — epicondilalgia medial
Idénticas en lógica a la lateral: **Fase 1** control de síntomas (isométricos indoloros, descarga, tratar cubital si aplica) → **Fase 2** carga progresiva flexor-pronadora → **Fase 3** retorno al gesto (swing de golf, lanzamiento) con criterio de **prensión indolora ≥90% contralateral** y gesto tolerado sin recaída a 24–48 h. *NO:* estiramiento/valgo provocador agresivo si hay irritación cubital; retorno al swing antes de recuperar fuerza simétrica.

---

### 3. Rehabilitación POST-FRACTURA y POST-LUXACIÓN de codo + RIGIDEZ

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Rehabilitación tras fractura y/o luxación de codo —simple (conservadora) o compleja/fractura-luxación incl. tríada terrible (dirigida por cirujano)— y del codo rígido post-traumático. El codo es la articulación más propensa a rigidez post-traumática.
>
> **⛔ Contraindicaciones / cuándo derivar:** Osificación heterotópica (OH) = pérdida PROGRESIVA de ROM, dolor al final del rango, calor local o plateau que retrocede → NO forzar, imagen (Rx), valorar con cirujano. Compromiso neurovascular / sospecha de síndrome compartimental (dolor al estiramiento pasivo, parestesias, tensión, alteración de pulso/palidez) → urgente. Fractura oculta, infección (artritis séptica), rotura tendinosa completa (bíceps/tríceps distal).
>
> **⚠️ Precauciones:** Principio rector = movilización activa temprana controlada, recuperar la EXTENSIÓN (el codo tiende al flexo, lo más incapacitante) y NO forzar. PROHIBIDO el estiramiento pasivo agresivo / forzar la extensión (agravan OH y rigidez). En inestabilidad, evitar los últimos ~30° de extensión (zona vulnerable) [verificar] y valgo/varo. En luxación compleja/tríada la rehab la dirige el cirujano según la estabilidad lograda (límites de brida por protocolo). Férulas estáticas progresivas solo en plateau, con tensión baja y mantenida.

El codo es la articulación más propensa a rigidez post-traumática. **Principio rector: movilización activa temprana controlada; recuperar extensión; NO forzar.**

#### Luxación SIMPLE (sin fractura asociada) — manejo conservador
- **Movilización funcional temprana (dentro de ~7 días)** es superior a la inmovilización con yeso >2 semanas (consenso SMDA-SEC; revisiones sistemáticas, p. ej. PMC8899322; RCT multicéntrico FuncSiE):
  - Tasa de **re-luxación similar** (~**1.3%** movilización temprana vs ~**2.2%** yeso) [verificar].
  - **Menos osificación heterotópica (~36% vs ~54%)** [verificar].
  - **Recuperación más rápida de ROM, función y retorno al trabajo** (a cambio de algo más de dolor en las primeras ~6 semanas).
- **Posición "overhead" (supino con el brazo hacia el techo):** usar la gravedad para **coaptar/estabilizar** la articulación mientras se hace flexo-extensión activa temprana, protegiendo de varo/valgo y de la inestabilidad rotatoria posterolateral.
- **Fases orientativas (criterio, no calendario):**
  - **Fase 1 (~0–3 sem):** ROM activa/activa-asistida protegida, preferible en posición overhead; **flexión sin límite**, pronosupinación activa-asistida, **extensión graduada según la inestabilidad** (evitar los **últimos ~30° de extensión** si hubo inestabilidad, es la posición más vulnerable). *NO:* ROM pasiva forzada, valgo/varo, estiramiento agresivo.
  - **Fase 2 (~3–6 sem):** estabilidad articular habitual hacia la 3ª–4ª semana; ROM activa/activa-asistida con el codo en posición dependiente (sentado/de pie), ampliar extensión, iniciar isométricos.
  - **Fase 3 (~desde 6 sem):** ROM sin límites, fuerza y resistencia progresivas, retorno a actividades. *Criterio de retorno deportivo:* fuerza **85–90% del lado sano** [verificar].
- Alternativa más conservadora (protocolo tipo Lervick): férula a 90° 3–4 días sin ROM pasiva, luego brida articulada 15°–90° abriendo a 0°–flexión completa entre semanas 2–6 [verificar].

#### Luxación COMPLEJA / fractura-luxación (incluida la TRÍADA TERRIBLE)
- **Tríada terrible** = luxación posterolateral + **fractura de cabeza radial** + **fractura de apófisis coronoides** (± lesión del complejo ligamentario lateral/LCL). Suele requerir **cirugía** (reparación/reemplazo de cabeza radial, fijación de coronoides, reparación del LCL ± LCU). **No existe un protocolo único estandarizado**; la rehab la **dirige el cirujano** según la estabilidad lograda intraoperatoria.
- **Riesgo de OH mucho mayor:** OH radiográfica en **~20% de las fracturas-luxaciones** vs ~**3%** de las luxaciones simples [verificar]. **Las manipulaciones repetidas y el estiramiento pasivo forzado agravan la OH y la rigidez** (caso documentado de tríada descuidada).
- **Fases orientativas (siempre según el cirujano):**
  - **Temprana (~0–3/6 sem):** valva/férula posterior breve, luego **brida articulada** con límites (típico ~30°–120°); **evitar los últimos ~30° de extensión × ~4 semanas** (zona inestable); posición overhead; movilidad de mano/muñeca/dedos.
  - **Media (~3/6–12 sem):** ampliar límites de la brida de forma gradual (p. ej. ~10°/semana), aumentar supinación, iniciar isométricos (muñeca, flexo-extensores, hombro). *NO:* valgo/varo resistido, estiramiento pasivo agresivo.
  - **Tardía (~desde 12 sem):** ROM completa, fortalecimiento graduado, retorno a AVD (3–6 meses); impacto alto/contacto diferido.

#### RIGIDEZ post-traumática del codo (déficit de extensión prioritario)
- **Movimiento activo y activo-asistido** es la base; **el movimiento activo temprano previene el engrosamiento del líquido inflamatorio y la rigidez** (revisión del codo rígido post-traumático, PMC8261251).
- **Férulas estáticas progresivas / turnbuckle:** reservadas para **plateau** (cuando el ejercicio manual no logra avanzar la ROM), aplicando **tensión baja y mantenida/prolongada**, NO estiramiento forzado breve. Se usan típicamente desde las ~6–12 semanas y **antes de que el tejido capsular madure (ventana ~6 meses)**; pasado ese punto sin avance, considerar escalar (liberación quirúrgica).
- **Qué NO hacer:** estiramiento pasivo agresivo, "forzar" la extensión, cargas altas para "romper" la rigidez → desencadenan dolor, derrame y **OH**.
- **Priorizar la extensión:** el codo tiende al flexo; perder extensión es más incapacitante que perder los últimos grados de flexión.

---

### 4. Inestabilidad del LIGAMENTO COLATERAL CUBITAL (LCU/UCL) / valgo en lanzadores

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Inestabilidad del ligamento colateral cubital (LCU/UCL) por sobrecarga en valgo repetitiva (béisbol, lanzadores, jabalina, voleibol). Parciales / grado I–II → conservador; roturas completas o alta demanda (lanzador) → reconstrucción del LCU (cirugía de Tommy John).
>
> **⛔ Contraindicaciones / cuándo derivar:** Cirugía indicada tras inestabilidad recurrente o fracaso de ≥12 semanas de rehab integral. Dolor medial en valgo o inestabilidad que no cede → derivar (la RM con artrografía tiene la mayor exactitud por imagen para roturas del LCU). Descartar banderas rojas del codo (sección 9).
>
> **⚠️ Precauciones:** La causa más común de fracaso es el retorno prematuro al lanzamiento. El programa de lanzamiento por intervalos es una progresión por CRITERIOS (tolerancia, mecánica, ausencia de dolor), no una fecha fija. En reconstrucción: proteger el injerto (brida) en fase 1, dirigido por cirujano; lanzamiento por intervalos ~4–5 meses, retorno a competición ~12–18 meses [verificar]. Fortalecer cadena cinética y flexores-pronadores (Thrower's Ten).

Sobrecarga en **valgo** repetitiva (béisbol, lanzadores, jabalina, voleibol). El LCU (fascículo anterior) es el estabilizador primario al valgo entre ~20°–120° de flexión.

#### Manejo conservador vs reconstrucción (Tommy John)
- **Parciales / grado I–II:** la gran mayoría responde a **tratamiento conservador** (reposo relativo del lanzamiento, fortalecimiento de la cadena cinética y de flexores-pronadores, **Thrower's Ten**, control motor del hombro/core, luego **programa de lanzamiento por intervalos**); retorno típico **3–4 meses** [verificar]. Cirugía indicada tras **inestabilidad recurrente o fracaso de ≥12 semanas** de rehab integral.
- **Roturas completas / alta demanda (lanzador):** **reconstrucción del LCU (cirugía de Tommy John)**, injerto a través de túneles óseos.
- **Rehab de la reconstrucción (por fases, dirigida por cirujano):**
  - **Fase 1 (~0–6 sem):** proteger el injerto (brida), restaurar ROM, isométricos ligeros.
  - **Fortalecimiento progresivo** y Thrower's Ten.
  - **Programa de lanzamiento por intervalos** iniciando ~**4–5 meses** (tiros cortos → progresión de distancia → lanzamiento desde el montículo más tarde).
  - **Retorno a competición ~12–18 meses** [verificar].
  - **La causa más común de fracaso es el retorno prematuro al lanzamiento.** El programa por intervalos es una **progresión por criterios** (tolerancia, mecánica, ausencia de dolor), no una fecha fija.

#### Pruebas clínicas (valgo/LCU) — ver sección 8
- **Moving valgus stress test (O'Driscoll et al., Am J Sports Med 2005):** codo en valgo mantenido mientras se lleva de flexión máxima a extensión; positivo si reproduce dolor medial en el "arco doloroso" ~120°→70°. Reportado **sens ~100%, espec ~75%** en el estudio original (n=21; espec basada en solo 4 casos → **imprecisa**) [verificar].
- **Test de estrés en valgo (estático)** y **maniobra de "ordeño" (milking maneuver).** Las pruebas provocadoras pueden ser **poco específicas**; la **RM con artrografía (RMA)** tiene la mayor exactitud por imagen para roturas del LCU.

---

### 5. Bursitis olecraniana

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Inflamación de la bursa del olécranon. Primera decisión clínica obligada: ¿SÉPTICA o aséptica?
>
> **⛔ Contraindicaciones / cuándo derivar:** Sospechar SÉPTICA ante calor, eritema, dolor marcado, fiebre, fluctuación o antecedente de trauma/herida/break de piel → aspiración con análisis del líquido (Gram, cultivo, recuento) y manejar como séptica hasta descartar; séptica = antibiótico (cobertura Staphylococcus/Streptococcus), no tratar con agentes físicos. La infiltración de corticoide es controvertida y poco recomendada (riesgo de bursitis séptica iatrogénica, atrofia y despigmentación cutánea).
>
> **⚠️ Precauciones:** Aséptica = conservador de primera línea: reposo relativo, EVITAR apoyar/recargar el codo, compresión/acolchado, hielo, AINE si precisa. Cirugía (bursectomía) reservada al fracaso del tratamiento conservador, incluso en sépticas. Evidencia robusta escasa en la aséptica.

Inflamación de la bursa del olécranon. **Primera decisión clínica: ¿SÉPTICA o aséptica?**

#### Diferenciar séptica de aséptica (bandera roja)
Sospechar **séptica** ante **calor, eritema, dolor marcado, fiebre, fluctuación, antecedente de trauma/herida o break de piel**. Ante la duda → **aspiración con análisis del líquido (Gram, cultivo, recuento)** y manejo como séptica hasta descartar.

#### Manejo
- **Aséptica:** **conservador de primera línea** — reposo relativo, **evitar apoyar/recargar el codo**, compresión/acolchado, hielo, AINE si precisa. **Infiltración de corticoide controvertida y poco recomendada** por riesgo de **bursitis séptica iatrogénica, atrofia y despigmentación cutánea**. Falta de evidencia robusta para la aséptica (revisión J Hand Surg 2021).
- **Séptica:** **antibiótico** cubriendo *Staphylococcus* y *Streptococcus*. La **aspiración** es debatida (algunos datos apoyan antibiótico empírico sin aspirar en casos no complicados); **≤7 días de antibiótico** tan eficaz como pautas más largas en una cohorte [verificar]. **Cirugía (bursectomía) reservada** a fracaso del tratamiento conservador, incluso en sépticas.

---

### 7. Atrapamiento del nervio cubital en el codo (síndrome del túnel cubital)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Atrapamiento del nervio cubital en el codo (síndrome del túnel cubital), 2ª neuropatía por compresión más frecuente del miembro superior: parestesias/entumecimiento en 4º–5º dedos, dolor medial, debilidad de intrínsecos en casos avanzados; se agrava con la flexión mantenida del codo y al apoyarse en el codo. Conservador = primera línea en leve/moderado.
>
> **⛔ Contraindicaciones / cuándo derivar:** Cirugía (descompresión ± transposición) si falla el conservador, hay debilidad/atrofia o compromiso axonal en electrodiagnóstico. El estudio de neuroconducción (enlentecimiento a través del codo) es el hallazgo distintivo.
>
> **⚠️ Precauciones:** La educación + modificación de actividad (evitar la flexión sostenida del codo y el apoyo sobre el codo) es probablemente el componente más eficaz / el motor del tratamiento. Férula nocturna en extensión relativa (~45°, evitando la flexión completa) × ~3 meses. Deslizamientos neurales del cubital SUAVES, SIN provocar síntomas.

Segunda neuropatía por compresión más frecuente del miembro superior. Síntomas: parestesias/entumecimiento en **4º–5º dedos**, dolor medial del codo, debilidad de intrínsecos en casos avanzados; se agravan con la **flexión mantenida del codo** y con apoyarse en el codo.

#### Manejo conservador (primera línea en leve/moderado)
- **Educación + modificación de actividad** (evitar flexión sostenida del codo y el apoyo sobre el codo) — probablemente el componente más eficaz.
- **Férula nocturna en extensión relativa (~45°, evitando la flexión completa)** × ~3 meses.
- **Deslizamientos neurales del cubital (nerve gliders/sliders)** suaves, sin provocar síntomas.
- **Evidencia:** el ensayo aleatorizado clásico (Dellon et al., ~1989/1993; n=70, leve-moderado) encontró **sin diferencia relevante** entre férula nocturna, deslizamientos y control; **~89.5%** mejoró a 6 meses, sugiriendo que **la educación es el motor** y que férula/deslizamientos añaden poco por encima [verificar]. Serie de casos con ortesis rígida a 45° × 3 meses + modificación de actividad: **~88% de éxito** (21/24 miembros) [verificar]. Revisión sistemática 2022: mejoría en ~66% [verificar].
- **Cirugía (descompresión ± transposición)** si falla el conservador, hay debilidad/atrofia o compromiso axonal en electrodiagnóstico.

#### Pruebas clínicas (cubital) — ver sección 8
- **Test de flexión del codo** (flexión máxima + muñeca neutra/extendida, mantenido ~30–60 s; reproduce parestesias) y **Tinel** sobre el surco cubital. El **estudio de neuroconducción** (enlentecimiento a través del codo) es el hallazgo distintivo. **Tinel tiene alto VPN** (útil para descartar) pero exactitud variable.

---

### 8. Pruebas / evaluación clínica (resumen)

| Prueba | Cuadro | Maniobra (positivo = reproduce dolor/síntoma) | Exactitud (aprox.) [verificar] |
|---|---|---|---|
| **Cozen** | Epicondilalgia lateral | Extensión resistida de muñeca (puño, desv. radial), codo ~90° | Sens alta ~84–91%; espec baja → **descartar** |
| **Maudsley** | Epicondilalgia lateral | Extensión resistida del 3er dedo | Sens ~70–88% |
| **Mill** | Epicondilalgia lateral | Estiramiento pasivo: codo extendido, antebrazo pronado, flexión de muñeca | **Espec alta ~100%**, sens ~53–76% → **confirmar (rule-in)** |
| **Test de epicondilalgia medial** | Epicondilalgia medial | **Flexión resistida de muñeca + pronación resistida** del antebrazo; dolor a la palpación 5–10 mm distal/anterior al epicóndilo medial | Clínico; sin validación estandarizada |
| **Polk** | Medial vs lateral | Diferencia por dirección de carga que reproduce dolor | Diferencial, no de exactitud |
| **Moving valgus stress (O'Driscoll 2005)** | LCU/valgo | Valgo mantenido + flexión→extensión; dolor medial ~120°→70° | Sens ~100%, espec ~75% (n pequeño) |
| **Valgus stress estático / milking** | LCU/valgo | Valgo a ~20–30° flexión / traccionar pulgar con codo flexionado+supinado | Variable, puede ser poco específico |
| **Test de flexión del codo** | Túnel cubital | Flexión máxima sostenida ~30–60 s → parestesias 4º–5º dedo | Sens 36–93%, espec 40–99% (heterogéneo) |
| **Tinel (surco cubital)** | Túnel cubital | Percusión sobre el cubital → parestesias distales | Sens ~62–70%, espec ~53–98%; **alto VPN** |
| **Goniometría** | Todos (trauma) | Flexión/extensión y pronosupinación; **el déficit de extensión es clave** | Normal: ext 0°/flex ~140–150°; pro/sup ~80–90° |

**Imagen:** ecografía (primera línea en epicondilalgias), RM/RMA (LCU, duda), radiografía (fractura, OH, cuerpos libres), electrodiagnóstico (cubital).
**Medidas de resultado:** fuerza de **prensión indolora** (Jamar) y PRTEE/VAS en epicondilalgias; ROM goniométrica y DASH/QuickDASH en trauma/rigidez; programa de lanzamiento por intervalos superado en LCU.

---

### 9. BANDERAS ROJAS (derivar / no progresar / imagen)

- **Osificación heterotópica (OH):** **pérdida PROGRESIVA de ROM** tras fractura/luxación (sobre todo si aparece dolor al final del rango, calor local, plateau que retrocede) → **NO forzar**, imagen (Rx), valorar con cirujano. Mayor riesgo en fracturas-luxaciones (~20%) y tríada terrible.
- **Fractura oculta:** dolor desproporcionado, imposibilidad de cargar/mover, tras trauma con Rx inicial dudosa.
- **Compromiso neurovascular:** déficit o progresión en **cubital, mediano (incl. interóseo anterior) o radial (incl. interóseo posterior/PIN)**; alteración de pulso, relleno capilar, palidez, dolor isquémico → **urgente** (sospecha de síndrome compartimental tras trauma: dolor al estiramiento pasivo, parestesias, tensión → emergencia).
- **Infección:** **bursitis séptica** (calor/eritema/fiebre/fluctuación) y **artritis séptica** (codo caliente, derrame, dolor a cualquier micro-movimiento, fiebre) → no tratar con agentes físicos; derivar.
- **Otras:** rotura tendinosa aguda completa (distal del bíceps/tríceps — defecto palpable, equimosis), masa de tejidos blandos, dolor nocturno/en reposo progresivo o síntomas sistémicos (sospecha de tumor), artropatía inflamatoria.

---

### 10. Seguridad de agentes físicos (liga con `seguridadClinica`)

Los agentes físicos son **coadyuvantes**. Rige la **seguridad transversal (PARTE 0b)** y el campo `seguridadClinica`/alerta de metal del expediente. **Específico del codo:**

- **Material de osteosíntesis / implante metálico:** aplica la regla de metal (nada térmico —RF/diatermia/tecar/US térmico— sobre el material; el metal se sobrecalienta → quemadura profunda, daño óseo/periimplante). *Matiz de la literatura:* el **US terapéutico no está absolutamente contraindicado sobre metal** según revisiones basadas en evidencia (precauciones por ondas estacionarias), pero **la regla conservadora de la clínica se mantiene: no aplicar modalidad térmica sobre la osteosíntesis.** Tecar/RF **atérmica** y láser pueden usarse **lejos del material** con criterio.
- **Riesgo de OH con calor agresivo:** en el periodo post-traumático temprano, **evitar calor profundo agresivo y estiramiento pasivo vigoroso** (ambos favorecen la OH). Preferir movimiento activo controlado.
- **Marcapaso / DAI / neuroestimulador / implante coclear:** **NUNCA** diatermia (onda corta/microondas) ni **tecar/RF**; **electroterapia (TENS/EEM) y US cerca del dispositivo contraindicados/con cautela extrema**; **ESWT: no dentro de ~3 m de una persona con implante electrónico** [verificar].
- **Ondas de choque (ESWT):** la no térmica puede aplicarse **cerca de** metal, pero **evitar sobre pulmón, grandes vasos/nervios, placas de crecimiento abiertas**, en **rotura tendinosa aguda**, **embarazo**, **coagulopatía/anticoagulación**, **malignidad** en la zona.
- **Contraindicaciones generales de diatermia/US térmico:** embarazo (sobre útero/pelvis-abdomen), malignidad conocida/sospechada en la zona, TVP activa, infección activa, isquemia/enfermedad vascular periférica, zonas con sensibilidad alterada, ojos/gónadas; **US no sobre fisis abiertas** en niños.
- **Anticoagulación:** cautela con ESWT, punción seca/electropunción, MEP y técnicas que puedan sangrar; valorar riesgo.

**Regla operativa:** si el expediente marca metal/osteosíntesis, marcapaso/DAI, anticoagulación, cáncer o embarazo, el plan de agentes físicos debe documentar la alternativa segura elegida (p. ej. tecar atérmica lejos del material, láser, electroterapia analgésica fuera de zona de implante electrónico) y **la carga/ejercicio sigue siendo el tratamiento principal**.

---

### Fuentes

- Academy of Hand and Upper Extremity PT & Academy of Orthopaedic PT (APTA). **Lateral Elbow Pain and Muscle Function Impairments: Clinical Practice Guidelines.** *JOSPT* 2022;52(12):CPG1–CPG111. https://www.jospt.org/doi/10.2519/jospt.2022.0302
- **Physical Therapy for People with Lateral Elbow Tendinopathy: Using the Evidence to Guide MSK Rehabilitation Clinical Practice.** *JOSPT* 2023. https://www.jospt.org/doi/10.2519/jospt.2023.0501
- Wallis JA, et al. **Manual therapy and exercise for lateral elbow pain.** Cochrane Database Syst Rev 2024. https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD013042.pub2/references
- Coombes BK, Bisset L, Vicenzino B. **A new integrative model of lateral epicondylalgia.** Br J Sports Med 2009. https://www.researchgate.net/publication/23563091
- Coombes BK, Bisset L, Vicenzino B. **Management of Lateral Elbow Tendinopathy: One Size Does Not Fit All.** *JOSPT* 2015;45(11). https://www.jospt.org/doi/10.2519/jospt.2015.5841
- Smidt N, et al. **Corticosteroid injections, physiotherapy, or a wait-and-see policy for lateral epicondylitis.** Lancet 2002 (n=185). (Resumen vía) https://www.sciencedaily.com/releases/2013/02/130205162119.htm
- Coombes BK, et al. **Effect of Corticosteroid Injection, Physiotherapy, or Both on Clinical Outcomes in Unilateral Lateral Epicondylalgia (RCT).** *JAMA* 2013. https://jamanetwork.com/journals/jama/fullarticle/1568252
- Vuvan V, et al. **Unsupervised Isometric Exercise versus Wait-and-See for Lateral Elbow Tendinopathy.** *Med Sci Sports Exerc* 2020. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9820871/ · https://www.ovid.com/jnls/acsm-msse/abstract/10.1249/mss.0000000000002128
- **Conservative Management of Lateral Epicondylalgia: A Review.** PMC 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC11157989/
- Shahabi S, et al. **Effects of counterforce brace on pain in lateral elbow tendinopathy: systematic review/meta-analysis.** Prosthet Orthot Int 2020. https://journals.sagepub.com/doi/full/10.1177/0309364620930618
- **Immediate Effects of 2 Types of Braces on Pain and Grip (LET).** JOSPT 2014. https://www.jospt.org/doi/pdf/10.2519/jospt.2014.4744
- **ESWT vs Local Corticosteroid Injection for Chronic Lateral Epicondylitis: SR/meta-analysis.** PMC 2024. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11541127/ · Network meta-analysis tipos/intensidad ESWT: https://pmc.ncbi.nlm.nih.gov/articles/PMC13386806/ · Umbrella review ESWT/US/CSI 2025: https://link.springer.com/article/10.1186/s10195-025-00871-w
- **Medial Epicondylitis: Review of Clinical Presentation, Diagnosis, and Management (UK).** PMC 2024/25. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12931734/ · **Current concepts of medial epicondylitis.** https://orthopedicreviews.openmedicalpublishing.org/article/84275 · **Non-traumatic Medial-Sided Elbow Pain: Comprehensive Review.** https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12619105/
- **The post-traumatic stiff elbow: A review.** PMC8261251. https://pmc.ncbi.nlm.nih.gov/articles/PMC8261251/
- **Early functional mobilization for non-operative simple elbow dislocations: systematic review.** PMC8899322. https://pmc.ncbi.nlm.nih.gov/articles/PMC8899322/ · **Early functional rehab (SR + meta-analysis).** https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8568443/ · **SMDA-SEC consensus/guidelines simple elbow dislocations.** https://orthopedicreviews.openmedicalpublishing.org/article/133988 · **FuncSiE RCT cost analysis.** https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7295826/
- Hospital for Special Surgery. **Rehabilitation Clinical Guidelines — Elbow (stable fractures & simple dislocations, non-operative).** https://www.hss.edu/globalassets/files/rehab/guidelines/hssrehabilitationclinicalguidelines-elbow-stablefracturesandsimpledislocations-non-operative.pdf
- **Rehabilitation Considerations in the Management of Terrible Triad Injury to the Elbow.** (ResearchGate 2011) https://www.researchgate.net/publication/51817321 · **Terrible Triad of the Elbow — StatPearls.** https://www.ncbi.nlm.nih.gov/books/NBK589675/ · **Treatment of Neglected Elbow Dislocation with Secondary HO.** PMC12651051. https://pmc.ncbi.nlm.nih.gov/articles/PMC12651051
- **Indomethacin prophylaxis for HO after surgical fixation of elbow injuries (RCT).** PubMed 42388258 / PMC13319672. https://pmc.ncbi.nlm.nih.gov/articles/PMC13319672/ · **NSAID prophylaxis for elbow HO: SR/meta-analysis (COX-2 vs no selectivo).** https://www.sciencedirect.com/science/article/pii/S2666639125002433
- O'Driscoll SW, et al. **The "Moving Valgus Stress Test" for Medial Collateral Ligament Tears of the Elbow.** *Am J Sports Med* 2005;33(2):231–239. https://www.researchgate.net/publication/8030507 · (Physiopedia) https://www.physio-pedia.com/Moving_Valgus_Stress_Test
- **UCL / Tommy John rehabilitation & return-to-throwing** (protocolos clínicos; Thrower's Ten). https://www.vumc.org/sports-medicine/.../Postoperative%20Ulnar%20Collateral%20Ligement%20Reconstruction%20Protocol.pdf · https://thelabsportsmed.ca/tommy-john-ucl-surgery-return-to-throwing-program/
- **Clinical Management of Olecranon Bursitis: A Review.** *J Hand Surg* 2021. https://www.jhandsurg.org/article/S0363-5023(21)00092-7/fulltext · **Olecranon Bursitis — StatPearls.** https://www.ncbi.nlm.nih.gov/sites/books/NBK470291/ · (Medscape tratamiento) https://emedicine.medscape.com/article/327951-treatment
- **A Comprehensive Review of Cubital Tunnel Syndrome.** https://orthopedicreviews.openmedicalpublishing.org/article/38239 · **The Use of Physiotherapy in Conservative Treatment of Cubital Tunnel Syndrome: Critical Review.** PMC11171884. https://pmc.ncbi.nlm.nih.gov/articles/PMC11171884/ · **Conservative treatment of cubital tunnel syndrome.** PubMed 19282413. https://pubmed.ncbi.nlm.nih.gov/19282413/ · (Tinel/elbow flexion) https://www.physiotutors.com/wiki/elbow-flexion-test/ · https://www.physiotutors.com/wiki/tinel-sign-elbow/
- **Diagnostic Accuracy of Provocative Tests in Lateral Epicondylitis (Saroja/Leo).** https://www.researchgate.net/publication/287595490 · **Differences in Clinical Tests for LE (reliability + ultrasound).** PMC9914816. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9914816/ · (orthofixar Cozen/Maudsley) https://orthofixar.com/special-test/cozen-test/
- **Electrophysical Agents — Contraindications and Precautions: An Evidence-Based Approach.** PMC3031347 (Houghton et al.). https://pmc.ncbi.nlm.nih.gov/articles/PMC3031347/ · **Physiotherapy and cardiac rhythm devices.** Europace 2009. https://academic.oup.com/europace/article/11/7/850/498953

### Incertidumbres [verificar]

- **Cifras finas de los ensayos de epicondilalgia lateral** (Smidt 2002 92/47/32% y 69/91/83%; Coombes JAMA 2013 83% vs 96%, recurrencia 54% vs 12%; costos en €): tomadas de resúmenes; confirmar en el texto completo. El ensayo de n=185 con costos en euros corresponde a **Smidt et al. Lancet 2002** (ensayo holandés); el australiano análogo es **Bisset et al. BMJ 2006** (cifras algo distintas) — distinguirlos si se cita el número exacto.
- **Dosificación "6–12 sem, 3×10–15"** y el SMD de prensión indolora de Vuvan 2020 (−0.33): verificar fuente/año.
- **Exactitud de pruebas provocadoras:** los valores de **especificidad 0%** para Cozen/Maudsley del estudio de Saroja son implausibles; otras revisiones dan Cozen sens ~91%. Todas con evidencia de baja calidad e inconsistente. El **moving valgus** tiene espec basada en n=4 → imprecisa. Tinel/flexión del codo muy heterogéneos entre estudios.
- **Osificación heterotópica:** % de OH (20% vs 3%; 36% vs 54% en luxación simple) y el beneficio de la **indometacina** (ARR 21.4%, NNT 5) son de resúmenes y **hay ensayos contradictorios**; la profilaxis farmacológica es decisión médica (sopesar riesgo de pseudoartrosis).
- **Túnel cubital:** el ~89.5% del ensayo clásico (Dellon) y el ~88% de la serie de ortesis a 45° requieren verificación de año/autoría exactos.
- **Tiempos de retorno en LCU/Tommy John** (3–4 meses conservador; 12–18 meses post-reconstrucción) provienen de protocolos de clínicas, no de un protocolo único validado; el programa de lanzamiento por intervalos es por criterios.
- **US terapéutico sobre metal:** la literatura basada en evidencia (Houghton/PMC3031347) indica que **no está absolutamente contraindicado**, lo que **difiere de la regla conservadora de la clínica** (no US térmico sobre osteosíntesis). Mantener la regla de la clínica por seguridad y documentar la decisión; verificar con la política interna.
- **Protocolos de fractura-luxación / tríada terrible:** no hay estándar universal; los límites de brida (30°–120°), "evitar últimos 30° de extensión × 4 sem" y "~10°/semana" son de protocolos quirúrgicos individuales → **siempre según el cirujano tratante**.

---
## 🦾 CODO — epicondilalgia lateral ("codo de tenista"), con nota de epicondilalgia medial y diferencial de otras causas de dolor de codo

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos con dolor del epicóndilo lateral por sobrecarga del tendón (tendinopatía / "codo de tenista"), con nota de adaptación para epicondilalgia medial. Las dosis son propuestas orientativas del laboratorio, no un paquete validado en ensayos. **Este cuadro es una tendinopatía por sobreuso; NO es una rotura ni un tendón reinsertado quirúrgicamente.** Si el tendón se reinsertó con anclas al hueso, la ruta cambia y la orden del cirujano prevalece (ver RUTA B). Antes de cargar, confirmar el diagnóstico y descartar dolor de origen neural (túnel radial / nervio interóseo posterior), referido cervical, inestabilidad o artropatía. La carga progresiva del tendón es el tratamiento; los agentes físicos y las órtesis solo acompañan.

### Primero — qué cuadro es y qué descartar antes de cargar

Registrar lado dominante, demanda laboral/deportiva y gesto provocador, tiempo de evolución, tratamientos previos (incluida infiltración), irritabilidad (facilidad con que se provoca el dolor, intensidad y tiempo que tarda en ceder) y síntoma matutino (rigidez/dolor al despertar = termómetro del tendón). La posición de máxima tensión del tendón extensor es **codo extendido + agarre fuerte + muñeca en extensión**: se identifica y se controla al inicio. No inferir el diagnóstico solo del sitio del dolor; cribar los diferenciales antes de iniciar o progresar carga.

| Cuadro | Rasgos y conducta |
|---|---|
| Tendinopatía LATERAL (codo de tenista) | Dolor en epicóndilo lateral al agarrar, apretar o extender la muñeca; dolor a la extensión resistida de muñeca y del dedo medio, y al estiramiento pasivo de extensores. Es sobrecarga del tendón extensor (sobre todo ECRB); mejor pronóstico, mayoría se resuelve. Tratamiento: carga progresiva. Ruta principal de esta guía (RUTA A). |
| Tendinopatía MEDIAL (epitrocleítis, "codo de golfista") | Dolor en epicóndilo medial al flexionar la muñeca y pronar; afecta flexo-pronadores (incluido pronador redondo). Mismo marco de carga, cambia el grupo. Ver nota de adaptación al final. Vigilar nervio cubital (coexiste con frecuencia). |
| Reinserción tendón-hueso (OPERADO con anclas) | Te reinsertaron el tendón al hueso. La cicatriz de inserción manda: progresión por fases y el retorno solo se libera con autorización del cirujano. Ruta distinta (RUTA B); no aplicar la escalera de tendinopatía sin orden. |

**Diferenciales a descartar (si están presentes, derivar/valorar antes de cargar):**

- **Síndrome del túnel radial / nervio interóseo posterior (PIN):** dolor más DISTAL (típicamente 3–5 cm por debajo del epicóndilo, sobre el supinador/"mobile wad"), que puede reproducirse con extensión resistida del dedo medio y supinación resistida. El túnel radial suele cursar con dolor sin déficit motor ni sensitivo; el PIN produce **debilidad motora verdadera** (extensión de dedos/pulgar). Si hay déficit motor, debilidad progresiva o el dolor domina distal al epicóndilo, derivar; el diagnóstico es controvertido y la carga de tendón no lo trata. _(diagnóstico diferencial de enseñanza clínica; sin prueba confirmatoria única.)_
- **Dolor referido cervical (radiculopatía C6–C7):** dolor irradiado desde cuello/brazo, parestesias por dermatoma, debilidad miotómica; cribar columna cervical (Spurling, examen neurológico) si el patrón no es mecánico local. Derivar/valorar si positivo.
- **Inestabilidad rotatoria posterolateral, plica sinovial, artropatía radiocapitelar, cuerpo libre:** sospechar ante bloqueo mecánico, chasquido doloroso con derrame, sensación de fallo o antecedente de luxación/trauma; no cargar como tendinopatía, derivar.
- **Rotura/avulsión tendinosa:** dolor agudo con un esfuerzo + pérdida brusca de fuerza para extender la muñeca o agarrar → bandera roja, no es tendinopatía (ver banderas).

**Cuándo NO evaluar provocando ni cargar:** irritabilidad muy alta con dolor que no cede, sospecha neural/cervical sin cribar, signos de inestabilidad o bloqueo, herida/operado sin orden del cirujano, o sospecha de infección.

**⚠️ Precaución transversal (agentes físicos):** en el OPERADO, nada de radiofrecuencia, diatermia, TECAR térmica ni ultrasonido térmico sobre las anclas de la reparación; evitar también sobre marcapaso/dispositivo electrónico. Precaución con anticoagulación, cáncer activo y embarazo. Detalle en la matriz de agentes.

### Semáforo del tendón y respuesta a 24 h

Propuesta clínica de este protocolo, pendiente de aprobación; aplica el **principio de monitoreo del dolor del tendón** (descrito para el tendón de Aquiles) como propuesta conservadora de la clínica, **no validado en epicondilalgia**. No es un número universal: lo que decide es la **misma lógica** —síntoma tolerable que no crece, técnica y función conservadas y **sin reacción relevante a 24 h** (en el tendón, vigilar la rigidez/dolor matutino y la tendencia semana a semana)—, no una cifra aislada. Los umbrales de abajo son la propuesta conservadora del original; un 4/10 no autoriza por sí solo progresar y un número aislado no define una emergencia. Las **banderas rojas prevalecen** sobre el semáforo e imponen escalar por hallazgos clínicos (p. ej. dolor súbito con esfuerzo + pérdida de fuerza, déficit neural progresivo) con independencia del EVA; el semáforo no sirve para "probar" una actividad prohibida.

| Nivel | Decisión |
|---|---|
| VERDE ≤3/10 durante y ≤3/10 a la mañana siguiente, sin subir semana a semana; técnica y función conservadas | Carga tolerada; mantener o progresar UNA variable si cumple criterios de avance. |
| AMARILLO 4–5/10, molestia que persiste más allá del día, o reacción a 24 h | Reducir o mantener (dosis, carga, rango o velocidad), no progresar; revisar técnica, volumen y gesto provocador; reevaluar a 24 h. |
| ROJO >5/10, o la molestia MATUTINA empeora semana a semana, o aparece dolor nocturno/en reposo progresivo | Suspender el ejercicio provocador y valorar; bajar un escalón de la escalera de carga; descartar sobrecarga o diferencial. Dolor súbito con esfuerzo + pérdida de fuerza, o síntomas neurales nuevos/progresivos, obligan a derivar aun con EVA baja. |

### La escalera de carga del tendón — marco de progresión por irritabilidad / tolerancia / capacidad

No se progresa por calendario sino por criterios (respuesta del tendón y del síntoma matutino). Los peldaños se suben de uno en uno y se puede retroceder si reaparece la reacción.

| Peldaño | Objetivo y evidencia |
|---|---|
| 1 · Isométrico | Sostener la posición con carga submáxima. Puede ayudar a bajar el dolor a corto plazo y permitir activar sin provocar; el efecto analgésico no es constante en tendón de miembro superior (propuesta). Fase de ALTA IRRITABILIDAD. |
| 2 · Isotónico lento / carga resistida progresiva | Carga resistida progresiva, lenta y controlada, con énfasis en la bajada (excéntrico), **según tolerancia**; busca recuperar capacidad del tendón. El ejercicio resistido (isométrico/concéntrico/excéntrico) de los extensores es el componente mejor respaldado en epicondilalgia lateral, **pero la dosis óptima no está definida en la literatura**; tempo y frecuencia son propuesta de la clínica (B), NO el protocolo de carga lenta-pesada (HSR) del tendón de Aquiles. Fase de TOLERANCIA y CAPACIDAD. |
| 3 · Energía elástica | Movimiento más rápido con almacenamiento-liberación de energía; volumen antes que intensidad. Fase de CAPACIDAD alta. |
| 4 · Gesto | El movimiento real del deporte o trabajo, por etapas y por criterios. Retorno. |

### RUTA A · ALTA IRRITABILIDAD — control del dolor y carga isométrica (orientativo sem 1–2)

**Protección y manejo de carga:** uso normal del brazo evitando el agarre fuerte repetido y la carga con palma hacia abajo. Órtesis de contrafuerza o férula de muñeca como adyuvante opcional para actividades provocadoras (ver matriz).

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Carga isométrica del tendón (analgésica)**
>
> - **Isométrico de extensores de muñeca** — Aguantar la muñeca extendida contra resistencia suave, antebrazo apoyado, codo en flexión cómoda (menos tensión que con codo extendido); carga submáxima indolora o con molestia aceptable por el semáforo.
>     - Series × sostén: 5 × 45 s
>     - Descanso: 1–2 min
>     - Frecuencia: 1–2 veces/día según tolerancia
> - **Agarre isométrico submáximo** — Apretar un objeto blando a intensidad baja-media sin reproducir dolor; antebrazo apoyado.
>     - Series × sostén: 3–5 × 30–45 s
>
> **Cadena proximal (hombro y escápula), indolora**
>
> - **Manguito rotador — isométricos** — Rotación externa e interna con codo al costado contra pared/banda, sin dolor; aborda déficit proximal frecuente en dolor lateral de codo.
>     - Series × sostén por dirección: 2–3 × 10 s
> - **Control escapular** — Retracción y descenso escapular suaves, serrato (empuje en protracción) sin cargar la muñeca.
>     - Series × repeticiones: 2 × 10
>
> **Movilidad y manejo del dolor**
>
> - **Movilidad activa de codo, antebrazo y muñeca** — Flexo-extensión de codo, prono-supinación y muñeca en rango cómodo, **sin llegar al tope ni reproducir dolor**; mantener deslizamiento articular (no es estiramiento pasivo máximo).
>     - Series × repeticiones por dirección: 2 × 10
> - **Agentes y hielo** — Agentes analgésicos antes/después de la sesión y hielo tras el esfuerzo. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No agarrar ni apretar fuerte, no cargar con la palma hacia abajo (pronación resistida), no estirar a tope los extensores ni hacer movimientos rápidos/balísticos. Evitar la posición de máxima tensión: codo extendido + agarre fuerte + muñeca extendida. No forzar un deslizamiento neural si el cuadro está irritable.

- **Criterios para avanzar:** isométrico tolerado sin aumentar el dolor matutino ni la reacción a 24 h; irritabilidad en descenso; gesto provocador controlado en la vida diaria.

### RUTA A · TOLERANCIA — carga isotónica lenta y excéntrica (orientativo sem 3–6)

**Protección y manejo de carga:** uso normal; introducir carga lenta en escalones chicos, respetando el semáforo y el síntoma matutino.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit y criterios; progresar una sola variable por vez._
>
> **Carga lenta del tendón extensor**
>
> - **Extensión de muñeca con banda o mancuerna ligera** — Antebrazo apoyado, palma hacia abajo; énfasis en la bajada. Progresar carga en escalones pequeños.
>     - Series × repeticiones: 3 × 15
>     - Tempo: 3 s sube / 3 s baja
>     - Frecuencia: 3 días/semana
> - **Excéntrico aislado de extensores** — Subir asistiendo con la otra mano y bajar lento solo con la mano afectada, si la carga concéntrica aún provoca.
>     - Series × repeticiones: 3 × 15
>     - Tempo de descenso: 3 s
>
> **Agarre y antebrazo**
>
> - **Fuerza de agarre progresiva** — Agarre suave a moderado sin reproducir dolor; progresar resistencia.
>     - Series × repeticiones: 3 × 10–15
> - **Prono-supinación con carga ligera** — Girar la palma con mancuerna corta o palo, antebrazo apoyado; sin dolor.
>     - Series × repeticiones por dirección: 2–3 × 12–15
>
> **Cadena del hombro y escápula**
>
> - **Manguito y escápula con banda** — Rotación externa/interna y remo-retracción con banda ligera; base proximal para la carga distal.
>     - Series × repeticiones por dirección: 2–3 × 10–12
>
> **🚫 TODAVÍA NO**
>
> No movimientos rápidos o balísticos, no subir la carga de golpe, no pliometría de brazo ni gesto deportivo/laboral máximo. No entrenar sobre un tendón que empeora a la mañana siguiente.

- **Criterios para avanzar:** tolera la carga resistida progresiva sin romper la regla del dolor, con síntoma matutino estable o en mejoría; recupera arco de codo/muñeca sin dolor.

### RUTA A · CAPACIDAD — fuerza, agarre y cadena proximal (orientativo sem 7–10)

**Protección y manejo de carga:** uso normal; aumentar intensidad de forma controlada; medir agarre comparando con el otro brazo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit y criterios; no es una rutina acumulativa._
>
> **Fuerza resistida progresiva del tendón extensor**
>
> - **Extensión de muñeca resistida progresiva** — Aumentar la carga de forma **gradual, según tolerancia y respuesta del tendón** (semáforo + síntoma matutino), con tempo controlado y énfasis en la bajada. NO hay un esquema de repeticiones/RM fijo validado para el codo (no se adopta la progresión 15→6 RM de los protocolos de carga lenta-pesada de otros tendones): individualizar carga, series y repeticiones. Dosificación individualizada.
> - **Flexo-extensión de codo con carga** — Bíceps/tríceps con mancuerna, rango completo tolerado; integra la carga del brazo.
>     - Series × repeticiones: 3 × 10–12
>
> **Agarre y antebrazo**
>
> - **Fuerza de agarre** — Comparar con el lado no afectado (dinamómetro si se dispone) y progresar sin reproducir dolor. Aproximar la simetría es una **referencia**, no un corte de alta validado; el contralateral puede no ser una referencia válida (codo dominante, uso asimétrico, lesión previa). Dosificación individualizada.
> - **Prono-supinación y desviación radial/cubital con carga** — Cargar el antebrazo en los planos del gesto.
>     - Series × repeticiones por dirección: 3 × 12–15
>
> **Cadena del hombro y escápula**
>
> - **Fuerza de manguito y escápula** — Progresar manguito (RE/RI), trapecio medio/inferior y serrato; corregir déficit proximal antes de la fase elástica.
>     - Series × repeticiones por dirección: 3 × 10–12
>
> **🚫 TODAVÍA NO**
>
> No gesto deportivo o laboral máximo, no pliometría de brazo sin criterios de fuerza/control, no cargas máximas sobre tendón reactivo.

- **Criterios para avanzar:** fuerza de extensores y agarre aproximándose a la del lado no afectado (referencia, no corte validado; el contralateral puede no estar sano); tolera la carga resistida progresiva sin reacción; cadena proximal controlada.

### RUTA A · ENERGÍA ELÁSTICA Y GESTO — retorno por etapas (orientativo sem 11+)

**Protección y manejo de carga:** uso normal; introducir velocidad y rebote solo tras tolerar la carga resistida progresiva; volumen antes que intensidad.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, demanda y criterios; progresión supervisada._
>
> **Energía elástica**
>
> - **Carga rápida controlada / pliometría de brazo ligera** — Movimientos más veloces con almacenamiento-liberación de energía (p. ej. lanzar-recibir balón ligero), solo tras tolerar la carga resistida progresiva. Progresar volumen antes que intensidad.
>     - Series × repeticiones: 2–3 × 6–10
>
> **Gesto del deporte o trabajo**
>
> - **Simulación del gesto por etapas** — Reproducir el gesto específico progresando velocidad, complejidad, carga y fatiga; supervisado. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No volver al gesto máximo ni a competencia/trabajo pesado sin cumplir los criterios de retorno (arco completo sin dolor, fuerza aproximada a la del lado no afectado como referencia —no corte validado—, tolerancia a carga pesada + energía elástica sin romper la regla del dolor).

- **Criterios para avanzar:** cumple criterios de retorno; tolera el gesto por etapas sin reacción a 24 h ni empeoramiento matutino.

### RUTA B — reinserción tendón-hueso con anclas (post-operado): qué cambia

Ruta distinta de la tendinopatía. Lo que NO se rompe: respetar la férula el tiempo que indique el cirujano; evitar la extensión terminal del codo + agarre fuerte + muñeca extendida (la posición que tensa la reparación); no estirar los extensores ni cargar hasta las fases autorizadas. La progresión y el retorno los gobierna el cirujano; la Fase 4 solo se abre con su firma. Si se desconoce una restricción crítica, contactar al cirujano antes de progresar.

### RUTA B · FASE 1 — protección (orientativo sem 0–2)

**Protección y manejo de carga:** férula de muñeca según orden; arco de codo sin llegar a la extensión terminal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir según orden del cirujano; no es una rutina acumulativa._
>
> **Protección y cuidado de la herida**
>
> - **Hielo, compresión y elevación; manejo de cicatriz** — Control de edema y dolor; cuidar la incisión. Dosificación individualizada.
>
> **Movilidad permitida**
>
> - **Movilidad de hombro, codo y dedos** — Mover el hombro, el codo dentro del arco permitido y los dedos, sin cargar la reparación.
>     - Series × repeticiones por región: 2 × 10
>
> **🚫 TODAVÍA NO**
>
> No extensión terminal del codo, no agarre fuerte, no estirar los extensores, no carga resistida de la muñeca.

- **Criterios para avanzar:** herida estable, dolor controlado y autorización del cirujano para progresar arco/activación.

### RUTA B · FASE 2 — movilidad y activación (orientativo sem 2–6)

**Protección y manejo de carga:** según el cirujano; progresar arco de codo y antebrazo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: según orden del cirujano; progresión por criterios._
>
> **Movilidad**
>
> - **Flexo-extensión de codo a completo gradual** — Recuperar arco progresivamente dentro de lo autorizado, sin forzar la extensión terminal antes de tiempo.
>     - Series × repeticiones: 2–3 × 10
> - **Prono-supinación** — Girar la palma en rango tolerado, antebrazo apoyado.
>     - Series × repeticiones por dirección: 2–3 × 10
>
> **Activación indolora**
>
> - **Isométricos submáximos indoloros** — Activación suave de extensores sin provocar dolor; manejo de cicatriz.
>     - Series × sostén: 3 × 10–20 s
>
> **🚫 TODAVÍA NO**
>
> No carga resistida de muñeca, no agarre fuerte, no estirar los extensores.

- **Criterios para avanzar:** arco funcional en progreso, activación indolora y autorización del cirujano para iniciar carga del tendón.

### RUTA B · FASE 3 — carga del tendón (orientativo sem 6–12)

**Protección y manejo de carga:** uso normal según orden; iniciar la escalera de carga con base isométrica.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit y criterios; progresión por carga tolerada._
>
> **Carga del tendón reinsertado**
>
> - **Isométrico submáximo de extensores** — Sostener contra resistencia submáxima, antebrazo apoyado; **según respuesta** (la analgesia no está garantizada en el tendón de miembro superior). Sostén y carga orientativos del original (propuesta B).
>     - Series × sostén: 5 × 45 s
>     - Intensidad orientativa: ~70% del máximo tolerado
> - **Excéntrico lento de extensión de muñeca** — Énfasis en la bajada; progresar banda → mancuerna → pesa rusa.
>     - Series × repeticiones: 3 × 15
>     - Tempo de descenso: 3 s
>
> **Agarre y cadena proximal**
>
> - **Agarre** — Comparar con el lado no afectado (dinamómetro si se dispone); progresar según tolerancia. Aproximar la simetría es referencia, no corte de alta validado; el contralateral puede no estar sano. Dosificación individualizada.
> - **Cadena del hombro y escápula** — Manguito, escápula y serrato progresivos.
>     - Series × repeticiones por dirección: 2–3 × 10–12
>
> **🚫 TODAVÍA NO**
>
> No pliometría de brazo ni gesto deportivo/laboral todavía; no abrir el retorno sin autorización del cirujano.

- **Criterios para avanzar:** tolera carga estática y excéntrica sin reacción; fuerza y agarre en progreso; autorización firmada del cirujano para reintegración.

### RUTA B · FASE 4 — reintegración (orientativo sem 12+)

**Protección y manejo de carga:** SOLO con autorización firmada del cirujano; progresión individual, no por calendario.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: solo con visto bueno firmado del cirujano; progresión supervisada._
>
> **Retorno por etapas**
>
> - **Agarre progresivo y pliometría de brazo** — Tras tolerar la carga estática y excéntrica, introducir energía elástica y agarre pesado por etapas.
>     - Series × repeticiones: 2–3 × 6–10
> - **Gesto del deporte o trabajo por etapas** — Progresar velocidad, carga, complejidad y fatiga. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No abrir esta fase sin el visto bueno firmado del cirujano; no volver al gesto máximo sin cumplir criterios.

- **Criterios para avanzar:** criterios de retorno cumplidos, decisión compartida fisio–cirujano–paciente y firma del cirujano.

### Epicondilalgia medial (epitrocleítis, "codo de golfista") — nota de adaptación

Es una **nota de adaptación diferenciada, NO un protocolo nuevo**: mismo marco de carga de la RUTA A cambiando el grupo al **flexo-pronador** (incluido el pronador redondo). La posición y el gesto provocadores son la flexión de muñeca y la pronación resistidas; adaptar los ejercicios a flexión de muñeca y pronación (isométrico → carga resistida progresiva → fuerza/agarre → energía elástica/gesto) e **individualizar la dosis** (no copiar las cifras de la ruta lateral). Diferencial clave: **neuropatía del nervio cubital (síndrome del túnel cubital)**, que coexiste con frecuencia; cribar síntomas en el territorio cubital (4º–5º dedos) y, si hay neuritis, mantener cualquier deslizamiento neural muy suave, sin provocar síntomas persistentes, y valorar derivación (déficit motor progresivo → escalar). Órtesis de muñeca en posición neutra como adyuvante opcional, ensayo individual si se dispone del dispositivo. Mismos semáforo, criterios de retorno, matriz de agentes y banderas rojas que la ruta lateral.

### Criterios de progresión, retorno al gesto y alta

| Dominio | Criterio |
|---|---|
| Movimiento | Arco completo de codo, antebrazo y muñeca sin dolor. |
| Fuerza | Recuperación de fuerza de extensores (o flexo-pronadores en el medial) y de agarre **cercana a la del lado no afectado** (comparación clínica o con dinamómetro). **No es un corte de alta validado:** el contralateral puede no ser una referencia válida (codo dominante, uso asimétrico, lesión previa). Ni la escala clínica Sinergia ni el dinamómetro de mano equivalen a una prueba isocinética; para una demanda alta, medir de forma objetiva o derivar. Un valor clínico alto no autoriza por sí solo el gesto máximo. |
| Tolerancia a carga | Aguanta carga resistida progresiva y energía elástica sin romper la regla del dolor ni empeorar el síntoma matutino. |
| Gesto | Tolera el gesto del deporte/trabajo por etapas (velocidad, carga, complejidad, fatiga) sin reacción a 24 h. |
| Operado | Decisión compartida fisio–cirujano–paciente y firma del cirujano para liberar el retorno. |

No certificar el retorno por tiempo ni por una sola prueba aislada; si faltan mediciones objetivas para una demanda alta, derivar/coordinar evaluación.

### Valoración, fuerza Sinergia 0–10 y diagnóstico funcional

| Dominio | Registro |
|---|---|
| Dolor | EVA en reposo y con la actividad provocadora; localización (epicóndilo lateral, 3–5 cm distal, epicóndilo medial, difuso); respuesta inmediata y a 24 h; **síntoma matutino** (rigidez/dolor al despertar) como termómetro del tendón. |
| Inspección y palpación | Palpar epicóndilo lateral (tendinopatía) frente a punto 3–5 cm distal sobre el supinador (sospecha de túnel radial); descartar calor/tumefacción/derrame. |
| ROM | Codo (flexo-extensión), antebrazo (prono-supinación) y muñeca (flexo-extensión, desviaciones), activo y pasivo por separado; comparar con el lado sano; registrar dolor al estiramiento pasivo de extensores. |
| Pruebas de provocación | Extensión resistida de muñeca (Cozen), extensión resistida del dedo medio (Maudsley) y estiramiento pasivo con codo extendido (Mill) para el componente lateral; flexión/pronación resistida para el medial. Reproducción de dolor orienta el tendón; dolor y debilidad distales con extensión del dedo medio y supinación resistida orientan al nervio radial. Aplicar según irritabilidad; evitar provocaciones máximas en cuadro muy irritable. |
| Fuerza Sinergia 0–10 | Por grupo y lado: extensores de muñeca, flexo-pronadores, agarre (dinamómetro si se dispone), prono-supinadores, y cadena proximal (manguito, escápula). Referencia clínica válida = 10; 5/10 ≈ 50% de esa referencia. No es MRC/Daniels, dinamometría ni LSI; no asumir el contralateral sano. Registrar "no evaluado" y el motivo si la prueba está restringida. |
| Cribado neural/cervical | Sensibilidad de la mano, fuerza de extensión de dedos/pulgar (PIN), y cribado cervical (Spurling, dermatomas/miotomas C6–C7) si el patrón sugiere origen neural o referido. |
| Diagnóstico funcional | Orientado a déficit (irritabilidad, capacidad de carga del tendón, déficit de agarre, déficit proximal, gesto limitado); no autogenerar hallazgos. |

### Reglas de dosificación y carga del tendón

Elegir 4–6 tareas por fase según déficit, no una cuota obligatoria. La fuerza/carga del tendón se progresa típicamente 3 días/semana con recuperación; la movilidad y la activación pueden ser más frecuentes. Progresar **una variable a la vez** (carga, repeticiones, velocidad o rango) y por criterios, no por calendario. Registrar la respuesta inmediata y a 24 h y el síntoma matutino. RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, escribir "dosificación individualizada"; no inventar.

| Peldaño / parámetro | Aplicación |
|---|---|
| Isométrico | Carga submáxima **según respuesta**, sostenes largos (p. ej. 5 × 45 s, propuesta B del original), descanso 1–2 min; busca activar y, cuando ayude, analgesia (no garantizada en el tendón de miembro superior). Posición de codo que reduzca la tensión (flexión cómoda) al inicio. |
| Isotónico lento / carga resistida progresiva | Tempo lento controlado con énfasis excéntrico; **progresar la carga de forma gradual según tolerancia** (no hay esquema de RM fijo validado para el codo; la progresión 15→6 RM de otros tendones NO se adopta como obligatoria). Frecuencia con descanso (p. ej. ~3 días/semana, propuesta B). |
| Excéntrico | Énfasis en la bajada; útil cuando la fase concéntrica aún provoca; el ejercicio resistido (incluido el excéntrico) es el componente mejor respaldado en epicondilalgia lateral. |
| Energía elástica | Introducir velocidad/rebote solo tras tolerar la carga resistida progresiva; volumen antes que intensidad. |
| Agarre | Comparar con el lado no afectado (dinamómetro si se dispone); aproximar la simetría como **referencia, no corte de alta validado** (el contralateral puede no estar sano); progresar sin reproducir dolor. |
| Cadena proximal | Integrar manguito y escápula desde fases tempranas; el déficit de fuerza de hombro/escápula es un objetivo razonable, aunque la evidencia es heterogénea. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos de la carga progresiva ni del ejercicio. Revisar piel, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos y, en el operado, el material de las anclas.

| Modalidad | Decisión y seguridad |
|---|---|
| Láser / fotobiomodulación | Opción analgésica/trófica como adyuvante; objetivo definido y manual verificado, protección ocular. El láser de baja potencia NO se contraindica por el metal de las anclas y puede usarse cuando las modalidades térmicas están vetadas; evitar sobre sospecha de infección o zona tumoral. |
| TECAR / radiofrecuencia / diatermia | Solo en modo ATÉRMICO analgésico y lejos de la zona reparada; **NO aplicar térmico ni sobre las anclas/material de fijación del operado ni sobre marcapaso/dispositivo**. El modo atérmico no es garantía; no extrapolar compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | Ultrasonido pulsado como adyuvante si hay dolor local; no sobre el tejido reciente/anclas sin verificación específica. El metal no equivale a contraindicación universal del US convencional, pero no es permiso de uso sobre la reparación. |
| Órtesis de contrafuerza / férula de muñeca | **Ensayo individual, solo si se dispone del dispositivo** (no asumir inventario): adyuvante opcional para descargar durante actividades provocadoras; beneficio pequeño y a corto plazo según la evidencia, y la fisioterapia tiende a superarla a largo plazo. No sustituye la carga; contrafuerza sobre el "mobile wad" (lateral) y férula de muñeca ligeramente extendida (lateral) o neutra (medial). |
| Crioterapia | Hielo tras la sesión para el dolor, con barrera y vigilancia cutánea; evitar hipersensibilidad al frío o incapacidad de monitorizar. |
| TENS / electroanalgesia | Analgesia selectiva para facilitar la carga, piel íntegra y sensibilidad adecuada; no enmascarar banderas. |
| Punción seca | Solo si pertinente, cribada y autorizada; no de rutina. Sin ventosas ni acupuntura. |
| Ondas de choque | No sobre una reparación reciente; en tendinopatía crónica recalcitrante solo como indicación independiente y valoración especializada. |

No modificar las políticas de seguridad del equipo; la compatibilidad de equipos específicos de la clínica no se ha comprobado. No usar agentes para ocultar signos de complicación. La carga es el tratamiento; los agentes solo acompañan.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender la intervención y documentar. Las banderas rojas prevalecen sobre el EVA y sobre el semáforo.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hipoxemia o deterioro respiratorio: activar 911; no enviar conduciendo. (URGENCIA) |
| Compromiso neurovascular agudo | Mano fría, pálida o azulada, pulso disminuido/ausente, pérdida súbita o **progresiva** de fuerza/sensibilidad, o dolor desproporcionado: atención de urgencias de inmediato. Un déficit motor **progresivo** obliga a escalar. (URGENCIA) |
| Lesión aguda grave / fractura-luxación | Caída o trauma con deformidad, dolor súbito intenso o incapacidad súbita de apoyo/movimiento: no cargar, movilizar ni provocar; urgencias de inmediato. (URGENCIA) |
| Infección con deterioro sistémico | Codo/herida caliente e hinchado con fiebre/escalofríos, confusión o deterioro general marcado (sobre todo en operados): activar 911. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Rotura / avulsión tendinosa | Dolor agudo con un esfuerzo + pérdida brusca de fuerza para extender la muñeca o agarrar, con o sin deformidad: no cargar ni provocar; suspender y derivar para valoración/imagen el mismo día. |
| Infección / herida (operado) | Secreción nueva o persistente, pus, dehiscencia, enrojecimiento en expansión, dolor/calor progresivo: contactar al cirujano el mismo día; urgencias si no hay acceso. No esperar fiebre. |
| Déficit neurológico nuevo | Hormigueo o adormecimiento en la mano/dedos, o debilidad para extender dedos/pulgar (sospecha de nervio interóseo posterior) o referido cervical: suspender la provocación, cribar y derivar/valorar. Si el déficit motor **progresa** o hay trauma grave, escalar a atención inmediata. |
| TVP (poco frecuente en el miembro superior) | Hinchazón unilateral nueva del brazo/antebrazo, dolor o sensibilidad, calor; considerar trombosis de esfuerzo (Paget-Schroetter) en deportistas, postquirúrgico o catéter. Suspender la sesión y derivar a valoración médica urgente el **mismo día**; **no** masaje, estiramiento, ejercicio provocador, calor ni presoterapia; puede no doler (no descartar por ausencia de dolor). |
| Artritis / bursitis séptica | Codo caliente, hinchado y doloroso con fiebre, sin herida quirúrgica: derivar el mismo día. |

**⚠️ ÁMBAR:** la molestia MATUTINA empeora semana a semana (señal de sobrecarga) → bajar carga y reevaluar; dolor nocturno o en reposo **nuevo y progresivo** (atípico en tendinopatía) → reconsiderar patología no tendinosa y derivar; síntomas que **persisten** o ausencia de mejoría tras 6–12 semanas de carga bien dosificada → reevaluar, reconsiderar el diagnóstico (diferencial neural/cervical, inestabilidad) y coordinar derivación/estudio. No subir la carga sobre un tendón que reacciona.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización, síntoma matutino, gesto provocador, respuesta a 24 h de la sesión previa, función percibida y cualquier orden médica nueva. |
| O | ROM de codo/antebrazo/muñeca A/P, pruebas de provocación aplicadas, fuerza Sinergia por grupo/lado, agarre (dinamómetro si hay), cribado neural si procede, estado de la herida en operados. |
| A | Cuadro y ruta (tendinopatía lateral/medial u operado), fase por irritabilidad/tolerancia/capacidad, déficits reales, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: peldaño de carga, ejercicio, carga/resistencia, series, repeticiones, tempo, sostén, RPE, agentes, órtesis y educación; diferenciar clínica/casa y registrar la respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión confirmar órdenes (especialmente en operados), seguridad, respuesta previa y criterio para cada actividad. En alta documentar objetivos alcanzados y plan de mantenimiento de carga; el alta para la vida diaria no equivale a autorización para el gesto deportivo/laboral máximo.

### Fuentes

- **CPG — Lucado AM, Day JM, Vincent JI, MacDermid JC, Fedorczyk J, Grewal R, Martin RL. "Lateral Elbow Pain and Muscle Function Impairments." J Orthop Sports Phys Ther. 2022;52(12):CPG1–CPG111.** DOI 10.2519/jospt.2022.0302 · PMID 36453071 · https://pubmed.ncbi.nlm.nih.gov/36453071/ . Identidad VERIFICADA en esta sesión (título/autores/revista/año/DOI/PMID coincidentes). Respalda cualitativamente el ejercicio resistido (de muñeca/antebrazo) y el estiramiento, y el abordaje de la cadena del miembro superior. **Los grados de recomendación (A/B/C) NO se fijan:** el texto completo NO fue accesible en esta sesión (host del PDF/JOSPT bloqueado); no se afirma haber leído el documento íntegro. Reemplaza y corrige la cita Rev01, que atribuía un DOI de artículo de aplicación (jospt.2023.0501) y grados tomados de resúmenes.
- **Cullinane FL, Boocock MG, Trevelyan FC. "Is eccentric exercise an effective treatment for lateral epicondylitis? A systematic review." Clin Rehabil. 2014;28(1):3–19.** DOI 10.1177/0269215513491974 · PMID 23881334 · https://pubmed.ncbi.nlm.nih.gov/23881334/ · https://journals.sagepub.com/doi/10.1177/0269215513491974 . Identidad verificada (resumen). **PMID 23709519 corresponde a OTRA revisión (lateral/medial epicondylitis, 2013), no atribuir a Cullinane.** El ejercicio excéntrico aporta beneficio sobre todo DENTRO de un programa multimodal (una sola RS de baja calidad con excéntrico aislado no mostró diferencia). Solo resumen; no se leyó el texto completo.
- **Raman J, MacDermid JC, Grewal R. "Effectiveness of different methods of resistance exercises in lateral epicondylosis — a systematic review." J Hand Ther. 2012;25(1):5–25.** DOI 10.1016/j.jht.2011.09.001 · PMID 22075055 · https://pubmed.ncbi.nlm.nih.gov/22075055/ . Identidad verificada (resumen). El fortalecimiento resistido reduce dolor y mejora función, **pero la dosis óptima NO está definida** (nivel de evidencia 2a; reporte de dosis inconsistente). Sustenta "ejercicio resistido progresivo según tolerancia" sin esquema de RM fijo. (En Rev01 esta referencia estaba fusionada con la de Cullinane: aquí se separan y corrigen.)
- **Coombes BK, Bisset L, Brooks P, Khan A, Vicenzino B. "Effect of corticosteroid injection, physiotherapy, or both on clinical outcomes in patients with unilateral lateral epicondylalgia: a randomized controlled trial." JAMA. 2013;309(5):461–469.** DOI 10.1001/jama.2013.129 · PMID 23385272 · https://pubmed.ncbi.nlm.nih.gov/23385272/ . Identidad verificada (resumen/notas de prensa). La infiltración de corticoide se asoció a **peores resultados y mayor recurrencia al año** frente a placebo; la fisioterapia no mejoró el resultado a 1 año. **Cifras exactas RETIRADAS** por no haberse verificado contra el texto primario (resolución 10.x). Apoya cualitativamente que la carga es el tratamiento y que el corticoide no.
- **Shahabi S et al. "The effects of counterforce brace on pain in subjects with lateral elbow tendinopathy: a systematic review and meta-analysis of RCTs." Prosthet Orthot Int. 2020;44(5):341–354.** DOI 10.1177/0309364620930618 · PMID 32284219 · https://pubmed.ncbi.nlm.nih.gov/32284219/ . Identidad verificada (resumen). Beneficio **pequeño y a corto plazo** de la órtesis de contrafuerza (IC que cruza el cero); la fisioterapia tiende a superarla a largo plazo. Adyuvante, ensayo individual, no tratamiento. Solo resumen.
- Principio de monitoreo del dolor del tendón (modelo descrito para el tendón de Aquiles, p. ej. Silbernagel): base conceptual del semáforo (molestia tolerable, respuesta a 24 h, síntoma matutino). Aquí es **propuesta conservadora de la clínica y EXTRAPOLACIÓN al codo, NO validada en epicondilalgia**; el umbral ≤3/10 proviene del original. No se adopta como regla universal ni se generaliza a otras lesiones.
- Diferencial túnel radial / nervio interóseo posterior y cadena escapular/manguito en dolor lateral de codo: **conocimiento clínico general de enseñanza**, sin prueba confirmatoria única; evidencia de déficit proximal heterogénea. No se fijan cifras de sensibilidad/especificidad ni se citan como demostradas.

**Nota interna (disciplina de evidencia T4):** revisión de literatura dirigida, NO revisión sistemática completa. En esta sesión se verificó la **identidad** (título/autores/revista/año/DOI/PMID) de la CPG 2022, Cullinane 2014 (PMID 23881334; el 23709519 citado antes era otra revisión de epicondilitis lateral/medial), Raman 2012, Coombes 2013 y Shahabi 2020 contra PubMed, y se leyeron **resúmenes/sumarios** — **NO** los textos completos (el PDF de la CPG en orthopt.org/jospt.org no resolvió). Por ello NO se fijan grados de recomendación del CPG. Dosificaciones conservadas del original como **propuesta (B)**: isométrico 5×45 s, isotónico lento tempo 3-3 3×15, ~70% en el operado. **RETIRADO:** la progresión HSR 15→6 RM (extrapolada de otros tendones) y los porcentajes de recurrencia/recuperación del corticoide; el umbral de retorno ≥85–90% se reexpresa como referencia no validada, no como alta. Todo es propuesta para validación de Carlos y, en operados, del equipo quirúrgico. No es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener bibliografía oculta del lector según convención.

- Guía original Sinergia: "Codo — epicóndilo lateral (codo de tenista), guía master senior" (Carlos Fernando Aranda González, 3 páginas), referencia interna de Drive. Se conservan: clasificación tendinopatía vs reinserción (RUTA A / RUTA B), escalera de carga (isométrico → isotónico lento → energía elástica → gesto), posición de máxima tensión, semáforo ≤3/10, dosis 5×45 s y excéntrico 3-3 3×15, agentes (láser/TECAR atérmica/US pulsado/hielo) y señales de alarma. Se AMPLÍA: diferencial neural (túnel radial/PIN) y cervical, cribado antes de cargar, nota diferenciada de epicondilalgia medial con diferencial de nervio cubital, cadena proximal (hombro/escápula), organización por irritabilidad/tolerancia/capacidad y matriz de agentes/banderas en registro profesional. Se CORRIGE (Rev02): la cita del CPG se fija a la identidad verificada (DOI 10.2519/jospt.2022.0302, PMID 36453071) sin grados; Cullinane y Raman se separan; se retiran las cifras del corticoide y la progresión HSR 15→6 RM; el objetivo ≥85–90% pasa a referencia no validada (T3); el isométrico y la carga resistida se marcan "según respuesta/tolerancia"; se añaden EP, TVP de miembro superior y lesión aguda/fractura-luxación a banderas (T2); la órtesis se marca como ensayo individual si se dispone.
## 🖐️ MUÑECA Y MANO — túnel carpiano, De Quervain, radio distal, escafoides, TFCC, dedo en gatillo, rizartrosis

### Seguridad clínica transversal (agentes físicos / implantes / SDRC)

Vale para TODO lo de esta región. **Ligar siempre con `_soapSeguridadHTML`/`seguridadClinica` de la app** (la alerta de metal ya existe, PR #419; tecar térmica/RF ya documentadas en la biblioteca MSK):

- **Material de osteosíntesis — frecuentísimo aquí** (placa volar y tornillos de **radio distal**, **tornillo de escafoides** tipo Herbert, agujas de K): **NO** radiofrecuencia, diatermia, **tecarterapia térmica** ni **ultrasonido térmico** sobre el metal. Usar agentes **atérmicos** y **lejos** del implante. La electroestimulación de superficie (TENS/NMES) es distinta de la diatermia térmica y sí se usa, no con modalidad térmica directamente sobre el metal.
- **SDRC tipo I (síndrome doloroso regional complejo)**: complicación clásica **post-fractura de radio distal** (y post-inmovilización en general) → ver banderas rojas. Durante un SDRC activo: **nada de agresividad**, agentes físicos con precaución (umbral de dolor bajo, alodinia), evitar térmicos intensos; **baños de contraste y parafina como coadyuvantes suaves** para desensibilización y preparación al movimiento (práctica consolidada en terapia de mano; evidencia de bajo nivel, [verificar]).
- **Marcapaso / DAI**: no diatermia/RF/tecar; precaución con electroterapia cerca del tórax (irrelevante por zona en mano, pero verificar el flag del paciente).
- **Parafina / baños de contraste / crioterapia**: coadyuvantes habituales de mano (rigidez, edema, dolor). La parafina está contraindicada sobre heridas abiertas, infección o pérdida de sensibilidad marcada (riesgo de quemadura).
- **Infección** (post-quirúrgica o tras punción/infiltración): fiebre + calor/eritema/drenaje → urgencia, suspender y derivar.
- **Anticoagulación, embarazo, cáncer/oncológico**: precauciones estándar de agentes físicos (ver tamiz de contraindicaciones y la caja de seguridad del expediente).
- **Ojo con el láser en STC:** la CPG de JOSPT **recomienda NO usar láser de baja potencia (LLLT), iontoforesis ni imanes** para el túnel carpiano (ver sección STC) — aunque la clínica tenga láser, para este cuadro la guía va en contra.

---

### Evaluación transversal

#### Goniometría de muñeca (valores de referencia AAOS)
Son **valores de referencia convencionales**, no normas poblacionales ni "rango estadístico normal"; medir siempre con el **mismo goniómetro/método** y comparar contra el **lado sano** del propio paciente:
- **Flexión:** ~60–80° · **Extensión (dorsiflexión):** ~60–70° · **Desviación radial:** ~20° · **Desviación cubital:** ~30° (valores AAOS reportados por Physiopedia; rangos entre estándares) **[verificar]**.
- **Prono-supinación del antebrazo** (clave en radio distal y TFCC): no hubo cifra fiable en la búsqueda; convención clínica ~80–90° cada una **[verificar]**.
- **Movimiento/arco funcional** (Palmer 1985, biomecánico, n=10): la mano usa arcos mucho menores en actividades de la vida diaria (~5° flexión, ~30° extensión, ~10° radial, ~15° cubital; y el "dart-thrower's motion" —extensión-radial a flexión-cubital— es el arco funcional dominante). Útil para fijar **metas funcionales realistas** antes de perseguir el ROM máximo.

#### Dinamometría de prensión (Jamar) y pinza — la medida de resultado objetiva de la mano
- **Método estandarizado (ASHT):** sentado, hombro aducido y en rotación neutra, **codo a 90°**, antebrazo y muñeca neutros. Promediar **3 intentos**; el **mango en la 2ª posición** es el más usado. El codo y la posición alteran el valor → estandarizar entre sesiones.
- **Prensión (grip):** dinamómetro **Jamar** (patrón de referencia, ICC 0.85–0.98). Usar tablas normativas por **edad y sexo** (Mathiowetz 1985 es la normativa fundacional; Bohannon meta-análisis; Peters 2011 da **puntos de corte del percentil 5** para "claramente débil"). Orientación gruesa **[verificar contra tabla local por edad/sexo]**: percentil 5 varón 20–29 ~37 kg (81 lb), mujer ~23 kg (50 lb).
- **Pinza (pinch gauge):** tres tomas — **pinza en punta** (pulpejo–pulpejo), **pinza lateral o en llave** (la más fuerte), **pinza trípode / tres puntos**. Los valores son **específicos del instrumento** (distintos pinch gauges leen distinto) → usar siempre el mismo.
- **Comparación con el lado sano (lo operativo para alta/retorno):** reportar como **% del contralateral (índice de simetría, LSI)**. Regla práctica (convención, no respaldada por corte validado en mano — **[verificar]**): considerar el lado **dominante ~10% más fuerte** que el no dominante; **meta de alta ≈ prensión y pinza dentro del 10–20% del lado sano** (≥80–90% LSI) con uso funcional indoloro. No hay un corte de LSI validado para mano como en LCA de rodilla; úsese como objetivo clínico, no como umbral rígido.
- **MCID de prensión** citado (en poblaciones de rehabilitación): ~5–6 kg **[verificar; es específico de diagnóstico, no un criterio universal]**.

#### Pruebas especiales (sens/esp; mejor en combinación — ningún test aislado confirma/descarta)

**Túnel carpiano (STC)** — cifras pooled de metaanálisis 2023 y UpToDate (varían mucho entre revisiones):
- **Phalen** (flexión mantenida de muñecas ~60 s, reproduce parestesias en territorio mediano): **Sens ~57–70% / Esp ~67–80%** (pooled ~68/73) **[verificar]**.
- **Tinel** (percusión sobre el túnel, parestesias hacia los dedos): **Sens ~45–50% / Esp ~77–78%** — poco sensible, razonablemente específico **[verificar]**.
- **Durkan / compresión del carpo** (presión directa mantenida ~30 s sobre el túnel): la más útil — **Sens ~64–87% / Esp ~83–96%** (pooled UpToDate ~64/83; original Durkan 1991 ~87/90) **[verificar]**. **Combinar Phalen + Durkan** sube la sensibilidad.
- Apoyo con **cuestionarios** (Boston Carpal Tunnel Questionnaire) y, para severidad/decisión quirúrgica, **electrodiagnóstico** (gold standard de confirmación).

**De Quervain (1er compartimento):**
- **Finkelstein verdadero (Finkelstein 1930):** el examinador toma el pulgar y **desvía cubitalmente de golpe** → dolor agudo sobre la estiloides radial.
- **Eichhoff** (lo que **comúnmente —y erróneamente— se llama "Finkelstein"**): el paciente **empuña sobre el pulgar** y luego desvía cubital → más **falsos positivos**. Distinguirlos en la nota.
- **WHAT** (Wrist Hyperflexion and Abduction of the Thumb): maniobra más reciente, reportada como más específica **[verificar sens/esp — sin cifras robustas]**. Confirmar con dolor/edema a la palpación del 1er compartimento.

**Inestabilidad escafolunar:**
- **Watson / scaphoid shift test** (estabilizar el escafoides con presión del pulgar mientras se pasa de desviación cubital a radial; "clunk"/dolor = positivo): **Sens ~50–69% / Esp ~62–78%** **[verificar]**. **Ojo falsos positivos:** hasta **20–32% de muñecas sanas** dan "clunk" → interpretar con la clínica (historia, dolor, sensación del movimiento), no por el shift aislado.

**TFCC / DRUJ:**
- **Signo de la fóvea cubital (fovea sign, Tay 2007):** dolor a la presión puntual en el canal entre estiloides cubital/flexor cubital del carpo y el pisiforme/cabeza cubital → **Sens ~95% / Esp ~87%** para lesión foveal/ligamento ulnotriquetral **(cifra de un solo estudio, probablemente optimista — [verificar])**.
- **Ballottement (peloteo) del DRUJ:** evalúa **estabilidad de la articulación radiocubital distal**, no la fóvea en sí.
- **TFCC compression test** y **prueba de carga (weight-bearing/press test)**: reproducen dolor cubital con compresión/carga; coadyuvantes. Confirmación avanzada por artroscopia (hook test).

**Escafoides:**
- **Dolor en la tabaquera anatómica** (y a la compresión axial del pulgar / dolor en el tubérculo del escafoides): **bandera** — tratar como fractura aunque la radiografía inicial sea negativa (ver sección escafoides).

---

### Banderas rojas (toda la región muñeca/mano)

- **SDRC tipo I post-fractura (sobre todo radio distal) — detección TEMPRANA:** **dolor desproporcionado** al estímulo/fase de curación + ≥1 signo de cada categoría de **Budapest** (sensorial: alodinia/hiperalgesia; vasomotor: asimetría de color/temperatura; sudomotor/edema: edema o sudoración asimétrica; motor/trófico: rigidez, temblor, debilidad, cambios en piel/uñas/vello). Cuanto antes se detecte y se movilice suave + se controle dolor/edema, mejor el pronóstico. No sobre-inmovilizar ni sobre-cargar.
- **No-unión de escafoides:** dolor persistente en tabaquera + pérdida de fuerza/ROM semanas-meses después → reimagen; riesgo de colapso (SNAC wrist).
- **Neuropatía progresiva del mediano (STC severo):** **atrofia tenar** (eminencia tenar aplanada), debilidad de abducción/oposición del pulgar, parestesias **constantes** o pérdida sensitiva fija → **derivar a valoración quirúrgica** (la ventana para recuperar el nervio se cierra).
- **Infección:** fiebre, calor, eritema expansivo, drenaje purulento (post-quirúrgico, post-infiltración, herida) → urgencia.
- **Compromiso vascular / síndrome compartimental agudo** (post-fractura/post-reducción): dolor en aumento desproporcionado, dolor al estiramiento pasivo de los dedos, palidez, parestesias, tensión del compartimento → **urgencia quirúrgica**, no es rehab.
- **Rotura tendinosa tardía** (p. ej. extensor largo del pulgar tras fractura de radio distal, incluso no desplazada): pérdida súbita de extensión del pulgar → derivar.

---

### 🖐️ SÍNDROME DEL TÚNEL CARPIANO (STC)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Compresión del nervio mediano en el túnel carpiano; la fisioterapia es el manejo inicial del STC leve-moderado confirmado o sospechado (JOSPT CPG, revisión 2026).
>
> **⛔ Contraindicaciones / cuándo derivar:** STC severo (atrofia tenar, déficit sensitivo fijo, hallazgos electrodiagnósticos severos) → derivar a cirugía sin demorar (la ventana de recuperación del nervio se cierra). Fracaso del conservador bien hecho (~6–12 sem) o síntomas incapacitantes progresivos → derivar.
>
> **⚠️ Precauciones:** La CPG recomienda EN CONTRA de láser de baja potencia (LLLT), iontoforesis e imanes. Férula en posición neutra de uso nocturno, sin sobre-inmovilizar de día si limita la función; deslizamientos sin provocar síntomas; progresar por criterios. Post-liberación quirúrgica: terapia supervisada NO de rutina (AAOS 2024), reservar para los que se estancan.

> **Enfoque:** compresión del nervio mediano en el túnel carpiano. **La fisioterapia es el manejo inicial del STC leve-moderado** confirmado o sospechado (JOSPT CPG, revisión 2026). En STC **severo** (atrofia tenar / hallazgos electrodiagnósticos severos) → derivar a valoración quirúrgica.

#### Pruebas / evaluación
Phalen, Tinel, **Durkan/compresión del carpo** (el más útil, combinar con Phalen) — cifras en «Evaluación transversal» (arriba). Boston Questionnaire para síntomas/función; electrodiagnóstico para severidad y decisión quirúrgica. Buscar **atrofia tenar** y déficit sensitivo fijo (bandera de severidad).

#### A) Manejo CONSERVADOR (leve-moderado) — por criterios

**Fase 1 — Descompresión y control de síntomas (sem ~0–6):**
- **Metas:** reducir parestesias nocturnas y despertares; proteger el nervio; educación y modificación de actividad.
- **SÍ (basado en CPG JOSPT 2019 + revisión 2026):**
  - **Férula de muñeca en POSICIÓN NEUTRA, uso NOCTURNO** → alivio a corto plazo (recomendación central). Si el uso nocturno no basta, considerar **uso diurno o de tiempo completo**.
  - **Educación** (ergonomía, evitar flexo-extensión sostenida y vibración, pausas) y **modificación de la actividad**.
  - **Estiramientos** (lumbricales / generales) y **deslizamientos neurodinámicos del mediano + deslizamientos tendinosos** como **coadyuvante opcional** — evidencia mixta: pueden ayudar/acortar recuperación como añadido al cuidado conservador (Ballestero-Pérez 2017; Kim 2015), pero varios ECA **no muestran beneficio extra sobre la férula sola** en STC leve idiopático → ofrecerlos sin prometer de más, dosis sin provocar síntomas.
  - **Terapia manual** (incluye maniobras de desensibilización del SNC) como opción: el programa de **Fernández-de-las-Peñas** (3 sesiones) igualó a la cirugía en función, síntomas y fuerza de pinza **al año y a 4 años**, con **mejor resultado al 1er mes** y **mucho menor costo** → respalda **probar conservador primero** en leve-moderado.
- **NO (recomendación EN CONTRA de la CPG):** **láser de baja potencia (LLLT), iontoforesis, imanes.** No sobre-inmovilizar de día si limita la función sin necesidad.
- **Criterios para avanzar / reevaluar:** reevaluar a las **~2–7 semanas [verificar]**. Si mejoran parestesias nocturnas y Boston → progresar a fase funcional. Si **no mejora** o progresa → reconsiderar y/o derivar.

**Fase 2 — Reacondicionamiento funcional (tras mejoría sintomática):**
- **Metas:** normalizar fuerza de prensión/pinza y destreza, tolerancia a la actividad/trabajo.
- **SÍ:** progresión de fuerza de prensión/pinza (putty, grip progresivo), destreza, reentrenamiento ergonómico del gesto laboral; continuar deslizamientos a tolerancia.
- **Criterios de alta:** síntomas nocturnos resueltos o mínimos, Boston mejorado, **prensión/pinza ≥80–90% del lado sano [verificar como meta clínica]**, uso funcional indoloro.

**Cuándo DERIVAR a cirugía (liberación del túnel):**
- **STC severo:** atrofia tenar, déficit sensitivo fijo, hallazgos electrodiagnósticos severos → derivar **sin demorar** (la recuperación del nervio tiene ventana).
- **Fracaso del conservador** bien hecho (p. ej. a las ~6–12 semanas sin mejoría) o síntomas incapacitantes progresivos.

#### B) Rehab POST-LIBERACIÓN quirúrgica (abierta o endoscópica)
> **Clave de la AAOS 2024:** **la terapia supervisada NO debe prescribirse de rutina** tras la liberación del túnel (evidencia moderada); la mayoría recupera bien con indicaciones y automanejo. Reservar terapia formal para los que se estancan (rigidez, dolor en pilar persistente, debilidad, cicatriz adherida, necesidades laborales).

- **Fase temprana (sem ~0–2):** elevación y **control de edema**; **movilización precoz** de dedos, pulgar y muñeca (evitar rigidez/atrofia por inmovilidad); cuidado de la herida. Meta orientativa: **puño completo hacia el día ~14 [verificar]**. Uso ligero permitido pronto.
- **Fase intermedia (sem ~2–6):** **manejo/desensibilización de la cicatriz** (masaje, texturas), **deslizamientos tendinosos y del nervio mediano**, recuperación de ROM, inicio de fuerza suave.
- **Dolor en pilar** (pillar pain, a los lados de la cicatriz): común, suele ser **autolimitado (semanas–meses, hasta ~6 meses)**; educar y no alarmar.
- **Fase de fortalecimiento (desde ~sem 4–6):** progresión de prensión/pinza (putty, pesos pequeños) hasta uso pleno.
- **Retorno al trabajo (orientativo, depende del puesto) [verificar]:** trabajo **no repetitivo / mano no dominante** ~7–14 días; trabajo **repetitivo / mano dominante** ~6–8 semanas. **Fuerza plena puede tardar hasta ~1 año.**

---

### 👍 TENOSINOVITIS DE DE QUERVAIN

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Tenosinovitis estenosante del 1er compartimento dorsal (abductor largo + extensor corto del pulgar); ligada a sobreuso y a mujeres en posparto/cuidado de bebé. Manejo escalonado: ortesis + modificación + ejercicio.
>
> **⛔ Contraindicaciones / cuándo derivar:** Descartar rizartrosis concomitante (grind test, dolor en la base del pulgar). Fracaso del conservador + infiltraciones (típicamente ≥1–2) → valorar liberación quirúrgica del 1er compartimento.
>
> **⚠️ Precauciones:** La infiltración de corticoide es la de mayor evidencia de éxito (primera línea, combinar con férula). Fase irritable: evitar gestos provocadores repetidos con carga y estiramientos agresivos. Diabéticos: peores resultados, expectativas ajustadas. Excéntrico extrapolado de tendinopatía, evidencia directa de bajo nivel [verificar]; US/láser/crioterapia solo coadyuvantes.

> **Enfoque:** tendinopatía/tenosinovitis estenosante del **1er compartimento dorsal** (abductor largo + extensor corto del pulgar). Muy ligada a sobreuso y a mujeres en posparto/cuidado de bebé ("tenosinovitis de las madres"). Manejo escalonado: ortesis + modificación + ejercicio; **la infiltración de corticoide es la de mayor evidencia de éxito**.

#### Pruebas / evaluación
**Finkelstein verdadero** vs **Eichhoff** (distinguirlos; Eichhoff da más falsos positivos), **WHAT test [verificar]**; dolor y edema a la palpación del 1er compartimento; descartar **rizartrosis** concomitante (grind test, dolor en la base del pulgar — ver sección rizartrosis).

#### Rehab por criterios

**Fase 1 — Descarga y control del dolor (sem ~0–6):**
- **Metas:** bajar dolor/edema, descargar el 1er compartimento.
- **SÍ:**
  - **Ortesis de pulgar tipo spica** (antebraquial, incluye muñeca y columna del pulgar hasta la IF libre). Opción **semirrígida removible** suele preferirse (mejor adherencia; la rígida tiene más abandono). **Ojo adherencia y recurrencia altas** con férula sola.
  - **Modificación de actividad** (evitar desviación cubital repetida + agarre-pinza con carga; técnica de cargar al bebé).
  - **Hielo / AINE tópico** coadyuvante; terapia manual de tejidos blandos a tolerancia.
- **NO:** gestos provocadores repetidos con carga; estiramientos agresivos en fase irritable.
- **Decisión de tratamiento (evidencia):**
  - **Infiltración de corticoide = primera línea con mayor tasa de éxito.** Metaanálisis de 16 estudios (1,206 pacientes): infiltración **RR 1.61** de éxito vs inmovilización; **combinar infiltración + férula añade beneficio**. Series observacionales (débiles): curación **~83% infiltración sola / ~61% infiltración+férula / ~14% férula sola**. Autores recomiendan **infiltración de primera línea + inmovilización como coadyuvante**.
  - **Diabéticos:** peores resultados; **la férula añadida no ayuda tanto** en diabéticos como en no diabéticos → expectativas ajustadas.
- **Criterios para avanzar:** dolor en reposo/nocturno controlado, Finkelstein mucho menos doloroso.

**Fase 2 — Carga progresiva y reintroducción (sem ~6+):**
- **Metas:** recuperar fuerza de pinza/prensión indolora, tolerar el gesto.
- **SÍ:** **ejercicio de carga progresiva del tendón**, incluido **trabajo excéntrico** del pulgar/muñeca (desviación radial/abducción controladas) — **extrapolado de principios de tendinopatía; evidencia directa en De Quervain de BAJO nivel [verificar]**; progresión a tolerancia con semáforo del dolor. Reentrenamiento del gesto y ergonomía.
- **Criterios de alta/retorno:** Finkelstein/Eichhoff indoloro o mínimo, **pinza y prensión ≥80–90% del lado sano [verificar]**, retorno a la actividad/cuidado sin recaída.
- **Si fracasa conservador + infiltraciones** (típicamente ≥1–2 infiltraciones) → valorar **liberación quirúrgica** del 1er compartimento.

#### Agentes físicos (cuál y cuándo)
Ultrasonido/láser sobre el 1er compartimento y crioterapia como **coadyuvantes de bajo nivel**; el motor es descarga + carga progresiva. (Evidencia específica débil, [verificar].)

---

### 🦴 FRACTURA DE RADIO DISTAL

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Rehabilitación post-inmovilización (yeso) o post-fijación (ORIF con placa volar bloqueada / agujas / fijador externo); muy frecuente. Prioridades: edema → ROM (incl. prono-supinación) → fuerza de prensión progresiva.
>
> **⛔ Contraindicaciones / cuándo derivar:** Vigilar SDRC tipo I desde el día 1 (dolor desproporcionado + criterios de Budapest). Rotura tendinosa tardía (extensor largo del pulgar: pérdida súbita de extensión del pulgar) → derivar. Síndrome compartimental agudo / compromiso vascular post-reducción → urgencia quirúrgica.
>
> **⚠️ Precauciones:** El cirujano marca el retiro de yeso e inicio de carga (manda la consolidación). Desde el día 0: movilidad activa de dedos/pulgar/codo/hombro (prevenir rigidez y hombro congelado); NO cargar ni levantar con la muñeca hasta autorización. Con placa volar/tornillos aplica la regla de metal (agentes atérmicos, lejos del implante); en SDRC, máxima precaución con térmicos.

> **Enfoque:** post-inmovilización (yeso) o **post-fijación (ORIF con placa volar bloqueada / agujas / fijador externo)**. Es **muy frecuente** en la clínica. Prioridades: **edema → ROM (flexo-extensión, prono-supinación, desviaciones) → fuerza de prensión progresiva**. **El cirujano marca retiro de yeso e inicio de carga.** **Vigilar SDRC tipo I** desde el día 1.

#### Pruebas / evaluación
Goniometría seriada de muñeca **y prono-supinación** (clave y a menudo lo más limitado), **dinamometría Jamar** y **pinza** vs lado sano (medida de resultado principal), medición de **edema** (volumetría/circunferencia), inspección de piel/uñas/color/temperatura (tamiz SDRC), PRWE/DASH para función.

#### Rehab por fases y criterios
> Timelines **orientativos**; mandan la **consolidación** y el protocolo del cirujano (la fijación estable permite ROM más temprano que el yeso).

**Fase 0 — Inmovilización (sem ~0–4/6, mientras consolida):**
- **Yeso/férula:** no desplazadas suelen ~**4 semanas** (según posición/severidad); retiro guiado por imagen/clínica, a menudo entre **3–8 semanas [verificar; riesgo real de retiro prematuro]**.
- **SÍ desde el día 0 (CPG JOSPT 2024 Distal Radius):** **movilidad activa de DEDOS, pulgar, codo y HOMBRO** de inmediato (prevenir rigidez y "hombro congelado" por desuso); elevación y **control de edema**; en **reparación con PLACA VOLAR estable, iniciar ROM activo de MUÑECA dentro de las primeras ~3 semanas** (con agujas-K o fijador externo la muñeca sigue inmovilizada hasta el retiro del material según el cirujano; dedos/pulgar/codo/hombro sí se movilizan desde el día 0 en todos), y **fortalecimiento ligero** (apretar toalla/putty) **desde ~sem 2** en casos no complicados → mejor ROM y prensión a corto y largo plazo.
- **NO:** carga/levantamiento con la muñeca; forzar ROM de muñeca si aún inmovilizada; descuidar el hombro.

**Fase 1 — Movilidad (tras retiro de yeso, sem ~6–12):**
- **Metas:** recuperar ROM de muñeca (flexión/extensión, **prono-supinación**, desviaciones radial/cubital); seguir bajando edema; cicatriz si ORIF.
- **SÍ:** ROM activo → activo-asistido → estiramientos suaves al final de rango; movilización de tejidos blandos y cicatriz; **baños de contraste/parafina** coadyuvantes para rigidez/edema; prensión suave.
- **NO:** cargas pesadas, levantamiento >~2–5 lb, deporte de contacto, apoyo de peso sobre la muñeca.
- **Criterios para avanzar:** consolidación confirmada por el cirujano, dolor controlado, edema en descenso, ROM funcional en progreso.

**Fase 2 — Fortalecimiento (sem ~12–16):**
- **Metas:** **fuerza de prensión progresiva**, resistencia, destreza.
- **SÍ:** fortalecimiento progresivo de muñeca/antebrazo y prensión/pinza (putty, pesos crecientes); reintroducción del gesto laboral/deportivo. Ganancias de prensión con PT supervisada se han mantenido hasta **2 años** en adultos mayores (un ECA).
- **Carga (consenso, no derivado de ensayos — [verificar]):** evitar **apoyo de peso, levantamiento pesado y deporte de contacto hasta ~12 semanas** del trazo, aunque la movilidad se sienta cómoda (el hueso cura a su propio ritmo). Rampa típica: cargas ligeras (<~5 lb) ~sem 8–12 → 5–10 lb ~sem 12–16 → **levantamiento pesado y deporte ~mes 4–6** (fuente de baja autoridad, [verificar]).
- **Criterios de alta/retorno:** ROM funcional (idealmente ≥~80% del lado sano), **prensión y pinza dentro del ~10–20% del lado sano [verificar]**, uso funcional/laboral indoloro, consolidación consolidada.

#### SDRC tipo I — complicación a VIGILAR (ver banderas rojas)
- **Factores de riesgo** asociados: fractura **intraarticular**, luxación, sexo femenino, comorbilidad musculoesquelética; se ha ligado **vitamina D baja** en posmenopáusicas.
- **Detección temprana (Budapest):** dolor desproporcionado + signos sensoriales/vasomotores/edema/tróficos → **actuar pronto** (movilización suave, control de dolor/edema, desensibilización, baños de contraste; evitar sobre-inmovilizar y sobre-cargar).
- **Vitamina C profiláctica:** **evidencia MIXTA/no concluyente.** Algunos estudios positivos (Sane 2021: 500 mg/día ~90 días redujo casos Budapest+); metaanálisis y otros ECA **sin efecto significativo**. Orthobullets cita **500 mg/día ~50 días** en fractura de radio distal (dosis menor si función renal comprometida). **Decisión médica**, no de fisioterapia; sin consenso.

#### Agentes físicos / seguridad
Con **placa volar/tornillos**, aplica la regla de metal (atérmicos, lejos del implante). En SDRC, **máxima precaución con térmicos**; parafina/baños de contraste como coadyuvantes suaves.

---

### 🦴 FRACTURA DE ESCAFOIDES

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Fractura con inmovilización larga por la irrigación retrógrada (polo proximal) → alto riesgo de no-unión y necrosis avascular (NAV), mayor cuanto más proximal el trazo. La rehabilitación activa solo TRAS consolidación confirmada por imagen/cirujano.
>
> **⛔ Contraindicaciones / cuándo derivar:** Dolor en la tabaquera anatómica tras caída = tratar como fractura aunque la Rx inicial sea negativa (NO dar de alta; inmovilizar y reimagen/RM). Dolor persistente en tabaquera + pérdida de fuerza/ROM semanas-meses después → reimagen por no-unión (SNAC wrist). Polo proximal: umbral quirúrgico más bajo.
>
> **⚠️ Precauciones:** Antes de la consolidación, solo dedos/codo/hombro activos + control de edema; nada de carga ni muñeca mientras inmoviliza. Con tornillo (Herbert) o agujas, regla de metal (atérmicos, nada térmico sobre el implante). El tabaquismo deteriora la consolidación → consejo de cese.

> **Enfoque:** **inmovilización larga** por la **irrigación retrógrada** (la rama carpiana dorsal de la arteria radial irriga el polo proximal) → **alto riesgo de no-unión y necrosis avascular (NAV)**, mayor cuanto más proximal el trazo. **Bandera:** dolor en la **tabaquera anatómica** tras caída sobre la mano = tratar como fractura aunque la radiografía inicial sea negativa.

#### Pruebas / evaluación
**Dolor en tabaquera anatómica**, dolor en el tubérculo del escafoides, dolor a la **compresión axial del pulgar**. Radiografía (serie de escafoides); si negativa con clínica alta → **inmovilizar y reimagen / RM** (la RM detecta la fractura oculta). Tras consolidación: goniometría, **dinamometría de prensión** vs lado sano.

#### Manejo e inmovilización
- **Sospecha con Rx negativa:** inmovilizar (férula de escafoides) y reevaluar/reimagen — **no dar de alta** por una Rx inicial negativa.
- **Fractura no desplazada de cintura (waist):** **yeso ~8–12 semanas** es el estándar inicial de primera línea. La **fijación quirúrgica precoz** reduce el riesgo relativo de no-unión vs yeso en fracturas de cintura, pero **el yeso sigue siendo primera línea**; en desplazamiento **≤2 mm**, **sin diferencia funcional a 12 meses** entre cirugía y yeso (ECA SWIFFT, Dias et al., *Lancet* 2020; + metaanálisis 2022). **Polo proximal:** más riesgo de NAV/no-unión → inmovilización más larga y umbral quirúrgico más bajo.
- **Riesgo de NAV por localización [verificar; cifras altas de fuente que cita datos antiguos]:** polo **proximal ~100%**, tercio distal ~33%.
- **Tabaquismo:** **deteriora la consolidación** (asociado a más no-unión/NAV) → consejo de cese.

#### Rehab TRAS CONSOLIDACIÓN (confirmada por imagen/cirujano)
> Antes de la consolidación, la fisioterapia se centra en lo que NO compromete el foco: dedos, codo y **hombro** activos, control de edema; **nada de carga/muñeca** mientras inmoviliza.

**Fase 1 — Movilidad (post-retiro):**
- **Metas:** recuperar ROM de muñeca (la rigidez es la regla tras inmovilización larga), seguir con edema.
- **SÍ:** ROM activo → activo-asistido → estiramiento suave; movilización de tejidos blandos; parafina/contraste coadyuvantes.
- **NO:** carga axial/impacto, apoyo de peso, hasta autorización; forzar extremos con dolor.
- **Criterios para avanzar:** consolidación confirmada, dolor controlado, ROM funcional en progreso.

**Fase 2 — Fortalecimiento y retorno:**
- **SÍ:** prensión/pinza progresiva, fortalecimiento de antebrazo, destreza; reintroducción gradual de carga e impacto (deporte al final).
- **Criterios de alta/retorno:** ROM funcional, **prensión ≥80–90% del lado sano [verificar]**, uso/deporte indoloro, **sin dolor en tabaquera** (si reaparece → descartar no-unión).
- **Vigilancia:** dolor persistente en tabaquera + pérdida de fuerza/ROM semanas-meses después → **reimagen por no-unión** (SNAC wrist si evoluciona).

#### Agentes físicos / seguridad
Con **tornillo (Herbert) o agujas**, regla de metal (atérmicos, nada térmico sobre el implante). (La estimulación de consolidación ósea en no-unión es indicación médica, no estándar de fisioterapia aquí.)

---

### 🤚 ESGUINCE DE MUÑECA / TFCC / INESTABILIDAD ESCAFOLUNAR

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Manejo conservador guiado por estabilidad del esguince de muñeca, lesión del TFCC (dolor cubital) e inestabilidad escafolunar parcial/dinámica/reducible (dolor dorso-radial, Watson+).
>
> **⛔ Contraindicaciones / cuándo derivar:** Antes de etiquetar "esguince", descartar fractura oculta (escafoides/radio distal). TFCC inestable / disrupción foveal con inestabilidad del DRUJ → consulta quirúrgica (reparación foveal). Inestabilidad escafolunar completa/estática (DISI)/crónica → cirugía.
>
> **⚠️ Precauciones:** La inestabilidad cambia el pronóstico y la conducta. TFCC en fase de protección: evitar carga en desviación cubital y rotación resistida; férula tipo Muenster para limitar prono-supinación. Escafolunar: reentrenar el "dart-thrower's motion", evitar cargas en extensión + desviación radial agresiva (evidencia de bajo nivel/consenso [verificar]). Post-quirúrgico: regla de metal.

> **Enfoque:** conservador guiado por **estabilidad**. El "esguince de muñeca" es un cajón de sastre: antes de etiquetarlo, descartar fractura oculta (escafoides/radio distal), lesión del **TFCC** (dolor cubital) y **disociación escafolunar** (dolor dorso-radial, Watson+). La **inestabilidad** cambia el pronóstico y la conducta.

#### Pruebas / evaluación
- **TFCC/dolor cubital:** **signo de la fóvea** (muy sensible/específico en un estudio, [verificar]), **ballottement del DRUJ** (estabilidad radiocubital distal), TFCC compression / press test.
- **Escafolunar:** **Watson/scaphoid shift** (Sens ~50–69% / Esp ~62–78%, falsos positivos frecuentes; interpretar con la clínica).
- Imagen según sospecha (Rx en estrés, RM/artro-RM; artroscopia es el patrón en TFCC foveal).

#### A) TFCC (fibrocartílago triangular)
- **Manejo por estabilidad:**
  - **Estable:** ensayo **conservador hasta ~6 meses**. **Inmovilización 3–6 semanas** (algunos **4–6**); en lesiones recientes, **férula tipo Muenster** para limitar la **prono-supinación** (y/o muñeca) las primeras **~6–8 semanas** (Barlow 2016, [verificar]).
  - **Inestable / disrupción foveal con inestabilidad del DRUJ** (apoyada por RM): **consulta quirúrgica** (reparación foveal).
- **Rehab por fases (conservador):**
  - **Fase 1 (protección, sem ~0–6):** ortesis/Muenster, control de dolor/edema, **evitar carga en desviación cubital y rotación resistida**; ROM de dedos/codo/hombro libre.
  - **Fase 2 (movilidad, tras protección):** recuperar prono-supinación y ROM de muñeca a tolerancia; **estabilizadores del DRUJ y cubitales** (extensor/flexor cubital del carpo, pronador cuadrado) con progresión; **propiocepción** de muñeca.
  - **Fase 3 (carga/retorno):** carga progresiva en cadena cerrada, agarre y rotación con resistencia, gesto deportivo/laboral (deportes de raqueta/golf/apoyo con cautela).
  - **Criterios de alta:** dolor cubital indoloro en carga/rotación, **prensión ≥80–90% del lado sano [verificar]**, DRUJ estable, retorno sin recaída.

#### B) Inestabilidad escafolunar (disociación)
- **Parcial / dinámica / reducible:** conservador — ortesis dorsal, **reentrenamiento del "dart-thrower's motion"** (extensión-radial ↔ flexión-cubital, el arco que protege el escafolunar), fortalecimiento de los **músculos "SL-friendly"** (extensor cubital del carpo, flexor radial del carpo, abductor largo del pulgar) y **propiocepción**; evitar cargas en extensión + desviación radial agresiva. **[Evidencia de bajo nivel/consenso — verificar.]**
- **Completa / estática (DISI) / crónica:** suele requerir **cirugía** (reparación/reconstrucción) → derivar.

#### Agentes físicos / seguridad
Coadyuvantes de dolor/edema (crio, US/láser atérmico, TENS). Sin material salvo post-quirúrgico (entonces aplica la regla de metal).

---

### 🔒 DEDO EN GATILLO (tenosinovitis estenosante — polea A1)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Desproporción tendón–polea A1 con bloqueo/chasquido al flexo-extender el dedo; conservador razonable en grados bajos. Ortesis + modificación de actividad + infiltración.
>
> **⛔ Contraindicaciones / cuándo derivar:** Grado IV (contractura fija en flexión de la IFP), grados altos que no ceden, o fracaso de ortesis ± infiltraciones → liberación quirúrgica de A1. Diabéticos: peor respuesta al conservador/infiltración (expectativas ajustadas).
>
> **⚠️ Precauciones:** La infiltración de corticoide es el pilar médico de primera línea; la ortesis es efectiva a corto plazo (de bloqueo, tiempo completo ~6 sem; articulación a elegir por comodidad/adherencia). Modificar actividad (evitar agarres sostenidos con fuerza); el ejercicio está menos respaldado que la ortesis.

> **Enfoque:** desproporción tendón–polea **A1** → bloqueo/chasquido al flexo-extender el dedo. Conservador razonable en grados bajos; la **infiltración de corticoide** es el pilar médico de primera línea; **la ortesis es efectiva a corto plazo**.

#### Pruebas / evaluación / estadiaje
- Palpar nódulo/chasquido sobre la **A1** (base del dedo, cara palmar). **Estadiaje de Quinnell (mod. Green):** **I** pre-gatillo (dolor/molestia, sin bloqueo); **II** bloqueo activo **reductible activamente**; **III** bloqueo que requiere **reducción pasiva** (IIIA extensión bloqueada, IIIB flexión bloqueada); **IV** **contractura fija** en flexión de la IFP. (La escala **SST** clasifica el triggering con más detalle; Quinnell sigue siendo la referencia en ensayos.)

#### Rehab por criterios
**Fase 1 — Descarga (sem ~0–6):**
- **Metas:** romper el círculo de bloqueo-inflamación, bajar dolor/nódulo.
- **SÍ:**
  - **Ortesis de bloqueo**, **tiempo completo ~6 semanas** (evidencia: uso de tiempo completo **~81% de éxito** vs **~53%** solo nocturno; SR 2025 confirma eficacia a corto plazo). **Articulación a bloquear:** **MCF (MCP) es lo más común** (~77% éxito vs ~50% bloqueando la IFD, y más cómoda → más horas de uso); **bloqueo de la IFP** es efectivo y a veces **más cómodo/estético → más adherencia**. No hay consenso sobre cuál articulación; elegir por comodidad/adherencia.
  - **Modificación de actividad** (evitar agarres sostenidos con fuerza).
- **Ejercicio (menos respaldado que la ortesis):** **ejercicios de bloqueo (blocking)** y **deslizamientos tendinosos** (mantener MCF en extensión mientras flexiona IFP/IFD) → series combinadas ortesis + ejercicio reportan éxito ~55% [verificar].
- **Infiltración de corticoide:** primera línea médica, suele combinarse con ortesis; alternativa/añadido cuando la ortesis sola no basta o el paciente la rechaza.
- **Criterios para avanzar:** menos episodios de bloqueo, dolor controlado.

**Fase 2 — Reintroducción:**
- **SÍ:** recuperar deslizamiento tendinoso completo y ROM, prensión progresiva, reeducar el gesto.
- **Criterios de alta:** sin bloqueo/chasquido, ROM completo del dedo, prensión funcional.
- **Derivar a cirugía (liberación de A1):** **grado IV (contractura fija)**, grados altos que no ceden, o fracaso de ortesis ± infiltraciones. **Diabéticos:** peor respuesta al conservador/infiltración (expectativas ajustadas).

---

### 👍 RIZARTROSIS (artrosis trapeciometacarpiana / de la base del pulgar)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Artrosis de la articulación trapeciometacarpiana (CMC del pulgar); el conservador es el pilar (ejercicio + ortesis + protección articular), con mejor respuesta en estadios tempranos (Eaton I–II). Frecuente en mujeres mayores; impacta pinza y agarre.
>
> **⛔ Contraindicaciones / cuándo derivar:** Dolor refractario y/o Eaton III–IV con fallo del conservador (± infiltración) → valoración quirúrgica (trapecectomía/artroplastia/reconstrucción de Eaton-Littler en inestabilidad). Descartar De Quervain concomitante.
>
> **⚠️ Precauciones:** Fase dolorosa: evitar cargas máximas de pinza y la inmovilización rígida prolongada innecesaria. Ortesis de pulgar + educación en protección articular + terapia manual y ejercicio (reducen dolor, calidad moderada). Calor/parafina, TENS/US/láser solo coadyuvantes de bajo nivel.

> **Enfoque:** artrosis de la articulación **trapeciometacarpiana (CMC del pulgar)**. **El conservador es el pilar** (ejercicio + ortesis + protección articular), con **mejor respuesta en estadios tempranos**. Muy frecuente en mujeres mayores; impacta pinza y agarre.

#### Pruebas / evaluación / estadiaje
- **Grind test** (compresión + rotación de la CMC reproduce dolor/crepitación), dolor a la palpación de la base del pulgar, prueba de subluxación. Descartar **De Quervain** concomitante.
- **Estadiaje de Eaton-Littler (I–IV)** por radiografía (I: espacio normal/laxitud; II–III: estrechamiento/osteofitos; IV: compromiso escafotrapecial/pantrapecial).
- **Dinamometría de pinza (en llave especialmente) y prensión** vs lado sano = medida de resultado clave.

#### Rehab por criterios
**Fase 1 — Protección y control del dolor:**
- **Metas:** bajar dolor, estabilizar la CMC, proteger la articulación.
- **SÍ (evidencia):**
  - **Ortesis de pulgar** (CMC ± MCF; neopreno flexible o termoplástico): mejora síntomas, sobre todo en **Eaton I–II** (mejoran ~76% I–II vs ~54% III–IV; un ECA: uso ~6 sem mejoró dolor, función y prensión en estadios 1–2). Evidencia global **moderada/limitada**. Uso diurno en actividad y/o nocturno según tolerancia.
  - **Educación en PROTECCIÓN ARTICULAR y productos de apoyo/adaptaciones** (abridores, mangos gruesos, evitar pinza de llave con fuerza sostenida) — recomendación estándar de las guías de artrosis de mano (ACR/EULAR).
  - **Terapia manual + ejercicio terapéutico:** **evidencia de calidad moderada** de que **reducen el dolor** a corto/medio plazo (SR/MA 16 ECA, 1,145 pacientes).
- **NO:** cargas máximas de pinza en fase dolorosa; inmovilización rígida prolongada innecesaria.
- **Criterios para avanzar:** dolor en actividad controlado, tolerancia a ejercicio.

**Fase 2 — Estabilización y fuerza:**
- **SÍ:** fortalecimiento de **oponente/abductor del pulgar, 1er interóseo dorsal**, estabilizadores de la CMC; **ejercicio propioceptivo/estabilización dinámica** (protocolos de FNP/propiocepción, piloto prometedor en estadios tempranos); progresión de pinza/prensión funcional.
- **Criterios de alta:** dolor de base controlado, pinza/prensión funcionales y más simétricas vs lado sano, uso de estrategias de protección articular en la vida diaria.
- **Derivar:** dolor refractario y/o **Eaton III–IV** con fallo del conservador (± infiltración) → valoración quirúrgica (trapecectomía/artroplastia/reconstrucción de Eaton-Littler en inestabilidad).

#### Agentes físicos (cuál y cuándo)
Calor/parafina antes del ejercicio, TENS/US/láser para dolor como coadyuvantes de bajo nivel; algún dato de magnetoterapia para dolor/función a corto plazo (calidad baja-moderada, [verificar]). El motor es ortesis + ejercicio + protección articular.

---

### Fuentes

**Túnel carpiano (STC):**
- APTA Orthopaedics & Hand/Upper Extremity Academies. *Hand Pain and Sensory Deficits: Carpal Tunnel Syndrome — CPG* (original 2019, JOSPT 49(5)) y **Revisión 2026** (JOSPT 56(4)). https://www.jospt.org/doi/10.2519/jospt.2019.0301 · https://www.jospt.org/doi/10.2519/jospt.2026.0301 · resumen: https://www.jospt.org/doi/10.2519/jospt.2019.0501
- AAOS. *Management of Carpal Tunnel Syndrome — CPG* (2024; post-op supervised therapy no de rutina). https://www.aaos.org/globalassets/quality-and-practice-resources/carpal-tunnel/carpal-tunnel-2024/cts-cpg.pdf
- Fernández-de-las-Peñas et al. *Manual Physical Therapy vs Surgery for CTS* (JOSPT 2017) · *4-Year Follow-Up* (Phys Ther 2020) · *Cost-Effectiveness* (JOSPT 2019) · *Pain processing* (Eur J Pain 2017). https://www.jospt.org/doi/full/10.2519/jospt.2017.7090 · https://academic.oup.com/ptj/article/100/11/1987/5881394 · https://www.jospt.org/doi/10.2519/jospt.2019.8483 · https://onlinelibrary.wiley.com/doi/full/10.1002/ejp.1026
- Ballestero-Pérez et al. *Effectiveness of Nerve Gliding Exercises on CTS: SR* (2017) · Kim. *Tendon and nerve gliding exercises for CTS: SR of RCTs* (J Phys Ther Sci 2015). https://pubmed.ncbi.nlm.nih.gov/26357452/
- Meta-análisis de maniobras de examen para STC (Phalen/Tinel/Durkan) (Cureus 2023). https://pmc.ncbi.nlm.nih.gov/articles/PMC10446104/ · UpToDate: *CTS — Clinical manifestations and diagnosis*. https://www.uptodate.com/contents/carpal-tunnel-syndrome-clinical-manifestations-and-diagnosis

**De Quervain:**
- Challoumas et al. *Corticosteroid injection vs immobilisation for De Quervain's: SR & MA* (2024). https://www.sciencedirect.com/science/article/abs/pii/S2468122924000719
- *Effectiveness of Corticosteroid Injection for DQST: SR & MA* (PMC4655850) · Peters-Veluthamaningal et al. (Cochrane/trial 2009, PubMed 19588376) · ECA en diabéticos (PMC8415982). https://pubmed.ncbi.nlm.nih.gov/19588376/

**Fractura de radio distal:**
- Academy of Orthopaedic & Hand PT (APTA). *Distal Radius Fracture Rehabilitation — CPG* (JOSPT 2024, 54(9); AROM temprano, fortalecimiento ligero desde ~sem 2). https://www.jospt.org/doi/10.2519/jospt.2024.0301
- Handoll et al. *Rehabilitation for distal radial fractures in adults* (Cochrane 2015). https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003324.pub3/full
- Resumen Physiotutors (supervisado vs domiciliario; prensión mantenida a 2 años). https://www.physiotutors.com/research/distal-radius-fracture-rehabilitation/

**SDRC / vitamina C:**
- SR de prevención de SDRC tras fractura de radio distal (MDPI, J. Funct. Morphol. Kinesiol. 2026). https://www.mdpi.com/2411-5142/11/2/158
- Sane et al. *Prophylactic vitamin C for CRPS after DRF* (2021). https://journals.sagepub.com/doi/10.1177/22104917211056946 · Revisión PLOS ONE (sin efecto significativo). https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0314307 · Orthobullets CRPS (dosis 500 mg/50 d). https://www.orthobullets.com/basic-science/6095/complex-regional-pain-syndrome-crps · Criterios de Budapest (Harden et al. 2007/2010).

**Escafoides:**
- Simon et al. *Postoperative Immobilization of Scaphoid Fractures: Comprehensive Review* (J Hand Surg/HAND 2023). https://pubmed.ncbi.nlm.nih.gov/35575303/
- SWIFFT (ECA, Dias et al., *Lancet* 2020) y meta 2022: cirugía vs yeso en fracturas de cintura (Bone & Joint J 2022). https://boneandjoint.org.uk/Article/10.1302/0301-620X.104B8.BJJ-2022-0085.R2 · Meta cast vs fixation (PMC13222678).
- Irrigación retrógrada / NAV: Gelberman & Menon (1980, fundacional); clasificación de Herbert (no-unión/estadios).

**TFCC / esguince / escafolunar:**
- Atzei. *Foveal TFCC Tear Classification and Treatment* · Tay et al. *Ulnar fovea sign* (2007). https://www.andreaatzei.it/wp-content/uploads/2011/11/HC-def.pdf
- Palmer (1989, clasificación TFCC, fundacional); Hand Therapy Academy (férula Muenster, Barlow 2016). https://www.handtherapyacademy.com/treatments/management-of-a-tfcc-injury-in-hand-therapy/ · TFCC compression test (Physiotutors). https://www.physiotutors.com/wiki/tfcc-compression-test/
- Watson (scaphoid shift): precisión (J Clin Med, PMC9656589). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9656589/ · Watson & Ballet (1984, fundacional) · *Current Concepts in Scapholunate Instability* (Indian J Orthop 2023). https://link.springer.com/article/10.1007/s43465-023-00839-0

**Dedo en gatillo:**
- *Efficacy of Splinting in Managing Adult Trigger Finger: SR of Short-Term Outcomes* (J Hand Surg Glob Online 2025). https://www.jhsgo.org/article/S2589-5141(25)00201-4/fulltext · Quinnell (1980) / modificación de Green (estadiaje) · Hand Therapy Academy (revisión conservador). https://www.handtherapyacademy.com/reviews/a-review-on-the-conservative-management-of-trigger-finger/

**Rizartrosis (CMC del pulgar):**
- *Conservative interventions in thumb CMC OA: SR & MA* (16 ECA, 1,145 participantes; PubMed 25559974). https://pubmed.ncbi.nlm.nih.gov/25559974/ · ECA de férula en estadios tempranos (PMC7775706). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7775706/ · Estadiaje de Eaton-Littler · Guías de artrosis de mano ACR/EULAR (protección articular).

**Evaluación (goniometría / dinamometría):**
- Valores AAOS de ROM (Physiopedia, *Range of Motion Normative Values*). https://www.physio-pedia.com/Range_of_Motion_Normative_Values · Palmer et al. *Functional wrist motion: a biomechanical study* (1985, PubMed 3968403).
- Estándar ASHT de prensión; Mathiowetz et al. (1985, normativa fundacional); Bohannon (meta descriptiva Jamar); Peters et al. *Revised normative values for grip strength with the Jamar* (2011). https://onlinelibrary.wiley.com/doi/10.1111/j.1529-8027.2011.00318.x

---

### Incertidumbres [verificar]

- **Cifras finas de pruebas especiales:** los rangos de sens/esp de Phalen/Tinel/Durkan, Watson y el signo de la fóvea varían mucho entre revisiones (criterios de inclusión y patrón de referencia distintos). El **fovea sign ~95%/87%** viene de **un solo estudio** (probablemente optimista). Confirmar contra la fuente primaria antes de fijarlas.
- **Grados exactos de goniometría:** los valores AAOS son **referencias convencionales**, no normas poblacionales; usar el **lado sano** del paciente como referencia operativa. Prono-supinación normal (~80–90°) **sin cifra robusta** en la búsqueda.
- **Umbrales de prensión/pinza para alta (LSI):** **no existe un corte validado** para mano (a diferencia de LCA en rodilla). El **≥80–90% del lado sano** y el ajuste del **~10% por dominancia** son **convención clínica**, no evidencia fuerte.
- **Semanas de inmovilización y rampa de carga (radio distal y escafoides):** los plazos (yeso ~4 vs 8–12 sem; carga hasta ~12 sem; rampa de pesos) salen de fuentes heterogéneas y de **baja autoridad**; **manda la consolidación y el cirujano**. Varios números provienen de guías de paciente/blogs, marcados por verificar.
- **Riesgo de NAV del escafoides por localización (~100% proximal):** cifra citada de datos antiguos; probablemente sobreestima → verificar con serie reciente.
- **Ejercicio excéntrico en De Quervain:** **extrapolado** de principios de tendinopatía; **evidencia directa escasa**. La infiltración es lo mejor documentado.
- **Neurodinamia/deslizamientos en STC:** beneficio como **añadido** es inconsistente; varios ECA no muestran valor extra sobre la férula sola.
- **Vitamina C para SDRC:** **no concluyente** (estudios en ambos sentidos); es decisión médica.
- **Dedo en gatillo (cifras de éxito por articulación/horario de ortesis):** varias provienen de resúmenes secundarios; el **HANDGUIDE** y los ECA primarios deben consultarse para fijar protocolo.
- No se accedió a los **PDF primarios** de las CPG de JOSPT (STC 2026, radio distal 2024) ni de la de AAOS; las recomendaciones citadas vienen de resúmenes de búsqueda. Antes de estandarizar, **leer el texto completo de la CPG correspondiente**.

---

#### Notas para quien integre esto a la app
- Este material alimenta la biblioteca de **muñeca/mano**. Encaja con la pestaña **📋 Protocolo**: los cuadros ya están en formato "fases por criterios + qué falta" reutilizable como `PROTO_LIB` de mano/muñeca, igual que la biblioteca MSK.
- Agentes físicos descritos "solo cuál y cuándo" (sin dosimetría), para ligar con `_protoSegFlags`/`seguridadClinica`. La **caja roja de metal** (placa de radio distal, tornillo de escafoides) y la **precaución de SDRC** deben saltar automáticamente vía `_soapSeguridadHTML`.
- La **dinamometría de prensión/pinza vs lado sano** es la medida de resultado objetiva de toda la región → buen candidato a capturarse estructurado en valoración/revaloración para alimentar el semáforo de alta.

---
## 🕺 CADERA — prótesis / artroplastia total (THA)

Clínica Sinergia · MASTER SENIOR · candidato clínico revisado. 2026-12-09. Consulta profesional, no rutina automática ni autorización de ejercicio. Aplicación principal: artroplastia total primaria electiva no complicada. Las ventanas y dosis son propuestas orientativas de razonamiento clínico, no una pauta universal validada. La indicación del cirujano y la reparación realizada prevalecen.

### Primero — encuadre y restricciones por abordaje

- Confirmar fecha, lateralidad, indicación, abordaje exacto, fijación, estabilidad, carga autorizada, reparación capsular o abductora, osteotomía, fractura asociada, revisión, restricciones de ROM (rango de movimiento), ayudas y duración de precauciones. No deducir carga de la cementación ni del nombre del abordaje. Revisar informe quirúrgico y contactar al cirujano si faltan instrucciones. Si faltan datos críticos, contactar al equipo quirúrgico antes de progresar. Si la carga está confirmada pero faltan otras restricciones, limitar las transferencias y la marcha a lo expresamente permitido y la movilidad a posiciones seguras; no iniciar ejercicios de cadera cuya dirección, resistencia o rango no estén aclarados. Si se desconoce la carga autorizada, no iniciar ni progresar entrenamiento en carga; coordinar transferencias indispensables seguras con el equipo responsable. La movilidad distal sin carga solo procede si no existe contraindicación clínica.
- THA primaria por artrosis no complicada no equivale a revisión, hemiartroplastia por fractura, artroplastia compleja o reparación del glúteo medio/menor. Estas últimas requieren ruta individual quirúrgica, no este calendario.
- Las precauciones tradicionales no se prescriben automáticamente a toda THA: la evidencia en THA primaria posterior seleccionada no demuestra beneficio claro de imponerlas universalmente. No retirar las que el cirujano haya indicado. No provocar luxación mediante pruebas de fin de rango. Explicar al paciente posiciones concretas, sin generar miedo a todo movimiento. **En todas las fases:** poder caminar con ayuda no equivale a estar autorizado para apoyo monopodal de entrenamiento, resistencia abductora o palanca larga. Antes de cada ejercicio comprobar carga, rango, dirección, tejido reparado y control; si falta autorización para una actividad restringida, omitirla. Mantener las precauciones prescritas aunque el paciente ya cumpla la semana orientativa.

| Abordaje / situación | Qué confirmar y evitar mientras esté restringido |
|---|---|
| Posterior / posterolateral | Si se prescriben precauciones clásicas: evitar flexión >90°, aducción más allá de neutro y rotación interna, especialmente combinadas. Sillas/retrete altos si necesarios, evitar cruzar piernas y pivotes. Respetar límites exactos y vigencia indicados. |
| Anterior directo | Si se prescriben precauciones anteriores: evitar extensión excesiva y rotación externa, especialmente combinadas; controlar paso largo hacia atrás, decúbito prono y estiramiento de flexores. Confirmar restricción de flexión activa/SLR (elevación de pierna recta) si existe dolor anterior o reparación/indicación específica. No asumir ausencia de precauciones. |
| Anterolateral / lateral directo | Confirmar restricciones de extensión, rotaciones y aducción según técnica; conocer si hubo desinserción/reparación abductora. Si la abducción activa o resistida está restringida, no hacer abducción, clamshell, marcha lateral, apoyo unipodal de entrenamiento ni pruebas resistidas hasta autorización correspondiente. |
| Reparación abductora / osteotomía trocantérica / revisión / fractura | No usar el calendario estándar. Carga, brace, movilidad y activación activa/pasiva según orden específica; no iniciar ejercicio que tense la reparación sin autorización. |

### Semáforo del dolor y respuesta a 24 h

_Umbral orientativo propuesto para THA primaria no complicada; no universal. Evalúa el dolor provocado y la evolución clínica, no solo una cifra. Banderas rojas prevalecen. Si se usa una escala con decimales, amarillo comprende valores mayores de 3 y hasta 5._

| Nivel | Qué hacer |
|---|---|
| VERDE ≤3/10 | Molestia tolerable que cede, sin incremento persistente de edema, dolor ni cojera al día siguiente: considerar progresión si cumple criterios. |
| AMARILLO 4–5/10 | Reducir volumen, resistencia, amplitud o palanca; revisar localización, herida y marcha. No avanzar por fecha. |
| ROJO >5/10 | Suspender ejercicio provocador y valorar. Dolor súbito intenso o incapacidad súbita de apoyo, deformidad o síntomas respiratorios de alarma requieren atención inmediata; los signos de infección o trombosis requieren valoración urgente según las banderas rojas, aunque el dolor sea bajo. |

### Línea de tiempo — hitos orientativos

| Ventana | Hito orientativo (no autorización automática) |
|---|---|
| SEM 0–2 | Transferencias, protección de tejidos, marcha corta con ayuda y carga autorizada. |
| SEM 2–4 | Mejor control de pelvis y marcha, autonomía básica dentro de precauciones. |
| SEM 4–6 | Fuerza y función inicial progresivas; reducir ayudas solo si patrón seguro. |
| SEM 6–8 | Reevaluar restricciones con cirujano; ampliar fuerza y rango solo si autorizado. |
| SEM 8–12 | Control unilateral y escaleras según capacidad, resistencia progresiva. |
| MES 3+ | Fuerza, autonomía y actividad de bajo impacto individualizada. |

### SEM 0–2 — Protección, movilidad y marcha

**Apoyo / muletas:** andador o muletas según carga prescrita; bastón cuando sea seguro, generalmente en mano contraria a la cadera operada si es adecuado. Enseñar giros con pasos cortos sin pivotar. Revisar entorno, calzado y riesgo de caída.

**Precauciones por abordaje:** mantener límites prescritos en transferencias, cama y ejercicio. No activar abductores si existe restricción de reparación; no forzar extensión o rotación externa anterior; no exceder límites posteriores. No hacer SLR si no está autorizada o hay dolor anterior/compensación.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú por déficit, no rutina acumulativa. Realizar solo si compatible con carga, abordaje, herida y reparaciones._
>
> **Movilidad**
>
> - **Flexión asistida de cadera** — deslizamiento de talón en supino con ayuda si se precisa, dentro del rango prescrito; sin aducción ni rotación compensatoria.
>     - Series × repeticiones: 1–2 × 8–10
> - **Movilidad de rodilla** — flexión/extensión suave en posición que mantenga la cadera dentro de sus límites.
>     - Series × repeticiones: 1–2 × 10
>
> **Fuerza de rodilla**
>
> - **Cuádriceps — isométricos** — contracción submáxima en supino con rodilla apoyada, sin mover la cadera.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 3–5 s
> - **Extensión corta de rodilla** — rodillo bajo rodilla, extensión activa sin peso distal; mantener pelvis estable.
>     - Series × repeticiones: 1–2 × 8–12
>
> **Cadera**
>
> - **Glúteo mayor — isométricos** — contracción suave sin elevar pelvis ni provocar dolor; solo si autorizada.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 3–5 s
> - **Abducción asistida en supino** — deslizar talón, pelvis neutra, regresar a neutro sin cruzar; únicamente si abducción activa/asistida permitida.
>     - Series × repeticiones: 1–2 × 8–10
>
> **Tobillo y pie**
>
> - **Bombeo de tobillo** — flexión dorsal y plantar activa; complemento de movilidad/circulación, no sustituye profilaxis médica de trombosis.
>     - Repeticiones: 20–30
>     - Frecuencia: frecuente durante el día según tolerancia
> - **Movilidad distal** — círculos suaves, inversión/eversión y movimiento de dedos sin rotar la cadera.
>     - Series × repeticiones: 1–2 × 10–15
>
> **Función y marcha**
>
> - **Transferencias y marcha — bloque** — cama/silla alta, ponerse de pie con apoyo de manos, transferir peso solo dentro de carga permitida, marcha corta frecuente con ayuda.
>     - Duración del bloque: 2–5 min según tolerancia y seguridad
>
> **🚫 TODAVÍA NO**
>
> No forzar ROM ni probar estabilidad mediante maniobras de luxación; no pivotes sobre pie fijo, carga no autorizada, marcha sin ayuda si hay inseguridad, pesas distales altas, estiramientos de cadera al límite, puente/SLR/abducción resistida sin verificar autorización, sentadilla profunda, zancadas, impacto, apoyo monopodal de entrenamiento o piscina con herida abierta. No masaje profundo sobre herida o pantorrilla dolorosa. No aplicar resistencia a reparación protegida. Evitar sillas bajas y posiciones prohibidas si corresponden a la orden del cirujano.

- **Criterios para avanzar:** herida estable, ausencia de alarmas, dolor/edema controlables, transferencia y marcha segura con ayuda, tolerancia de la movilidad autorizada; conoce precauciones y carga.

### SEM 2–4 — Activación y fuerza inicial

**Apoyo / muletas:** conservar ayuda suficiente; reducción solo con carga permitida, marcha controlada sin fallo, sin inclinación relevante de tronco ni caída pélvica. No exigir marcha sin ayuda.

**Precauciones por abordaje:** mantener límites prescritos; cualquier ejercicio de cadera activo/resistido requiere autorización de esa dirección y tejido. Con reparación abductora, excluir abducción activa/resistida y ejercicios de apoyo que la carguen según orden.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Seleccionar por déficit y autorización; no hacer todo el catálogo._
>
> **Movilidad**
>
> - **Deslizamientos de talón** — progresar rango activo/asistido sin exceder restricciones.
>     - Series × repeticiones: 2 × 10
>
> **Fuerza de rodilla**
>
> - **Extensión de rodilla sentado** — silla de altura segura, extensión activa sin carga inicialmente.
>     - Series × repeticiones: 2–3 × 10–12
> - **Flexión de rodilla de pie** — con apoyo estable y cadera neutra; solo con carga autorizada, sin extensión compensatoria.
>     - Series × repeticiones: 2 × 10
>
> **Cadera**
>
> - **Abducción de cadera de pie** — desplazamiento corto, apoyo bilateral de manos, pelvis horizontal; sin liga inicialmente y solo si abducción autorizada.
>     - Series × repeticiones: 2 × 8–10
> - **Flexión de cadera de pie** — marcha corta en sitio, apoyo de manos, no elevar por encima del límite; evitar dolor inguinal y si flexión activa restringida.
>     - Series × repeticiones: 2 × 8–10
> - **Extensión de cadera de pie** — movimiento corto solo dentro de extensión permitida, sin arco lumbar; omitir si extensión restringida.
>     - Series × repeticiones: 2 × 8–10
> - **Aductores — activación suave** — presión submáxima de pelota entre muslos en posición segura, sin cruzar; solo si activación permitida y no estresa reparación.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 3–5 s
> - **Puente bilateral corto** — elevar pelvis poco, sin hiperextender; solo si carga y extensión autorizadas y sin dolor anterior.
>     - Series × repeticiones: 2 × 8–10
>
> **Tobillo y pie**
>
> - **Gastrocnemios** — elevación bilateral de talones con apoyo de manos si carga permitida.
>     - Series × repeticiones: 2 × 12
> - **Sóleo** — talones sentado, silla de altura segura y flexión de cadera autorizada.
>     - Series × repeticiones: 2 × 12–15
> - **Tibial anterior, posterior y peroneos** — dorsiflexión, inversión o eversión activa, progresar liga ligera anclada solo si se puede estabilizar cadera sin torsión.
>     - Series × repeticiones por dirección: 2 × 10–12
>
> **Estiramientos y movilidad**
>
> - **Gastrocnemio y sóleo — opciones** — con apoyo seguro y sin llevar cadera a extensión restringida; adaptar postura sentada si es necesario, sin dolor de pantorrilla ni tensión sobre herida.
>     - Dosis del bloque: 2 × 20 s
>
> **Función y equilibrio**
>
> - **Sentarse y levantarse** — silla alta estable, apoyo de manos si requiere; no superar límite de flexión ni juntar/rotar rodillas.
>     - Series × repeticiones: 2 × 6–10
> - **Transferencias de peso** — lateral y anteroposterior con apoyo, dentro de carga permitida; sin caída pélvica.
>     - Series × tiempo: 2 × 20–30 s
> - **Marcha** — mejorar longitud de paso tolerada y simetría; no forzar extensión terminal si restringida. Dosificación individualizada según fatiga y patrón.
>
> **🚫 TODAVÍA NO**
>
> No reducir ayudas por calendario, no marcha lateral resistida ni apoyo unipodal sin control y autorización; no banda distal de alta tensión, prensa pesada, sentadilla profunda, zancada larga, flexión activa dolorosa, rotaciones forzadas, estirar flexores en extensión restringida ni cruzar línea media si contraindicado. No clamshell o abducción en decúbito lateral si reparación/restricciones lo impiden. No piscina hasta cierre completo y autorización.

- **Criterios para avanzar:** transferencia funcional segura, herida en evolución favorable, tolera carga autorizada y ejercicios sin reacción persistente, marcha con ayuda estable, control pélvico mejorando.

### SEM 4–6 — Fuerza y control funcional

**Apoyo / muletas:** progresar a la ayuda menos restrictiva que permita marcha segura, sin exigir retirarla. Confirmar restricciones vigentes antes de aumentar carga.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Solo si cumplen criterios y está autorizada la carga/dirección; no liberar restricciones por fecha._
>
> **Fuerza de rodilla**
>
> - **Cuádriceps — extensión sentada** — resistencia ligera, cadera estable y asiento seguro.
>     - Series × repeticiones: 2–3 × 10–15
> - **Isquiotibiales — flexión de rodilla** — de pie con apoyo o sentado, resistencia ligera si tolera, sin tensión sobre reparación.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Cadera**
>
> - **Abducción con liga proximal** — banda sobre muslos, apoyo bilateral, pelvis neutra; solo si abducción resistida autorizada.
>     - Series × repeticiones: 2 × 10–12
> - **Flexión de cadera con resistencia proximal** — anclaje posterior seguro, rango corto, sin dolor inguinal ni flexión restringida; si no autorizada mantener sin resistencia.
>     - Series × repeticiones: 2 × 8–12
> - **Extensión de cadera con resistencia proximal** — anclaje anterior seguro, rango permitido, sin compensación lumbar; omitir si extensión restringida.
>     - Series × repeticiones: 2 × 8–12
> - **Aducción hacia neutro** — resistencia proximal ligera solo si autorizada; no cruzar línea media bajo precauciones.
>     - Series × repeticiones: 2 × 8–12
> - **Puente bilateral** — progresar control y recorrido permitido, sin hiperextensión.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Tobillo y pie**
>
> - **Dorsiflexión, inversión y eversión — opciones** — liga ligera a moderada, cadera y rodilla estables, sin rotar miembro.
>     - Series × repeticiones por dirección: 2–3 × 12–15
> - **Gastrocnemios** — talones de pie bilateral, apoyo estable, carga permitida.
>     - Series × repeticiones: 2–3 × 12–15
> - **Sóleo** — talones sentado, carga ligera si tolerada y posición de cadera segura.
>     - Series × repeticiones: 2–3 × 12–15
>
> **Función y cadena cerrada**
>
> - **Sentadilla parcial a silla alta** — flexión dentro de restricciones, pelvis estable, apoyo de manos según necesidad.
>     - Series × repeticiones: 2–3 × 8–10
> - **Step-up bajo asistido** — barandal y control de pelvis/rodilla; solo con carga autorizada y sin fallo.
>     - Altura inicial orientativa: 5–10 cm
>     - Series × repeticiones: 2 × 6–8
> - **Equilibrio en tándem asistido** — sin cruzar piernas ni sobrepasar restricciones, manos cerca de soporte.
>     - Series × tiempo: 2 × 20–30 s
>
> **Cardiovascular**
>
> - **Bicicleta fija** — acceso seguro, sillín alto, pedaleo sin forzar flexión o extensión restringida, sin resistencia o mínima; solo si autorizado.
>     - Duración: 5–10 min
>
> **Estiramientos**
>
> - **Tríceps sural** — postura protegida con apoyo; no forzar extensión de cadera ni estirar ante sospecha de trombosis.
>     - Dosis del bloque: 2–3 × 20–30 s
> - **Isquiotibiales** — suavemente con cadera dentro de flexión autorizada, sin tensión neural ni flexión forzada. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No retirar precauciones a las seis semanas sin confirmación; no palanca larga distal de alta tensión, apoyo monopodal desafiante, prensa profunda, step-down alto, zancadas profundas, estiramiento capsular forzado, pivotes, impacto ni rotación cargada. No progresar abductores si reparación aún protegida. No bicicleta si no puede montar/desmontar con seguridad o excede flexión autorizada.

- **Criterios para avanzar:** control pélvico y marcha en progreso, tolerancia al escalón bajo si autorizado, fuerza inicial sin dolor creciente, ausencia de aumento reactivo significativo del edema o dolor; revisar con cirujano la vigencia de precauciones.

### SEM 6–8 — Fuerza multiplanar y control unilateral inicial

**Apoyo / muletas:** marcha sin ayuda solo si carga completa autorizada y patrón seguro, sin caída pélvica marcada, fallo ni riesgo de caída. Si persiste claudicación, conservar ayuda y evaluar causa.

**Precauciones por abordaje:** si no hay autorización para liberar límites, mantener los vigentes. Reparación abductora/revisión no se libera por este calendario.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Elegir por déficit; progresar solo si se autorizaron los movimientos y el apoyo._
>
> **Cadera**
>
> - **Cuatro direcciones con liga proximal** — flexión, extensión, abducción y aducción en rango autorizado, pelvis estable y apoyo de manos; cada dirección se elige según déficit.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Progresión de palanca distal** — banda al tobillo con anclaje bajo, movimiento controlado sin torsión; solo si carga y resistencia autorizadas, buena respuesta a proximal y ausencia de dolor/compensación. Elegir direcciones permitidas.
>     - Series × repeticiones por dirección: 2 × 8–10
> - **Glúteo medio — abducción en decúbito lateral** — solo si abducción activa/resistida y postura lateral autorizadas, pelvis neutra; no cruzar a aducción.
>     - Series × repeticiones: 2 × 8–12
> - **Rotadores externos — clamshell** — amplitud corta, pelvis estable, almohada si necesaria para evitar aducción; solo si rotación y abducción permitidas.
>     - Series × repeticiones: 2 × 10–12
> - **Puente progresivo** — bilateral, banda proximal ligera si autorizada; control sin hiperextensión.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Rodilla y cadena posterior**
>
> - **Cuádriceps e isquiotibiales — menú** — extensión de rodilla y curl con resistencia progresiva; técnica y rango seguros. Seleccionar por déficit.
>     - Dosis del bloque: 2–3 × 10–12
>
> **Tobillo y pie**
>
> - **Gastrocnemios** — bilateral a unilateral asistida solo con control y apoyo autorizado.
>     - Series × repeticiones: 3 × 10–12
> - **Sóleo** — sentado con carga progresiva o de pie con ligera flexión, según tolerancia y control.
>     - Series × repeticiones: 3 × 10–12
> - **Tibiales y peroneos** — dorsiflexión, inversión y eversión con liga o polea, cadera estabilizada.
>     - Series × repeticiones por dirección: 2–3 × 12–15
>
> **Función y control**
>
> - **Prensa bilateral** — ligera, recorrido parcial dentro de flexión permitida, no colapsar pelvis/rodilla.
>     - Series × repeticiones: 2–3 × 8–12
> - **Step-up frontal/lateral — opciones** — escalón bajo y barandal; lateral solo si abducción/apoyo autorizados.
>     - Dosis del bloque: 2 × 8–10
> - **Step-down asistido** — escalón bajo, descenso controlado, pelvis horizontal; reducir altura si compensa.
>     - Series × repeticiones: 2 × 6–8
> - **Apoyo monopodal asistido** — cerca de soporte, solo si apoyo completo y carga abductora autorizados, sin caída pélvica.
>     - Series × tiempo: 2–3 × 15–20 s
>
> **Cardiovascular**
>
> - **Bicicleta fija** — sillín y acceso seguros; resistencia baja según control.
>     - Duración: 10–20 min
> - **Marcha por intervalos** — variar duración sin aumentar cojera ni dolor. Dosificación individualizada.
>
> **Estiramientos**
>
> - **Tríceps sural e isquiotibiales — menú** — sin exceder restricciones de flexión/extensión de cadera; seleccionar según déficit.
>     - Dosis del bloque: 2–3 × 20–30 s
> - **Flexores de cadera** — solo si extensión autorizada y sin dolor anterior; postura protegida, sin combinación de extensión y rotación externa forzada. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No carrera, salto, pivote, cambios bruscos de dirección, carga máxima, flexión profunda cargada, palanca distal intensa si falta control ni progresar a unilateral sin apoyo autorizado. No forzar rangos recién liberados. No ejercicios de abductores contra restricción de reparación. No estirar dolor inguinal/anterior sin valorar causa.

- **Criterios para avanzar:** marcha segura con la menor ayuda necesaria, control pélvico y de escalón bajo, fuerza en progreso, respuesta a 24 h estable, autorización para aumentar carga y rango.

### SEM 8–12 — Fuerza avanzada, equilibrio y resistencia

**Apoyo / muletas:** progresar escaleras y terreno variable según fuerza y control; conservar bastón cuando mejore seguridad y patrón. Confirmar precauciones residuales.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Seleccionar por déficit; si las restricciones no se han levantado, usar fases previas compatibles._
>
> **Cadera y glúteos**
>
> - **Cadera con liga distal en cuatro direcciones** — flexión, extensión, abducción y aducción controladas en rango autorizado; progresar tensión sin rotar pelvis.
>     - Series × repeticiones por dirección: 3 × 10–15
> - **Diagonales de cadera** — abducción + extensión y flexión + abducción, retorno controlado; únicamente combinaciones permitidas, sin torsión ni fin de rango.
>     - Series × repeticiones por dirección: 2 × 8–12
> - **Desplazamientos con liga — bloque** — pasos laterales y diagonales, banda proximal a distal si control suficiente; no cruzar pies ni pivotar.
>     - Dosis del bloque: 2–3 × 6–10 pasos
> - **Apoyo de cadera operada con movimiento contralateral** — manos cerca de soporte, resistencia ligera en pierna móvil, mantener pelvis horizontal; no usar si carga abductora restringida.
>     - Series × repeticiones por dirección: 2 × 8–10
> - **Puente / hip thrust — opciones** — bilateral progresivo, recorrido controlado, sin hiperextensión; carga moderada solo si autorizada.
>     - Dosis del bloque: 3 × 8–12
>
> **Fuerza integrada**
>
> - **Sentadilla a caja y prensa — opciones** — progresar resistencia y recorrido autorizado, sin flexión profunda ni colapso.
>     - Dosis del bloque: 3 × 8–12
> - **Bisagra de cadera** — peso muerto rumano con carga ligera, pelvis/tronco controlados, solo si flexión autorizada y técnica segura.
>     - Series × repeticiones: 2–3 × 8–12
> - **Split squat corto asistido** — rango seguro, sin extensión excesiva de pierna posterior ni rotaciones; solo si autorizado.
>     - Series × repeticiones: 2 × 8–10
> - **Descenso de escalón** — altura según control, apoyo si necesario y descenso lento.
>     - Series × repeticiones: 2–3 × 8
>     - Tempo de descenso: 2–3 s
> - **Extensión de rodilla / curl femoral — menú** — resistencia progresiva con pelvis estable, elegir según déficit.
>     - Dosis del bloque: 3 × 8–12
>
> **Tobillo y pie**
>
> - **Gastrocnemios** — elevación de talón con carga progresiva, bilateral a unilateral asistida si control.
>     - Series × repeticiones: 3 × 10–15
> - **Sóleo** — sentado o de pie con flexión tolerada, carga progresiva.
>     - Series × repeticiones: 3 × 10–15
> - **Tibiales y peroneos** — resistencia elástica/polea, control plantar y alineación.
>     - Series × repeticiones por dirección: 3 × 10–15
>
> **Equilibrio y propiocepción**
>
> - **Apoyo monopodal y alcances — opciones** — con soporte cercano, alcances cortos, sin giro sobre pie fijo; progresar dificultad según control.
>     - Dosis del bloque: 3 × 20–30 s
> - **Marcha en terreno variable** — escalones, cambios de dirección por pasos y transporte ligero si seguro. Dosificación individualizada.
>
> **Cardiovascular**
>
> - **Bicicleta o elíptica — opciones** — acceso seguro, resistencia baja a moderada según tolerancia.
>     - Duración: 15–25 min
> - **Ejercicio acuático** — solo con herida completamente cerrada y autorización, acceso seguro y sin movimientos prohibidos. Dosificación individualizada.
>
> **Estiramientos**
>
> - **Flexibilidad global — menú** — gastrocnemio, sóleo, isquiotibiales y flexores de cadera según déficit y restricciones vigentes, sin forzar extremos. Seleccionar dirección según abordaje.
>     - Dosis del bloque: 2–3 × 20–30 s
>
> **🚫 TODAVÍA NO**
>
> No carrera, pliometría, deportes de contacto ni pivotes explosivos como rutina. No aumentar carga y amplitud simultáneamente, cargas máximas, sentadillas profundas sintomáticas ni equilibrio desafiante sin control. No entrenar sobre dolor inguinal nuevo, dolor de muslo creciente, cojera nueva o pérdida de función. Mantener precauciones quirúrgicas vigentes.

- **Criterios para avanzar:** marcha y escaleras acordes a metas, control pélvico y de rodilla, fuerza funcional en progreso, ausencia de reacción persistente a 24 h y autorización para actividad de mayor demanda.

### MES 3+ — Fuerza, autonomía y actividad de bajo impacto

**Apoyo / muletas:** individualizar; no forzar independencia si persiste riesgo de caída. Revisar objetivos del paciente y recomendaciones de seguimiento del cirujano.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Continuar según objetivos y respuesta; no realizar todo el menú en una sesión._
>
> **Fuerza integrada**
>
> - **Prensa, sentadilla a caja y bisagra — menú** — cargas progresivas submáximas, técnica controlada y ROM funcional autorizado.
>     - Dosis del bloque: 3–4 × 8–12
>     - Frecuencia: 2–3 días/semana
> - **Cuádriceps e isquiotibiales — menú** — extensión y curl progresivos según déficit y tolerancia.
>     - Dosis del bloque: 3 × 8–12
>
> **Cadera**
>
> - **Glúteos y cadera multiplanar — menú** — abducción, extensión, flexión y aducción autorizadas, liga proximal/distal o polea; progresar control unilateral y diagonales sin pivote.
>     - Series × repeticiones por dirección: 2–3 × 10–15
> - **Puente / hip thrust — opciones** — progresar carga y control según autorización, sin hiperextensión.
>     - Dosis del bloque: 3 × 8–12
>
> **Tobillo y pie**
>
> - **Gastrocnemios y sóleo — menú** — elevaciones de talón y sóleo sentado con carga progresiva.
>     - Dosis del bloque: 3 × 8–15
> - **Tibiales y peroneos** — dorsiflexión, inversión y eversión con resistencia progresiva.
>     - Series × repeticiones por dirección: 2–3 × 12–15
>
> **Función y resistencia**
>
> - **Actividades funcionales** — escaleras, pendientes suaves, levantarse de diferentes alturas, transportar cargas moderadas y equilibrio seguro. Dosificación individualizada.
> - **Actividad de bajo impacto** — caminar, bicicleta, natación con autorización y herida cerrada, golf progresivo si autorizado; aumentar duración antes que intensidad. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> Evitar alto impacto repetitivo, carrera, saltos y contacto como recomendación general de protección protésica; excepciones solo valoración individual con cirujano, no prohibición absoluta universal. No incremento brusco de volumen/carga ni entrenar con dolor nuevo persistente, cojera, caída, bloqueo, sensación de inestabilidad o pérdida funcional. Respetar recomendaciones de seguimiento.

- **Criterios de alta:** individualizados; autonomía, marcha y función seguras, metas alcanzadas y plan de mantenimiento, sin alarmas; no exigir simetría perfecta ni ausencia universal de dolor. Derivar si persisten déficits no explicados.

### Valoración y criterios de alta funcional

| Dominio | Evaluación clínica |
|---|---|
| Dolor | EVA 0–10 en reposo, marcha, transferencias, localización (ingle, lateral, glútea, muslo), evolución, irritabilidad y respuesta a 24 h. |
| Inspección y seguridad | Herida y evolución de edema/calor, hematoma, signos de infección/TVP, sensibilidad y función distal, ayudas y riesgo de caída. No palpar profundamente herida ni pantorrilla sospechosa. |
| ROM | Activo y pasivo por separado, en grados, dentro de límites quirúrgicos; registrar posición y síntomas. No forzar fin de rango ni probar posiciones de luxación. |
| Fuerza Sinergia 0–10 | Registrar por grupo y lado: abductores, extensores, flexores, aductores y rotadores solo cuando su prueba esté autorizada; cuádriceps, isquiotibiales y musculatura distal. Referencia válida = 10; 5/10 estimación comparativa ≈50%, no dinamometría ni MRC/Daniels. No asumir lado contralateral sano. Si no puede evaluarse por precaución, registrar no evaluado y motivo. |
| Marcha | Ayuda, carga autorizada, longitud de paso, inclinación de tronco, caída pélvica, velocidad y seguridad. Observar apoyo unipodal/Trendelenburg únicamente si carga y prueba autorizadas y segura; no atribuir toda cojera a glúteo débil. |
| Función | TUG (levantarse, caminar y sentarse), silla 30 s, velocidad de marcha, escaleras y HOOS-JR (cuestionario de cadera) según seguridad/disponibilidad. Adaptar a restricciones, registrar ayuda y condiciones; no comparar pruebas no equivalentes. |
| Alta | Mejoría funcional respecto a basal, marcha segura con ayuda si es necesaria, transferencias y escaleras según metas, fuerza y tolerancia documentadas, educación de autocuidado. No fijar valores universales sin contexto. |

### Reglas de dosificación y ligas

- Elegir 4–8 ejercicios como orientación flexible según fase, déficit y fatiga; nunca sumar todo el catálogo. Las dosis por bloque son alternativas orientativas, no obligación de ejecutar todas las opciones. Dosis sin cifra: individualizar y documentar. Los números de este candidato son propuestas clínicas, no valores extraídos del PDF original ni umbrales de ensayos.
- Fuerza progresiva habitualmente 2–3 días/semana con recuperación; movilidad y marcha pueden ser más frecuentes según autorización y tolerancia. Comenzar con esfuerzo bajo/moderado, técnica estable; no buscar fatiga máxima en fases tempranas. RPE = esfuerzo percibido 0–10; ajustar según comorbilidad, equilibrio y respuesta.
- Progresar una variable cada vez (rango, repetición, tensión, palanca, carga, tiempo); si aparece reacción persistente a 24 h, reevaluar y reducir. No progresar por tipo de abordaje ni semana.

| Colocación / decisión | Aplicación |
|---|---|
| Liga proximal al muslo | Palanca corta; menor momento externo a igualdad de tensión/distancia perpendicular. No usar sobre herida ni reparación no autorizada. |
| Liga distal al tobillo | Mayor demanda potencial de cadera y control de rodilla/pelvis; no es automáticamente segura. Introducir solo tras control con proximal y autorización de dirección/carga. |
| Anclaje fijo | Ajustar dirección de tracción: para flexión, anclaje posterior; extensión, anterior; abducción, medial; aducción, lateral. Comprobar estabilidad y evitar torsión. |
| Pierna operada en apoyo | Mayor demanda abductora y de estabilidad; no confundir permiso de marcha asistida con permiso de entrenamiento unilateral resistido. |
| Estiramientos | Solo déficit real, rango y dirección autorizados. No forzar cápsula ni flexores de cadera en extensión restringida; no estirar pantorrilla sospechosa de TVP. |

### Agentes físicos — matriz de decisión

Política conservadora Sinergia coherente con TKA/UKA. Verificar equipo concreto, componentes de implante, herida, perfusión, sensibilidad, anticoagulación y dispositivos electrónicos. No sustituir ejercicio ni profilaxis médica.

| Modalidad | Decisión clínica |
|---|---|
| Crioterapia | Complemento temprano para dolor/edema, 10–15 min orientativos con barrera y vigilancia cutánea; evitar isquemia importante, hipersensibilidad al frío o imposibilidad de vigilar piel. |
| NMES / EMS (electroestimulación neuromuscular) | Selectiva si hay déficit de activación y contracción autorizada, p. ej. cuádriceps; no estimular reparación protegida. Piel íntegra, intensidad tolerable, revisar dispositivos electrónicos, sensibilidad y TVP sospechada. |
| TENS (estimulación eléctrica transcutánea) | Analgesia complementaria si facilita función, piel íntegra y cribado de contraindicaciones; no sobre herida, TVP sospechada ni cerca de dispositivo electrónico sin autorización. No enmascarar alarma. |
| Láser / fotobiomodulación | No rutinario; objetivo definido, parámetros y manual comprobados, protección ocular. Evitar zona tumoral, sospecha de infección y herida no autorizada. |
| TECAR / radiofrecuencia / diatermia | Restricción operativa Sinergia: NO sobre zona protésica sin validación específica de equipo, implante, modalidad y criterio clínico. Evitar diatermia térmica; atérmico no equivale a seguro. No extrapolar onda corta a otro equipo. |
| Ultrasonido terapéutico | No rutinario y NO directamente sobre zona protésica sin compatibilidad validada. El metal no es contraindicación universal de US convencional; cemento/plásticos y tejidos recientes requieren precaución. No extrapolar a diatermia ni asumir permiso. |
| Ondas de choque | No aplicar sobre artroplastia reciente, herida, infección o fractura sospechada. Solo indicación independiente tras valoración especializada y compatibilidad, revisar coagulación. |
| Presoterapia/compresión | No presoterapia rutinaria para edema postoperatorio; evitar si sospecha TVP, isquemia significativa o insuficiencia cardiaca descompensada. Distinguir compresión neumática prescrita como profilaxis: no suspenderla por este protocolo. |
| Calor superficial | Evitar zona caliente/reactiva, sangrado, herida y sensibilidad/perfusión alterada. Uso selectivo en tejido estable solo si beneficio. |

**Por fase:** primeras semanas, priorizar protección, crioterapia si útil, movilidad y marcha autorizada. En fases posteriores mantener solo modalidad con beneficio clínico documentable; no sustituir fuerza o función. Mantener las restricciones institucionales de seguridad y las contraindicaciones específicas de cada modalidad; la compatibilidad de los equipos concretos con la prótesis debe verificarse antes de considerar cualquier excepción.

### 🚩 Banderas rojas y actuación

Aplican a todas las fases. Suspender intervención y documentar hallazgos, inicio, evolución y derivación. No esperar umbral de EVA.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Luxación protésica o fractura | Dolor súbito intenso, deformidad, acortamiento o rotación anormal, incapacidad súbita de mover/apoyar, especialmente tras caída. No intentar recolocar, movilizar, cargar ni probar ROM. **Urgencias inmediatas.** Activar el 911 si requiere traslado de emergencia o este no es seguro. (URGENCIA) |
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hemoptisis o deterioro respiratorio: suspender, llamar al 911 en México; no enviar conduciendo. (URGENCIA) |
| Compromiso neurovascular | Extremidad fría/pálida/azulada, pulso nuevo disminuido/ausente, déficit motor o sensitivo súbito o progresivo, o dolor desproporcionado: urgencias inmediatas. (URGENCIA) |
| Infección sistémica grave | Sospecha de infección con confusión, colapso, dificultad respiratoria o deterioro marcado: emergencia. Activar el 911. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Infección periprotésica / herida | Secreción persistente o nueva, pus, dehiscencia, enrojecimiento expansivo, calor/dolor creciente, fiebre/escalofríos. Contactar cirujano el mismo día; urgencias si no hay acceso oportuno. No esperar fiebre. |
| Trombosis venosa profunda | Hinchazón unilateral nueva, dolor de muslo/pantorrilla, calor o sensibilidad; puede no doler. Suspender carga/ejercicio, masaje, calor, estiramiento y presoterapia; valoración médica urgente. No usar Homans para descartar. |
| Sangrado / hematoma | Hematoma expansivo, sangrado de herida, dolor/edema súbito creciente, especialmente anticoagulación: suspender y derivar; emergencia si inestabilidad o deterioro. |
| Dolor nuevo o deterioro funcional | Dolor inguinal o femoral nuevo y persistente o deterioro reciente de la función sin signos de emergencia: valoración el mismo día; no probar repetidamente el movimiento. Si aparece incapacidad súbita de cargar, dolor súbito intenso, deformidad o déficit motor/sensitivo súbito o progresivo, aplicar la ruta de emergencia anterior. |

**⚠️ ÁMBAR — reevaluar y coordinar:** cojera persistente o nueva, dolor inguinal al flexionar activamente, dolor lateral creciente, dolor de muslo con carga, discrepancia percibida de longitud, parestesia persistente o falta de progreso: reducir carga, valorar causa y comunicar al cirujano oportunamente; si deterioro brusco, escalar a rojo. No diagnosticar debilidad abductora solo por caída pélvica; considerar dolor, restricción, lesión, nervio o complicación mecánica.

### SOAP y control de sesión

Guía de registro, no autogenerar hallazgos ni tratamientos no efectuados.

| Apartado | Registrar |
|---|---|
| S | Dolor/localización, irritabilidad, respuesta a 24 h, función percibida, nuevas indicaciones del cirujano. |
| O | Herida/edema si evaluados, ROM A/P dentro de restricciones, fuerza Sinergia 0–10 por grupo/lado o no evaluado con motivo, marcha/ayuda, pruebas funcionales y seguridad. |
| A | Fase orientativa, abordaje, restricciones vigentes, limitaciones, tolerancia, criterios alcanzados; razonamiento y necesidad de derivación. |
| P | Ejercicios elegidos y realmente realizados, carga, rango, asistencia, posición de liga, series/reps/tiempo, intensidad, agentes usados y educación; distinguir clínica/casa. |

**Antes de cada sesión:** confirmar orden de carga y precauciones, herida y alarmas, ayudas, cambios de medicación relevantes, caída o dolor nuevo; registrar respuesta inmediata y a 24 h. No avanzar con datos faltantes críticos. La fecha no libera restricciones.

### Fuentes

- Documento original Sinergia: Guia_Master_Protesis_Cadera_THA_SemanaSemana.pdf (2 páginas, Drive): https://drive.google.com/file/d/1ITzSZFdZ1Bcjf1z9sZJJc4GqyMwhsHP1/view. Base de objetivos, abordajes, hitos, marcha, fuerza, actividad de bajo impacto y alertas. Se amplía y matiza: 3 ventanas originales → 6; precauciones quirúrgicas individualizadas; lateral/reparaciones; dosificación orientativa por ejercicio; seguridad operativa; valoración objetiva y SOAP.
- Rehabilitation Phases, Precautions, and Mobility Goals Following Total Hip Arthroplasty (2023). https://pubmed.ncbi.nlm.nih.gov/37937096/ — fases, precauciones, marcha y objetivos; revisión, no guía universal validada.
- Hip precautions after posterior-approach total hip arthroplasty among patients with primary hip osteoarthritis… systematic review and meta-analysis (2023). https://pubmed.ncbi.nlm.nih.gov/37039064/ — no extrapolar a pacientes complejos o con restricciones individuales.
- No need for hip precautions after total hip arthroplasty with posterior approach: A systematic review and meta-analysis (publicación en línea 2024). https://pubmed.ncbi.nlm.nih.gov/39686472/ — evidencia complementaria; no autoriza suspender las restricciones individuales.
- Rehabilitation for Total Hip Arthroplasty: A Systematic Review (2022). https://pubmed.ncbi.nlm.nih.gov/35302955/ — heterogeneidad de programas; las dosis específicas de este candidato no están validadas como paquete por esa revisión.
- AAOS OrthoInfo. Total Hip Replacement Exercise Guide; Activities After Total Hip Replacement; Total Hip Replacement. https://www.orthoinfo.org/bodypart/hip-thigh/total-hip-replacement-exercise-guide/ ; https://orthoinfo.aaos.org/bodypart/hip-thigh/activities-after-hip-replacement/ ; https://orthoinfo.aaos.org/bodypart/hip-thigh/total-hip-replacement/ — movilidad, ejercicio, educación y signos de alarma.
- Hip Precautions. StatPearls. https://www.ncbi.nlm.nih.gov/books/NBK537031/ — restricciones según abordaje y técnica.
- Houghton PE, Nussbaum EL, Hoens AM (2010). Electrophysical Agents — Contraindications and Precautions. https://pmc.ncbi.nlm.nih.gov/articles/PMC3031347/ — seguridad por modalidad, no verifica equipos específicos de Sinergia.

**Nota interna de validación (no mostrar en el lector):** versión candidata revisada, no aprobación de Carlos. Confirmar el semáforo THA y las dosificaciones propuestas, revisar progresiones y restricciones con cirujanos colaboradores, verificar equipos específicos. No producción ni rutina automatizada. No extrapolar a revisión, fractura o reparaciones sin orden individual. No modificar seguridadClinica ni la biblioteca de agentes. Conservar el PDF original y el candidato anterior en Drive como antecedentes, no como fuentes activas paralelas.
## 🕺 CADERA — artrosis (coxartrosis): manejo CONSERVADOR (adultos)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos con artrosis de cadera (coxartrosis) en manejo conservador. El ejercicio terapéutico y la educación son el tratamiento de base; los agentes físicos solo acompañan. Este candidato NO sustituye la valoración clínica ni la decisión del médico; la indicación quirúrgica de prótesis la toma el ortopedista con el paciente. No convierte el manejo conservador en protocolo post-prótesis: la artroplastia total de cadera (THA) tiene su propia guía. La coxartrosis es una enfermedad crónica degenerativa: la progresión se organiza por **irritabilidad, tolerancia y capacidad**, no por calendario. Las dosis son propuestas orientativas del laboratorio, pendientes de validación; manda el síntoma y la respuesta a 24 h, no un número de semana.

### Primero — qué es, qué NO es, y qué confirmar

Desgaste del cartílago de la articulación coxofemoral (bola y cavidad entre fémur y pelvis). Cuadro típico: dolor en la **ingle** —a veces referido a nalga, muslo o rodilla— con **rigidez de arranque** (matutina o al levantarse de la silla) que cede al moverse, y empeora al caminar mucho, subir escaleras o ponerse calcetines/zapatos. Confirmar y documentar antes de progresar: lado, patrón de dolor y referido, rigidez matutina y su duración, factores que agravan/alivian, función percibida, comorbilidades y fármacos, y la presencia de material metálico (prótesis u osteosíntesis) por su impacto en agentes físicos. No inferir permisos del dolor bajo ni de la semana.

Rasgos clínicos orientativos de coxartrosis (apoyan el diagnóstico, no lo sustituyen): dolor de cadera con **rotación interna reducida** y/o **flexión limitada**, rigidez matutina breve y edad media/avanzada. La pérdida de rotación interna y de aducción pasivas son de los hallazgos físicos más informativos. El diagnóstico puede ser clínico sin imagen en el perfil típico; imagen y síntomas no siempre coinciden. Ante dudas o perfil atípico, derivar para confirmación.

| Es artrosis de cadera (lo común) | Lo que NO es — avisar y derivar al manejo propio |
|---|---|
| Dolor en la ingle + rigidez de arranque que cede al moverse; peor al caminar, subir escaleras o calzarse. Buen pronóstico funcional con fuerza, movilidad, aeróbico de bajo impacto y control de peso. | Dolor **por fuera** de la cadera (trocánter) que duele al tocar o al acostarse de ese lado → sospechar tendinopatía/bursitis glútea (dolor trocantérico). Lleva manejo propio. |
| Rotación interna y flexión de cadera limitadas; molestia reproducible con el movimiento de la cadera. | Dolor que **baja por detrás de la pierna, por debajo de la rodilla**, con hormigueo, adormecimiento o pérdida de fuerza → puede venir de la **columna lumbar**. Lleva manejo propio; valorar. |

**Rango seguro de flexión de cadera (no forzar):** trabajar siempre por debajo del pinchazo de la ingle; la meta es no desencadenar el pellizco. Con la rodilla doblada (rodilla al pecho, sentadilla), el muslo sube más y el límite lo pone la propia cadera: rango cómodo orientativo ~90–100°, parando antes del pinchazo; nada de cuclilla a ras ni sentadilla a fondo. Con la rodilla estirada (elevar la pierna recta, peso muerto a cadera), el límite llega antes, ~45–70°, por tensión de isquiotibiales y porque la palanca larga carga más la cadera y la espalda baja; mantener pelvis neutra (si se va para atrás o duele la ingle/espalda, ya se pasó). Cuidar sobre todo la combinación **flexión + rotación interna + aducción** (que la rodilla se meta hacia adentro) en rango final o con carga: es la que suele pellizcar. No se trata de prohibir todo movimiento cotidiano indoloro en esa dirección, sino de no forzarla hasta el pinchazo. Los grados son orientativos, no límites universales; mandan el síntoma y la función, no un número fijo.

**Lo que lo empeora y hay que dosificar:** el impacto (correr, saltar); aumentar de golpe caminata o bipedestación por encima de lo habitual; el sobrepeso (cada kilo cuenta en la cadera); y la inactividad (quedarse quieto aumenta la rigidez).

### Semáforo del dolor y respuesta a 24 h

Guía de monitoreo, no promesa de evolución lineal. En artrosis es esperable y aceptable una **molestia tolerable que cede**: iniciar o aumentar ejercicio puede incrementar algo el dolor sin que eso signifique daño, y el ejercicio sostenido reduce dolor y mejora función a mediano plazo. El umbral numérico ≤4/10 es una referencia de trabajo conservadora de la clínica (propuesta, del documento maestro), no una cifra universal ni un permiso automático: **mandan los criterios cualitativos** —que la molestia sea tolerable y no creciente, que ceda, que no aparezca derrame/hinchazón nueva ni empeore la cojera al día siguiente—. Un número aislado no autoriza progresar por sí solo ni, por sí solo, define una emergencia. El dolor en reposo o nocturno progresivo y la cojera que no cede NO son "molestia de artrosis": son señal de alarma. Las banderas rojas prevalecen sobre cualquier EVA.

| Nivel | Decisión |
|---|---|
| VERDE ≤4/10 que cede | Molestia leve tolerable durante/tras el ejercicio que se calma; sin hinchazón nueva ni cojera añadida al día siguiente. Mantener o progresar una variable si cumple criterios. |
| AMARILLO 5–6/10 o molestia que dura horas | Reducir carga, volumen, rango o impacto; revisar técnica, apoyo y respuesta a 24 h. Mantener, no subir mientras persista la reacción. |
| ROJO >6/10, dolor en reposo o nocturno, o cojera que no cede | Bajar un escalón y reevaluar. Dolor de reposo/nocturno progresivo, bloqueo mecánico, incapacidad para cargar o signos de alarma exigen derivación aunque el EVA sea bajo. |

### Estadios por irritabilidad, tolerancia y capacidad — el calendario solo orienta

Se progresa por respuesta del tejido y función lograda, no por semana. Las ventanas (M1–M5) del documento maestro se conservan como referencia orientativa, no como autorización automática.

| Estadio | Qué domina | Foco de trabajo | Orienta |
|---|---|---|---|
| Fase A · irritabilidad ALTA | Dolor/rigidez fácil de provocar | Calmar, mover en rango cómodo, activar glúteo y cuádriceps; aeróbico sin impacto | M1 · sem 1–2 |
| Fase B · tolerancia en progreso | Tolera carga ligera sin reacción a 24 h | Fuerza de glúteo medio y cuádriceps; movilidad; aeróbico de bajo impacto | M2 · sem 3–6 |
| Fase C · capacidad funcional | Marcha y escaleras sin compensar | Fuerza en rango funcional, equilibrio, control de marcha | M3 · sem 7–12 |
| Fase D · capacidad alta | Buena tolerancia a carga | Fuerza con más carga, resistencia y actividad de bajo impacto | M4 · sem 13+ |
| Fase de mantenimiento | Función estable | Programa de por vida: fuerza, bajo impacto y control de peso | M5 |

### Fase A — irritabilidad ALTA: calmar, mover y activar

**Apoyo / ayudas:** marcha normal; usar **bastón en el lado sano** (el contrario al que duele) si hay cojera o dolor marcado al caminar — descarga la cadera. Calor para la rigidez antes de moverse. No forzar rango.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y tolerancia; no es una rutina acumulativa._
>
> **Movilidad**
>
> - **Movilidad suave de cadera en rango cómodo** — En cama o sentado: llevar la rodilla al pecho despacio y abrir/cerrar la pierna sin dolor; detenerse antes del pinchazo de la ingle.
>     - Series × repeticiones por dirección: 2 × 8–10
>     - Frecuencia: varias veces al día según tolerancia
> - **Balanceo/péndulo de cadera en descarga** — De pie con apoyo de manos, mecer la pierna suave en rango indoloro para aliviar rigidez. Dosificación individualizada.
>
> **Activación de glúteo y cuádriceps**
>
> - **Isométrico de glúteo** — Apretar la nalga en supino o de pie sin mover la cadera; sin dolor agudo.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 3–5 s
> - **Isométrico de cuádriceps** — Contraer el muslo con la rodilla en extensión cómoda.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 3–5 s
> - **Puente corto bilateral** — Elevar la pelvis a rango bajo sin pinchazo en la ingle, apretando glúteo; sin hiperextensión lumbar.
>     - Series × repeticiones: 2 × 8–10
> - **Abducción en decúbito lateral con liga sobre las rodillas** — Pierna de arriba, pelvis estable, rango controlado; alternativa sin liga si molesta.
>     - Series × repeticiones: 2 × 10
>
> **Core y control**
>
> - **Activación abdominal** — Respiración y tensión abdominal suave en supino, pelvis neutra; sin cargar la cadera.
>     - Series × repeticiones: 2 × 8–10
>     - Sostén: 5 s
>
> **Cardiovascular sin impacto**
>
> - **Bicicleta estática sin resistencia** — Sillín alto para no forzar la flexión de cadera; pedaleo cómodo para movilizar y dar aeróbico suave.
>     - Duración: 5–15 min según tolerancia
> - **Marcha dentro del agua / aeróbico acuático suave** — Descarga parcial; caminar o moverse en el agua a intensidad cómoda, si hay acceso.
>     - Duración: 10–20 min
>
> **🚫 TODAVÍA NO**
>
> No correr, saltar ni impacto. No caminatas largas ni bipedestación prolongada de golpe por encima de lo habitual. No forzar el rango con dolor; no sentadilla profunda ni cargar peso en flexión honda que duela. Evitar la combinación flexión + rotación interna + aducción. No retirar el bastón mientras persista la cojera.

- **Criterios para avanzar:** dolor/rigidez más controlados, molestia que cede sin reacción a 24 h, activación de glúteo y cuádriceps conseguida, marcha más cómoda (con bastón si hace falta) y tolerancia al aeróbico suave.

### Fase B — tolerancia en progreso: fuerza de glúteo medio y aeróbico

**Apoyo / ayudas:** marcha normal; **dejar el bastón** cuando se camine sin cojear. Calor antes de la sesión si hay rigidez. La liga va **por arriba de las rodillas** para activar el glúteo medio.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y tolerancia; no es una rutina acumulativa._
>
> **Glúteo medio (clave para la marcha)**
>
> - **Abducción de pie con liga sobre las rodillas** — Apoyo cercano, pelvis estable, llevar la pierna al lado sin inclinar el tronco; activa el glúteo medio para que la cadera no se "hunda" al caminar.
>     - Series × repeticiones: 2–3 × 10–12
> - **Pasos de lado con banda ("monster walks")** — Banda sobre los muslos, semiflexión cómoda, pasos cortos sin pivotar ni juntar los pies del todo.
>     - Series × pasos: 2–3 × 8–12 pasos por lado
> - **Puente a una pierna (progresión del puente)** — Solo si el bilateral no da pinchazo; pelvis nivelada, sin caída del lado libre.
>     - Series × repeticiones: 2 × 6–10
>
> **Cuádriceps y cadena — fuerza en rango cómodo**
>
> - **Sentadilla parcial a la silla (sentarse y levantarse controlado)** — Rango por encima del pinchazo, control de rodilla y pelvis, sin impulso de brazos.
>     - Series × repeticiones: 2–3 × 8–10
> - **Prensa en arco cómodo** — Carga ligera, rango superficial sin flexión honda que duela; pelvis apoyada.
>     - Series × repeticiones: 2–3 × 10–12
>     - Rango orientativo: 0–60°
> - **Peso muerto rumano ligero (bisagra de cadera)** — Bisagra con columna neutra, rango corto hasta ~45–70° de flexión de cadera sin dolor de ingle/espalda; carga ligera.
>     - Series × repeticiones: 2–3 × 8–12
>
> **Cadera 4 direcciones (con liga proximal o anclaje)**
>
> - **Flexión, extensión, abducción y aducción de cadera** — De pie con apoyo, anclaje según dirección o liga proximal; rango controlado, sin torsión ni compensación lumbar; respetar el rango seguro.
>     - Series × repeticiones por dirección: 2–3 × 10–12
>
> **Movilidad**
>
> - **Movilidad de cadera en rango creciente indoloro** — Progresar amplitud cómoda sin forzar el pinchazo.
>     - Series × repeticiones por dirección: 2 × 10
>
> **Cardiovascular de bajo impacto**
>
> - **Aeróbico de bajo impacto** — Bicicleta, elíptica suave o agua; intensidad conversacional, progresar duración antes que intensidad.
>     - Duración: 20–30 min
>     - Frecuencia: la mayoría de los días según tolerancia
>
> **🚫 TODAVÍA NO**
>
> No impacto ni carrera. No flexión profunda cargada que duela (sentadilla honda, prensa muy profunda). No subir carga y rango a la vez. No progresar si reaparece cojera o reacción a 24 h.

- **Criterios para avanzar:** marcha sin bastón ni cojera, fuerza de glúteo medio y cuádriceps en progreso, tolerancia a 20–30 min de aeróbico de bajo impacto y buena respuesta a 24 h.

### Fase C — capacidad funcional: fuerza en rango, equilibrio y marcha

**Apoyo / ayudas:** marcha normal, sin bastón. Vigilar que la pelvis no caiga (signo de Trendelenburg) en apoyo monopodal y escaleras.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y tolerancia; no es una rutina acumulativa._
>
> **Fuerza en rango creciente sin dolor**
>
> - **Sentadilla a banco más bajo** — Progresar profundidad dentro del rango cómodo, control de rodilla y pelvis; sin impulso.
>     - Series × repeticiones: 2–3 × 8–12
> - **Zancada/split squat corto controlado** — Apoyo si lo requiere, rodilla alineada, rango tolerado sin pinchazo de ingle.
>     - Series × repeticiones: 2–3 × 8–10
> - **Step-up a escalón sin que la cadera se hunda** — Altura según control, subir con el glúteo, pelvis nivelada, sin empuje del pie de atrás.
>     - Series × repeticiones: 2–3 × 8–10
>     - Altura inicial orientativa: 10–15 cm
> - **Diagonales de cadera con liga** — Abducción-extensión y flexión-abducción en rango controlado, sin torsión.
>     - Series × repeticiones por dirección: 2 × 8–10
>
> **Equilibrio y control de marcha**
>
> - **Apoyo monopodal con control de pelvis** — Suelo firme, apoyo cercano; mantener la pelvis nivelada, progresar tiempo y luego alcances cortos.
>     - Series × tiempo: 2–3 × 20–30 s
> - **Reeducación de marcha** — Trabajar que no haya cojera ni caída pélvica; distancia progresiva en llano.
>     - Duración: 5–10 min por bloque según tolerancia
>
> **Escaleras y transferencias**
>
> - **Subir/bajar escaleras sin empujarse con las manos** — Control excéntrico al bajar, pelvis nivelada; empezar con pasamanos si hace falta.
>     - Series × repeticiones: 2–3 × 6–10 escalones
> - **Sentarse y levantarse sin apoyo de manos** — Desde silla a altura cómoda, control sin impulso.
>     - Series × repeticiones: 2–3 × 8–10
>
> **Cadena distal para la marcha**
>
> - **Elevación de talones (gastrocnemio/sóleo)** — De pie con apoyo, para propulsión en la marcha; sóleo sentado si se tolera mejor.
>     - Series × repeticiones: 2–3 × 10–15
>
> **Cardiovascular**
>
> - **Aeróbico de bajo impacto progresivo** — Bici, elíptica, agua o caminata según tolerancia; progresar duración.
>     - Duración: 20–30 min
>
> **🚫 TODAVÍA NO**
>
> No impacto repetido (correr, saltar) todavía. No cargas máximas ni progresar sobre dolor que dura al día siguiente. No tareas unilaterales exigentes si la pelvis cae o reaparece la cojera.

- **Criterios para avanzar:** fuerza que permita pararse de la silla y subir escaleras sin empujarse ni cojear, equilibrio monopodal con pelvis estable, marcha de su distancia habitual sin cojera ni dolor que dure a 24 h.

### Fase D — capacidad alta: carga, resistencia y vida activa de bajo impacto

**Apoyo / ayudas:** marcha normal. Progresar carga de forma gradual; no subir volumen de golpe.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y tolerancia; no es una rutina acumulativa._
>
> **Fuerza con más carga (rango sin dolor)**
>
> - **Sentadilla / prensa progresiva** — Seleccionar variante por tolerancia; aumentar carga en rango cómodo con buen control, sin flexión honda dolorosa.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 6–8/10
> - **Peso muerto / bisagra de cadera progresiva** — Columna neutra, rango sin dolor de ingle/espalda; progresar carga de a poco.
>     - Series × repeticiones: 3 × 6–10
> - **Fuerza de glúteo medio y cadera multiplanar** — Mantener abducción, diagonales y 4 direcciones con más resistencia; pelvis estable.
>     - Series × repeticiones por dirección: 2–3 × 10–12
>
> **Resistencia y actividad de bajo impacto por gusto**
>
> - **Actividad aeróbica de bajo impacto** — Caminar más, bicicleta, natación, golf, baile suave; progresar duración y frecuencia según disfrute y tolerancia.
>     - Duración: 30–45 min
>     - Frecuencia: la mayoría de los días
>
> **🚫 TODAVÍA NO**
>
> No subir de golpe el volumen (caminatas muy largas o cargas pesadas) sin progresar poco a poco. No impacto repetido como meta. No entrenar sobre dolor en reposo/nocturno o cojera que no cede.

- **Criterios para avanzar:** tolera carga progresiva y actividad de bajo impacto sin reacción a 24 h; sostiene su vida diaria y recreativa con control del dolor. En artrosis el objetivo no es el retorno a deporte de impacto.

### Fase de mantenimiento — programa de por vida

**Apoyo / ayudas:** marcha normal. La cadera mejora mientras se mueve y se fortalece.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: sostener lo logrado; no es una rutina acumulativa._
>
> **Programa para siempre**
>
> - **Fuerza de glúteo (sobre todo medio) y cuádriceps** — Mantener los patrones logrados con carga que suponga esfuerzo; si un día duele más, bajar un escalón y retomar.
>     - Series × repeticiones: 2–3 × 8–12
>     - Frecuencia: 2–3 días/semana
> - **Actividad de bajo impacto + control de peso** — Caminar, bici, natación o baile suave de forma regular, sostenido en el tiempo.
>     - Duración: 30–45 min
>     - Frecuencia: la mayoría de los días
>
> **🚫 TODAVÍA NO**
>
> No abandonar el ejercicio: la artrosis no "se cura", se gestiona; dejar de moverse y fortalecer devuelve rigidez y dolor. No volver al impacto repetido como objetivo.

- **Criterios / objetivos:** adherencia sostenida a fuerza 2–3×/semana, bajo impacto y control de peso; función y dolor estables; plan para recaídas (bajar un escalón y retomar).

### Objetivos funcionales y cuándo valorar prótesis (THA)

| Dominio | Objetivo |
|---|---|
| Fuerza | Glúteo y cuádriceps que permitan pararse de la silla y subir escaleras sin empujarse ni cojear. |
| Marcha | Caminar la distancia habitual sin cojera ni dolor que dure al día siguiente; pelvis estable. |
| Vida diaria | Ponerse calcetines/zapatos, dormir sin que el dolor despierte, y hacer su actividad de bajo impacto. |
| Meta global | Función, control del dolor y mantenimiento de por vida. En artrosis NO hay "retorno a deporte de impacto" como meta. |

**Cuándo pensar en prótesis (THA):** cuando el dolor y la limitación no ceden pese al ejercicio bien llevado durante un tiempo razonable, quitan el sueño o impiden la vida diaria, es momento de valorar con el ortopedista una prótesis total de cadera (ver la Guía Master de Prótesis de Cadera · THA). El ejercicio y la educación se mantienen incluso mientras se decide. La decisión quirúrgica la toma el ortopedista con el paciente; el médico manda en lo quirúrgico.

### Educación, autogestión y control de peso

La educación y el ejercicio son el tratamiento de primera línea; los agentes físicos no sustituyen ninguno de los dos.

| Componente | Contenido y sustento |
|---|---|
| Educación / autogestión | Explicar la naturaleza de la artrosis y el buen pronóstico funcional, desdramatizar el "desgaste", enseñar manejo de la carga y del dolor, y construir un hábito de ejercicio sostenido. Avisar que el ejercicio puede molestar un poco al inicio y que eso es aceptable y beneficioso. Primera línea, respaldada por guías (A). |
| Control de peso | En personas con sobrepeso u obesidad, la reducción de peso es recomendación fuerte para cadera y rodilla; cada kilo cuenta en la cadera. Coordinar con nutrición cuando proceda (A). |
| Dosificación de la actividad | Progresar volumen antes que intensidad; evitar aumentos bruscos de caminata/bipedestación; alternar actividad y descanso ("pacing"). Propuesta de la clínica (D). |
| Formato del ejercicio | Puede considerarse la **supervisión** del ejercicio (NICE NG226); los programas estructurados de educación + ejercicio neuromuscular (tipo GLA:D) son una **opción** organizada. No se afirma superioridad de un formato sobre otro ni que el beneficio en cadera sea menor que en rodilla sin fuente verificada. (B) |
| Afrontamiento del dolor | Estrategias de afrontamiento y, cuando esté disponible, entrenamiento en habilidades de manejo del dolor, como complemento (B). |

### Valoración, fuerza Sinergia 0–10 y medidas de resultado

| Dominio | Registro |
|---|---|
| Dolor | EVA en reposo y en actividad, localización (ingle, nalga, muslo, referido a rodilla), rigidez matutina y su duración, respuesta inmediata y a 24 h. Alerta si hay dolor de reposo/nocturno progresivo. |
| ROM | Flexión y **rotación interna** pasivas y activas por separado (la pérdida de rotación interna y de aducción suelen ser hallazgos informativos de coxartrosis). FABER y el rango de cadera pueden documentarse como exploración clínica orientativa a lo largo del episodio (sin atribuirles un grado de recomendación en esta revisión). No forzar más allá del pinchazo. |
| Fuerza Sinergia 0–10 | Por músculo y lado: glúteo medio y mayor, cuádriceps, aductores, flexores y rotadores de cadera, isquiotibiales, tríceps sural. Referencia clínica válida = 10; 5/10 ≈ estimación del 50 % de esa referencia. No es MRC/Daniels, dinamometría ni LSI; no asumir contralateral sano. Registrar "no evaluado" y el motivo si la prueba provoca dolor. |
| Marcha y función | Patrón de marcha, cojera, caída pélvica (Trendelenburg), uso de bastón, tolerancia a distancia, escaleras, sentarse/levantarse y calzarse. Registrar calidad y asistencia. |
| Medidas de resultado | Seleccionar **según el objetivo**, no una batería obligatoria en cada consulta. Cuestionario validado cuando aporte (p. ej. HOOS o WOMAC) para dolor, función y calidad de vida, repetido en el episodio; pruebas de desempeño orientadas al déficit (p. ej. 30-second chair-stand, marcha rápida de 40 m o prueba de escaleras; TUG o caminata de 6 min según el caso). Confirmar la selección exacta contra la guía vigente y el objetivo del paciente. |

### Reglas de dosificación y colocación de ligas

Elegir típicamente 4–8 tareas por sesión según estadio y déficit (no cuota obligatoria). Fuerza progresiva habitualmente 2–3 días/semana con recuperación; movilidad y activación pueden ser más frecuentes. Aeróbico de bajo impacto la mayoría de los días. RPE = esfuerzo percibido 0–10. Progresar **una variable a la vez** (carga, rango, volumen o impacto), nunca varias juntas; registrar respuesta inmediata y a 24 h. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, dosificación individualizada; no inventar.

| Colocación de liga | Aplicación |
|---|---|
| Liga por arriba de las rodillas (proximal) | En puentes, pasos de lado ("monster walks") y abducción de pie: activa el glúteo medio, clave para que la cadera no se "hunda" al caminar y se reparta mejor la carga. Palanca corta, menor momento externo a igualdad de fuerza. |
| Liga distal (al tobillo) para cadera | Mayor brazo de palanca y más demanda de control; introducir solo cuando carga, rango, control y tolerancia lo permiten, respetando el rango seguro de cadera. |
| Anclaje fijo | Cadera en 4 direcciones: flexión con anclaje posterior, extensión anterior, abducción medial y aducción lateral; asegurar el anclaje y evitar torsión, valgo o compensación lumbar. |
| Apoyo monopodal / tarea unilateral | Autorizar la tarea unilateral por control real; no confundir marcha normal con permiso de equilibrio monopodal o desplazamiento resistido exigente. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio ni de la educación. El ejercicio es el tratamiento; los aparatos solo acompañan y se indican solo con objetivo concreto. **La electroterapia (TENS, ultrasonido, láser) NO se ofrece como tratamiento de la artrosis de cadera** (NICE NG226, apartado de electroterapia; ACR recomienda en contra del TENS); solo se consideran agentes con un objetivo sintomático puntual (p. ej. calor para la rigidez de arranque), sin sustituir al ejercicio ni enmascarar alarmas. Revisar sensibilidad, perfusión, piel, anticoagulación, dispositivos electrónicos y material/prótesis antes de aplicar.

| Modalidad | Decisión y seguridad |
|---|---|
| Termoterapia (calor superficial) | Para rigidez de arranque antes de moverse; alivio sintomático. Evitar sobre inflamación aguda, alteración sensitiva/perfusional, piel comprometida. |
| TENS / electroterapia analgésica | **No se ofrece como tratamiento de la artrosis de cadera.** NICE NG226 no recomienda la electroterapia (TENS incluido) para la artrosis, y ACR recomienda **en contra** del TENS en cadera. No sustituye al ejercicio ni debe enmascarar signos de alarma. |
| TECAR / radiofrecuencia / diatermia | NO aplicar sobre prótesis o material de osteosíntesis en la cadera sin validación específica de equipo, material, modalidad y estado tisular. Modo atérmico no es garantía ni permiso. No extrapolar compatibilidad de onda corta a TECAR. Precaución con marcapaso/dispositivos. |
| Ultrasonido terapéutico | **No se ofrece como tratamiento de la artrosis de cadera** (NICE NG226 no recomienda la electroterapia —ultrasonido incluido— para la artrosis); no sustituye al ejercicio. Si por otra indicación se considerara: no ultrasonido **térmico** sobre material metálico/prótesis sin verificación específica; el metal no equivale a contraindicación universal del ultrasonido convencional, pero tampoco es permiso de uso. |
| Láser / fotobiomodulación | No se ofrece como tratamiento de la artrosis (la electroterapia no se recomienda para la artrosis, NICE NG226). Si se usara por otra indicación: objetivo definido y manual verificado, protección ocular; evitar sobre sospecha de infección, zona tumoral o piel comprometida. |
| Presoterapia / compresión | No rutinaria; evitar con sospecha de TVP, isquemia o insuficiencia cardiaca descompensada. |

Transversal de seguridad: con **prótesis u osteosíntesis** en la cadera, nada de radiofrecuencia/diatermia/TECAR térmica ni ultrasonido térmico sobre el material. Precaución con **anticoagulación, cáncer activo, embarazo y marcapaso**. Ante sospecha de TVP: no masaje, estiramiento, calor ni presoterapia; derivar. No usar agentes para ocultar signos de complicación. No se ha comprobado la compatibilidad de los equipos específicos de Sinergia; no modificar las políticas de seguridad del equipo.

Nota sobre terapia manual (adyuvante, no agente físico): la movilización articular puede considerarse **de forma selectiva** en coxartrosis leve-moderada con limitación de movilidad, **siempre acompañando** al ejercicio y por tiempo limitado. La guía de cadera respalda su uso como complemento (grado específico no verificado a texto completo en esta revisión; ver Fuentes); no se afirma un beneficio aditivo universal sobre el ejercicio solo —los ensayos no muestran una ventaja adicional clara al combinarla con el ejercicio—. No sustituye la carga terapéutica.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender la intervención, documentar y actuar. Las banderas rojas prevalecen independientemente del EVA.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hipoxemia o deterioro respiratorio (más aún tras inmovilidad o con sospecha de TVP): llamar 911; no enviar conduciendo. (URGENCIA) |
| Fractura (caída/trauma) | Dolor súbito intenso con incapacidad para cargar peso tras una caída, sobre todo en adulto mayor u osteoporosis: no cargar, no movilizar ni probar; acudir a un servicio de urgencias. (URGENCIA) |
| Infección articular/sistémica grave | Fiebre con cadera caliente, roja, muy dolorosa e incapacidad para cargar, o deterioro general marcado, confusión o colapso: atención inmediata; activar 911 si hay deterioro sistémico. (URGENCIA) |
| Compromiso neurovascular agudo | Pierna fría, pálida o azulada, pulso disminuido/ausente, o pérdida súbita/progresiva de fuerza o sensibilidad: atención inmediata. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| TVP (trombosis venosa profunda) | Hinchazón unilateral nueva de pierna/pantorrilla, dolor o sensibilidad, calor; puede no doler. Suspender la sesión y derivar a evaluación médica urgente el **mismo día**, idealmente inmediata; no esperar a la siguiente cita. No masaje, estiramiento, ejercicio provocador, calor ni presoterapia. No usar Homans para descartar ni descartar por ausencia de dolor. |
| Dolor de reposo / nocturno progresivo | Dolor en reposo o de noche que no cede y va a más, con o sin pérdida de peso inexplicada o antecedente oncológico: sospechar patología seria (p. ej. osteonecrosis de la cabeza femoral, neoplasia/metástasis); suspender progresión y derivar para valoración. |
| Infección (artritis séptica incipiente) | Enrojecimiento, calor local, dolor desproporcionado o febrícula sin cuadro sistémico franco: contactar al médico el mismo día; no aplicar calor ni agentes. No esperar a la fiebre alta. |
| Bloqueo / atoramiento mecánico nuevo | Bloqueo verdadero o atoramiento que impide mover la cadera, o incapacidad progresiva para cargar: suspender, proteger y valoración el mismo día. |
| Posible origen lumbar | Dolor que baja por detrás de la pierna bajo la rodilla con hormigueo/adormecimiento o pérdida de fuerza: no es coxartrosis; derivar a valoración. |

**⚠️ ÁMBAR:** falta de progreso pese a ejercicio bien llevado, dolor que empeora la cojera o limita el sueño/la vida diaria, o déficit de fuerza/movilidad que no mejora: reevaluar el diagnóstico y el plan, y coordinar pronto con el médico (valorar THA). No esperar al siguiente mes para comunicar un deterioro.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización (ingle/nalga/muslo/referido), rigidez matutina, dolor de reposo/nocturno, función percibida, respuesta a 24 h de la sesión previa y nuevas órdenes médicas. |
| O | ROM de cadera (flexión y rotación interna) activo/pasivo, fuerza Sinergia por grupo y lado, marcha y cojera/Trendelenburg, uso de bastón, pruebas de desempeño si se aplican. |
| A | Estadio por irritabilidad/tolerancia/capacidad, déficits reales, criterios cumplidos, y necesidad de derivar o de valorar THA. |
| P | Solo lo indicado/realizado: ejercicios, rango, carga/resistencia, colocación de liga, series, repeticiones, tiempo, RPE, asistencia, agentes aplicados y educación; diferenciar clínica/casa y la respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión confirmar órdenes, seguridad (material/prótesis, comorbilidades), respuesta previa y el criterio para cada actividad. En alta documentar objetivos alcanzados y el plan de mantenimiento de por vida; alta funcional no equivale a autorización de impacto.

### Fuentes

- Bannuru RR, et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis (2019), Osteoarthritis Cartilage; DOI 10.1016/j.joca.2019.06.011 ; https://pubmed.ncbi.nlm.nih.gov/31278997/ . Educación + ejercicio terrestre estructurado como tratamiento central de cadera; el aeróbico/acuático se ofrece como opción de bajo impacto según acceso y tolerancia (sin afirmar superioridad ni magnitud por tipo, no verificada a texto completo); opioides fuertemente no recomendados. Resumen de búsqueda, identidad plausible, NO verificado a texto completo en esta sesión.
- Kolasinski SL, et al. 2019 ACR/Arthritis Foundation Guideline for the Management of OA of the Hand, Hip and Knee; DOI 10.1002/art.41142 ; resumen https://www.aafp.org/pubs/afp/issues/2021/0115/p120.html ; copia del texto surgida en búsqueda https://www.feinberg.northwestern.edu/sites/firstdailylife/docs/2019_acr_guideline_for_the_management_of_hand_hip_and_knee_oa.pdf . Recomendación FUERTE de ejercicio y de pérdida de peso (sobrepeso/obesidad) y tai chi en cadera; recomendación FUERTE EN CONTRA de TENS en cadera/rodilla; corte de evidencia ago-2018. Resumen de búsqueda.
- NICE NG226 Osteoarthritis in over 16s (2022), recomendaciones https://www.nice.org.uk/guidance/ng226/chapter/Recommendations . Ejercicio terapéutico para todos (fuerza local + aeróbico general); considerar supervisión; avisar de la molestia inicial aceptable; combinar con educación/cambio de conducta; ayudas de marcha; terapia manual solo junto al ejercicio. **Apartado de electroterapia: no recomienda la electroterapia —TENS, ultrasonido terapéutico, láser— para la artrosis** (base para no ofrecer TENS/US/láser como tratamiento de la coxartrosis). URL verificada en identidad (resolución Rev02); contenido por resumen, no leído a texto completo.
- Koc et al. Hip Pain and Mobility Deficits—Hip Osteoarthritis: Revision 2025 (Clinical Practice Guideline), JOSPT 55(11):CPG1–CPG31. DOI 10.2519/jospt.2025.0301 ; PMID 41165671 ; https://pubmed.ncbi.nlm.nih.gov/41165671/ ; página oficial https://www.orthopt.org/content/publications/pub-cpg/hip-pain-and-mobility-deficits-hip-osteoarthritis-revision-2025 . **Identificadores verificados** (resolución Rev02). El resumen oficial respalda el ejercicio y la terapia manual; el grado específico de cada medida (incluidas terapia manual, FABER y ROM) NO se da por verificado sin lectura de la sección correspondiente → NO se cita ningún grado en el cuerpo, no se extrapola grado A a cualquier terapia o etapa, ni se afirma beneficio aditivo universal. Antecedente histórico: CPG JOSPT Hip OA, revisión 2017, DOI 10.2519/jospt.2017.0301. NO leído a texto completo en esta sesión.
- NICE NG158 Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (2020), recomendaciones https://www.nice.org.uk/guidance/ng158/chapter/recommendations . Base de la conducta ante sospecha de TVP (derivación urgente el mismo día, ultrasonido según probabilidad clínica) y de EP (urgencia). URL verificada en identidad (resolución Rev02, T2); contenido por resumen, no leído a texto completo.
- Fransen M, et al. Exercise for osteoarthritis of the hip. Cochrane Database Syst Rev 2014, CD007912 ; https://pubmed.ncbi.nlm.nih.gov/24756895/ ; https://www.cochrane.org/evidence/CD007912_exercise-osteoarthritis-hip . 10 ensayos, 549 participantes; beneficio PEQUEÑO del ejercicio terrestre en dolor (~8/100) y función, sostenido 3–6 meses; eventos adversos = aumento de dolor. Resúmenes posteriores son más cautos. Resumen de búsqueda.
- Skou ST, Roos EM. Good Life with osteoArthritis in Denmark (GLA:D) (2017), PMC5297181 ; https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5297181/ . Educación + ejercicio neuromuscular supervisado (≈2–3 sesiones de educación + 12 sesiones de ejercicio, 2×/semana, ~6 semanas) como opción estructurada. La magnitud del beneficio y la comparación cadera vs rodilla NO se afirman sin fuente verificada. Resumen de búsqueda; no resuelto a texto completo en esta sesión.
- Abbott JH, et al. Manual therapy, exercise therapy, or both, for OA of the hip or knee (MOA trial) 2013 ; https://pubmed.ncbi.nlm.nih.gov/23313532/ . Terapia manual con beneficio sobre cuidado usual a 1 año; sin beneficio adicional claro al combinar ejercicio + manual (interacción antagónica). Ensayo mixto cadera/rodilla. Resumen de búsqueda.
- Dobson F, et al. OARSI recommended performance-based tests to assess physical function in people diagnosed with hip or knee osteoarthritis. Osteoarthritis Cartilage 2013; DOI 10.1016/j.joca.2013.05.002; PMID 23680877. https://pubmed.ncbi.nlm.nih.gov/23680877/ — identidad y resumen comprobados; cinco pruebas (30 s chair-stand, marcha rápida 40 m, escalones, TUG, 6-min marcha); no implica obligación de la batería completa ni valida dosis.
- Altman R, et al. Clinical classification criteria for hip OA (1991) — referido en revisiones; rasgos orientativos: dolor de cadera con rotación interna reducida y/o flexión limitada, rigidez matutina breve y edad media/avanzada. Las cifras exactas de sensibilidad/especificidad y los grados de corte NO se verificaron a texto completo en esta sesión → no se citan como valores firmes. NICE permite el diagnóstico clínico sin imagen en el perfil típico. Usado solo como apoyo orientativo del diagnóstico, no como criterio de tratamiento. Resumen de búsqueda.

**Nota interna (Rev02, 2026-12-10):** revisión de literatura dirigida, NO revisión sistemática completa; candidato para validación de Carlos y del equipo, NO autorización de uso clínico/producción ni automatización. Se preservan seguridadClinica y PROTO_LIB. Dosis, semáforo (≤4 / >4–6 / >6, propuesta conservadora de tolerancia crónica), estadios y ventanas son propuestas orientativas (etiquetadas B en el informe) salvo las respaldadas por fuente; cifras del documento original conservadas (aeróbico 20–30 min, prensa 0–60°, fuerza 2–3×/semana, liga por arriba de las rodillas). **Cambios Rev02:** (1) se retira TENS/ultrasonido/láser como tratamiento de la artrosis (NICE NG226, apartado de electroterapia; ACR en contra del TENS) —el documento original los listaba para el dolor; divergencia deliberada por evidencia, a confirmar por Carlos—; (2) referencia del CPG de cadera actualizada a Koc et al. 2025 con identificadores verificados (PMID 41165671, DOI 10.2519/jospt.2025.0301), SIN citar grados específicos (secciones no leídas a texto completo); 2017 como antecedente; se retira el grado de FABER/ROM y de terapia manual; (3) se retiran las afirmaciones no verificadas de que el acuático sea inferior en cadera y de que GLA:D rinda menos en cadera (acuático = opción según acceso/tolerancia); se retiran las cifras de sensibilidad/especificidad de Altman; (4) se añaden banderas de embolia pulmonar (urgencia 911) y TVP (derivación urgente el mismo día; no masaje/estiramiento/calor/presoterapia; no Homans) por el transversal T2; (5) se matiza la combinación flexión+RI+aducción (no se prohíbe el movimiento cotidiano indoloro; se evita forzarla hasta el pinchazo) y se refuerza que el número del semáforo no es permiso ni emergencia por sí solo (T1). Se conservan las **fases A/B/C/D + mantenimiento por irritabilidad/tolerancia/capacidad, navegadas por índice** (sin convertir a SEM; T7) → es ESPERADO que el lector NO genere chips de navegación rápida para este protocolo. Limitación de verificación: el CPG JOSPT 2025 tiene identidad confirmada (resolución Rev02), pero sus secciones/grados NO se leyeron a texto completo en esta sesión; las demás fuentes (OARSI/ACR/Cochrane/GLA:D/MOA/Dobson/Altman) constan por resumen. Guía original Sinergia: Guía Master Senior de Coxartrosis (3 páginas), referencia interna de Drive. Se conserva el contenido clínico del original (diferencial, rango seguro, semáforo, fases, glúteo medio, aeróbico, criterios y alarmas), elevado a registro profesional.
## 🕺 CADERA — labrum y pinzamiento femoroacetabular (FAI) · conservador y post-artroscopia

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos con dolor de cadera relacionado con pinzamiento femoroacetabular (FAI) o lesión del labrum, en manejo conservador o tras artroscopia. Las dosis son propuestas orientativas del laboratorio, no un paquete validado en ensayos. **Lo primero es definir la ruta: conservador (sin cirugía) o post-artroscopia, porque el plan cambia por completo.** En el paciente operado la orden del cirujano prevalece sobre apoyo, rangos y tiempos. El irritante mecánico del FAI es la posición de pinzamiento (flexión profunda de cadera + rotación interna + aducción): el rango que no provoca dolor es el rango que sirve. Displasia/microinestabilidad, trabajo condral (microfractura), reconstrucción labral con injerto, cierre o plicatura capsular y comorbilidad articular (artrosis establecida) requieren ruta individual y, en lo operado, confirmar el procedimiento real antes de elegir el plan. Existen protocolos aparte para coxartrosis (conservador de artrosis) y prótesis total de cadera; este documento es para labrum/FAI.

### Primero — definir la ruta y qué proteger

Registrar lado, morfología (cam, pincer o mixta), hallazgos de imagen y, si fue operado, fecha de cirugía y procedimientos reales (reparación/recorte/reconstrucción labral, osteoplastia femoral, acetabuloplastia, microfractura/condral, manejo capsular). Si se desconoce la carga autorizada o una restricción crítica en el operado, contactar al cirujano antes de iniciar/progresar carga, rango restringido o flexores de cadera. No inferir permisos a partir de la semana, del dolor bajo ni del tipo de procedimiento solamente.

| Ruta / procedimiento | Consideración clínica |
|---|---|
| Conservador (sin cirugía) | Dolor de ingle al flexionar/girar, al estar mucho sentado o en cuclillas. Fortalecer glúteo y core FUERA de la posición de pinzamiento; modificar actividad; progresar por criterios. No forzar la cadera a flexión profunda + rotación. |
| Post-artroscopia — reparación labral (sutura con anclas) | Proteger la sutura: progresión por fases y, al inicio, cero flexores de cadera activos. Anclas = metal → no radiofrecuencia/TECAR térmica/ultrasonido térmico sobre la zona. Manda el cirujano. |
| Post-artroscopia — recorte/desbridamiento labral (sin sutura) | Desbridamiento y reparación NO son iguales: no extrapolar el cronograma de la reparación al recorte. Suele permitir carga y rango más rápidos; confirmar restricciones reales antes de acelerar. No asumir que es reparación ni, al revés, que no hay restricciones. La línea de tiempo de abajo está trazada sobre reparación. |
| Post-artroscopia — reconstrucción labral (injerto) | Más restrictiva que la reparación: carga protegida más tiempo según cirujano; confirmar tiempos y rangos. |
| Osteoplastia femoral (resección del cam) / acetabuloplastia (pincer) | Hueso recontorneado; vigilar y evitar impacto temprano (riesgo teórico de fractura de cuello con impacto precoz, confirmar con cirujano). Metal no, pero sí hueso en remodelación. |
| Trabajo condral / microfractura | Carga protegida prolongada; la **descarga y el arco permitido los fija el procedimiento condral y el cirujano**, no el labrum. Separar el tipo de descarga (sin apoyo / toque de pie / porcentaje de carga) y confirmar el valor real; **no asumir un plazo universal (p. ej. 6 semanas)**. |
| Cierre / plicatura capsular, displasia o microinestabilidad | Se abrió/plegó la cápsula: cuidar posiciones de luxación. Tras cierre/plicatura capsular, displasia o microinestabilidad, **NO estirar la cápsula anterior ni combinar extensión + rotación externa hasta autorización específica del cirujano**; restringir esas direcciones las primeras semanas según orden. Confirmar y registrar las precauciones capsulares específicas. |

**Ruta:** si no hay certeza del procedimiento operado, tratar como la versión más protectora y contactar al cirujano. La meta temprana en el operado es proteger la reparación/cápsula, recuperar movilidad pasiva y marcha segura; el retorno a impacto y deporte es progresivo y por criterios.

### Semáforo del dolor y respuesta a 24 h

Propuesta clínica conservadora de la casa para este protocolo, pendiente de aprobación; no hay un corte numérico validado para FAI. El número es secundario frente a tres señales que mandan: **no reproducir la posición de pinzamiento**, **no provocar síntomas mecánicos** (bloqueo, chasquido doloroso, fallo) y **no dejar reacción a 24 h**. El dolor aislado no mide la seguridad de la reparación ni de la cápsula; las banderas rojas prevalecen con cualquier EVA. Un 4/10 no es permiso automático, ni un 6/10 aislado una emergencia: los hallazgos clínicos deciden. No forzar ni sobrepasar la orden del cirujano por tener dolor bajo. No usar el semáforo para probar una actividad prohibida.

| Nivel | Decisión |
|---|---|
| VERDE 0–3/10 en la ingle | Molestia leve tolerable durante el ejercicio, que cede, no amanece peor, no reproduce el pinzamiento y no deja reacción a 24 h, con técnica y función conservadas. Mantener o progresar una variable si cumple criterios. |
| AMARILLO >3–5/10 o molestia que dura | Reducir carga, volumen, rango o palanca; revisar si hay flexión + rotación encubierta; repetir sin progresar mientras persista reacción a 24 h o empeore la función. |
| ROJO >5/10, dolor que hace cojear o que queda | Suspender la actividad provocadora y valorar. Dolor súbito, bloqueo, fallo o sensación de que la cadera se sale pueden exigir derivación aunque el EVA sea bajo, sobre todo en el operado. |

### RUTA A — manejo conservador (sin cirugía)

**Regla de oro:** fortalecer fuera de la posición de pinzamiento. Nada de forzar la cadera a flexión profunda + rotación. El rango que no duele es el rango que sirve. El manejo conservador estructurado (educación, modificación de actividad, control del dolor y ejercicio individualizado, supervisado y progresivo) mejora la función y la fuerza en el dolor relacionado con la cadera y es la primera línea razonable antes de decidir cirugía; dentro del ejercicio, el fortalecimiento dirigido (glúteos y control lumbopélvico) tiende a mejorar dolor y fuerza. Organizar por irritabilidad/tolerancia/capacidad; las semanas son orientativas.

### FASE A1 · sem 1–3 — bajar la irritabilidad y activar el glúteo

**Apoyo / muletas:** Marcha normal. Evitar sentarse muy bajo y cruzar la pierna; limitar las posiciones sostenidas de flexión profunda.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Glúteo (activación)**
>
> - **Puente bipodal isométrico** — Supino, pies apoyados; apretar glúteo arriba sin empujar a flexión de cadera ni arquear lumbar.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5 s
> - **Glúteo mayor — isométrico** — Contracción suave en supino o prono, sin flexión resistida de cadera ni dolor de ingle.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
> - **Clamshell en rango corto** — Decúbito lateral, caderas ligeramente flexionadas; abrir rodilla dentro de rango sin pinzamiento ni báscula de pelvis.
>     - Series × repeticiones: 2 × 10–12
>
> **Control lumbopélvico / core**
>
> - **Bicho muerto (dead bug)** — Supino, columna neutra; bajar brazo/pierna contraria sin perder el control abdominal, sin llevar la cadera a flexión profunda.
>     - Series × repeticiones por lado: 2–3 × 8–10
> - **Plancha frontal o lateral** — Según tolerancia, alineación neutra sin báscula ni dolor de ingle.
>     - Series × tiempo: 2–3 × 20–30 s
> - **Anti-rotación con liga (Pallof)** — De pie o rodillas, resistir el giro del tronco con control; sin compensación lumbar.
>     - Series × repeticiones por lado: 2 × 8–10
>
> **Movilidad de cadera (solo rango sin dolor)**
>
> - **Cadera en cuatro direcciones sin resistencia** — Flexión, extensión, abducción y aducción a neutro con apoyo estable, dentro de rango no provocador; evitar flexión profunda + giro.
>     - Series × repeticiones por dirección: 2 × 10
> - **Movilidad suave en rango indoloro** — Rotaciones/péndulos dentro del arco que no provoca pinzamiento; agentes para analgesia si aportan. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No flexión profunda + rotación (la posición de pinzamiento), ni sentadilla/cuclilla honda, ni estar mucho tiempo sentado bajo. No estiramientos forzados que lleven la cadera al tope. No impacto, carrera ni saltos.

- **Criterios para avanzar:** Dolor de ingle controlado durante el día, activación de glúteo visible, tolerancia a isométricos y core sin reacción a 24 h.


### FASE A2 · sem 4–8 — fuerza de glúteo y cadena

**Apoyo / muletas:** Marcha normal. Mantener el rango de trabajo fuera del pinzamiento.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, tolerancia y criterios; no es una rutina acumulativa._
>
> **Glúteo medio**
>
> - **Abducción en decúbito lateral** — Pelvis estable, cadera en ligera extensión para priorizar glúteo; rango controlado.
>     - Series × repeticiones: 2–3 × 10–12
> - **Monster walks / pasos laterales con liga proximal** — Banda arriba de las rodillas, mini-sentadilla superficial, pasos cortos sin pivotar ni cruzar.
>     - Series × pasos: 2–3 × 8–12 pasos
>
> **Glúteo mayor / cadena posterior**
>
> - **Puente progresando a una pierna** — Bipodal a unipodal según control, sin hiperextensión lumbar ni calambre posterior.
>     - Series × repeticiones: 2–3 × 8–10
> - **Hip thrust ligero** — Espalda apoyada, recorrido hasta extensión de cadera sin bascular la pelvis; carga ligera.
>     - Series × repeticiones: 2–3 × 8–12
> - **Patada atrás (kickback)** — En cuadrupedia o en polea, extensión de cadera con control, sin arquear lumbar.
>     - Series × repeticiones: 2 × 10–12
> - **Peso muerto rumano ligero (bisagra)** — Columna neutra, bisagra de cadera sin llevar a flexión dolorosa; carga ligera.
>     - Series × repeticiones: 2–3 × 8–12
> - **Curl femoral** — Sentado o tumbado, resistencia ligera progresiva.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Cuádriceps / cadena en rango seguro**
>
> - **Sentadilla o prensa en rango sin dolor** — Profundidad parcial que NO provoque pinzamiento; pelvis estable, rodilla alineada.
>     - Series × repeticiones: 2–3 × 8–12
>     - Rango: parcial, dentro del arco no provocador
>
> **🚫 TODAVÍA NO**
>
> No rango de pinzamiento (flexión profunda + giro), ni sentadilla honda. No impacto, correr ni saltar. No forzar estiramientos de cadera al tope.

- **Criterios para avanzar:** Fuerza de glúteo progresando y más pareja con el otro lado, sentadilla parcial sin dolor de ingle, control lumbopélvico en carga y buena respuesta a 24 h.


### FASE A3 · sem 9+ — fuerza, control y retorno

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, capacidad y criterios; no es una rutina acumulativa._
>
> **Fuerza y control monopodal**
>
> - **Sentadilla a una pierna en rango seguro** — Profundidad que no provoque pinzamiento; controlar caída pélvica y valgo de rodilla, apoyo cercano si precisa.
>     - Series × repeticiones: 2–3 × 6–10
> - **Equilibrio / propiocepción monopodal** — Suelo firme a superficie inestable según control; alcances cortos sin pivotar sobre el pie fijo.
>     - Series × tiempo: 2–3 × 20–30 s
> - **Diagonales de cadera con liga** — Abducción-extensión y flexión-abducción en rango controlado, sin torsión ni flexión + rotación provocadora.
>     - Series × repeticiones por dirección: 2–3 × 10–12
>
> **Fuerza de cadena (progresión de carga)**
>
> - **Cadena posterior y cuádriceps progresivos** — Bisagra/peso muerto rumano, sentadilla y prensa en rango seguro; progresar carga con control.
>     - Series × repeticiones: 3 × 6–10
>     - RPE: 6–8/10
>
> **Reintroducción de carrera y gesto**
>
> - **Programa caminar → trote** — Reintroducir de forma gradual si el control monopodal lo permite y no duele la ingle; progresar volumen antes que velocidad. Dosificación individualizada.
> - **Gesto deportivo progresivo** — Reintroducir el gesto propio del deporte sin dolor ni aprensión, progresando complejidad. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No volver a deporte de pivote/contacto sin control de la cadera y sin cumplir criterios. No subir volumen y velocidad a la vez. No entrenar sobre dolor de ingle o aprensión.

- **Criterios para avanzar:** Fuerza de glúteo y cuádriceps pareja con el otro lado, control monopodal sin que la cadera se "meta", tolerancia a carrera y gesto sin dolor de ingle ni aprensión.


### RUTA B — post-artroscopia (reparación del labrum ± osteoplastia)

**Las 3 reglas que NO se rompen las primeras semanas:** cero flexores de cadera activos (no levantar la pierna estirada activamente); no estar mucho tiempo sentado; no luchar contra el dolor. Se hizo una apertura de la cápsula: cuidar la cadera de posiciones de luxación. **Manda el cirujano** sobre apoyo, rangos y tiempos. Las restricciones exactas de carga y rango, y cualquier precaución capsular o condral, se confirman con el informe quirúrgico; los protocolos varían entre cirujanos. **Las ventanas concretas que trae la guía original (≈4 semanas sin flexores activos/SLR y ≤30 min sentado las primeras 3 semanas) son del original, NO universales: confirmar y registrar las que el cirujano realmente prescribió; si no las fija, usar la versión más protectora y preguntar.**

### Línea de tiempo post-artroscopia — hitos orientativos (según cirujano)

Las semanas son orientativas; mandan los criterios y la orden del cirujano, no el calendario. Esta línea está trazada sobre una **reparación**: el desbridamiento/recorte y la reconstrucción con injerto siguen cronogramas distintos (confirmar). El tipo de descarga lo fija el cirujano: **sin apoyo (NWB), toque de pie (pie a piso) y un porcentaje de carga NO son lo mismo** y no se eligen por la fecha.

| Hito (lo que la persona logra) | ¿Cuándo, aprox.? |
|---|---|
| Carga protegida con muletas según la orden (NWB / toque de pie / % de carga; confirmar cuál y cuánto, no asumir) | Sem 0–3 |
| Deja las muletas (marcha normal) cuando lo autoriza el cirujano y camina sin cojear | Sem 3–6 (si hubo trabajo condral, mantener la descarga el tiempo que indique el cirujano; no asumir 6 semanas) |
| Empieza propiocepción | Sem 8 |
| Camina → trote (si hay control en una pierna) | Sem 12+ |
| Pliometría y agilidad | Sem 12–20 |
| Deporte de contacto | ≥ 6 meses, con indicación conjunta de ortopedista y fisioterapeuta |

### SEM 0–3 post-op — proteger y movilidad pasiva

**Apoyo / muletas:** Carga protegida con muletas **según la orden del cirujano**: puede ser sin apoyo (NWB), toque de pie (pie a piso) o un porcentaje de carga (p. ej. ~30%) — NO son equivalentes y NO se eligen por la fecha; confirmar y registrar cuál y cuánto. Respetar el límite de tiempo sentado que haya prescrito el cirujano (la guía original propone ~30 min las primeras semanas; registrar si realmente aplica). El trabajo condral/microfractura suele prolongar la descarga: confirmar descarga y arco, sin asumir un plazo universal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por fase, autorización del cirujano y criterios; no es una rutina acumulativa._
>
> **Activación isométrica (sin flexores de cadera)**
>
> - **Isométricos de cuádriceps, glúteo y tibial anterior** — Contracciones suaves sin levantar la pierna estirada; sin dolor agudo.
>     - Repeticiones: 20
>     - Frecuencia: 2 veces/día
>
> **Movilidad pasiva (otro te mueve)**
>
> - **Arcos de movilidad pasivos** — Otro te mueve, estrictamente dentro del **límite EXACTO que indique el cirujano para CADA dirección** (posición y grado); registrar ese límite por dirección y no deducir ni reinterpretar grados, sin que tú actives el flexor. Ejemplos orientativos de la guía original (no universales ni autorización): flexión ~90° y abducción ~30°; la rotación interna NO se fija aquí — usar la posición y el grado exactos de la orden.
>     - Series × repeticiones por dirección: 2 × 10
> - **Cuadrupedia: rocking y tilts de pelvis** — Balanceo suave y báscula pélvica sin forzar el rango; evitar flexión profunda de cadera.
>     - Series × repeticiones: 2 × 10
> - **Clamshells suaves** — Rango corto, pelvis estable, sin dolor.
>     - Series × repeticiones: 2 × 10
>
> **Acondicionamiento protegido**
>
> - **Bici fija vertical sin resistencia** — Asiento alto, sin resistencia, dentro de rango cómodo.
>     - Duración: 20 min
>
> **🚫 TODAVÍA NO**
>
> No levantar la pierna estirada activamente ni ninguna activación aislada del psoas/flexores de cadera (el SLR activo los enciende; que te la muevan). No estar sentado más de 30 min. No albercas, tinas ni jacuzzi. No forzar el rango ni luchar contra el dolor.

- **Criterios para avanzar:** Herida estable, movilidad pasiva en progreso dentro de lo permitido, tolerancia a isométricos sin dolor anterior de cadera, respeto de la descarga indicada.


### SEM 3–6 post-op — dejar muletas y rango completo

**Apoyo / muletas:** Progresar la carga y dejar muletas **cuando el cirujano lo autorice** y camine sin cojear, no por la fecha. Si hubo trabajo en cartílago, mantener la descarga el tiempo que indique el cirujano (no asumir 6 semanas).

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por fase, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad**
>
> - **Arcos de movilidad completos sin dolor** — Progresivo, dentro del rango que no provoca; ya activo cuando el cirujano lo permita.
>     - Series × repeticiones por dirección: 2–3 × 10
> - **Movilidad y flexibilidad en rango autorizado** — Seleccionar tejidos y dirección según procedimiento. Tras cierre/plicatura capsular, displasia o microinestabilidad NO estirar cápsula anterior ni combinar extensión y rotación externa hasta autorización específica. No forzar flexores ni provocar dolor anterior; omitir toda variante no autorizada. Dosificación individualizada; sin cifra genérica porque no hay una dosis específica segura para todo el grupo. Si se conserva una cifra previa, solo para la variante expresamente autorizada por el cirujano.
>
> **Fuerza inicial**
>
> - **Fortalecimiento de glúteo y core** — Progresar carga y recorrido en rango seguro, sin posición de pinzamiento.
>     - Frecuencia: 2–4 días/semana
>
> **Acondicionamiento**
>
> - **Bici fija y elíptica** — Progresar el tiempo a tolerancia, resistencia ligera.
>     - Duración: progresiva a tolerancia
>
> **🚫 TODAVÍA NO**
>
> No forzar el rango ni el dolor. No impacto, correr ni saltar. **Tras cierre/plicatura capsular, displasia o microinestabilidad: NO estirar la cápsula anterior ni combinar extensión + rotación externa hasta autorización específica del cirujano.** No iniciar flexión activa de cadera ni SLR activo mientras siga la restricción (ni activación indirecta que la incumpla, como un puente que encienda el flexor); proteger la cápsula aunque no duela. No avanzar por la semana ni por tener dolor bajo: avanzar por criterios y autorización.

- **Criterios para avanzar:** Marcha sin cojera sin muletas (respetando la descarga indicada y la autorización del cirujano, no la fecha), rango progresando sin dolor y sin estirar la cápsula anterior en el subgrupo capsular, restricción de flexores/SLR activos respetada mientras siga vigente, tolerancia al fortalecimiento inicial y buena respuesta a 24 h.


### SEM 6–12 post-op — fuerza y propiocepción

**Apoyo / muletas:** Apoyo 100%, marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza**
>
> - **Glúteo, cuádriceps e isquios progresivos** — Cadena abierta y cerrada en rango seguro; progresar carga con control de pelvis y rodilla.
>     - Series × repeticiones: 2–3 × 8–12
>
> **Propiocepción (desde sem 8)**
>
> - **Equilibrio y apoyo monopodal** — Desde apoyo bipodal a monopodal con alcances cortos, sin pivotar; progresar superficie según control.
>     - Series × tiempo: 2–3 × 20–30 s
>
> **Acondicionamiento**
>
> - **Bici y elíptica** — Iniciar progresión de resistencia.
>     - Duración: 20–60 min
>
> **🚫 TODAVÍA NO**
>
> No impacto fuerte ni pivotes. No cambios bruscos de dirección.

- **Criterios para avanzar:** Fuerza de glúteo y cuádriceps progresando hacia simetría, control monopodal estable, propiocepción tolerada, sin dolor de ingle ni síntomas mecánicos.


### SEM 12–20 post-op — pliometría y agilidad

**Apoyo / muletas:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza y propiocepción progresivas**
>
> - **Fuerza global** — Core, glúteos, cuádriceps, isquios y pantorrilla; progresar carga y recorrido con control.
>     - Series × repeticiones: 3 × 8–12
>
> **Pliometría inicial**
>
> - **Saltar cuerda a uno y dos pies** — De apoyo parcial a completo, aterrizaje suave, progresar volumen antes que intensidad; supervisada. Dosificación individualizada.
> - **Programa caminar → trote** — Si el control en una pierna lo permite; días no consecutivos, progresar volumen antes que velocidad. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No cambios de dirección ni contacto todavía. No fatiga que comprometa la técnica del aterrizaje.

- **Criterios para avanzar:** Tolerancia a pliometría inicial y a carrera sin dolor de ingle ni derrame, fuerza y control monopodal adecuados, sin síntomas mecánicos a 24 h.


### SEM 20 – MES 6 post-op — readaptación deportiva

**Apoyo / muletas:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Readaptación**
>
> - **Pliometría, agilidad y propiocepción progresivas** — Aumentar amplitud, velocidad y complejidad con buena mecánica; progresar por calidad, no por fecha. Dosificación individualizada.
> - **Drills específicos del deporte sin contacto** — Reintroducir gestos y patrones del deporte sin contacto ni pivote máximo, progresando volumen y velocidad. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No deporte competitivo de contacto antes de los 6 meses. No volver sin la indicación conjunta de ortopedista y fisioterapeuta. No aumentar exposición con dolor, bloqueo o aprensión.

- **Criterios para avanzar:** Fuerza simétrica funcional, control de aterrizaje y desaceleración, tolerancia al volumen del deporte y preparación psicológica; autorización conjunta médico-fisioterapeuta.


### Criterios de retorno a correr, saltar y deporte

Las ventanas son orientativas; el tiempo es necesario pero no suficiente, y se progresa por criterios y autorización, no por la semana ni por tener dolor bajo. En el operado, el deporte de contacto no antes de 6 meses y con indicación conjunta de ortopedista y fisioterapeuta. En el subgrupo con cierre/plicatura capsular, displasia o microinestabilidad, **no estirar la cápsula anterior ni combinar extensión + rotación externa** hasta autorización específica del cirujano, también en las fases de readaptación.

| Hito | Evaluación antes de progresar |
|---|---|
| Correr / trote | Control monopodal sin caída pélvica, fuerza de glúteo y cuádriceps progresando hacia simetría, ausencia de dolor de ingle y de síntomas mecánicos; programa caminar→trote gradual. En el operado, autorización de impacto del cirujano. |
| Pliometría / saltos | Tolerancia a carrera sin reacción, fuerza y control adecuados; progresar de bilateral a unilateral, volumen antes que intensidad, sin dolor de ingle ni aprensión. |
| Agilidad / cambio de dirección | Buen control de tronco, cadera, rodilla y pie; desaceleración lineal y cambios planificados a velocidad submáxima antes de estímulos reactivos supervisados. |
| Deporte de pivote / contacto | Fuerza de glúteo y cuádriceps pareja con el otro lado, pruebas de salto y agilidad sin dolor de ingle ni aprensión, y —en el operado— ≥6 meses con indicación conjunta de ortopedista y fisioterapeuta. |

La mayoría de los deportistas retornan tras artroscopia, con tiempos y tasas variables según cómo se defina "retorno"; la medición de fuerza objetiva (dinamometría/isocinético) y de salto, cuando se dispone, es preferible a la escala clínica. Un 9/10 clínico no autoriza deporte: si faltan mediciones objetivas o la autorización quirúrgica, derivar/coordinar evaluación. No usar una única prueba ni el calendario como alta. No aplicar pruebas provocativas, saltos ni fuerza máxima antes de la autorización en el operado.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor y síntomas | EVA en reposo y actividad; localización (ingle anterior, cara lateral/trocánter, glúteo, "C-sign"); reproducción en posición de pinzamiento (flexión + aducción + rotación interna); chasquido, bloqueo o fallo; respuesta inmediata y a 24 h. En el operado, estado de la herida y signos de trombosis. |
| ROM | Flexión, rotación interna en flexión de 90° (la más limitada en FAI), rotación externa, abducción; activo y pasivo por separado, grados y dolor en rango final. No forzar al tope ni a la posición provocadora; en el operado respetar los límites del cirujano y registrar el límite quirúrgico. |
| Pruebas especiales | FADIR (flexión-aducción-rotación interna): sensible pero poco específica, útil para orientar/descartar, no confirma por sí sola. FABER: compara lados, baja especificidad. Log-roll y scour según pertinencia. Correlacionar con clínica e imagen; no diagnosticar FAI solo por una prueba. No aplicar provocación en el post-op reciente sin autorización. |
| Fuerza Sinergia 0–10 | Por grupo y lado (glúteo medio y mayor, abductores, rotadores, flexores con cautela en el operado, cuádriceps, isquios, aductores). Referencia clínica válida = 10; 5/10 ≈ estimación del 50% de esa referencia. No es MRC/Daniels, dinamometría ni LSI; no asumir contralateral sano. Registrar "no evaluado" y motivo si la prueba está restringida. |
| Control lumbopélvico y marcha | Trendelenburg, control monopodal, caída pélvica, valgo dinámico, patrón de marcha, sentadilla/step-down cuando autorizado. Registrar calidad y asistencia. |
| Evaluación funcional/deportiva | Fuerza objetiva validada si se dispone/deriva, pruebas de salto y agilidad autorizadas, tolerancia al gesto y nivel previo. Cuestionarios de cadera (iHOT, HOS, HAGOS) **según el objetivo del paciente, como seguimiento, no como corte numérico universal de alta**. El retorno se decide por criterios de fuerza/control/función y autorización, no por una puntuación. No certificar aptitud deportiva con escala clínica. |

### Reglas de dosificación y ligas

Elegir típicamente 4–8 tareas por fase y déficit (no cuota obligatoria). Fuerza progresiva habitualmente 2–3 días/semana con recuperación; movilidad/activación pueden ser más frecuentes. RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva. Progresar una variable cada vez; no entrenar al fallo en fases protectoras; registrar respuesta inmediata y a 24 h. Si una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, dosificación individualizada; no inventar.

| Regla / colocación de liga | Aplicación |
|---|---|
| Regla de oro (ambas rutas) | Fortalecer FUERA de la posición de pinzamiento (flexión profunda + rotación interna + aducción). El rango sin dolor es el rango útil; vigilar que ninguna liga ni posición lleve la cadera al pinzamiento. |
| Proximal al muslo | Palanca corta, menor momento externo; usar cuando el control o la carga son limitados, o la irritabilidad es alta. |
| Distal al tobillo para cadera | Mayor brazo de palanca; introducir solo cuando carga, rango, control y tolerancia lo permiten, cuidando no llevar a flexión + rotación. |
| Anclaje fijo (4 direcciones) | Flexión con anclaje posterior (sin pasar a pinzamiento), extensión anterior, abducción medial, aducción lateral; asegurar anclaje y evitar torsión, valgo o compensación lumbar. |
| Progresión monopodal | Autorizar apoyo y tarea unilateral; no confundir el permiso de marcha con el de equilibrio monopodal o desplazamiento resistido. |
| Post-artroscopia (fase protegida) | Nada de flexores de cadera activos ni SLR activo mientras siga la restricción (ventana ~4 sem del original, confirmar/registrar la del cirujano), tampoco activación indirecta que la incumpla; progresión por fases por criterios, no por fecha; respetar límites de carga y rango del cirujano. Tras apertura/plicatura capsular, displasia o microinestabilidad: cuidar posiciones de luxación y **NO estirar la cápsula anterior ni combinar extensión + rotación externa hasta autorización específica**; ninguna liga ni posición debe llevar a esas direcciones restringidas. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio ni de la profilaxis médica. Acompañan a la carga (antes/después del ejercicio), no la reemplazan. Revisar herida, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos y material de fijación. **Seguridad clave: NO radiofrecuencia, diatermia, TECAR térmica ni ultrasonido térmico sobre las anclas/tornillos de la reparación, la osteoplastia reciente, prótesis o marcapaso; el modo atérmico no es garantía.** Precaución con anticoagulación, cáncer activo, embarazo y trombosis.

| Modalidad | Decisión y seguridad |
|---|---|
| Crioterapia | Selectiva tras la sesión, 10–15 min orientativos, con barrera y vigilancia cutánea; evitar hipersensibilidad al frío, isquemia o incapacidad de monitorizar. |
| Láser / fotobiomodulación | Analgesia con objetivo definido y manual verificado, protección ocular; no sobre herida no cerrada, zona tumoral ni sospecha de infección. No rutinario. |
| TENS | Analgesia selectiva para facilitar función, piel íntegra y sensibilidad adecuada; no enmascarar señales de alarma; revisar dispositivos y contraindicaciones. |
| NMES / EMS | Activación de glúteo/cuádriceps si piel íntegra y autorización de contracción; ajustar a la fase (sin activar flexores de cadera en el post-op temprano); evitar TVP sospechada y contraindicaciones del dispositivo. |
| Ultrasonido terapéutico | No rutinario. El pulsado (atérmico) puede ser adyuvante selectivo para edema; no sobre anclas/tornillos ni tejido recién operado sin verificación específica. Metal no equivale a contraindicación universal, pero no es permiso de uso; nunca térmico sobre el material. |
| TECAR / radiofrecuencia / diatermia | No aplicar sobre las anclas/tornillos, la osteoplastia reciente, implantes ni marcapaso; el modo atérmico no es garantía; no térmico en tejido agudo; no extrapolar la compatibilidad de onda corta a TECAR. Fuera de la zona del material, con objetivo analgésico, solo con validación de equipo e indicación. |
| Ondas de choque | No sobre reparación/osteoplastia reciente; solo indicación independiente y valoración especializada. |
| Presoterapia / compresión | No rutinaria; evitar TVP sospechada, isquemia, insuficiencia cardiaca descompensada; respetar la profilaxis prescrita. |
| Calor superficial | Selectivo en tejido estable; evitar edema reactivo, herida o alteración sensitiva/perfusional. |
| Terapia manual / movilización | En el post-op, respetar la ventana de cicatrización capsular (sin movilización agresiva temprana) y evitar provocar la posición de pinzamiento; en conservador, movilización suave en rango indoloro. |
| Punción seca | Solo si pertinente, cribada y autorizada; no sobre la zona operada reciente. Sin ventosas ni acupuntura. |

No modificar las políticas de seguridad del equipo; la compatibilidad de los equipos específicos de Sinergia no ha sido comprobada. No masajear ni estirar la pantorrilla con sospecha de TVP. No usar agentes para ocultar signos de complicación.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender la intervención y documentar. Las banderas rojas prevalecen independientemente del EVA.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope o deterioro respiratorio: llamar 911; no enviar conduciendo. (URGENCIA) |
| Infección sistémica grave | Cadera caliente e hinchada con fiebre y deterioro general, confusión, colapso o disnea: activar 911 / urgencias. (URGENCIA) |
| Compromiso neurovascular | Pie frío, pálido o azulado, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza/sensibilidad o dolor desproporcionado: urgencias inmediatas. (URGENCIA) |
| Luxación de cadera / lesión aguda grave | Trauma con deformidad, incapacidad súbita de apoyo o dolor intenso, especialmente en el operado (cápsula abierta): no cargar, movilizar ni probar; urgencias inmediatas. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Infección / herida (post-op) | Secreción nueva o persistente, pus, dehiscencia, enrojecimiento en expansión, dolor/calor progresivo, fiebre/escalofríos: contactar al cirujano el mismo día; urgencias si no hay acceso. No esperar la fiebre. |
| TVP | Hinchazón y dolor en la pantorrilla/muslo de una sola pierna, calor; puede no doler. Suspender la sesión y derivar a evaluación médica urgente **el mismo día, idealmente de inmediato — no esperar a la siguiente cita**. No masaje, estiramiento, ejercicio provocador, calor ni presoterapia. No usar Homans ni descartar por ausencia de dolor. Si aparece disnea súbita, dolor torácico o síncope → activar 911 (posible embolia pulmonar, fila de arriba). |
| Bloqueo / inestabilidad / "la cadera se sale" | Sensación de que la cadera se traba o se sale, fallo o chasquido doloroso nuevos, sobre todo en el operado (se abrió la cápsula): suspender, proteger y valorar el mismo día; si cumple criterios de emergencia, activar la ruta superior. |
| Dolor profundo de ingle que no cede | Dolor de ingle que no cede o que hace cojear pese a la modificación de actividad: suspender la provocación y valorar. |

**⚠️ ÁMBAR:** irritación de flexores/psoas (dolor anterior de cadera al aumentar flexión o tras intentar SLR), pérdida de rango, falta de progreso o dolor que persiste tras la sesión: reducir volumen y trabajo de flexores, revalorar y coordinar pronto con el cirujano. No forzar el rango si hay bloqueo mecánico o dolor agudo inexplicado. No esperar al siguiente mes para comunicar un deterioro.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor de ingle y localización, síntomas mecánicos (bloqueo/chasquido/fallo), tiempo sentado tolerado, respuesta a 24 h, función percibida y nuevas órdenes médicas. |
| O | ROM activo/pasivo (flexión y rotación interna en flexión), reproducción del pinzamiento, herida si se evalúa, fuerza Sinergia por grupo/lado, marcha, carga autorizada y pruebas realizadas. |
| A | Ruta (conservador/post-op) y fase orientativa, restricciones vigentes, déficits reales, control lumbopélvico, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, rango, resistencia, posición de liga, series, reps, tiempo, RPE, asistencia y educación; diferenciar clínica/casa y la respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión, confirmar órdenes del cirujano (en el operado), seguridad, respuesta previa y criterio para cada actividad. En el alta, documentar objetivos alcanzados y plan de mantenimiento; el alta de vida diaria no equivale a autorización deportiva.

### Fuentes

- Griffin DR, Dickenson EJ, O'Donnell J, et al. The Warwick Agreement on femoroacetabular impingement syndrome (FAI syndrome): an international consensus statement. Br J Sports Med 2016;50(19):1169–1176, doi:10.1136/bjsports-2016-096743, https://bjsm.bmj.com/content/50/19/1169 . Diagnóstico de FAIS por síntomas + signos + imagen (morfología cam/pincer); respalda manejo conservador y quirúrgico. Resumen vía WebSearch; texto completo no abierto (WebFetch bloqueado).
- UK FASHIoN trial (FAI syndrome): hip arthroscopy comparado con terapia personalizada de cadera. Fuente PRIMARIA (Lancet 2018), identidad verificada por el laboratorio: https://www.sciencedirect.com/science/article/pii/S0140673618312029 . RCT multicéntrico; artroscopia y terapia conservadora mejoran la calidad de vida. **FASHIoN compara artroscopia vs terapia conservadora; NO es evidencia de restricciones postoperatorias.** No se abrió el texto completo (sin acceso web en la sesión). (Se retiró el DOI 10.3310/FXII0508 y el enlace NBK578366 por no verificarse — no confundir la fuente primaria con el comentario/corrección de PubMed.)
- Australian FASHIoN trial (metabolismo del cartílago, dGEMRIC). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8369620/ . Sin diferencia significativa en el metabolismo del cartílago entre terapia conservadora y artroscopia a 12 meses. Resumen; identidad no verificada en esta sesión.
- Wall PDH, Dickenson EJ, Robinson D, et al. Personalised Hip Therapy: development of a non-operative protocol to treat FAI syndrome in the FASHIoN RCT. Br J Sports Med 2016. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5036255/ . Cuatro componentes (evaluación, educación/consejo, control del dolor, ejercicio individualizado supervisado y progresivo). Base de la ruta conservadora. Resumen; no se abrió el texto.
- NICE NG158 — Venous thromboembolic diseases: diagnosis, management and thrombophilia testing. https://www.nice.org.uk/guidance/ng158/chapter/recommendations . Sospecha de TVP = evaluación médica urgente (ecografía según probabilidad clínica); no inmoviliza por sí sola toda TVP (el tratamiento lo decide el médico). Sustenta la conducta de derivación el mismo día (T2). Identidad verificada por el laboratorio; texto no abierto en la sesión.
- ISHA International Delphi Consensus (intervención artroscópica en FAIS) — Fase 1. https://pmc.ncbi.nlm.nih.gov/articles/PMC6990387 . Consenso intraoperatorio; no aborda la rehabilitación. Resumen.
- Management of Labral Tears in the Hip: A Consensus Statement (AAC-CASEM, 2025). https://journals.sagepub.com/doi/10.1177/23259671241305409 . Delphi modificado sobre diagnóstico, cirugía y rehabilitación/retorno al juego; revisar enunciados específicos (p. ej. restricciones de ROM post-quirúrgicas). Resumen; respuestas detalladas no abiertas.
- IHiPRN (Zurich 2018) consensus on classification, definition and diagnostic criteria of hip-related pain. Br J Sports Med 2020;54(11):631–641. https://pmc.ncbi.nlm.nih.gov/articles/PMC7788225 . Clasificación del dolor relacionado con la cadera (FAIS, displasia/inestabilidad, otras causas). Resumen; URL no confirmada como texto exacto.
- Revisión del test FADIR para FAI. https://pubmed.ncbi.nlm.nih.gov/31855915/ . FADIR sensible pero poco específico (útil para descartar, no para confirmar); FABER baja especificidad. **Las cifras finas de sensibilidad/especificidad NO se verificaron (sin acceso al texto) → retiradas; se conserva solo el enunciado cualitativo.** (Se retiró el enlace springer `10.1007/s40141-026-00548-3` por identificador no verificable.)
- Return to sport tras artroscopia de cadera por FAI (revisiones sistemáticas). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11395971/ . La mayoría retorna; el tiempo domina como criterio y la fuerza objetiva se mide con menos frecuencia. **Tasas y tiempos medios NO verificados (sin acceso al texto) → retirados del cuerpo y de esta cita; solo enunciado cualitativo.** Resumen.
- Protocolos post-artroscopia (variabilidad de carga y precauciones). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10363374/ . La carga varía entre cirujanos; patrón temprano de toque de pie tras reparación labral, descarga prolongada tras microfractura; precauciones capsulares (limitar extensión + rotación externa), diferir flexión/SLR activos para evitar tendinitis del psoas. Mayoría de handouts por cirujano, no guía revisada por pares → clase C/D (orden del cirujano). Resumen.

**Nota interna (Rev02):** revisión de literatura dirigida, no revisión sistemática completa. Sin acceso web en esta sesión: no se abrió el texto completo de ningún artículo; se usan solo los enlaces de identidad verificada por el laboratorio y lo demás queda como no verificado. **Citas/cifras retiradas por no verificables (T4):** se retiró el DOI `10.3310/FXII0508` y el enlace `NBK578366` de FASHIoN (se dejó la fuente primaria de sciencedirect, S0140673618312029, para no confundirla con un comentario/corrección de PubMed); se **retiró por completo de la bibliografía activa el "PhysioFIRST RCT"** (`PMC13479264`, identificador no verificable) — el mensaje que sostenía (el fortalecimiento dirigido de glúteo/control lumbopélvico mejora dolor y fuerza) se conserva como **propuesta clínica (B)**, no como evidencia citable; se retiró el enlace springer `10.1007/s40141-026-00548-3` y las cifras finas de FADIR (sens/esp) y de retorno al deporte (tasas/tiempos), dejando solo el enunciado cualitativo. **Correcciones de seguridad de esta Rev02** (no estirar cápsula anterior ni combinar extensión + RE tras cierre/plicatura/displasia/microinestabilidad; retirar la frase ambigua «rotación interna de 20° a 90°»; separar NWB/toque de pie/% de carga; reiterar la restricción de flexores/SLR activos) están basadas en el **conflicto interno del propio documento y en la orden quirúrgica**, NO son dosis ni grados demostrados por una fuente — se presentan como política conservadora (D) y decisión del cirujano (C). Dosificaciones, semáforo, rangos por fase y ventanas son propuestas para validación de Carlos y del equipo quirúrgico. No es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener la bibliografía en la fuente maestra, oculta del lector según convención.
- Guía original Sinergia: Guia_Master_Labrum_Cadera_SemanaSemana.pdf (3 páginas), referencia interna de Drive. Se conservan las dos rutas (conservador y post-artroscopia), la línea de tiempo del operado, el semáforo, los agentes físicos por fase, los criterios de retorno y las señales de alarma. Se elevó a registro profesional, se separó la morfología cam/pincer y los procedimientos. **Cambios Rev02:** en RUTA B SEM 3–6 se eliminó el permiso genérico de «estiramientos de cápsula anterior/flexores/ITB» y se sustituyó por «movilidad y flexibilidad en rango autorizado» con el veto de cápsula anterior y de extensión + RE tras cierre/plicatura capsular/displasia/microinestabilidad hasta autorización específica (repetido en TODAVÍA NO, tabla de rutas, ligas, progresión y criterios); en SEM 0–3 se retiró la frase ambigua «rotación interna de 20° a 90°» y se remite al límite EXACTO del cirujano por dirección; se separó la descarga en NWB/toque de pie/% de carga (el «30%» no equivale a pie-a-piso) y se quitó el plazo universal de ~6 semanas condral; se marcaron como del original —no universales— las ventanas de ~4 sem sin flexores/SLR activos y de 30 min sentado; se reiteró la restricción de flexión activa/SLR (y activación indirecta) mientras siga vigente y la protección capsular aunque no duela; se separó desbridamiento de reparación; se afinó el semáforo (T1) y la conducta ante TVP (T2); los cuestionarios iHOT/HOS/HAGOS se usan por objetivo, no como corte de alta (12.4–12.6/T3).
## 🦵 RODILLA — reconstrucción de LCA (aislado)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-09. Consulta profesional; no prescripción automática ni autorización por fecha. Aplicable a adultos con reconstrucción primaria del LCA. Las dosis son propuestas orientativas del laboratorio, no un paquete validado en ensayos. La orden quirúrgica prevalece. Revisiones, lesiones multiligamentarias, fracturas, reparación de aparato extensor y procedimientos condales complejos requieren ruta individual. Confirmar el procedimiento real antes de elegir el protocolo.

### Primero — qué se operó y qué proteger

Registrar fecha y lado; injerto y lugar de toma; fijación, tensión/estabilidad según informe, procedimientos asociados; carga, rodillera y límites de ROM indicados. Si la carga o restricción crítica se desconoce, contactar al cirujano antes de iniciar/progresar entrenamiento en carga o movimiento restringido. Las transferencias indispensables se coordinan con el equipo responsable. No inferir permisos de la semana, dolor bajo ni del tipo de injerto solamente.

| Injerto / modificador | Consideración clínica |
|---|---|
| Autoinjerto de tendón rotuliano (BPTB) | Vigilar dolor anterior, tolerancia patelofemoral y zona donante; ajustar arco, volumen, palanca y arrodillarse. No evitar indefinidamente el trabajo de cuádriceps. |
| Autoinjerto de tendón cuadricipital (QT) | Déficit extensor y dolor del sitio de toma; progresar desde activación a carga tolerada. Vigilar irritabilidad al aumentar flexión con resistencia y al introducir tareas elásticas. Confirmar toma con/sin bloque óseo y restricciones específicas. |
| Autoinjerto de isquiotibiales (HT) | Vigilar zona de toma, flexión activa y fuerza; iniciar resistencia de isquios según autorización y tolerancia. No imponer una misma prohibición de 12 semanas a todos. |
| Injerto combinado / aloinjerto | Confirmar tejidos donantes, fijación, cirugía concomitante y tiempos del cirujano. No equiparar menor dolor con maduración del injerto ni adelantar impacto. |
| LET/Lemaire o reconstrucción ALL | Confirmar técnica y restricciones; vigilar dolor lateral y control rotacional. No atribuir automáticamente las restricciones de sutura meniscal a LET ni declarar que nunca requiere restricciones adicionales. |

**Ruta:** reconstrucción aislada sin reparación meniscal que imponga restricciones adicionales. Si hay sutura meniscal, usar LCA + MENISCO; si únicamente hubo meniscectomía parcial, confirmar restricciones de procedimientos asociados, sin asumir que es sutura. La meta temprana es extensión funcional, control de derrame, activación de cuádriceps y marcha segura; el retorno deportivo es progresivo.

### Semáforo del dolor y respuesta a 24 h

Propuesta clínica para este protocolo, pendiente de aprobación. El dolor aislado no mide seguridad del injerto o reparación; edema, estabilidad, ROM, control y restricciones prevalecen. No usar el semáforo para probar una actividad prohibida.

| Nivel | Decisión |
|---|---|
| VERDE 0–3/10 | Molestia leve tolerable que cede; sin derrame adicional, pérdida de extensión ni empeoramiento funcional al día siguiente. Mantener o progresar una variable si cumple criterios. |
| AMARILLO >3–5/10 | Reducir carga, volumen, rango o velocidad; revisar síntomas, marcha, tejido donante y respuesta a 24 h. No progresar mientras persista reacción. |
| ROJO >5/10 | Suspender actividad provocadora y valorar. Dolor súbito, bloqueo, nuevo derrame importante, fallo o signos de alarma pueden exigir derivación incluso con EVA baja. |

### Línea de tiempo — hitos orientativos

| Ventana | Hito |
|---|---|
| SEM 0–2 | Extensión funcional, activación, flexión progresiva, ayudas. |
| SEM 2–4 | Marcha y fuerza superficial inicial. |
| SEM 4–6 | Cadena abierta protegida si autorizada; fuerza inicial. |
| SEM 6–12 | Fuerza progresiva y control unilateral. |
| MES 3–4 | Evaluar criterios de carrera. |
| MES 4–6 | Potencia, aterrizajes y agilidad inicial si autorizado. |
| MES 6–9 | Preparación específica, no competición automática. |
| MES 9+ | Retorno deportivo por criterios y tiempo. |

### SEM 0–2 — Extensión, edema y activación

**Apoyo / muletas:** Carga progresiva según tolerancia si autorizada, con muletas; rodillera solo según orden. Priorizar marcha segura, no retirar ayudas por fecha.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad**
>
> - **Extensión pasiva** — Talón elevado, rodilla libre; relajación suave hacia extensión funcional, sin peso encima ni forzar hiperextensión.
>     - Duración: 2–5 min
>     - Frecuencia: varias veces al día según tolerancia
> - **Flexión asistida** — Deslizamiento de talón con ayuda; dentro de rango permitido, sin giro ni forzar.
>     - Series × repeticiones: 2 × 10
> - **Movilidad patelar** — Deslizamientos suaves cuando herida y cirugía lo permitan, sin presión sobre incisión. Dosificación individualizada.
>
> **Fuerza de rodilla**
>
> - **Cuádriceps — isométricos** — Contraer con rodilla en extensión cómoda, sin dolor agudo.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 3–5 s
> - **Elevación de pierna recta (SLR)** — Activar cuádriceps antes de elevar; sin lag, sin lastre; si pierde extensión, regresar a activación o asistencia.
>     - Series × repeticiones: 2 × 8–12
>     - Sostén: 1–2 s
>     - Tempo de descenso: 2–3 s
>
> **Cadera y tronco**
>
> - **Glúteo mayor — isométricos** — Contracción suave en supino, sin flexión resistida de rodilla.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 3–5 s
> - **Abducción de cadera sin resistencia** — En supino o lateral con pierna apoyada según control; evitar torsión.
>     - Series × repeticiones: 2 × 10
> - **Core — activación** — Respiración y tensión abdominal suave en supino, sin cargar rodilla.
>     - Series × repeticiones: 2 × 8–10
>
> **Tobillo y pie**
>
> - **Bombeo de tobillo** — Movilidad activa, complemento de movilidad distal; no sustituye profilaxis.
>     - Repeticiones: 20–30
>     - Frecuencia: frecuente durante el día
> - **Movilidad distal** — Dorsiflexión, inversión/eversión y dedos sin rotar rodilla.
>     - Series × repeticiones por dirección: 2 × 10
> - **Trípode plantar sentado** — Apoyo de pie solo dentro de carga autorizada; alternativa sin carga: movimiento de dedos.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 3 s
>
> **Función y acondicionamiento**
>
> - **Transferencias y marcha** — Entrenar secuencia con ayudas y carga permitida, extensión en apoyo si control suficiente.
>     - Duración: 2–5 min por bloque según tolerancia
> - **Ergómetro de brazos** — Sentado con rodilla protegida; sin apoyo no autorizado.
>     - Duración: 5–10 min
> - **Tren superior — menú** — Press/remo/bíceps/tríceps sentado o acostado sin usar la pierna operada para estabilizar. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No pivotes, impacto, sentadilla profunda, peso distal para extensión terminal, contracciones resistidas del tejido donante no autorizado ni marcha sin ayuda si falla la rodilla. No forzar ROM ni rodillera fuera de orden.

- **Criterios para avanzar:** Herida estable, extensión en progreso, flexión tolerada, activación de cuádriceps, transferencias seguras y respuesta estable; SLR sin lag para progresión de SLR.


### SEM 2–4 — Marcha y fuerza inicial

**Apoyo / muletas:** Reducir muletas solo con carga autorizada, marcha segura sin fallo ni cojera marcada; mantener ayuda si mejora patrón.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad**
>
> - **Flexión activa/asistida** — Recuperar flexión progresiva sin forzar; mantener extensión funcional.
>     - Series × repeticiones: 2–3 × 10
> - **Extensión con talón elevado** — Relajación sin presión sobre rodilla, si persiste déficit no mecánico.
>     - Duración: 2–5 min
>
> **Rodilla**
>
> - **SLR controlada** — Sin lag ni lastre; reducir si aumenta dolor del donante.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 1–2 s
> - **Mini sentadilla asistida** — Apoyo autorizado, ambas manos, rango superficial y control de rodilla.
>     - Series × repeticiones: 2 × 8–10
>     - Rango orientativo: 0–30°
> - **Sentarse y levantarse** — Silla alta, apoyo bilateral, sin compensación.
>     - Series × repeticiones: 2 × 8
>
> **Cadera**
>
> - **Cadera en cuatro direcciones sin liga** — Flexión, extensión, abducción y aducción a neutro, apoyo estable, evitar giro de rodilla.
>     - Series × repeticiones por dirección: 2 × 10
> - **Abducción con liga proximal** — Minibanda por encima de rodillas, sentado o de pie si carga autorizada.
>     - Series × repeticiones: 2 × 10–12
> - **Puente bilateral corto** — Solo si sitio donante y carga lo permiten; evitar calambre posterior.
>     - Series × repeticiones: 2 × 8–10
>
> **Tobillo y pie**
>
> - **Tibiales y peroneos** — Dorsiflexión, inversión y eversión con liga ligera, rodilla estabilizada.
>     - Series × repeticiones por dirección: 2 × 12
> - **Gastrocnemio** — Elevación bilateral de talones con apoyo de manos.
>     - Series × repeticiones: 2 × 12
> - **Sóleo** — Elevación de talones sentado, flexión cómoda.
>     - Series × repeticiones: 2 × 12–15
> - **Intrínsecos** — Short foot y separación de dedos, sentado o asistido.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Equilibrio y cardiovascular**
>
> - **Transferencias de peso** — Anteroposterior/lateral dentro de carga permitida.
>     - Series × tiempo: 2 × 20–30 s
> - **Bicicleta fija** — Sillín alto, balanceos o vuelta completa sin forzar ROM; resistencia mínima.
>     - Duración: 5–10 min
> - **Estiramiento del tríceps sural** — Suave, con apoyo o toalla; sin dolor de pantorrilla ni torsión.
>     - Series × tiempo: 2 × 20 s
>
> **🚫 TODAVÍA NO**
>
> No saltos, carrera, pivotes, cargas altas ni extensión terminal resistida pesada. No retirar ayudas/rodillera por calendario. No iniciar flexión resistida de isquios sin confirmar donante y autorización.

- **Criterios para avanzar:** Extensión funcional en progreso, derrame controlado, marcha estable, mini sentadilla tolerada y buena respuesta a 24 h.


### SEM 4–6 — Cadena abierta protegida y fuerza

**Apoyo / muletas:** Menor ayuda que permita marcha segura, carga autorizada. Revalorar dolor de donante y extensión.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Rodilla**
>
> - **Extensión de rodilla en cadena abierta** — Sentado, resistencia baja en arco protegido solo si injerto, fijación y cirujano lo permiten; monitorizar dolor anterior.
>     - Series × repeticiones: 2–3 × 10–12
>     - Rango inicial: 90–45°
> - **Prensa bilateral** — Carga ligera, rango superficial con pelvis estable; no colapsar rodilla.
>     - Series × repeticiones: 2–3 × 8–12
>     - Rango inicial orientativo: 0–45°
> - **Step-up bajo** — Barandal, control de pelvis y rodilla, sin impulso.
>     - Series × repeticiones: 2 × 8
>     - Altura inicial orientativa: 5–10 cm
> - **Curl femoral** — Resistencia ligera únicamente si autorizada para sitio donante; alternativa movilidad activa sin resistencia.
>     - Series × repeticiones: 2 × 10
>
> **Cadera**
>
> - **Cadera con liga proximal** — Flexión, extensión, abducción y aducción desde apoyo seguro.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Abducción lateral / clamshell — opciones** — Seleccionar según déficit; pelvis estable, rango controlado.
>     - Series × repeticiones: 2 × 12
> - **Puente bilateral** — Progresar control y recorrido si donante tolera.
>     - Series × repeticiones: 2–3 × 10
> - **Pasos laterales con banda proximal** — Banda sobre muslos, pasos cortos sin pivotar.
>     - Series × pasos: 2 × 6–10 pasos
>
> **Distal**
>
> - **Tibiales/peroneos con liga** — Control de pie y rodilla, sin compensación de cadera.
>     - Series × repeticiones por dirección: 2–3 × 12–15
> - **Gastrocnemio** — Talones bilateral progresivo con soporte.
>     - Series × repeticiones: 3 × 12
> - **Sóleo** — Sentado, carga baja si tolera.
>     - Series × repeticiones: 2–3 × 12–15
>
> **Control y movilidad**
>
> - **Apoyo monopodal asistido** — Solo si apoyo completo autorizado y control; soporte cercano.
>     - Series × tiempo: 2–3 × 15–20 s
> - **Bicicleta** — Pedaleo controlado, resistencia ligera si no reacción.
>     - Duración: 10–15 min
> - **Estiramientos de tríceps sural e isquios** — Por déficit; no forzar zona donante ni tensión neural.
>     - Series × tiempo: 2 × 20–30 s
>
> **🚫 TODAVÍA NO**
>
> No extensión pesada en tramo terminal 45–0°, carrera, saltos o pivotes. No cargar sitio donante doloroso ni progresar si reaparece lag/derrame. Evitar sentadilla profunda cargada sin control.

- **Criterios para avanzar:** Extensión funcional, flexión en progreso, marcha estable, control de escalón bajo, tolerancia a CKC y OKC autorizadas.


### SEM 6–12 — Fuerza progresiva y control unilateral

**Apoyo / muletas:** Marcha sin ayuda cuando sea segura; mantener ayudas si precisa.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza de rodilla**
>
> - **Extensión en máquina o liga** — Progresar carga y arco de forma separada según injerto y tolerancia; ampliar hacia terminal únicamente si autorizado.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 5–7/10
> - **Sentadilla y prensa — opciones** — Seleccionar una variante; progresar rango y carga con control.
>     - Dosis del bloque: 3 × 8–12
> - **Split squat corto** — Apoyo si requiere, rodilla alineada y rango tolerado.
>     - Series × repeticiones: 2–3 × 8–10
> - **Isquiotibiales — curl** — Sentado o de pie, progresión de resistencia si sitio donante autorizado.
>     - Series × repeticiones: 3 × 10–12
> - **Step-down** — Altura según control, bajar lentamente sin caída pélvica.
>     - Series × repeticiones: 2–3 × 8
>     - Tempo de descenso: 2–3 s
>
> **Cadera y cadena posterior**
>
> - **Cadera en cuatro direcciones con liga distal** — Solo tras control con palanca proximal, apoyo autorizado y sin torsión; anclaje según dirección.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Diagonales de cadera** — Abducción-extensión y flexión-abducción, rango controlado.
>     - Series × repeticiones por dirección: 2 × 8–10
> - **Bisagra / peso muerto rumano** — Bilateral ligero, columna y rodilla controladas, si donante tolera.
>     - Series × repeticiones: 3 × 8–12
> - **Puente progresivo** — Bilateral a unilateral asistido si tolera, sin hiperextensión.
>     - Series × repeticiones: 2–3 × 10
> - **Pasos laterales/diagonales con liga** — Banda proximal o distal según control; no cruzar ni pivotar.
>     - Series × pasos: 3 × 8–12 pasos
> - **Pierna operada como apoyo** — Mover contralateral con banda ligera solo si apoyo unilateral autorizado.
>     - Series × repeticiones por dirección: 2 × 8–10
>
> **Tobillo y pie**
>
> - **Tibiales/peroneos** — Liga o polea ligera; estabilizar rodilla.
>     - Series × repeticiones por dirección: 3 × 12–15
> - **Gastrocnemio** — Bilateral a unilateral asistido, rodilla extendida.
>     - Series × repeticiones: 3 × 10–15
> - **Sóleo** — Sentado con carga progresiva o de pie con flexión tolerada.
>     - Series × repeticiones: 3 × 10–15
> - **Intrínsecos y arco plantar** — Short foot con apoyo progresivo si control.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Equilibrio, cardio y flexibilidad**
>
> - **Apoyo monopodal y alcances** — Alcances cortos, suelo firme, apoyo cercano; sin pivote.
>     - Series × tiempo: 3 × 20–30 s
> - **Rodilla-a-pared** — Dorsiflexión con control de pie y rodilla; sin dolor ni exceso de carga.
>     - Series × repeticiones: 2 × 10
> - **Estiramientos — menú** — Tríceps sural, isquios, flexores y cuádriceps según déficit/sitio donante; no forzar.
>     - Series × tiempo: 2–3 × 20–30 s
> - **Bicicleta o elíptica** — Elegir por seguridad y patrón; resistencia progresiva.
>     - Duración: 15–25 min
>
> **🚫 TODAVÍA NO**
>
> No carrera ni impacto hasta cumplir criterios y tiempo; no pivotes ni cambios bruscos de dirección; no cargas máximas ni entrenar sobre derrame reactivo. Piscina solo con herida cerrada y autorización.

- **Criterios para avanzar:** ROM funcional, sin derrame reactivo, control unilateral y mejora objetiva de fuerza; valorar preparación para carrera, no asumir 80% por fecha.


### MES 3–4 — Preparación e inicio de carrera

**Apoyo / muletas:** Carga completa y marcha independiente si autorizadas; aplicar criterios específicos de carrera.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza**
>
> - **Cuádriceps — menú** — Extensión en máquina, prensa y sentadilla según déficit; progresar rango/carga sin reacción.
>     - Dosis del bloque: 3–4 × 8–12
>     - RPE: 6–8/10
> - **Isquios y bisagra** — Curl o peso muerto rumano, elegir según déficit y sitio donante.
>     - Series × repeticiones: 3 × 8–12
> - **Step-down excéntrico** — Control de pelvis y rodilla; altura según capacidad.
>     - Series × repeticiones: 3 × 8
>     - Tempo de descenso: 3 s
> - **Cadera distal y diagonales** — Control multiplanar, anclaje y apoyo adecuados.
>     - Series × repeticiones por dirección: 3 × 10–12
>
> **Distal y control**
>
> - **Talón unilateral asistido** — Rodilla recta, progresar resistencia si tolera.
>     - Series × repeticiones: 3 × 10–15
> - **Sóleo con carga** — Sentado o de pie, control de arco.
>     - Series × repeticiones: 3 × 10–15
> - **Apoyo unilateral con alcances** — Control sin giro sobre pie fijo.
>     - Series × tiempo: 3 × 20–30 s
>
> **Carrera**
>
> - **Caminata rápida / bicicleta** — Preparar tolerancia aeróbica antes de impacto.
>     - Duración: 15–25 min
> - **Trote-caminata — inicio condicionado** — Solo tras criterios de carrera, autorización de impacto y evaluación adecuada. Ejemplo: 4–6 ciclos en plano recto, calentamiento y vuelta a calma caminando; ajustar volumen.
>     - Trote por ciclo: 30 s
>     - Caminata por ciclo: 2 min
>     - Frecuencia: 2 días no consecutivos/semana
> - **Aterrizaje o pogos de baja amplitud** — Solo si se autoriza expresamente como prueba preparatoria de carrera/impacto; supervisar; dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No carrera por fecha, sin medición/criterios, ni con derrame. No saltos intensos, cambios de dirección, pivote ni contacto.

- **Criterios para avanzar:** Cumple criterios de carrera y tolera intervalos sin síntomas ni pérdida de función a 24 h; si no, continuar fase de fuerza.


### MES 4–6 — Potencia, saltos y agilidad inicial

**Apoyo / muletas:** Autorización expresa de impacto y progresión individual, no calendario automático.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza**
>
> - **Fuerza de rodilla y cadena posterior** — Prensa, extensión, sentadilla, curl, bisagra; seleccionar por déficit y controlar carga absoluta.
>     - Dosis del bloque: 3–4 × 6–12
>     - RPE: 6–8/10
> - **Split squat / step-up con carga** — Seleccionar variante, control pélvico, rango tolerado.
>     - Series × repeticiones: 3 × 8–10
> - **Cadera distal y apoyo contralateral** — Cuatro direcciones y diagonales con control de tronco/pelvis.
>     - Series × repeticiones por dirección: 3 × 10–12
> - **Gastrocnemio/sóleo — opciones** — Fuerza unilateral progresiva y propulsión.
>     - Series × repeticiones: 3 × 10–15
>
> **Potencia y técnica**
>
> - **Aterrizaje bilateral** — Desde pequeña elevación o caída mínima autorizada; estabilizar, sin dolor ni valgo marcado.
>     - Series × repeticiones: 2 × 5
> - **Saltos bilaterales de baja amplitud** — Supervisión, aterrizaje suave, progresar volumen antes de altura.
>     - Series × repeticiones: 2 × 5–8
> - **Desaceleración lineal** — Caminar/trotar y frenar en varios pasos; sin giro.
>     - Series × repeticiones: 2 × 5
> - **Saltos unilaterales iniciales** — Solo tras tolerar bilateral y criterios de fuerza/control; dosificación individualizada.
>
> **Resistencia**
>
> - **Carrera recta progresiva** — Alternar o continuar según nivel tolerado; no subir velocidad y distancia simultáneamente.
>     - Duración: 15–25 min orientativos
>
> **🚫 TODAVÍA NO**
>
> No salto unilateral intenso, cambios reactivos o pivotes máximos ni contacto sin criterios y autorización. No fatiga que comprometa técnica.

- **Criterios para avanzar:** Sin reacción a 24 h, tolerancia a carrera y aterrizajes, fuerza objetiva y control adecuados para tareas de agilidad.


### MES 6–9 — Preparación específica del deporte

**Apoyo / muletas:** Trabajo de campo supervisado; progresión por criterios, sin competencia automática.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza y potencia**
>
> - **Fuerza de mantenimiento y desarrollo** — Extensión, prensa, sentadilla, curl, bisagra y fuerza distal; individualizar carga.
>     - Dosis del bloque: 3–4 × 6–10
>     - Frecuencia: 2–3 días/semana
> - **Saltos y aterrizajes unilaterales** — Progresión vertical y horizontal con control, solo tras autorización.
>     - Series × repeticiones: 2–3 × 5
> - **Desaceleración y cambio de dirección planificado** — Comenzar ángulos pequeños a velocidad submáxima; progresar según calidad.
>     - Series × repeticiones: 2–3 × 4–6
>
> **Agilidad y deporte**
>
> - **Cambio de dirección reactivo** — Solo tras superar planificado; dosificación individualizada con supervisión.
> - **Gestos deportivos sin contacto** — Progresión de velocidad, complejidad y fatiga; dosificación individualizada.
> - **Acondicionamiento** — Carrera o intervalos adaptados al deporte; control de carga y recuperación.
>     - Duración: 20–30 min orientativos
>
> **🚫 TODAVÍA NO**
>
> No volver a competencia de pivote/contacto por fecha ni por una prueba aislada. No aumentar exposición con derrame, dolor, inestabilidad o temor importante.

- **Criterios para avanzar:** Batería deportiva supervisada, fuerza objetiva, mecánica, resistencia, preparación psicológica y coordinación médico-deportiva.


### MES 9+ — Retorno deportivo y mantenimiento

**Apoyo / muletas:** Solo con autorización y criterios completos; retorno gradual a participación, deporte y rendimiento.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza y prevención**
>
> - **Fuerza global** — Cuádriceps, isquios, glúteos, cadera multiplanar y distal según déficit; mantener carga progresiva.
>     - Dosis del bloque: 3–4 × 6–12
>     - Frecuencia: 2–3 días/semana
> - **Control de aterrizaje/desaceleración** — Tareas bilaterales y unilaterales según pruebas y deporte.
>     - Series × repeticiones: 2–3 × 5–8
>
> **Retorno específico**
>
> - **Exposición progresiva al entrenamiento** — Individual a grupal sin contacto y contacto autorizado; dosificación individualizada.
> - **Entrenamiento preventivo neuromuscular** — Fuerza, técnica de aterrizaje, desaceleración y agilidad; programa individualizado.
> - **Competencia** — Minutos y carga graduales, decisión compartida; dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No competición si no cumple criterios, aunque hayan pasado 9–12 meses. No abandonar fuerza y prevención tras alta.

- **Criterios para avanzar:** Metas alcanzadas, autorización y tolerancia a exposición deportiva real; seguimiento y plan de prevención.

### Criterios para carrera, salto y retorno deportivo

**Carrera:** las ventanas son orientativas. Requerir autorización quirúrgica, extensión completa funcional, flexión cercana a la referencia válida (Aspetar propone 95%), derrame ausente o traza, marcha sin cojera ni dolor significativo, tolerancia a fuerza y control unilateral. La guía Aspetar propone simetría instrumental de fuerza de cuádriceps >80% y de impulso excéntrico en salto >80%, además de tolerancia a tareas preparatorias de impacto sin dolor. No probar saltos si el tejido todavía no está autorizado para impacto. Si faltan mediciones objetivas, derivar/coordinar evaluación; no certificar aptitud para correr a partir de la escala Sinergia ni de caminar 30 min solamente.

**Progresión de trote:** una opción inicial una vez autorizado: calentamiento caminando, alternar trote suave recto y caminata en llano; días no consecutivos, progresar duración total antes de velocidad y pendientes; volver al nivel tolerado si hay derrame, dolor, pérdida de extensión o cojera a 24 h. Las fases de carrera, salto, agilidad y contacto son hitos distintos. No usar carrera para demostrar cicatrización.

| Hito | Evaluación antes de progresar |
|---|---|
| Aterrizajes iniciales | Autorización de impacto, fuerza y control suficientes, ausencia de reacción articular; bilateral, baja amplitud, después unilateral. |
| Agilidad y desaceleración | Control de tronco/cadera/rodilla/pie, tolerancia a carrera y saltos, desaceleración lineal antes de cambios planificados; después estímulos reactivos supervisados. |
| Entrenamiento deportivo | ROM completo funcional, estabilidad clínica evaluada por equipo tratante, sin derrame reactivo; fuerza y saltos evaluados objetivamente, calidad de movimiento, tolerancia al volumen y confianza. IKDC/KOOS y ACL-RSI cuando disponibles. |
| Competencia y contacto | No antes de 9 meses como criterio prudente propuesto para deporte de pivote en adultos; con frecuencia 9–12 meses o más. Tiempo necesario, no suficiente. Evaluar fuerza absoluta además de simetría; 90% instrumental es referencia habitual de algunas baterías, no alta universal. Aspetar propone objetivos más exigentes (incluida simetría isocinética de 100% de cuádriceps e isquios en deportistas profesionales de pivote). Coordinar con cirujano y equipo deportivo. |

No equiparar una única prueba o un salto simétrico con alta. Una extremidad contralateral desentrenada puede inflar la simetría. No aplicar las pruebas de estabilidad provocativas, saltos ni fuerza máxima antes de autorización. La autorización debe considerar también exposición gradual a entrenamiento, fatiga, tareas específicas, preparación psicológica y riesgo de reinjuria.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor y edema | EVA en reposo y actividad, localización (anterior, medial, lateral, posterior o zona donante), respuesta inmediata/24 h. Derrame por prueba clínica si procede; perímetros en puntos reproducibles. |
| Herida y seguridad | Evolución, calor, secreción, signos de trombosis, estado distal; revisar órdenes y medicamentos relevantes. |
| ROM | Flexión y extensión activa/pasiva por separado, grados y posición; déficit de extensión, lag en SLR, límite quirúrgico. Comparar con basal/referencia válida. No forzar hiperextensión ni flexión más allá de restricciones. |
| Fuerza Sinergia 0–10 | Por músculo y lado (cuádriceps, isquios, glúteos, flexores/aductores/rotadores, gastrocnemio, sóleo, tibiales/peroneos); referencia clínica válida = 10, 5/10 ≈ estimación del 50% de dicha referencia. No es MRC/Daniels, dinamometría ni LSI. No asumir contralateral sano. Registrar no evaluado y motivo si la prueba está restringida. |
| Marcha y función | Ayudas, carga, extensión en apoyo, simetría, escalones, transferencias, sentadilla o step-down cuando autorizado. Registrar calidad y asistencia. |
| Evaluación deportiva | Fuerza objetiva validada si se dispone/deriva, pruebas de salto y aterrizaje autorizadas, agilidad, tolerancia a fatiga, cuestionarios y nivel previo. No certificar LSI con escala clínica. |

### Reglas de dosificación y ligas

Elegir típicamente 4–8 tareas según fase y déficit (no cuota obligatoria). Fuerza progresiva habitualmente 2–3 días/semana con recuperación; movilidad/activación pueden ser más frecuentes. RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva. Progresar una variable cada vez, no entrenar al fallo en fases protectoras; registrar respuesta inmediata y a 24 h. Cuando una tarjeta contiene opciones, elegir la opción indicada y no sumar dosis por defecto. Si no hay cifra apropiada, dosificación individualizada; no inventar.

| Colocación de liga | Aplicación |
|---|---|
| Proximal al muslo | Palanca corta, menor momento externo a igualdad de fuerza y geometría; utilizar cuando el control distal o la carga son limitados. |
| Distal al tobillo para cadera | Mayor brazo de palanca y posible demanda de estabilización de rodilla; introducir solo cuando carga, rango, control, tejido donante y restricciones lo permiten. No asumir que por mantener rodilla recta el injerto no recibe carga. |
| Anclaje fijo | Flexión de cadera con anclaje posterior, extensión anterior, abducción medial y aducción lateral; asegurar anclaje y evitar torsión, valgo o compensación lumbar. |
| Extensión de rodilla resistida | Diferenciar arco protegido inicial de carga terminal; ajustar arco, resistencia, injerto y dolor anterior. 0° = extensión completa; 90° = flexión. |
| Pie de apoyo | Autorizar carga y tarea unilateral; no confundir permiso de marcha asistida con permiso de equilibrio monopodal o desplazamiento resistido. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio ni de profilaxis médica. Revisar herida, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos, equipo y material de fijación.

| Modalidad | Decisión y seguridad |
|---|---|
| Crioterapia | Selectiva en fase inicial, 10–15 min orientativos, barrera y vigilancia cutánea; evitar hipersensibilidad al frío, isquemia o incapacidad de monitorizar. |
| NMES/EMS | Considerar temprano para activación de cuádriceps, contracción visible/tolerable, piel íntegra y autorización de contracción; evitar TVP sospechada y contraindicaciones del dispositivo. Ajustar al tejido donante. |
| TENS | Analgesia selectiva para facilitar función, piel íntegra y sensibilidad adecuada; no enmascarar alarmas; revisar dispositivos y contraindicaciones. |
| Láser/fotobiomodulación | No rutinario; objetivo definido y manual verificado, protección ocular; evitar sospecha de infección, zona tumoral y herida no autorizada. |
| TECAR/radiofrecuencia/diatermia | No aplicar sobre zona operada/material de fijación sin validación específica de equipo, material, modalidad, estado tisular e indicación. Evitar térmico en tejido agudo; modo atérmico no es garantía. No extrapolar compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | No rutinario para cicatrización del injerto/sutura; no sobre zona de fijación/tejido reciente sin verificación específica. Metal no equivale a contraindicación universal, pero no es permiso de uso. |
| Ondas de choque | No aplicar sobre reconstrucción/reparación reciente; solo indicación independiente y valoración especializada. |
| Presoterapia/compresión | No presoterapia rutinaria; evitar TVP sospechada, isquemia, insuficiencia cardiaca descompensada; respetar profilaxis prescrita. |
| Calor superficial | Evitar edema reactivo, calor local, sangrado, herida o alteración sensitiva/perfusional; selectivo en tejido estable. |
| BFR (restricción de flujo sanguíneo) | No incorporar como rutina ni indicar presión sin equipo, formación, cribado vascular/trombótico y autorización clínica. |

No modificar políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no ha sido comprobada. No masajear ni estirar pantorrilla con sospecha de TVP. No usar agentes para ocultar signos de complicación.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender intervención y documentar. Banderas rojas prevalecen independientemente del EVA.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope o deterioro respiratorio: llamar 911; no enviar conduciendo. (URGENCIA) |
| Compromiso neurovascular | Pie frío, pálido o azulado, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza/sensibilidad o dolor desproporcionado: urgencias inmediatas. (URGENCIA) |
| Lesión aguda grave | Caída/trauma con deformidad, dolor súbito intenso, incapacidad súbita de apoyo o extensión activa: no cargar, movilizar ni probar; urgencias inmediatas. (URGENCIA) |
| Infección sistémica grave | Sospecha de infección con deterioro general marcado, confusión, colapso o disnea: activar 911. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Infección/herida | Secreción nueva o persistente, pus, dehiscencia, enrojecimiento en expansión, dolor/calor progresivo, fiebre/escalofríos: contactar cirujano el mismo día; urgencias si no hay acceso. No esperar fiebre. |
| TVP | Hinchazón unilateral nueva, dolor o sensibilidad en pantorrilla/muslo, calor; puede no doler. Suspender ejercicio, masaje, estiramiento, calor y presoterapia; valoración urgente. No usar Homans para descartar. |
| Hemartrosis/sangrado | Derrame rápido, hematoma expansivo o sangrado, especialmente anticoagulación: suspender y derivar. Emergencia si inestabilidad o deterioro sistémico. |
| Bloqueo/inestabilidad nuevos | Bloqueo verdadero, fallo nuevo, chasquido con derrame o deterioro funcional después de giro/caída: suspender, proteger y valoración el mismo día; si cumple emergencia, activar ruta superior. |

**⚠️ ÁMBAR:** pérdida persistente de extensión, derrame recurrente, déficit creciente de activación, dolor de sitio donante o falta de progreso: reevaluar y coordinar pronto con el cirujano. No forzar extensión si hay bloqueo mecánico o dolor agudo inexplicado. No esperar al siguiente mes para comunicar deterioro.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor, localización, síntomas mecánicos, respuesta a 24 h, función percibida y nuevas órdenes médicas. |
| O | ROM A/P, lag, edema/derrame, herida si evaluada, fuerza Sinergia por grupo/lado, marcha, carga y pruebas autorizadas. |
| A | Fase orientativa y restricciones, déficits reales, control, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, arco, resistencia, posición de liga, series, reps, tiempo, RPE, asistencia y educación; diferenciar clínica/casa y respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de sesión confirmar órdenes, seguridad, respuesta previa y criterio para cada actividad. En alta documentar objetivos alcanzados y plan de mantenimiento; alta de vida diaria no equivale a autorización deportiva.

### Fuentes

- Aspetar clinical practice guideline on rehabilitation after ACL reconstruction (2023), https://bjsm.bmj.com/content/57/9/500 ; recomendaciones https://www.aspetar.com/en/professionals/aspetar-clinical-guidelines/recommendations-on-rehabilitation-after-aclr . Sustenta ejercicio temprano, combinación OKC/CKC, NMES y criterios propuestos para carrera/deporte; no valida todas las dosis de este catálogo.
- Formal EU-US Meniscus Rehabilitation 2024 Consensus Part I (2025), https://pmc.ncbi.nlm.nih.gov/articles/PMC12099113/ ; Part II, https://pmc.ncbi.nlm.nih.gov/articles/PMC12310080/ . Recomendaciones por patrón, carga y retorno; muchas de evidencia baja/moderada.
- Solie et al., Graft-specific considerations for quadriceps tendon autograft (2023), https://pmc.ncbi.nlm.nih.gov/articles/PMC10069402/ . Comentario clínico, no guía universal por injerto.
- Modified Lemaire LET using an inlay technique (2023), https://pmc.ncbi.nlm.nih.gov/articles/PMC10533872/ . Descripción técnica; rehabilitación depende de procedimientos concomitantes.
- Beischer et al. (2020), https://pubmed.ncbi.nlm.nih.gov/32005095/ . Asociación observacional de retorno antes de 9 meses y segunda lesión en deportistas jóvenes; no implica que 9 meses garanticen seguridad.
- Houghton et al. (2010), https://pmc.ncbi.nlm.nih.gov/articles/PMC3031347/ . Seguridad de agentes; no verifica compatibilidad de equipos de Sinergia.

**Nota interna:** revisión de literatura dirigida, no revisión sistemática completa. Dosificaciones, semáforo, rangos por fase y ventanas son propuestas para validación de Carlos y equipo quirúrgico. No autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener bibliografía en fuente maestra, oculta del lector según convención. 
- Guía original Sinergia: Guia_Master_LCA_SemanaSemana.pdf (3 páginas), referencia interna de Drive. Se conserva extensión temprana, marcha, fuerza, ligas, acondicionamiento y retorno; se corrige la afirmación de seguridad automática de liga distal, se individualiza el tipo de injerto y se distingue fuerza clínica de LSI instrumental.
## 🦵 RODILLA — reconstrucción de LCA + reparación meniscal (sutura)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-09. Consulta profesional; no prescripción automática ni autorización por fecha. Aplicable a adultos con reconstrucción primaria del LCA. Las dosis son propuestas orientativas del laboratorio, no un paquete validado en ensayos. La orden quirúrgica prevalece. Revisiones, lesiones multiligamentarias, fracturas, reparación de aparato extensor y procedimientos condales complejos requieren ruta individual. Confirmar el procedimiento real antes de elegir el protocolo.

### Primero — qué se operó y qué proteger

Registrar fecha y lado; injerto y lugar de toma; fijación, tensión/estabilidad según informe, procedimientos asociados; carga, rodillera y límites de ROM indicados. Si la carga o restricción crítica se desconoce, contactar al cirujano antes de iniciar/progresar entrenamiento en carga o movimiento restringido. Las transferencias indispensables se coordinan con el equipo responsable. No inferir permisos de la semana, dolor bajo ni del tipo de injerto solamente.

| Injerto / modificador | Consideración clínica |
|---|---|
| Autoinjerto de tendón rotuliano (BPTB) | Vigilar dolor anterior, tolerancia patelofemoral y zona donante; ajustar arco, volumen, palanca y arrodillarse. No evitar indefinidamente el trabajo de cuádriceps. |
| Autoinjerto de tendón cuadricipital (QT) | Déficit extensor y dolor del sitio de toma; progresar desde activación a carga tolerada. Vigilar irritabilidad al aumentar flexión con resistencia y al introducir tareas elásticas. Confirmar toma con/sin bloque óseo y restricciones específicas. |
| Autoinjerto de isquiotibiales (HT) | Vigilar zona de toma, flexión activa y fuerza; iniciar resistencia de isquios según autorización y tolerancia. No imponer una misma prohibición de 12 semanas a todos. |
| Injerto combinado / aloinjerto | Confirmar tejidos donantes, fijación, cirugía concomitante y tiempos del cirujano. No equiparar menor dolor con maduración del injerto ni adelantar impacto. |
| LET/Lemaire o reconstrucción ALL | Confirmar técnica y restricciones; vigilar dolor lateral y control rotacional. No atribuir automáticamente las restricciones de sutura meniscal a LET ni declarar que nunca requiere restricciones adicionales. |

**Ruta:** LCA reconstruido con sutura meniscal. No sustituye LCA aislado, meniscectomía parcial ni reparación meniscal aislada. Una resección parcial concomitante no elimina las restricciones de la sutura del otro menisco. Ante múltiples procedimientos manda la restricción más protectora, aclarada con cirujano. No identificar patrón por el lado medial/lateral ni inferirlo por nombre genérico de sutura.

### Reparación meniscal — elegir ruta antes de dosificar

| Patrón confirmado | Protección orientativa según consenso EU-US 2024 (publicado 2025) y orden |
|---|---|
| Vertical longitudinal estable | Algunas reparaciones permiten carga completa temprana y movilidad más liberal; otras reciben límite de ROM. Confirmar estabilidad/técnica y orden. No asumir 0–90° o descarga universal. |
| Vertical compleja / horizontal | Restricción de carga y/o ROM durante protección inicial según estabilidad, técnica y orden; frecuentemente 4–6 semanas. No extrapolar progresión de vertical estable. |
| Radial completa / raíz | Protección más estricta: consenso contempla descarga 4–6 semanas para radial y 6 semanas para raíz; flexión limitada, a menudo 0–90° al inicio. Duración exacta de ROM/carga según informe; no liberar por fecha. |
| Ramp | Ruta influida por procedimientos asociados y estabilidad; confirmar orden de cirujano. |
| Meniscectomía parcial asociada | No es sutura. Si coexiste reparación en otro menisco, proteger la reparación; no usar la ruta liberal de meniscectomía para todo el caso. |

**Flexión cargada:** consenso aconseja evitar flexión profunda cargada, salto y rotaciones durante al menos 4 meses tras sutura. En vertical longitudinal seleccionada propone mini sentadilla hasta 30° semanas 4–8, 45° semanas 8–12, y 60–90° semanas 13–16 (recomendación de evidencia baja). Solo con carga y ejercicio autorizados; no es una progresión universal para raíz/radial. La flexión pasiva permitida no equivale a flexión cargada permitida.

### Ejemplo de ruta quirúrgica restrictiva — sin datos personales

Guía individual de cirujano aportada al laboratorio: reconstrucción con injertos cuadricipital/semitendinoso, sutura medial, remodelación lateral y LET/Lemaire. Prescribe descarga y flexión máxima 90° hasta autorización, con previsión de carga restringida 4–6 semanas; mini sentadilla 30° en semanas 4–8 y 45° en 8–12, desde semana 13 60° y progresar hasta 90° tras semana 16 si cumple criterios. Sin trabajo resistido de isquios ni extensión con lastre en primeras 12 semanas; puente y extensión sentada desde semana 13. Trote no antes de semana 18 y cuatro meses completos más criterios; saltos/giros tras control del mes 6; retorno de pivote/contacto idealmente a 12 meses. **Ejemplo de orden particular, no regla de otras reparaciones ni receta para este lector.** El patrón de rotura no está especificado en la guía individual; no clasificarlo por su calendario. El sostenimiento de SLR de 15–30 s × 60 repeticiones no cabe en el máximo de 15 min con el resto de tareas: no se incorpora como pauta general y debe aclararse con cirujano para ese caso.

### Semáforo del dolor y respuesta a 24 h

Propuesta clínica para este protocolo, pendiente de aprobación. El dolor aislado no mide seguridad del injerto o reparación; edema, estabilidad, ROM, control y restricciones prevalecen. No usar el semáforo para probar una actividad prohibida.

| Nivel | Decisión |
|---|---|
| VERDE 0–3/10 | Molestia leve tolerable que cede; sin derrame adicional, pérdida de extensión ni empeoramiento funcional al día siguiente. Mantener o progresar una variable si cumple criterios. |
| AMARILLO >3–5/10 | Reducir carga, volumen, rango o velocidad; revisar síntomas, marcha, tejido donante y respuesta a 24 h. No progresar mientras persista reacción. |
| ROJO >5/10 | Suspender actividad provocadora y valorar. Dolor súbito, bloqueo, nuevo derrame importante, fallo o signos de alarma pueden exigir derivación incluso con EVA baja. |

### Línea de tiempo — hitos orientativos

| Ventana | Hito (solo si autorizado) |
|---|---|
| SEM 0–2 | Protección y activación, extensión funcional. |
| SEM 2–4 | Mantener protección de carga/ROM, control del muslo. |
| SEM 4–6 | Reevaluar orden de carga, movilidad y fuerza superficial. |
| SEM 6–8 | Progresar marcha/fuerza dentro del rango de carga permitido. |
| SEM 8–12 | Control y fuerza progresiva sin flexión cargada excesiva. |
| SEM 13–16 | Restauración de fuerza y función, no impacto por fecha. |
| MES 4–6 | Evaluar carrera si tiempo biológico y criterios de ambas cirugías. |
| MES 6–9 | Potencia/agilidad si autorizadas, potencial retraso por reparación compleja. |
| MES 9+ | Retorno por criterios de LCA y menisco, no automático. |

### SEM 0–2 — Protección de sutura y activación

**Apoyo / muletas:** Muletas y rodillera según prescripción. Sin apoyo si indicado; no iniciar carga si se desconoce la orden. Transferencias seguras con ayuda.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad**
>
> - **Extensión pasiva** — Talón elevado, rodilla libre; extensión funcional dentro de orden, sin hiperextensión forzada.
>     - Duración: 2–5 min
>     - Frecuencia: varias veces al día según tolerancia
> - **Flexión asistida** — Talón deslizante; respetar límite de flexión y si flexión activa está restringida usar asistencia permitida.
>     - Series × repeticiones: 2 × 8–10
> - **Movilidad patelar** — Solo si herida y cirugía permiten, sin presión en incisión; dosificación individualizada.
>
> **Fuerza de rodilla**
>
> - **Cuádriceps — isométricos** — Activar sin mover la rodilla ni cargar reparación.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 3–5 s
> - **SLR dinámica** — Sin lag, sin lastre, rodillera si indicada; si pierde extensión, volver a activación/asistencia.
>     - Series × repeticiones: 2 × 8–12
>     - Sostén: 1–2 s
>     - Tempo de descenso: 2–3 s
>
> **Cadera y core**
>
> - **Glúteo — isométricos** — Contracción suave sin puente ni apoyo no autorizado.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 3–5 s
> - **Abducción de cadera protegida** — Sin liga ni torsión; pierna sostenida, solo si el movimiento está autorizado.
>     - Series × repeticiones: 2 × 8–10
> - **Activación abdominal** — Supino con pierna protegida y sin flexión/carga restringida.
>     - Series × repeticiones: 2 × 8
>
> **Tobillo y pie**
>
> - **Bombeo de tobillo** — Movilidad activa sin sustituir profilaxis médica.
>     - Repeticiones: 20–30
>     - Frecuencia: frecuente durante el día
> - **Movilidad distal** — Inversión, eversión y dorsiflexión con pierna apoyada; sin rotar rodilla.
>     - Series × repeticiones por dirección: 2 × 10
> - **Intrínsecos sin carga** — Flexión/extensión y separación de dedos; pie libre.
>     - Series × repeticiones: 2 × 10
>
> **Función y acondicionamiento**
>
> - **Transferencias y marcha con ayudas** — Practicar secuencia indicada, sin apoyo si prescrito; detener ante fatiga insegura.
>     - Duración: 2–5 min por bloque
> - **Ergómetro de brazos** — Sentado, pierna protegida; no apoyar contra orden.
>     - Duración: 5–10 min
> - **Tren superior sentado** — Seleccionar press/remo con pierna protegida. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No apoyar si restringido, no exceder límite de ROM, no mini sentadillas, prensa, puente con carga, escalones de entrenamiento, equilibrio unilateral, flexión resistida de rodilla no autorizada, pivote o impacto. No forzar flexión ni SLR con lag.

- **Criterios para avanzar:** Herida estable, edema controlable, extensión en progreso, activación y transferencias seguras; mantener protección de sutura aunque cumpla hitos.


### SEM 2–4 — Mantener extensión y protección

**Apoyo / muletas:** Mantener restricciones de carga/ROM y ayudas. Una reparación estable puede tener otra ruta autorizada; no modificarla por semana.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad**
>
> - **Flexión asistida en arco autorizado** — No superar límite ni activar isquios si restringidos.
>     - Series × repeticiones: 2 × 10
> - **Extensión funcional** — Talón apoyado, rodilla libre, sin forzar.
>     - Duración: 2–5 min
>
> **Rodilla y cadera**
>
> - **Isométricos de cuádriceps** — Contracción controlada, vigilar derrame.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 3–5 s
> - **SLR dinámica** — Sin lag, lastre ni flexión involuntaria; adaptar a rodillera.
>     - Series × repeticiones: 2 × 8–12
>     - Sostén: 1–2 s
>     - Tempo de descenso: 2–3 s
> - **Abducción de cadera protegida** — Supino/lateral asistido, sin palanca resistida ni torsión.
>     - Series × repeticiones: 2 × 10
> - **Activación de glúteo** — Isométrica sin carga sobre rodilla.
>     - Series × repeticiones: 2 × 10
>
> **Tobillo y pie**
>
> - **Tibiales y peroneos** — Movimiento activo, liga ligera solo si estabilización y restricción permiten; no transmitir torsión.
>     - Series × repeticiones por dirección: 2 × 10–12
> - **Movilidad de dedos y arco** — Sin carga si restringida.
>     - Series × repeticiones: 2 × 10
> - **Tríceps sural** — Estiramiento suave con pierna protegida y sin tensión en pantorrilla sospechosa.
>     - Series × tiempo: 2 × 20 s
>
> **Función**
>
> - **Marcha con ayudas** — Entrenar solo carga prescrita; sin destete automático.
>     - Duración: 2–5 min por bloque
> - **Ergómetro de brazos** — Acondicionamiento sin carga de rodilla.
>     - Duración: 10–15 min
>
> **🚫 TODAVÍA NO**
>
> No ejercicios de pie cargados, bicicleta con arco o acceso incompatible, puente, sentadillas, step-up, apoyo unilateral ni resistencia de isquios/OKC con lastre si no autorizados. No forzar la sutura por aparente mejoría.

- **Criterios para avanzar:** Control de edema, extensión funcional en progreso, flexión dentro del límite, cuádriceps activo, marcha segura con ayudas y revisión de orden quirúrgica.


### SEM 4–6 — Reevaluación de carga y movilidad

**Apoyo / muletas:** Confirmar orden expresa. Raíz/radial pueden seguir sin apoyo hasta completar protección; no usar esta fase para liberarlas. Si no autorizado, mantener fase previa compatible.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad y rodilla**
>
> - **Flexión sentado/asistida** — Solo dentro del arco liberado; si límite 90°, respetarlo.
>     - Series × repeticiones: 2 × 8–10
>     - Sostén: 2–5 s
> - **SLR dinámica** — Activar cuádriceps antes de elevar; mantener extensión activa sin lag y sin lastre. Si hay lag, continuar activación isométrica de la fase previa.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 1–2 s
> - **Extensión activa protegida** — Sin lastre, arco autorizado; resistencia solo si se autoriza expresamente.
>     - Series × repeticiones: 2 × 8–12
> - **Mini sentadilla con apoyo** — Solo con carga y flexión bajo carga autorizadas; en reparación vertical seleccionada, límite orientativo hasta 30°; usar menor límite del cirujano.
>     - Series × repeticiones: 2 × 8
>     - Rango orientativo condicionado: 0–30°
>
> **Cadera y distal**
>
> - **Cadera sin liga — opciones** — Flexión, extensión, abducción y aducción controladas; en descarga si no hay apoyo autorizado.
>     - Series × repeticiones por dirección: 2 × 10
> - **Tibiales y peroneos** — Liga ligera con rodilla apoyada y sin torsión si compatible.
>     - Series × repeticiones por dirección: 2 × 12
> - **Talones sentado** — Solo si apoyo del pie y arco permitidos; si no, bombeo sin carga.
>     - Series × repeticiones: 2 × 12
> - **Gastrocnemio bilateral de pie** — Solo si carga bilateral autorizada, manos apoyadas.
>     - Series × repeticiones: 2 × 8–12
>
> **Equilibrio y cardio**
>
> - **Transferencia de peso asistida** — Solo dentro de carga autorizada; no sobrepasar límites.
>     - Series × tiempo: 2 × 20 s
> - **Bicicleta fija sin resistencia** — Solo si acceso seguro y pedaleo respeta arco autorizado; balanceos sin forzar si proceden.
>     - Duración: 5–10 min
>
> **🚫 TODAVÍA NO**
>
> No retirar muletas/rodillera o límite de 90° sin orden, ni iniciar flexión cargada si prohibida. No pivote, carga profunda, prensa pesada, zancadas, impacto o isquios resistidos contra restricciones.

- **Criterios para avanzar:** Confirmación de carga/ROM por cirujano, edema controlado, activación, tolerancia a actividades autorizadas y respuesta estable.


### SEM 6–8 — Fuerza superficial y marcha

**Apoyo / muletas:** Progresar carga y destete únicamente según reparación y orden; si persiste restricción, adaptar o regresar. Controlar marcha, no exigir independencia.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Rodilla**
>
> - **Extensión activa/OKC protegida** — Sin lastre si orden lo exige; si se autoriza resistencia, arco y carga acordes al injerto y reparación.
>     - Series × repeticiones: 2 × 10
> - **Mini sentadilla asistida** — Carga autorizada, evitar torsión y profundidad. Vertical seleccionada: hasta 30° si permitido.
>     - Series × repeticiones: 2–3 × 8–12
>     - Rango condicionado: 0–30°
> - **Sentarse y levantarse alto** — Solo si arco cargado y carga autorizados; altura que respete rango.
>     - Series × repeticiones: 2 × 8
>
> **Cadera**
>
> - **Cadera con liga proximal** — Solo si resistencia y apoyo autorizados; alternativas protegidas en descarga.
>     - Series × repeticiones por dirección: 2 × 10–12
> - **Aductores — isométricos suaves** — Pelota entre muslos si posición segura; sin rotación de rodilla.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 3 s
>
> **Tobillo y pie**
>
> - **Tibiales y peroneos** — Resistencia ligera, rodilla estabilizada.
>     - Series × repeticiones por dirección: 2–3 × 12–15
> - **Gastrocnemio** — Talones bilateral si carga completa/ejercicio autorizado.
>     - Series × repeticiones: 2–3 × 10–12
> - **Sóleo** — Sentado, flexión dentro de restricción y carga tolerada.
>     - Series × repeticiones: 2 × 12–15
> - **Intrínsecos del pie** — Sentado o con apoyo permitido.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Equilibrio y movilidad**
>
> - **Equilibrio asistido** — Bilateral, progresar unilateral solo si carga completa y autorización específica; no giro.
>     - Series × tiempo: 2 × 20–30 s
> - **Bicicleta sin resistencia o mínima** — Solo si arco, carga y acceso autorizados.
>     - Duración: 10–15 min
> - **Estiramiento de tríceps sural** — Postura protegida, sin torsión ni sobrecarga.
>     - Series × tiempo: 2 × 20–30 s
>
> **🚫 TODAVÍA NO**
>
> No exceder flexión bajo carga, puentes/curl resistido si donante o sutura lo restringen, escalones profundos, apoyo unilateral no autorizado, pivote, carrera ni salto. No seguir ruta vertical si patrón de rotura no está confirmado.

- **Criterios para avanzar:** Carga y ROM según autorización, marcha estable, control de mini sentadilla superficial, ausencia de derrame reactivo y progresión funcional.


### SEM 8–12 — Fuerza y control con protección meniscal

**Apoyo / muletas:** Carga completa solo si autorizada; si la reparación sigue protegida no avanzar. Respetar flexión bajo carga.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Rodilla**
>
> - **Sentadilla parcial asistida** — Vertical seleccionada autorizada: hasta 45°; otras reparaciones usan su límite específico.
>     - Series × repeticiones: 3 × 8–12
>     - Rango condicionado: 0–45°
> - **Prensa de recorrido corto** — Solo si autorizado; no exceder arco de flexión cargada.
>     - Series × repeticiones: 2–3 × 8–12
> - **Extensión sentada protegida** — Sin lastre cuando esté restringido; resistencia solo con autorización específica del injerto y reparación.
>     - Series × repeticiones: 2 × 10–12
>
> **Cadera**
>
> - **Cadera con liga proximal** — Cuatro direcciones en rango seguro, apoyo estable sin torsión.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Palanca distal para cadera** — Solo tras control proximal y autorización; anclaje seguro y rodilla estable.
>     - Series × repeticiones por dirección: 2 × 8–10
> - **Pasos laterales con banda** — Banda proximal; distal solo si autorizado y controlado. No girar ni flexionar fuera del límite.
>     - Dosis del bloque: 2–3 × 8–10 pasos
>
> **Tobillo y pie**
>
> - **Tibiales y peroneos** — Liga o polea ligera sin torsión.
>     - Series × repeticiones por dirección: 3 × 12–15
> - **Gastrocnemio** — Bilateral a unilateral asistido si carga y control autorizados.
>     - Series × repeticiones: 3 × 12
> - **Sóleo** — Sentado, rango de flexión y carga permitidos.
>     - Series × repeticiones: 3 × 12
> - **Trípode plantar** — Control de arco, apoyo según permiso.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Equilibrio y cardio**
>
> - **Apoyo monopodal asistido** — Solo con autorización y sin fallo, suelo firme.
>     - Series × tiempo: 3 × 20–30 s
> - **Bicicleta o elíptica** — Elegir actividad compatible con arco/carga y acceso seguro.
>     - Duración: 15–20 min
> - **Flexibilidad selectiva** — Tríceps sural y otros grupos según déficit, sin forzar reparación o sitio donante.
>     - Series × tiempo: 2 × 20–30 s
>
> **🚫 TODAVÍA NO**
>
> No carrera, salto, flexión profunda cargada ni pivote. No puente o resistencia de isquios si se indicó evitar hasta completar 12 semanas (no regla universal). No extensión con lastre si orden la difiere hasta semana 13.

- **Criterios para avanzar:** ROM y marcha en progreso, carga autorizada, control unilateral cuando permitido, fuerza y síntomas estables. Confirmar nuevas restricciones antes de pasar a fase siguiente.


### SEM 13–16 — Fuerza progresiva y restauración

**Apoyo / muletas:** Avanzar carga y ROM solo según liberación específica. Vertical seleccionada: progresar desde 60° hacia 90° si permitido; no extrapolar a raíz/radial.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Rodilla**
>
> - **Extensión de rodilla sentada** — Iniciar resistencia baja solo si autorizada; arco según injerto/fijación, sin carga terminal alta temprana ni dolor anterior.
>     - Series × repeticiones: 3 × 8–12
> - **Sentadilla parcial / a silla alta** — Seleccionar una variante, comenzar en rango autorizado; vertical seleccionada hasta 60° inicialmente, progresar según orden.
>     - Series × repeticiones: 3 × 8–12
> - **Prensa bilateral** — Recorrido protegido según límite de flexión cargada.
>     - Series × repeticiones: 3 × 8–12
> - **Curl femoral** — Resistencia ligera progresiva solo si sitio donante y sutura autorizados.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Cadera y cadena posterior**
>
> - **Puente bilateral** — Solo tras autorización; pies apoyados, pelvis controlada, sin superar flexión permitida.
>     - Series × repeticiones: 3 × 8–12
> - **Bisagra de cadera** — Carga ligera, control de rodilla; evitar profundidad/compensación.
>     - Series × repeticiones: 2–3 × 8–12
> - **Cadera distal y diagonales** — Flexión, extensión, abducción, aducción y combinaciones permitidas sin torsión.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Pasos laterales y diagonales con liga** — Banda proximal o distal según control, sin cruzar pies.
>     - Dosis del bloque: 3 × 8–12 pasos
>
> **Distal y control**
>
> - **Gastrocnemio** — Talones con carga progresiva si autorizado.
>     - Series × repeticiones: 3 × 10–15
> - **Sóleo** — Carga progresiva sentado o de pie en arco autorizado.
>     - Series × repeticiones: 3 × 10–15
> - **Tibiales y peroneos** — Resistencia progresiva con control plantar.
>     - Series × repeticiones por dirección: 3 × 12–15
> - **Apoyo unilateral con alcances** — Alcances cortos sin pivote, soporte cercano.
>     - Series × tiempo: 3 × 20–30 s
> - **Bicicleta** — Resistencia ligera/moderada según tolerancia y autorización.
>     - Duración: 15–25 min
> - **Flexibilidad — menú** — Sural, isquios, flexores y cuádriceps según restricciones; no forzar flexión profunda.
>     - Series × tiempo: 2–3 × 20–30 s
>
> **🚫 TODAVÍA NO**
>
> No impacto, salto ni giro durante al menos los primeros 4 meses tras reparación; más tiempo según patrón. No superar límite de flexión cargada aunque el ROM pasivo sea mayor. No carrera por calendario.

- **Criterios para avanzar:** Extensión funcional, ROM activo autorizado, sin derrame reactivo, fuerza/control en progreso, autorización explícita para fase de actividad.


### MES 4–6 — Preparación de carrera condicionada

**Apoyo / muletas:** Solo tras liberación de impacto por cirujano, criterios de LCA y reparación; las reparaciones complejas/radiales/raíz pueden necesitar más tiempo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza**
>
> - **Fuerza de cuádriceps** — Extensión, prensa, sentadilla a silla; elegir por déficit y arco autorizado.
>     - Dosis del bloque: 3–4 × 8–12
>     - RPE: 5–7/10
> - **Step-up / step-down bajo** — Seleccionar según control y arco cargado permitido, usar apoyo.
>     - Series × repeticiones: 2–3 × 8
>     - Altura inicial orientativa: 5–10 cm
> - **Curl / bisagra** — Seleccionar opción compatible con reparación y donante.
>     - Series × repeticiones: 3 × 8–12
> - **Cadera distal** — Cuatro direcciones y diagonales con control de rodilla.
>     - Series × repeticiones por dirección: 3 × 10–12
> - **Gastrocnemio / sóleo — opciones** — Carga progresiva, no forzar flexión.
>     - Series × repeticiones: 3 × 10–15
>
> **Control y carrera**
>
> - **Equilibrio y alcances** — Apoyo autorizado, sin pivote, progresión de alcance.
>     - Series × tiempo: 3 × 20–30 s
> - **Caminata rápida o bicicleta** — Conservar acondicionamiento sin reacción; marcha simétrica.
>     - Duración: 20–30 min
> - **Trote-caminata condicionado** — Solo tras mínimo biológico aplicable, autorización y criterios de carrera. Ejemplo en llano recto: 4–6 ciclos, calentamiento y enfriamiento caminando; ajustar.
>     - Trote por ciclo: 30 s
>     - Caminata por ciclo: 2–4 min
>     - Frecuencia: 2 días no consecutivos/semana
> - **Impacto preparatorio** — Solo si autorizado por separado y supervisado; no probar saltos para comprobar la sutura. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No carrera si faltan criterios o autorización de menisco/LCA. No salto, giro, contacto ni flexión profunda cargada contra orden; respetar cualquier fecha mínima más protectora.

- **Criterios para avanzar:** Tolerancia a fuerza y, si autorizado, carrera recta sin reacción; revisión de reparación y criterios objetivos antes de salto/agilidad.


### MES 6–9 — Fuerza avanzada, potencia y agilidad

**Apoyo / muletas:** Revisar cicatrización, patrón y autorización específica de salto, cambios de dirección y carga profunda; no extrapolar desde LCA aislado.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza**
>
> - **Fuerza global** — Cuádriceps, prensa, sentadilla, curl y bisagra, según déficits y arco permitido.
>     - Dosis del bloque: 3–4 × 6–12
>     - RPE: 6–8/10
> - **Step-up y control excéntrico** — Seleccionar tarea y altura según control.
>     - Series × repeticiones: 3 × 8
> - **Cadera multiplanar y apoyo contralateral** — Cuatro direcciones, diagonales y estabilidad pélvica si autorizadas.
>     - Series × repeticiones por dirección: 3 × 10–12
> - **Fuerza distal** — Gastrocnemio/sóleo/tibiales/peroneos, seleccionar por déficit.
>     - Series × repeticiones: 3 × 10–15
>
> **Potencia y agilidad**
>
> - **Aterrizaje bilateral** — Solo tras autorización de salto; baja amplitud y control.
>     - Series × repeticiones: 2 × 5
> - **Salto bilateral progresivo** — Aumentar volumen antes de altura; evaluar reacción.
>     - Series × repeticiones: 2 × 5–8
> - **Desaceleración lineal** — Supervisada, progresar velocidad si tolerada.
>     - Series × repeticiones: 2 × 5
> - **Salto unilateral y cambio planificado** — Solo después de superar fases previas y criterios específicos; dosificación individualizada.
> - **Carrera recta** — Progresión según tolerancia y autorización.
>     - Duración: 15–30 min orientativos
>
> **🚫 TODAVÍA NO**
>
> No giros reactivos intensos ni contacto sin criterio y permiso; no retornar a deporte por cicatrización meniscal supuesta. No progresar ante bloqueo, derrame, fallo o dolor nuevo.

- **Criterios para avanzar:** Cumple protección de reparación, fuerza objetiva y control, tolerancia a carrera/impacto autorizado, preparación específica y coordinación médica.


### MES 9+ — Retorno deportivo individualizado

**Apoyo / muletas:** El plazo de LCA y menisco más protectores prevalece; deporte de pivote/contacto habitualmente 9–12 meses o más. En ruta individual aportada se prefiere 12 meses.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza y prevención**
>
> - **Fuerza global de mantenimiento** — Seleccionar cuádriceps, isquios, glúteos, cadera multiplanar y distal.
>     - Dosis del bloque: 3–4 × 6–12
>     - Frecuencia: 2–3 días/semana
> - **Aterrizajes y desaceleración** — Progresión autorizada, control bajo fatiga.
>     - Series × repeticiones: 2–3 × 5–8
>
> **Retorno específico**
>
> - **Agilidad planificada a reactiva** — Supervisión y progresión de velocidad, ángulos y decisión; dosificación individualizada.
> - **Entrenamiento y competición** — Exposición gradual, primero participación parcial sin contacto, después contacto autorizado; dosificación individualizada.
> - **Prevención neuromuscular** — Programa continuado según deporte y déficits; dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No volver por mes cumplido, LSI aislado o ausencia de dolor; no contacto sin autorización, ni entrenar con síntomas mecánicos/derrame recurrente.

- **Criterios para avanzar:** Criterios de retorno deportivo de LCA y reparación, valoración médico-deportiva, preparación psicológica, exposición progresiva y plan preventivo.

### Criterios para carrera, salto y retorno deportivo

**Carrera:** las ventanas son orientativas. En reparación meniscal prevalecen protección, tiempo biológico y autorización expresa; raíz/radial/compleja puede retrasar la carrera. Requerir autorización quirúrgica, extensión completa funcional, flexión cercana a la referencia válida (Aspetar propone 95%), derrame ausente o traza, marcha sin cojera ni dolor significativo, tolerancia a fuerza y control unilateral. La guía Aspetar propone simetría instrumental de fuerza de cuádriceps >80% y de impulso excéntrico en salto >80%, además de tolerancia a tareas preparatorias de impacto sin dolor. No probar saltos si el tejido todavía no está autorizado para impacto. Si faltan mediciones objetivas, derivar/coordinar evaluación; no certificar aptitud para correr a partir de la escala Sinergia ni de caminar 30 min solamente.

**Progresión de trote:** una opción inicial una vez autorizado: calentamiento caminando, alternar trote suave recto y caminata en llano; días no consecutivos, progresar duración total antes de velocidad y pendientes; volver al nivel tolerado si hay derrame, dolor, pérdida de extensión o cojera a 24 h. Las fases de carrera, salto, agilidad y contacto son hitos distintos. No usar carrera para demostrar cicatrización.

| Hito | Evaluación antes de progresar |
|---|---|
| Aterrizajes iniciales | Autorización de impacto, fuerza y control suficientes, ausencia de reacción articular; bilateral, baja amplitud, después unilateral. |
| Agilidad y desaceleración | Control de tronco/cadera/rodilla/pie, tolerancia a carrera y saltos, desaceleración lineal antes de cambios planificados; después estímulos reactivos supervisados. |
| Entrenamiento deportivo | ROM completo funcional, estabilidad clínica evaluada por equipo tratante, sin derrame reactivo; fuerza y saltos evaluados objetivamente, calidad de movimiento, tolerancia al volumen y confianza. IKDC/KOOS y ACL-RSI cuando disponibles. |
| Competencia y contacto | No antes de 9 meses como criterio prudente propuesto para deporte de pivote en adultos; con frecuencia 9–12 meses o más. Tiempo necesario, no suficiente. Evaluar fuerza absoluta además de simetría; 90% instrumental es referencia habitual de algunas baterías, no alta universal. Aspetar propone objetivos más exigentes (incluida simetría isocinética de 100% de cuádriceps e isquios en deportistas profesionales de pivote). Coordinar con cirujano y equipo deportivo. |

No equiparar una única prueba o un salto simétrico con alta. Una extremidad contralateral desentrenada puede inflar la simetría. No aplicar las pruebas de estabilidad provocativas, saltos ni fuerza máxima antes de autorización. La ausencia de síntomas no demuestra cicatrización de la sutura. La autorización debe considerar también exposición gradual a entrenamiento, fatiga, tareas específicas, preparación psicológica y riesgo de reinjuria.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor y edema | EVA en reposo y actividad, localización (anterior, medial, lateral, posterior o zona donante), respuesta inmediata/24 h. Derrame por prueba clínica si procede; perímetros en puntos reproducibles. |
| Herida y seguridad | Evolución, calor, secreción, signos de trombosis, estado distal; revisar órdenes y medicamentos relevantes. |
| ROM | Flexión y extensión activa/pasiva por separado, grados y posición; déficit de extensión, lag en SLR, límite quirúrgico. Comparar con basal/referencia válida. No forzar hiperextensión ni flexión más allá de restricciones. |
| Fuerza Sinergia 0–10 | Por músculo y lado (cuádriceps, isquios, glúteos, flexores/aductores/rotadores, gastrocnemio, sóleo, tibiales/peroneos); referencia clínica válida = 10, 5/10 ≈ estimación del 50% de dicha referencia. No es MRC/Daniels, dinamometría ni LSI. No asumir contralateral sano. Registrar no evaluado y motivo si la prueba está restringida. |
| Marcha y función | Ayudas, carga, extensión en apoyo, simetría, escalones, transferencias, sentadilla o step-down cuando autorizado. Registrar calidad y asistencia. |
| Evaluación deportiva | Fuerza objetiva validada si se dispone/deriva, pruebas de salto y aterrizaje autorizadas, agilidad, tolerancia a fatiga, cuestionarios y nivel previo. No certificar LSI con escala clínica. |

### Reglas de dosificación y ligas

Elegir típicamente 4–8 tareas según fase y déficit (no cuota obligatoria). Fuerza progresiva habitualmente 2–3 días/semana con recuperación; movilidad/activación pueden ser más frecuentes. RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva. Progresar una variable cada vez, no entrenar al fallo en fases protectoras; registrar respuesta inmediata y a 24 h. Cuando una tarjeta contiene opciones, elegir la opción indicada y no sumar dosis por defecto. Si no hay cifra apropiada, dosificación individualizada; no inventar.

| Colocación de liga | Aplicación |
|---|---|
| Proximal al muslo | Palanca corta, menor momento externo a igualdad de fuerza y geometría; utilizar cuando el control distal o la carga son limitados. |
| Distal al tobillo para cadera | Mayor brazo de palanca y posible demanda de estabilización de rodilla; introducir solo cuando carga, rango, control, tejido donante y restricciones lo permiten. No asumir que por mantener rodilla recta el injerto no recibe carga. |
| Anclaje fijo | Flexión de cadera con anclaje posterior, extensión anterior, abducción medial y aducción lateral; asegurar anclaje y evitar torsión, valgo o compensación lumbar. |
| Extensión de rodilla resistida | Diferenciar arco protegido inicial de carga terminal; ajustar arco, resistencia, injerto y dolor anterior. 0° = extensión completa; 90° = flexión. |
| Pie de apoyo | Autorizar carga y tarea unilateral; no confundir permiso de marcha asistida con permiso de equilibrio monopodal o desplazamiento resistido. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio ni de profilaxis médica. Revisar herida, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos, equipo y material de fijación.

| Modalidad | Decisión y seguridad |
|---|---|
| Crioterapia | Selectiva en fase inicial, 10–15 min orientativos, barrera y vigilancia cutánea; evitar hipersensibilidad al frío, isquemia o incapacidad de monitorizar. |
| NMES/EMS | Considerar temprano para activación de cuádriceps, contracción visible/tolerable, piel íntegra y autorización de contracción; evitar TVP sospechada y contraindicaciones del dispositivo. Ajustar al tejido donante. |
| TENS | Analgesia selectiva para facilitar función, piel íntegra y sensibilidad adecuada; no enmascarar alarmas; revisar dispositivos y contraindicaciones. |
| Láser/fotobiomodulación | No rutinario; objetivo definido y manual verificado, protección ocular; evitar sospecha de infección, zona tumoral y herida no autorizada. |
| TECAR/radiofrecuencia/diatermia | No aplicar sobre zona operada/material de fijación sin validación específica de equipo, material, modalidad, estado tisular e indicación. Evitar térmico en tejido agudo; modo atérmico no es garantía. No extrapolar compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | No rutinario para cicatrización del injerto/sutura; no sobre zona de fijación/tejido reciente sin verificación específica. Metal no equivale a contraindicación universal, pero no es permiso de uso. |
| Ondas de choque | No aplicar sobre reconstrucción/reparación reciente; solo indicación independiente y valoración especializada. |
| Presoterapia/compresión | No presoterapia rutinaria; evitar TVP sospechada, isquemia, insuficiencia cardiaca descompensada; respetar profilaxis prescrita. |
| Calor superficial | Evitar edema reactivo, calor local, sangrado, herida o alteración sensitiva/perfusional; selectivo en tejido estable. |
| BFR (restricción de flujo sanguíneo) | No incorporar como rutina ni indicar presión sin equipo, formación, cribado vascular/trombótico y autorización clínica. |

No modificar políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no ha sido comprobada. No masajear ni estirar pantorrilla con sospecha de TVP. No usar agentes para ocultar signos de complicación.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender intervención y documentar. Banderas rojas prevalecen independientemente del EVA.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope o deterioro respiratorio: llamar 911; no enviar conduciendo. (URGENCIA) |
| Compromiso neurovascular | Pie frío, pálido o azulado, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza/sensibilidad o dolor desproporcionado: urgencias inmediatas. (URGENCIA) |
| Lesión aguda grave | Caída/trauma con deformidad, dolor súbito intenso, incapacidad súbita de apoyo o extensión activa: no cargar, movilizar ni probar; urgencias inmediatas. (URGENCIA) |
| Infección sistémica grave | Sospecha de infección con deterioro general marcado, confusión, colapso o disnea: activar 911. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Infección/herida | Secreción nueva o persistente, pus, dehiscencia, enrojecimiento en expansión, dolor/calor progresivo, fiebre/escalofríos: contactar cirujano el mismo día; urgencias si no hay acceso. No esperar fiebre. |
| TVP | Hinchazón unilateral nueva, dolor o sensibilidad en pantorrilla/muslo, calor; puede no doler. Suspender ejercicio, masaje, estiramiento, calor y presoterapia; valoración urgente. No usar Homans para descartar. |
| Hemartrosis/sangrado | Derrame rápido, hematoma expansivo o sangrado, especialmente anticoagulación: suspender y derivar. Emergencia si inestabilidad o deterioro sistémico. |
| Bloqueo/inestabilidad nuevos | Bloqueo verdadero, fallo nuevo, chasquido con derrame o deterioro funcional después de giro/caída: suspender, proteger y valoración el mismo día; si cumple emergencia, activar ruta superior. |

**⚠️ ÁMBAR:** pérdida persistente de extensión, derrame recurrente, déficit creciente de activación, dolor de sitio donante o falta de progreso: reevaluar y coordinar pronto con el cirujano. No forzar extensión si hay bloqueo mecánico o dolor agudo inexplicado. No esperar al siguiente mes para comunicar deterioro.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor, localización, síntomas mecánicos, respuesta a 24 h, función percibida y nuevas órdenes médicas. |
| O | ROM A/P, lag, edema/derrame, herida si evaluada, fuerza Sinergia por grupo/lado, marcha, carga y pruebas autorizadas. |
| A | Fase orientativa y restricciones, déficits reales, control, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, arco, resistencia, posición de liga, series, reps, tiempo, RPE, asistencia y educación; diferenciar clínica/casa y respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de sesión confirmar órdenes, seguridad, respuesta previa y criterio para cada actividad. En alta documentar objetivos alcanzados y plan de mantenimiento; alta de vida diaria no equivale a autorización deportiva.

### Fuentes

- Aspetar clinical practice guideline on rehabilitation after ACL reconstruction (2023), https://bjsm.bmj.com/content/57/9/500 ; recomendaciones https://www.aspetar.com/en/professionals/aspetar-clinical-guidelines/recommendations-on-rehabilitation-after-aclr . Sustenta ejercicio temprano, combinación OKC/CKC, NMES y criterios propuestos para carrera/deporte; no valida todas las dosis de este catálogo.
- Formal EU-US Meniscus Rehabilitation 2024 Consensus Part I (2025), https://pmc.ncbi.nlm.nih.gov/articles/PMC12099113/ ; Part II, https://pmc.ncbi.nlm.nih.gov/articles/PMC12310080/ . Recomendaciones por patrón, carga y retorno; muchas de evidencia baja/moderada.
- Solie et al., Graft-specific considerations for quadriceps tendon autograft (2023), https://pmc.ncbi.nlm.nih.gov/articles/PMC10069402/ . Comentario clínico, no guía universal por injerto.
- Modified Lemaire LET using an inlay technique (2023), https://pmc.ncbi.nlm.nih.gov/articles/PMC10533872/ . Descripción técnica; rehabilitación depende de procedimientos concomitantes.
- Beischer et al. (2020), https://pubmed.ncbi.nlm.nih.gov/32005095/ . Asociación observacional de retorno antes de 9 meses y segunda lesión en deportistas jóvenes; no implica que 9 meses garanticen seguridad.
- Houghton et al. (2010), https://pmc.ncbi.nlm.nih.gov/articles/PMC3031347/ . Seguridad de agentes; no verifica compatibilidad de equipos de Sinergia.

**Nota interna:** revisión de literatura dirigida, no revisión sistemática completa. Dosificaciones, semáforo, rangos por fase y ventanas son propuestas para validación de Carlos y equipo quirúrgico. No autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener bibliografía en fuente maestra, oculta del lector según convención. 
- Guía individual de egreso aportada por un cirujano (noviembre 2026), 13 páginas, analizada sin identificadores en 00_Fisio_Referencia_Quirurgica_LCA_Menisco_LET_2026-12-09.md. No reproducir receta individual ni datos personales; la propuesta SLR dinámica corresponde al laboratorio.
## 🦵 RODILLA — menisco aislado (meniscectomía parcial y reparación/sutura)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos operados de **menisco aislado**: meniscectomía parcial (resección) o reparación/sutura. Las dosis (series, repeticiones, tempo, tiempos) son propuestas orientativas del laboratorio, no un paquete validado en ensayos; confírmelas y ajústelas a cada paciente. La orden del cirujano prevalece sobre estos tiempos. **Si hubo cirugía concomitante (ligamento cruzado, condral, osteotomía, reinserción raíz con reconstrucción), NO use este protocolo: use la ruta combinada correspondiente** (p. ej. LCA + MENISCO). El **menisco degenerativo no operado NO es una ruta de este protocolo**: su manejo inicial es **conservador, basado en ejercicio y educación** (consenso EU-US Parte II, sin extrapolar cifras), con **derivación** si hay bloqueo mecánico verdadero u otra bandera roja; no se abre aquí una ruta completa nueva para ese caso.

### Primero — qué se operó y qué ruta proteger

Registrar fecha y lado; menisco (medial/lateral) y zona (cuerno anterior/posterior, cuerpo, raíz); **tipo de rotura** y **tipo de cirugía** (meniscectomía parcial vs reparación/sutura); fijación/implantes si aplica; carga permitida, rodillera y límites de ROM indicados. **Si la carga o una restricción crítica se desconoce, contactar al cirujano antes de iniciar o progresar carga, flexión profunda o movimiento restringido.** No inferir permisos por la semana, por el dolor bajo ni por "cómo se ve". Las dos cirugías llevan rutas OPUESTAS.

| Ruta | Qué significa y qué proteger |
|---|---|
| **Meniscectomía parcial (quitaron un fragmento)** | No hay sutura que cicatrice → progresión RÁPIDA. Pisa según tolere desde el día 0. El freno NO es el tejido, es el **derrame y la respuesta de síntomas**: avanzar por control de edema, ROM y fuerza, no por calendario. |
| **Reparación / sutura (cosieron el menisco)** | Hay una costura que proteger → progresión LENTA y con candados. Carga, arco de movimiento y flexión profunda cargada los define el cirujano según el patrón de rotura. Avanzar por tiempo **y** criterios. |

**Precaución #1 (el error típico y más peligroso): confundir las dos rutas.** Tratar una reparación como meniscectomía puede romper la costura. Ante cualquier duda de qué cirugía se hizo, tratar como reparación (ruta conservadora) y confirmar con el cirujano antes de progresar.

**Patrón de rotura en la reparación (cambia carga, ROM y flexión cargada).** El consenso EU-US 2024 (grado C para restricciones por patrón) orienta que, tras reparación, las roturas **complejas, horizontales, radiales y de raíz** limiten carga y ROM aproximadamente 4–6 semanas, mientras que las **verticales longitudinales estables** suelen permitir carga completa con límite de ROM a ~6 semanas; las lesiones **rampa** se rigen por los procedimientos asociados. Estas cifras son del consenso y de su tabla quirúrgica (orientativas): **registrar la orden real del cirujano y contactarlo si falta**; no convertir una referencia en orden universal.

**Candado de flexión profunda cargada (aplica a TODA reparación).** Tras toda reparación meniscal, evitar sentadillas profundas, saltos con flexión profunda y rotaciones de rodilla **al menos cuatro meses** (consenso EU-US, recomendación grado D). Cumplir ese plazo **NO autoriza por sí solo el retorno**: patrón, estabilidad, cicatrización, carga y límites quirúrgicos, síntomas y criterios funcionales prevalecen. En raíz/radial/compleja/horizontal puede requerirse más protección. **El límite de flexión bajo carga es específico del procedimiento; no deducirlo de la flexión pasiva permitida.** (La rehabilitación completa suele durar ~4 meses en verticales y 6–9 meses orientativos en otros patrones: eso es la **duración global**, no un veto a todo ejercicio — el candado recae sobre la flexión profunda cargada, los saltos y las rotaciones, no sobre el entrenamiento permitido.)

Las celdas siguientes son **orientación del consenso y de su tabla quirúrgica (grado C), SEGÚN ORDEN DEL CIRUJANO** — no un cronograma universal. Registrar la orden real; si falta, contactar al cirujano antes de progresar.

| Patrón de rotura (reparación) | Orientación del consenso/tabla — confirmar y seguir la orden del cirujano |
|---|---|
| Vertical longitudinal estable | La más permisiva; la tabla puede autorizar carga completa; límite de ROM orientativo ~6 sem. |
| Rampa (meniscocapsular, cuerno posterior) | Según los procedimientos asociados; cautela con la flexión profunda cargada y con la tracción de isquiotibiales sobre el cuerno posterior en fase precoz. No iniciar flexión resistida si está restringida. |
| Radial (completa / oblicua) | Más estricta; tabla: no apoyo ~4–6 sem y ROM 0–90° ~4–6 sem; retrasar flexión profunda cargada. |
| Raíz | La más estricta; pierde la función de aro (hoop) → cargar en flexión profunda es de alto riesgo. Tabla: no apoyo ~6 sem; ROM 0–90° ~4 sem. |
| Compleja / horizontal | Texto general: limitar carga y ROM ~4–6 sem. En horizontal de atleta joven, la tabla orienta apoyo parcial o nulo ~4 sem y ROM 0–90° ~4 sem. Retrasar flexión profunda cargada. |

**El texto general del consenso y la tabla quirúrgica pueden diferir** (p. ej. límite de ROM ~6 sem en vertical por texto frente a "sin restricción de ROM" para vertical estable en la tabla; o 4–6 vs 6 sem). **No convertir esa diferencia en orden universal**: registrar la orden real del cirujano y contactarlo si falta.

**Progresión de la sentadilla CARGADA (consenso, grado D) — SOLO en vertical longitudinal estable y con autorización:** mini-sentadilla 0–30° en sem 4–8, hasta 45° en sem 8–12, 60–90° en sem 13–16. **No extrapolar a raíz/radial/compleja/horizontal:** esas no reciben un grado fijo ni inician sin orden específica. El **ROM pasivo (sin carga) puede progresar antes**; lo que protege la costura es el límite **BAJO CARGA**, que no se deduce de la flexión pasiva permitida.

### Cómo colocar la liga (regla práctica para todo el protocolo)

- **Liga por ARRIBA de la rodilla (supracondílea):** menor brazo de palanca, menos estrés sobre la articulación → opción segura al inicio y para activar glúteo y corregir el valgo ("rodilla que se mete"). Preferente en fases protegidas.
- **Liga en el TOBILLO:** mayor resistencia y mayor brazo de palanca, pero carga más la rodilla → se introduce después, cuando la articulación ya tolera.
- **Menisco + ligamento cruzado operados juntos:** NO corresponde a este protocolo (es ruta combinada). Solo como recordatorio: en ese caso la extensión de rodilla en cadena abierta lleva la resistencia proximal, evitando el tramo terminal con peso distal; la liga en el tobillo para mover la cadera con la rodilla recta no mueve la rodilla. En **menisco aislado** no aplica esa restricción de cizalla del injerto.

### Entrena desde el día 1 — lo que no carga la rodilla operada

Mantiene la forma física y acelera el regreso. Aplica a las DOS rutas desde la primera semana, respetando siempre las restricciones de carga de la pierna operada.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Core / tronco (sin cargar ni flexionar la rodilla operada)**
>
> - **Bicho muerto (dead bug)** — Supino, control lumbopélvico; mover extremidades sin arquear ni cargar la rodilla operada.
>     - Series × repeticiones: 2–3 × 8–10 por lado
> - **Perro-pájaro (bird-dog)** — Cuadrupedia con apoyo cómodo; evitar flexión cargada de la rodilla operada en reparación temprana.
>     - Series × repeticiones: 2–3 × 8–10 por lado
> - **Plancha frontal y lateral** — Sostén isométrico sin cargar la rodilla operada; regresión sobre antebrazos/rodilla sana.
>     - Series × tiempo: 2–3 × 20–40 s
> - **Anti-rotación con liga (Pallof press)** — De pie o sentado, sin pivotar sobre el pie operado.
>     - Series × repeticiones: 2–3 × 8–10 por lado
> - **Puente isométrico y vacío abdominal** — Activación sin exigir flexión resistida de la rodilla operada.
>     - Series × repeticiones: 2–3 × 8–10
>
> **Tren superior (sentado o acostado al inicio, sin pararse sobre la rodilla operada)**
>
> - **Menú de empuje/tracción** — Press de pecho, remo, jalón al pecho, press de hombro, bíceps, tríceps, fondos en banca. Dosificación individualizada por nivel.
>
> **Pierna sana (efecto cruzado)**
>
> - **Entrenamiento normal** — Sentadilla, prensa, zancada en la pierna no operada; fortalecer la sana también beneficia a la operada. Dosificación individualizada por nivel.
>
> **Cardiovascular sin impacto**
>
> - **Ergómetro de brazos** — Sin apoyo de la pierna operada fuera de lo autorizado.
>     - Duración: 10–20 min
> - **Bicicleta o remo** — Solo cuando el arco de rodilla autorizado lo permita, sin resistencia si aún protegido.
>     - Duración: 10–15 min
>
> **🚫 TODAVÍA NO**
>
> En reparación temprana, evitar abdominales u ejercicios que obliguen a doblar y cargar la rodilla operada. No apoyar la pierna operada fuera de la carga autorizada. No usar el tren superior/core para justificar carga de la rodilla que el cirujano no permitió.

- **Criterios para avanzar:** Este bloque es transversal; no gobierna la progresión de la rodilla operada (eso lo definen las ventanas por ruta).

### Semáforo del dolor y respuesta a 24 h

Propuesta clínica para este protocolo, pendiente de aprobación del equipo. Es la **misma lógica de siempre, no un número universal**. **El dolor aislado NO mide la seguridad de la reparación.** En meniscectomía, el indicador rector es el **derrame/hinchazón del día siguiente**; en reparación, además, el **dolor en la interlínea/borde con hinchazón al avanzar flexión o carga** es señal de posible falla de la costura y prevalece sobre cualquier número. Los **síntomas mecánicos (bloqueo, traba que no estira)** y un **derrame nuevo** obligan a suspender y valorar, incluso con EVA baja. Los umbrales 0–3/>3–5/>5 son una **propuesta conservadora de postoperatorio**: un 4/10 no es permiso automático y un >5 aislado no es una emergencia médica — **la urgencia la marcan los hallazgos clínicos, no el número**. No usar el semáforo para "probar" una actividad prohibida.

| Nivel | Decisión |
|---|---|
| VERDE 0–3/10 | Molestia tolerable que no crece, con técnica y función conservadas; sin derrame adicional, sin bloqueo ni empeoramiento funcional a 24 h. Mantener o progresar una sola variable si cumple criterios. |
| AMARILLO >3–5/10 | Reducir dosis, rango, carga o velocidad; reevaluar si el dolor crece, la función empeora o hay reacción a 24 h (derrame, pérdida de extensión). No progresar mientras persista la reacción. |
| ROJO >5/10 | Suspender la actividad provocadora y valorar. Independientemente del EVA, un dolor súbito, bloqueo verdadero, derrame nuevo importante o dolor agudo en la interlínea al avanzar flexión/carga pueden exigir derivación; las banderas rojas prevalecen sobre cualquier número. |

### RUTA A — Meniscectomía parcial (rápido): línea de tiempo

Hitos orientativos; la progresión real es por criterios (consenso EU-US 2024: la rehabilitación tras meniscectomía debe ser por criterios/hitos, no por calendario). La orden del cirujano prevalece.

| Hito | ¿Cuándo, aprox.? |
|---|---|
| Pisa completo según tolere | Día 0 |
| Movimiento completo | Semana 1–2 |
| Empieza a correr (si cumple criterios) | Semana 2–4 |
| Vuelve al deporte (si cumple criterios) | Semana 4–12 |

### RUTA A · SEM 0–1 — Bajar el edema y caminar

**Apoyo / muletas:** Carga completa según tolere desde el día 0. Muletas solo hasta caminar sin cojear (unos días).

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Control de edema y movilidad**
>
> - **Crioterapia + compresión + elevación** — Para el derrame; barrera cutánea y vigilancia de piel.
>     - Duración: 10–15 min
>     - Frecuencia: varias veces al día según respuesta
> - **Bomba de tobillo** — Movilidad activa distal; complemento de circulación, no sustituye profilaxis prescrita.
>     - Repeticiones: 20–30
>     - Frecuencia: frecuente durante el día
> - **Movilidad libre de rodilla** — Flexión/extensión activa en rango cómodo, sin forzar a través del derrame.
>     - Series × repeticiones: 2–3 × 10
> - **Movilización patelar** — Deslizamientos suaves si hay rigidez, sin presión sobre incisión.
>
> **Activación de cuádriceps**
>
> - **Isométrico de cuádriceps (quad set)** — Contraer con la rodilla en extensión cómoda, 5 s, sin dolor agudo.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5 s
> - **Elevación de pierna recta (SLR)** — Activar cuádriceps antes de elevar; sin lag de extensión, sin lastre.
>     - Series × repeticiones: 2 × 8–12
>     - Sostén: 1–2 s
>
> **Cadera y glúteo**
>
> - **Glúteo — isométrico** — Contracción suave en supino, sin flexión resistida de rodilla.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
> - **Abducción de cadera sin resistencia** — Supino o lateral, sin torsión de rodilla.
>     - Series × repeticiones: 2 × 10
>
> **Cardiovascular sin impacto**
>
> - **Bicicleta fija sin resistencia** — Asiento alto, balanceos o vuelta completa dentro del arco cómodo.
>     - Duración: 5–10 min
>
> **🚫 TODAVÍA NO**
>
> No forzar a través de la hinchazón ni del dolor marcado. No correr, saltar ni pliometría. No giros bruscos ni cuclillas profundas con dolor.

- **Criterios para avanzar:** Marcha sin cojera, derrame en descenso, activación de cuádriceps presente, SLR sin lag.

### RUTA A · SEM 1–2 — Movimiento completo y fuerza base

**Apoyo / muletas:** Marcha normal sin muletas.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Cadena cerrada (rodilla)**
>
> - **Sentadilla parcial** — Arco cómodo con control, liga supracondílea para alinear y evitar valgo.
>     - Series × repeticiones: 2–3 × 10–12
>     - Rango orientativo: 0–60°
> - **Prensa en arco cómodo** — Carga ligera, pelvis estable, sin colapso de rodilla.
>     - Series × repeticiones: 2–3 × 10–12
>     - Rango orientativo: 0–60°
>
> **Cadera y glúteo**
>
> - **Abducción de lado** — Lateral o de pie, pelvis estable, liga supracondílea.
>     - Series × repeticiones: 2 × 10–12
> - **Puente de glúteo bilateral** — Liga supracondílea; evitar calambre posterior.
>     - Series × repeticiones: 2 × 10
>
> **Tríceps sural**
>
> - **Elevación de talón bipodal** — Gastrocnemio con rodilla recta y sóleo con rodilla doblada; apoyo de manos.
>     - Series × repeticiones: 2 × 12–15
>
> **Equilibrio y cardiovascular**
>
> - **Propiocepción en dos pies** — Piso estable progresando a cojín; sin pivote.
>     - Series × tiempo: 2–3 × 20–30 s
> - **Bicicleta con resistencia / elíptica** — Resistencia ligera a moderada sin reacción articular.
>     - Duración: 10–15 min
>
> **🚫 TODAVÍA NO**
>
> No carrera, saltos ni pliometría. No giros ni cambios de dirección con carga si persiste hinchazón.

- **Criterios para avanzar:** ROM completo o casi completo, derrame mínimo o ausente, buena respuesta a 24 h, control en sentadilla parcial.

### RUTA A · SEM 2–4 — Reintroducir impacto

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza (cadena cerrada)**
>
> - **Sentadilla a 90°** — Control de pelvis y rodilla; progresar carga sin reacción.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 5–7/10
> - **Step-ups** — Altura según control, sin impulso ni caída pélvica.
>     - Series × repeticiones: 2–3 × 8–10
>     - Altura orientativa: 10–20 cm
> - **Prensa** — Progresar rango y carga con control.
>     - Series × repeticiones: 3 × 8–12
> - **Cadera — progresión de liga** — Pasar la liga de supracondílea a tobillo si tolera (abducción/extensión/aducción).
>     - Series × repeticiones por dirección: 2–3 × 10–12
>
> **Equilibrio y carrera**
>
> - **Propiocepción en una pierna** — Alcances cortos, suelo firme → inestable; sin pivote.
>     - Series × tiempo: 2–3 × 20–30 s
> - **Carrera suave (trote-caminata)** — Solo si no hay derrame y la fuerza acompaña; iniciar por criterios, no por fecha. Ejemplo orientativo: alternar trote suave recto y caminata en llano, días no consecutivos; progresar duración antes que velocidad.
>     - Trote por ciclo: 30 s
>     - Caminata por ciclo: 1–2 min
>     - Frecuencia: 2 días no consecutivos/semana
>
> **🚫 TODAVÍA NO**
>
> No pivotes, cambios de dirección bruscos ni contacto hasta cumplir criterios. No saltos máximos sin haber hecho pliometría progresiva. No correr si hay derrame o dolor que no cede.

- **Criterios para avanzar:** ROM completo, sin derrame, fuerza y control unilateral tolerados, tolerancia a carrera sin reacción a 24 h; iniciar pliometría solo tras control monopodal.

### RUTA A · SEM 4–12 — Retorno al deporte

**Apoyo / muletas:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Pliometría y agilidad**
>
> - **Pliometría progresiva** — De menos a más (bilateral → unilateral); aterrizaje suave, progresar volumen antes que altura.
>     - Series × repeticiones: 2–3 × 5–8
> - **Agilidad y cambios de dirección** — Ángulos pequeños y velocidad submáxima → progresar según calidad.
>     - Series × repeticiones: 2–3 × 4–6
> - **Gesto específico del deporte** — Progresión de velocidad, complejidad y fatiga. Dosificación individualizada.
>
> **Fuerza de mantenimiento**
>
> - **Fuerza de pierna** — Sentadilla/prensa/step-ups, cadena posterior y distal según déficit; carga progresiva.
>     - Series × repeticiones: 3–4 × 6–12
>     - Frecuencia: 2–3 días/semana
>
> **🚫 TODAVÍA NO**
>
> No competir antes de que la fuerza y los saltos estén parejos entre las dos piernas (objetivo ≥90%) y sin dolor en el borde. No subir volumen y altura/velocidad a la vez. No entrenar sobre derrame reactivo.

- **Criterios para avanzar:** Simetría de fuerza y salto (objetivo ≥90%, con medición objetiva o derivación), sin derrame reactivo, tolerancia al volumen del deporte y confianza.

### RUTA B — Reparación meniscal (lento, con candados): línea de tiempo

Clave: hay que proteger la costura. **El apoyo y el arco de movimiento los define el cirujano según el patrón de rotura** (vertical estable = más permisiva; raíz, radial, compleja = más estrictas). El consenso EU-US 2024 orienta progresión por tiempo **y** criterios en reparación. La orden del cirujano prevalece.

| Hito | ¿Cuándo, aprox.? |
|---|---|
| Pisa (según el cirujano; a veces sin cargar al inicio) | Sem 0–3 |
| Deja las muletas (destete) | ~Sem 4 |
| 120° de flexión (ROM pasivo/sin carga, orientativo, SOLO si el cirujano lo autoriza) | ~Sem 6 |
| Movimiento completo (ROM sin carga, si autorizado) | ~Sem 12 |
| Vuelve al deporte (si cumple criterios) | 6–9 meses |

**Nota clave:** estos hitos de ROM son **sin carga**; no son autorizaciones automáticas (en radial/raíz/compleja/horizontal el cirujano puede limitar más). Separar siempre el **ROM sin carga** (lo de arriba) del **ROM bajo carga** (sentadilla/prensa/escaleras), que es el que protege la costura y queda bajo el candado de **≥4 meses tras TODA reparación** (ver "Primero").

### RUTA B · SEM 0–2 — Proteger la costura y lograr la extensión

**Apoyo / muletas:** Según el cirujano: con frecuencia sin apoyar o solo tocar el piso las primeras 2–3 semanas. **Rodillera solo si el cirujano la prescribe** (con frecuencia trabada en extensión 0°). El **arco permitido lo define el cirujano por patrón** (en la tabla, vertical estable sin restricción de ROM; radial/raíz/compleja/horizontal con frecuencia 0–90° unas 4–6 sem). En la semana 2 muchos cirujanos siguen sin carga completa. **Si no se conoce la carga permitida, no iniciar entrenamiento en carga; coordinar solo las transferencias indispensables con el equipo responsable.**

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Control y movilidad protegida**
>
> - **Crioterapia + compresión** — Para el derrame; barrera cutánea y vigilancia de piel.
>     - Duración: 10–15 min
> - **Bomba de tobillo** — Movilidad distal; no sustituye profilaxis.
>     - Repeticiones: 20–30
> - **Movilización patelar** — Deslizamientos con los dedos, sin presión sobre incisión.
> - **Movilidad asistida dentro de 0–90°** — Deslizamiento de talón con ayuda; no rebasar el arco permitido ni girar.
>     - Series × repeticiones: 2 × 10
>
> **Activación de cuádriceps**
>
> - **Isométrico de cuádriceps (quad set)** — Pierna estirada, sin dolor agudo; prioridad para extensión completa.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5 s
> - **Isométricos a varios ángulos dentro del arco** — A 0°, 30° y 60°, dentro del arco permitido, sin cargar en flexión.
>     - Series × repeticiones por ángulo: 2 × 8–10
>     - Sostén: 5 s
> - **Elevación de pierna recta (SLR)** — Solo si ya logra extensión completa y sin lag; sin lastre.
>     - Series × repeticiones: 2 × 8–10
> - **Electroestimulación del cuádriceps (NMES)** — Junto con el isométrico, si contracción visible/tolerable, piel íntegra y autorización (introducir hacia la semana 2).
>
> **Glúteo**
>
> - **Glúteo — isométrico** — Contracción suave en supino, sin flexión resistida de rodilla.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Cardiovascular**
>
> - **Bicicleta fija sin resistencia, asiento alto** — Solo si alcanza el arco permitido sin cargar en flexión (hacia la semana 2).
>     - Duración: 5–10 min
>
> **🚫 TODAVÍA NO**
>
> No apoyar si el cirujano lo prohibió; no caminar sin muletas antes de tiempo. No doblar más de 90° ni ponerse en cuclillas. No sentadilla, prensa ni estocadas. No girar sobre el pie fijo. No extensión de rodilla con peso en el tobillo (pierna colgando). No cargar la rodilla en flexión. No bici con resistencia ni asiento bajo. No bajar escaleras alternando (carga la rodilla en flexión).

- **Criterios para avanzar:** Extensión completa (0°), herida estable, activación de cuádriceps presente y autorización del cirujano para iniciar carga parcial.

### RUTA B · SEM 3–4 — Empieza la carga con muletas y destete

**Apoyo / muletas:** Empezar carga parcial con muletas (según el cirujano) y destetar poco a poco. Hacia la semana 4, sin muletas si camina sin cojear.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Rodilla en arco protegido**
>
> - **Extensión de rodilla en arco protegido (90–45°)** — Sin peso o con resistencia proximal. Si hay cruzado asociado (otro protocolo), evitar el tramo 45–0° con peso en el tobillo; en menisco aislado la limitación es el arco protegido y la carga en flexión, no la cizalla del injerto.
>     - Series × repeticiones: 2–3 × 10–12
>     - Rango: 90–45°
> - **Flexión de rodilla activa (curl)** — Dentro del arco permitido. En reparación de **cuerno posterior/raíz/rampa NO iniciar flexión resistida si el cirujano la restringió** (la tracción del isquiotibial estresa el cuerno posterior); confirmar con el cirujano y, si se autoriza, resistencia ligera y progresión cautelosa.
>     - Series × repeticiones: 2 × 10
>
> **Cadera — glúteo medio**
>
> - **Abducción de lado, "monster walks" y clamshells** — Liga supracondílea; pelvis estable, sin pivotar.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Cadera — glúteo mayor**
>
> - **Puente bipodal** — Liga supracondílea si aporta; sin cargar en flexión profunda.
>     - Series × repeticiones: 2–3 × 10
> - **Patada de glúteo en cuadrupedia (kickback)** — Con liga; control lumbopélvico.
>     - Series × repeticiones: 2 × 10–12
>
> **Cadera — aductores**
>
> - **Aducción isométrica (pelota entre rodillas)** — Suave; sin dolor en la interlínea.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Tríceps sural y peroneos**
>
> - **Elevación de talón bipodal** — Gastrocnemio rodilla recta, sóleo rodilla doblada; apoyo de manos.
>     - Series × repeticiones: 2 × 12–15
> - **Peroneos** — Eversión de tobillo con liga y caminata sobre bordes externos del pie.
>     - Series × repeticiones: 2 × 12
>
> **Equilibrio**
>
> - **Propiocepción en dos pies** — Piso estable → cojín; sin pivote.
>     - Series × tiempo: 2–3 × 20–30 s
>
> **🚫 TODAVÍA NO**
>
> No sentadilla ni cuclilla profunda. No prensa más allá de 90°. No peso muerto convencional ni estocadas profundas. No correr, saltar ni pliometría. No giros, pivoteos ni cambios de dirección.

- **Criterios para avanzar:** Destete de muletas con marcha sin cojera, derrame controlado, tolerancia al arco protegido sin dolor en la interlínea.

### RUTA B · SEM 5 — Primera carga en flexión controlada

**Apoyo / muletas:** Sin muletas, marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza en flexión CARGADA controlada (solo si el cirujano autorizó carga y arco bajo carga)**
>
> _El arco BAJO carga lo define la orden del cirujano por patrón; no deducirlo del ROM pasivo. Consenso (solo vertical longitudinal estable): sentadilla cargada 0–30° en sem 4–8. En raíz/radial/compleja/horizontal no asignar grado fijo ni iniciar sin orden específica._
>
> - **Sentadilla isométrica contra la pared, en arco somero autorizado** — Aguantar en una profundidad somera y autorizada (orientativo ~30° en vertical longitudinal), con liga supracondílea para evitar el valgo. Dosificación de arco individualizada según orden.
>     - Series × tiempo: 2–3 × 20–45 s
> - **Prensa en arco parcial** — Carga ligera, control de rodilla, en arco somero autorizado (consenso vertical 0–30° en sem 4–8; ampliar solo por autorización). Dosificación de arco individualizada según orden.
>     - Series × repeticiones: 2–3 × 8–12
>
> **Cadera de pie**
>
> - **Cadera con liga o polea (abducción, extensión, aducción)** — Liga supracondílea → tobillo si tolera; anclaje seguro, sin torsión.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Puente de glúteo progresando a una pierna** — Si controla y tolera; sin hiperextensión.
>     - Series × repeticiones: 2 × 8–10
>
> **Distal y equilibrio**
>
> - **Peroneos y tríceps sural subiendo resistencia** — Control de pie y rodilla.
>     - Series × repeticiones: 2–3 × 12–15
> - **Propiocepción en una pierna (iniciando)** — Apoyo cercano, suelo firme; sin pivote.
>     - Series × tiempo: 2–3 × 15–20 s
>
> **🚫 TODAVÍA NO**
>
> No romper el paralelo (sentadilla >90°) con carga ni hack squat profundo. No estocada caminando profunda. No trote, saltos ni pliometría. No pivotes ni cambios de dirección.

- **Criterios para avanzar:** Marcha normal, tolerancia a la sentadilla isométrica y la prensa parcial autorizadas sin dolor en la interlínea ni derrame, y progreso del **ROM pasivo** hacia ~120° (orientativo, solo si el cirujano lo autoriza).

### RUTA B · SEM 6 — ROM y fuerza en arco autorizado

**Apoyo / muletas:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza (cadena cerrada, bajo carga — solo arco autorizado)**
>
> _El ROM pasivo puede ir más allá; el límite BAJO carga lo marca la orden del cirujano por patrón, no se deduce de la flexión pasiva._
>
> - **Sentadilla parcial** — Solo si carga y arco bajo carga están autorizados; para vertical longitudinal, dentro de 0–30° en sem 4–8 según consenso y orden; para raíz/radial/compleja/horizontal, **no asignar grado fijo ni iniciar sin autorización específica**. Liga supracondílea para proteger y alinear; no romper el paralelo bajo carga. Rango bajo carga individualizado según orden (orientativo vertical: 0–30°).
>     - Series × repeticiones: 2–3 × 8–12
> - **Step-ups (banco bajo) y zancadas controladas** — Solo con carga/arco autorizados; altura y profundidad someras, control de pelvis y rodilla, sin impulso ni flexión profunda cargada.
>     - Series × repeticiones: 2–3 × 8–10
>
> **Cadena posterior y glúteo**
>
> - **Peso muerto rumano ligero** — Bisagra de cadera, columna y rodilla controladas; carga ligera.
>     - Series × repeticiones: 3 × 8–12
> - **Hip thrust ligero** — Recorrido controlado sin hiperextensión.
>     - Series × repeticiones: 2–3 × 10
> - **Cadera completa en polea (abducción, aducción, extensión) y "monster walks"** — Multiplanar, sin pivotar.
>     - Series × repeticiones por dirección: 2–3 × 10–12
>
> **Distal y cardiovascular**
>
> - **Elevación de talón progresando a una pierna** — Rodilla recta (gastrocnemio) y doblada (sóleo).
>     - Series × repeticiones: 3 × 10–15
> - **Bicicleta con resistencia, elíptica** — Resistencia progresiva sin reacción.
>     - Duración: 10–20 min
>
> **🚫 TODAVÍA NO**
>
> Tras TODA reparación meniscal: no sentadillas profundas, no saltos con flexión profunda y no rotaciones de rodilla **al menos 4 meses** (grado D); en raíz/radial/compleja/horizontal puede requerirse más. No romper el paralelo bajo carga ni prensa a fondo sin autorización. No deducir el límite bajo carga de la flexión pasiva permitida. No correr ni pivotear.

- **Criterios para avanzar:** ROM **pasivo** en progresión (~120° orientativo, SOLO si está autorizado), tolerancia a la sentadilla parcial autorizada sin dolor en la interlínea ni derrame, y fuerza en progreso. **No exigir 120° de ROM ni sentadilla a 90° si el cirujano no los ha autorizado.**

### RUTA B · SEM 7–12 — Fuerza y movimiento completo

**Apoyo / muletas:** Normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza progresiva**
>
> - **Cadena cerrada en arco creciente** — Sentadilla, prensa y zancadas controladas; **progresar arco y carga por separado**. El **ROM pasivo** puede completarse (~sem 12 si autorizado), pero la **flexión profunda CARGADA sigue restringida ≥4 meses tras TODA reparación**; ampliar el arco bajo carga solo por autorización y patrón.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 5–7/10
> - **Cadena posterior** — Peso muerto rumano y curl de isquios, progresión según tolerancia y patrón de rotura.
>     - Series × repeticiones: 3 × 8–12
>
> **Equilibrio y cardiovascular**
>
> - **Propiocepción avanzada** — Una pierna en superficie inestable, alcances; sin pivote.
>     - Series × tiempo: 3 × 20–30 s
> - **Bicicleta / elíptica** — Resistencia progresiva.
>     - Duración: 15–25 min
> - **Trote suave (hacia el final)** — Solo si la fuerza y el control lo permiten y sin derrame; iniciar por criterios, no por fecha.
>     - Frecuencia: 2 días no consecutivos/semana
>
> **🚫 TODAVÍA NO**
>
> Tras TODA reparación: no sentadillas profundas, no saltos con flexión profunda y no rotaciones de rodilla **al menos 4 meses** (grado D); en raíz/radial/compleja/horizontal puede requerirse más. No correr en terreno irregular. No saltos de alta intensidad. No pivotes ni cambios de dirección bruscos.

- **Criterios para avanzar:** Movimiento completo (**ROM sin carga**, ~sem 12 si autorizado), sin derrame reactivo, fuerza y control unilateral en mejora; valorar preparación para carrera por criterios. La **flexión profunda CARGADA** sigue bajo el candado de ≥4 meses, aparte del ROM pasivo.

### RUTA B · MES 3–6+ — Retorno a carrera y deporte

**Apoyo / muletas:** Normal; progresión por criterios y autorización, no por calendario.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Progresión de retorno**
>
> - **Carrera progresiva** — Alternar o continuar según nivel tolerado; progresar duración antes que velocidad.
>     - Duración: 15–25 min orientativos
> - **Pliometría → agilidad → gesto del deporte** — Secuencia por hitos: bilateral antes que unilateral; aterrizajes y desaceleración antes que cambios de dirección reactivos. Dosificación individualizada.
>
> **Fuerza de mantenimiento y prevención**
>
> - **Fuerza global** — Cuádriceps, isquios, glúteos, cadera multiplanar y distal según déficit.
>     - Series × repeticiones: 3–4 × 6–12
>     - Frecuencia: 2–3 días/semana
>
> **🚫 TODAVÍA NO**
>
> No deporte de contacto o pivote antes de cumplir criterios (fuerza y saltos: **la referencia práctica ~90% NO es un alta universal**; para impacto/pivote medir con método objetivo válido o derivar; sin dolor en el borde). No sentadillas profundas, saltos con flexión profunda ni rotaciones de rodilla antes de **4 meses tras TODA reparación** (grado D); en raíz/radial/compleja/horizontal puede requerirse más. No volver a competir sin el visto bueno del cirujano, aunque hayan pasado los meses.

- **Criterios para avanzar:** Simetría de fuerza y salto como **referencia práctica habitual (~90%, no un alta universal)**, medida con método objetivo válido o por derivación (la escala Sinergia no mide simetría; para impacto/pivote, medición objetiva o derivar); sin derrame reactivo ni dolor en la interlínea, tolerancia al gesto del deporte, preparación psicológica, **candado de flexión profunda cargada cumplido (≥4 meses)** y autorización del cirujano.

### Criterios para carrera, salto y retorno deportivo

Las ventanas son orientativas; el tiempo es necesario, no suficiente. El consenso EU-US 2024 propone el retorno al deporte en ~4–12 semanas tras meniscectomía parcial y ~6–9 meses tras reparación (recomendaciones de evidencia baja/moderada, no específicas para roturas traumáticas), evaluando función subjetiva y objetiva de la rodilla, factores físicos y factores psicológicos; no se recomienda el retorno si no se cumplen los hitos clínicos.

**Carrera:** requerir (según ruta y orden del cirujano) ROM funcional completo o casi completo, derrame ausente o traza, marcha sin cojera ni dolor significativo, control de cuádriceps y tolerancia a sentadilla/step-down monopodal, y buena respuesta a 24 h. En reparación, además, respetar el **candado de flexión profunda cargada (≥4 meses tras TODA reparación, más en raíz/radial/compleja/horizontal)** y la autorización del cirujano; la carrera recta no es flexión profunda cargada, pero no se autoriza por calendario. Progresión de trote: calentamiento caminando, alternar trote suave recto y caminata en llano, días no consecutivos; volver al nivel tolerado si aparece derrame, dolor en la interlínea o cojera a 24 h. No usar la carrera para demostrar cicatrización ni certificar aptitud a partir de caminar 30 min.

| Hito | Evaluación antes de progresar |
|---|---|
| Inicio de carrera | ROM funcional, sin derrame, control de cuádriceps, tolerancia a tareas preparatorias (marcha rápida, sentadilla monopodal controlada) sin reacción a 24 h. En reparación, dentro de la ventana y autorización del cirujano. |
| Pliometría y agilidad | Fuerza y control suficientes, sin derrame reactivo; bilateral de baja amplitud antes que unilateral; desaceleración lineal antes de cambios de dirección planificados; después estímulos reactivos supervisados. |
| Retorno al deporte / competencia | Simetría de fuerza y salto habitualmente ~90% como referencia práctica (**no alta universal**), medida con método objetivo válido o por derivación; para impacto/pivote la medición objetiva o la derivación son necesarias (hop/simetría por sí solos no bastan; una pierna sana desentrenada puede inflar la simetría). Sin dolor en la interlínea ni derrame; tolerancia al volumen, preparación psicológica y autorización del cirujano. En reparación, no antes de ~6 meses como criterio prudente y con el **candado de flexión profunda cargada ya cumplido (≥4 meses)** y autorizado. |

No equiparar una única prueba o un salto simétrico con el alta. Una extremidad contralateral desentrenada puede inflar la simetría; por eso la escala Sinergia 0–10 no sustituye una medición objetiva de simetría. Si faltan pruebas objetivas, derivar/coordinar evaluación. La autorización considera también exposición gradual al entrenamiento, fatiga, tareas específicas, confianza y riesgo de reinjuria.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor y edema | EVA en reposo y actividad; localización (interlínea medial/lateral, anterior, posterior); respuesta inmediata y a 24 h. Derrame por prueba clínica (barrido/peloteo) si procede; perímetros en puntos reproducibles. El derrame del día siguiente es el indicador rector en meniscectomía. |
| Herida y seguridad | Evolución de la herida, calor, secreción; signos de trombosis; estado distal; revisar órdenes y medicamentos relevantes. |
| Síntomas mecánicos | Bloqueo verdadero, traba que no termina de estirar, chasquido con derrame o fallo: no es un número de EVA; obliga a valoración. |
| ROM (separar sin carga y bajo carga) | Flexión y extensión activa/pasiva por separado (ROM **sin carga**), grados y posición; límite quirúrgico y de la rodillera. **Registrar aparte la tolerancia a la flexión BAJO CARGA** (sentadilla/prensa): es la que gobierna el candado de la reparación y **NO se deduce del ROM pasivo**. En reparación no rebasar el arco permitido ni forzar flexión más allá de las restricciones. Comparar con basal/referencia válida. |
| Fuerza Sinergia 0–10 | Por músculo y lado: cuádriceps, isquiotibiales, glúteos (medio/mayor), aductores, gastrocnemio, sóleo, tibiales y peroneos. Referencia clínica válida = 10; 5/10 ≈ estimación del 50% de esa referencia. No es MRC/Daniels, no es dinamometría ni LSI; no asumir contralateral sano. Registrar "no evaluado" y motivo si la prueba está restringida. Un 9/10 clínico NO autoriza deporte. Para carrera/impacto o retorno de pivote/contacto, **medir la fuerza con un método objetivo válido o derivar** (hop/simetría no sustituyen la fuerza; una debilidad bilateral puede dar un falso 100%); **no exigir dinamómetro como rutina de consulta** ni para el alta de vida diaria de bajo riesgo. |
| Marcha y función | Ayudas, carga, cojera, simetría, escalones, sentarse/levantarse, sentadilla o step-down cuando autorizado. Registrar calidad y asistencia. |
| Pruebas especiales (seguimiento, no diagnóstico) | Ningún test aislado confirma o descarta; combinar historia + interlínea + provocación, y solo cuando sea pertinente y no provoque la reparación. Dolor en interlínea (sens ~63% / esp ~77%, buen cribado), McMurray (~70% / ~71%), Thessaly (muy variable según la fuente), Apley (~60% / ~70%, el menos sensible) — _cifras del original Sinergia; el meta-análisis de referencia no se abrió en este entorno (tómense como orientativas)_. No aplicar provocación meniscal sobre una reparación reciente. |
| Evaluación deportiva | Fuerza objetiva validada si se dispone o se deriva; pruebas de salto y aterrizaje autorizadas; agilidad; tolerancia a la fatiga; cuestionarios y nivel previo. No certificar simetría con la escala clínica. |

### Reglas de dosificación y ligas

Elegir típicamente 4–8 tareas según fase y déficit (no es cuota obligatoria). Fuerza progresiva habitualmente 2–3 días/semana con recuperación; movilidad/activación pueden ser más frecuentes. RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva. Progresar una sola variable por vez; no entrenar al fallo en fases protegidas; registrar respuesta inmediata y a 24 h. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, dosificación individualizada; no inventar. Las dosis de este catálogo son propuestas orientativas, no un paquete validado.

| Colocación de liga | Aplicación |
|---|---|
| Proximal al muslo (supracondílea) | Palanca corta, menor momento sobre la rodilla; opción segura al inicio, para activar glúteo y corregir valgo. |
| Distal al tobillo para la cadera | Mayor brazo de palanca y más carga sobre la rodilla; introducir solo cuando carga, rango, control y restricciones lo permiten. |
| Anclaje fijo | Flexión de cadera con anclaje posterior, extensión anterior, abducción medial y aducción lateral; asegurar el anclaje y evitar torsión, valgo o compensación lumbar sobre la rodilla operada. |
| Flexión/curl de rodilla resistida | Respetar el arco permitido en reparación; en cuerno posterior/raíz/rampa, **no iniciar si el cirujano la restringió** (la tracción del isquiotibial estresa el cuerno posterior); si se autoriza, progresión cautelosa. |
| Pie de apoyo | Autorizar carga y tarea unilateral; no confundir permiso de marcha asistida con permiso de equilibrio monopodal o desplazamiento resistido. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio ni de la profilaxis médica. Revisar herida, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos y, si hubo implantes de fijación en la reparación, el material. Solo indicar un agente con un objetivo concreto.

| Modalidad | Decisión y seguridad |
|---|---|
| Crioterapia | Útil para el derrame en fase inicial, 10–15 min orientativos, barrera y vigilancia cutánea; evitar hipersensibilidad al frío, isquemia o incapacidad de monitorizar. |
| NMES/EMS | Considerar temprano para activación del cuádriceps (útil en reparación con cuádriceps inhibido), contracción visible/tolerable, piel íntegra y autorización; evitar TVP sospechada y contraindicaciones del dispositivo. |
| TENS | Analgesia selectiva para facilitar función, piel íntegra y sensibilidad adecuada; no enmascarar alarmas ni síntomas mecánicos; revisar dispositivos y contraindicaciones. |
| Láser / fotobiomodulación | No rutinario; objetivo definido y manual verificado, protección ocular; evitar sospecha de infección, zona tumoral y herida no autorizada. |
| TECAR / radiofrecuencia / diatermia | No aplicar sobre reparación reciente o material de fijación sin validación específica de equipo, material, modalidad, estado tisular e indicación. Evitar lo térmico en tejido agudo/reactivo; el modo atérmico no es garantía. No extrapolar compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | No rutinario para cicatrización de la sutura; no sobre reparación reciente o material de fijación sin verificación específica. El metal no equivale a contraindicación universal, pero tampoco es permiso de uso. |
| Ondas de choque | No aplicar sobre reparación/reconstrucción reciente; solo con indicación independiente y valoración especializada. |
| Presoterapia / compresión | Compresión local útil para el derrame; evitar presoterapia secuencial con TVP sospechada, isquemia o insuficiencia cardiaca descompensada; respetar la profilaxis prescrita. |
| Calor superficial | Evitar sobre edema reactivo, sangrado, herida o alteración sensitiva/perfusional; selectivo en tejido estable. |
| BFR (restricción de flujo sanguíneo) | No incorporar como rutina ni fijar presión sin equipo, formación, cribado vascular/trombótico y autorización clínica. |

No modificar las políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no ha sido comprobada. No masajear ni estirar la pantorrilla con sospecha de TVP. No usar agentes para ocultar signos de complicación (derrame, bloqueo, infección).

### 🚩 Banderas rojas y actuación

En todas las fases; suspender la intervención y documentar. Las banderas rojas prevalecen sobre cualquier EVA o semáforo.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope o deterioro respiratorio: llamar al 911; no enviar conduciendo. (URGENCIA) |
| Compromiso neurovascular | Pie frío, pálido o azulado, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza/sensibilidad o dolor desproporcionado: acudir a urgencias de inmediato. (URGENCIA) |
| Infección articular con deterioro sistémico | Rodilla caliente e hinchada con fiebre/escalofríos y mal estado general, confusión o colapso: activar 911. (URGENCIA) |
| Lesión aguda grave | Caída/trauma con deformidad, dolor súbito intenso o incapacidad súbita de apoyo o de extender: no cargar, movilizar ni probar; acudir a urgencias de inmediato. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Infección / herida | Rodilla caliente e hinchada, secreción nueva o persistente, pus, dehiscencia, enrojecimiento en expansión, dolor/calor progresivo, fiebre: contactar al cirujano el mismo día; urgencias si no hay acceso. No esperar a que la fiebre sea alta. |
| TVP | Hinchazón unilateral nueva, dolor o sensibilidad en pantorrilla/muslo, calor; **puede no doler**. **Suspender la sesión y derivar a evaluación médica urgente el MISMO día (idealmente inmediata), no esperar la siguiente cita**; no masaje, estiramiento, ejercicio provocador, calor ni presoterapia. **No usar Homans ni descartar por ausencia de dolor.** No equivale a inmovilizar una TVP ya confirmada/tratada: el tratamiento lo define el médico. |
| Menisco atrapado (asa de balde) | La rodilla se traba o bloquea y no termina de estirar: no forzar la extensión; proteger y valoración el mismo día; derivar si no cede. |
| Falla de la costura (reparación) | Dolor agudo en el borde/interlínea con hinchazón al avanzar la flexión o la carga: retroceder a la fase previa, suspender la progresión y avisar al cirujano el mismo día. |
| Hemartrosis / sangrado | Derrame rápido, hematoma expansivo o sangrado, sobre todo con anticoagulación: suspender y derivar; emergencia si inestabilidad o deterioro sistémico. |

**⚠️ ÁMBAR:** derrame recurrente, déficit creciente de activación del cuádriceps, dolor persistente en la interlínea, pérdida de extensión o falta de progreso: reevaluar y coordinar pronto con el cirujano. No forzar la flexión ni la carga si hay dolor agudo en la interlínea o bloqueo mecánico. No esperar al siguiente mes para comunicar un deterioro.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización (interlínea), síntomas mecánicos (bloqueo/traba/chasquido), respuesta a 24 h, función percibida y nuevas órdenes médicas. |
| O | ROM A/P y arco permitido, derrame/edema, herida si evaluada, fuerza Sinergia por grupo/lado, marcha, carga y pruebas autorizadas. |
| A | Ruta (meniscectomía o reparación) y patrón de rotura, fase orientativa y restricciones, déficits reales, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, arco, resistencia, posición de liga, series, reps, tiempo, RPE, asistencia y educación; diferenciar clínica/casa y la respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión confirmar ruta, órdenes, seguridad, respuesta previa y criterio para cada actividad. En el alta documentar objetivos alcanzados y plan de mantenimiento; el alta de vida diaria no equivale a autorización deportiva.

### Fuentes

**Fuentes verificadas en identidad por el laboratorio (identidad, no lectura de texto completo en este entorno):**

- Pujol et al. Formal EU-US Meniscus Rehabilitation 2024 Consensus — Part I (publicado 2025). https://pmc.ncbi.nlm.nih.gov/articles/PMC12310086/ . **Identidad verificada por el laboratorio** (preguntas 1–6, tablas 1–2). Sustenta: progresión por criterios/hitos tras meniscectomía; progresión por tiempo + criterios tras reparación; **grado D** para la protección de la flexión profunda cargada y la progresión de la sentadilla vertical (mini-sentadilla 0–30° sem 4–8, hasta 45° sem 8–12, 60–90° sem 13–16 **solo en vertical longitudinal**); **grado C** para las restricciones por patrón (límites de carga/ROM ~4–6 sem en complejas/horizontales/radiales/raíz; vertical longitudinal estable con carga completa y límite de ROM ~6 sem; rampa según procedimientos asociados). **No se abrió el texto completo en este entorno**: grados y cifras tomados del resumen/identidad verificada → no citar como leído del documento ni extrapolar las cifras de vertical a otros patrones.
- Formal EU-US Meniscus Rehabilitation 2024 Consensus — Part II (prevención, tratamiento no operatorio y retorno al deporte). https://pubmed.ncbi.nlm.nih.gov/40519541/ . **Identidad verificada por el laboratorio (solo resumen).** Orienta el manejo conservador inicial del menisco degenerativo no operado y el retorno al deporte por criterios (ventanas orientativas ~4–12 sem meniscectomía / ~6–9 meses reparación, evidencia baja/moderada). **No atribuir cifras específicas sin el texto completo.**
- NICE NG158 — Venous thromboembolic diseases (diagnóstico y manejo). https://www.nice.org.uk/guidance/ng158/chapter/recommendations . Sustenta la conducta ante sospecha de TVP/EP (derivación urgente, ecografía según probabilidad clínica). No implica inmovilizar una TVP ya confirmada/tratada.
- Hegedus EJ, et al. Physical examination tests for assessing a torn meniscus in the knee: a systematic review with meta-analysis (2007), https://pubmed.ncbi.nlm.nih.gov/17939613/ . Origen habitual de las cifras de sensibilidad/especificidad de McMurray/Apley/interlínea del original. **No abierto en este entorno**; las cifras se tomaron de la guía original Sinergia y son orientativas.

**Anexo interno de pendientes (NO usar como fundamento clínico; identidad NO verificada ni texto abierto en este entorno):**

- **Cifra DESCARTADA (solo trazabilidad, NO recomendación):** «~70° de flexión bajo carga durante ~16 semanas» aparecía en revisiones secundarias de reparación meniscal (p. ej. "Current Rehabilitation Principles Following Meniscus Repairs", 2025). **Retirada como regla clínica en Rev02** por indicación del laboratorio; se conserva solo como rastro de una cifra descartada, no como cita activa ni como recomendación. El candado vigente es **cualitativo** (≥4 meses, grado D).
- Fuentes consultadas por título/resumen pero **no verificadas en identidad ni abiertas** en este entorno (no usadas como fundamento): PMC12099113, PMC12310080, PMC12163282, JOSPT Open 2025.0162, PMC12283527, PMC12290329, PMC12616272 e informe completo ESSKA (cdn.ymaws). Reconciliar identidad antes de fijar cualquier cifra fina.
- Biomecánica de la rotura de raíz / hoop stress (pérdida de la tensión en aro → aumento de la presión de contacto tibiofemoral, comportamiento tipo meniscectomía total): sustenta **cualitativamente** proteger la flexión profunda cargada en raíz; cifras no verificadas en este entorno.

**Nota interna (Rev02):** revisión de literatura dirigida, NO revisión sistemática completa. **No se abrió el texto completo de las fuentes en este entorno**; la identidad de las fuentes primarias (EU-US Meniscus 2024 Consensus Part I = PMC12310086; Part II = PubMed 40519541; NICE NG158) la verificó el laboratorio, y los grados/recomendaciones se tomaron del resumen/identidad → no se afirma haberlas leído íntegras. Cambios principales de Rev02: (1) el **candado de flexión profunda cargada, saltos y rotaciones pasa a aplicar a TODA reparación ≥4 meses** (grado D, texto literal del laboratorio), ya no limitado a raíz/radial/compleja; (2) **se retira la cifra ~70°/~16 sem** como regla clínica (solo trazabilidad en el anexo); (3) en SEM 6 se reemplaza «Sentadilla a 90°»/Rango 0–90° por sentadilla parcial condicionada (vertical 0–30° sem 4–8, sin grado fijo en otros patrones) y se corrigen los criterios que exigían 90° de sentadilla o 120° ROM sin autorización; (4) se **separa el ROM sin carga del ROM bajo carga** en toda la ruta B; (5) tabla de patrón como «según orden del cirujano»; (6) transversales T1 (semáforo), T2 (TVP/EP), T3 (fuerza Sinergia / ~90% no universal), T4 (bibliografía verificada + anexo). La ruta A (meniscectomía) no se modificó. Dosificaciones, semáforo, rangos por fase y ventanas son propuestas (B) para validación de Carlos y del equipo quirúrgico. No es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener la bibliografía en la fuente maestra, oculta del lector según convención.
- Guía original Sinergia: Guia_Master_Menisco_SemanaSemana.pdf (4 páginas), referencia interna de Drive, autoría Lic. Carlos Fernando Aranda González. Se conservan las dos rutas (meniscectomía/reparación), "cómo colocar la liga", "entrena desde el día 1", el candado de flexión profunda cargada (en Rev02 explícito como ≥4 meses tras TODA reparación, con más protección en raíz/radial/compleja/horizontal), las ventanas semana a semana y las señales de alarma; se eleva a registro profesional, se añade valoración con fuerza Sinergia 0–10, semáforo justificado, matriz de agentes físicos y criterios de retorno por criterios (no solo tiempo), y se aclara que la restricción de cizalla en cadena abierta pertenece a la ruta combinada LCA + MENISCO, no a este protocolo aislado.
## 🦵 RODILLA — tendinopatía rotuliana / "rodilla de saltador" (manejo conservador por carga; incluye desgarre parcial del polo inferior)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10. Consulta profesional; no es prescripción automática, autorización por fecha ni documento validado en ensayos. Aplicable a adultos con tendinopatía rotuliana ("rodilla de saltador") y a desgarre parcial del polo inferior en manejo conservador. La carga progresiva es el tratamiento; los agentes físicos acompañan, no sustituyen. **La rotura completa del tendón y el postoperatorio de reparación NO siguen esta ruta** (manda el cirujano): ver banderas rojas y derivar. Las dosis (series, repeticiones, tempo, intensidad) son propuestas orientativas del laboratorio, no un paquete validado; individualizar. Confirmar diagnóstico y descartar rotura antes de iniciar o progresar.

### Primero — clasificar el cuadro: tipo, localización e irritabilidad

Localizar DÓNDE y CÓMO duele, y con qué CARGA. El dolor de la tendinopatía rotuliana es local al **polo inferior de la rótula** (inserción proximal del tendón) y **dependiente de la carga de almacenamiento de energía** (saltar, aterrizar, ponerse en cuclillas, sentadilla/decline, bajar escaleras). Diferenciar de dolor femoropatelar difuso, grasa de Hoffa, bursitis y, en adolescentes, Osgood-Schlatter / Sinding-Larsen-Johansson. Registrar la irritabilidad (cuánta carga desencadena el dolor y cuánto tarda en ceder) para elegir la etapa de entrada.

| Cuadro | Rasgos y manejo |
|---|---|
| Tendinopatía ("rodilla de saltador") | Dolor en el polo inferior de la rótula al saltar, aterrizar, ponerse en cuclillas o bajar escaleras; sobrecarga por uso, mejor pronóstico; la más común en quien salta. Sigue la ruta de carga progresiva de este protocolo. |
| Desgarre parcial del polo inferior | Antecedente de un episodio más agudo (no solo desgaste); se maneja parecido pero **respetando la cicatriz**: rango más corto, progresión más lenta y especial cuidado con la flexión profunda bajo carga en las primeras etapas. Confirmar extensión activa conservada y rangos con el fisioterapeuta/cirujano. |
| Rotura completa o reparación quirúrgica | **NO es esta ruta.** Dolor súbito con incapacidad de extender la rodilla, brecha palpable o rótula ascendida → ver banderas rojas y derivar. Tras cirugía, manda el protocolo del cirujano. |

**Por qué se controla la flexión profunda bajo carga al inicio:** en flexión profunda de rodilla el tendón proximal se comprime contra el polo inferior de la rótula, por lo que las posiciones y cargas de compresión (sentadilla/decline profundos, aterrizajes) son las más provocadoras y se dosifican con cautela mientras el cuadro está irritable. **El rango que se carga se elige por la irritabilidad y por la respuesta a la compresión del polo inferior, NO por un grado fijo universal**; se amplía por respuesta, no por calendario ni por un número igual para todos. El **termómetro del tendón es la rigidez o el dolor de la mañana**: si empeora semana a semana, hay sobrecarga.

### Semáforo del dolor del tendón — por lógica de respuesta (monitoreo del dolor adaptado) y reacción a 24 h

Propuesta de la clínica, pendiente de aprobación; **la decisión se toma por la LÓGICA de respuesta, no por un número universal**. El dolor del tendón NO cede de forma lineal; se admite molestia tolerable mientras la carga construya capacidad y la respuesta no empeore. Reglas que mandan sobre cualquier cifra: el síntoma debe **volver al basal en 24 h**, la **rigidez o el dolor matutino NO deben aumentar**, y se conservan técnica y función. Las banderas rojas prevalecen sobre el semáforo e imponen suspensión/valoración por hallazgos clínicos, independientemente del EVA; no usarlo para probar una actividad prohibida ni para "demostrar" que el tendón cicatrizó.

| Nivel | Lógica de respuesta (criterio que manda) | Decisión |
|---|---|---|
| VERDE | Molestia tolerable que NO crece; se normaliza en 24 h; sin aumento de rigidez/dolor matutino; técnica y función conservadas | Mantener o progresar UNA variable si cumple criterios |
| ÁMBAR | Molestia que tarda en irse, dolor que crece, función algo peor o reacción leve a 24 h | Reducir dosis/rango/carga; no subir; reevaluar la respuesta y repetir la semana |
| ROJO | Dolor alto o creciente, rigidez/dolor matutino que empeora, síntoma que dura más de 24 h, o cualquier hallazgo clínico de alarma | Suspender el ejercicio provocador y valorar; bajar un escalón; reevaluar en 48–72 h (urgencia ante bandera roja, sea cual sea el EVA) |

**Umbral numérico (solo propuesta conservadora, NO corte validado):** como referencia de tolerancia crónica se propone VERDE ≤4/10 · ÁMBAR >4–6/10 · ROJO >6/10. El número NO decide por sí solo: un 4/10 no autoriza progresar de forma automática ni un 6/10 aislado es una emergencia médica — mandan la tendencia a 24 h, la rigidez matutina y la función. El modelo original de monitoreo del dolor es del **tendón de Aquiles** (Silbernagel) y suele citar ≤5/10 durante la actividad; algunos esquemas de carga usan ≤3/10 en sentadilla monopodal. Los cortes de aquí son una adaptación de la clínica (propuesta B), a ratificar por Carlos; individualizar por irritabilidad, no prometer evolución lineal del dolor ni extrapolar el modelo a otras lesiones.

### Mapa por capacidad — etapas orientativas (M1–M5)

Las semanas son GUÍA; se avanza por CRITERIOS de carga, dolor y capacidad, no por calendario. En crónicos conviene pensar en irritabilidad → tolerancia → capacidad → almacenamiento-liberación de energía → gesto deportivo.

| Etapa | Ventana orientativa | Enfoque |
|---|---|---|
| M1 | sem 1–3 | Descarga y analgesia: isométricos de cuádriceps, proteger el tendón (alta irritabilidad / etapa reactiva). |
| M2 | sem 4–8 | Carga lenta-pesada (HSR) — introducción: sentadilla, prensa, extensión en arco controlado (tolerancia). |
| M3 | sem 9–14 | Fuerza pesada (HSR), rango completo, unilateral (capacidad). |
| M4 | sem 15–20 | Energía elástica y pliometría: saltos y aterrizajes (almacenamiento de energía). |
| M5 | sem 21–24 | Readaptación deportiva: salto, aterrizaje, cambios de dirección (gesto). |

### SEM 1–3 · M1 — Calmar el dolor y activar el cuádriceps

**Apoyo / muletas:** Marcha normal. Evitar bajar escaleras rápido, cuclillas y sentadilla/decline profundos.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Isométricos de cuádriceps (analgesia y tolerancia de carga)**
>
> - **Isométrico de cuádriceps** — Sentadilla española con liga, o extensión de rodilla en máquina en ángulo medio; contracción sostenida **sin dolor**, en rango sin compresión profunda del polo inferior. Es una **opción según la respuesta de cada paciente** para calmar el dolor y mantener la tolerancia a la carga; el efecto analgésico es variable y **no está garantizado**. No es obligatorio ni el pilar del tratamiento; mantener solo si alivia. La pauta de sostén es un ejemplo (contracción voluntaria máxima = CVM); individualizar por irritabilidad.
>     - Series × tiempo de sostén: 5 × 45 s
>     - Intensidad: ~70% CVM
>     - Descanso entre series: 1–2 min
>     - Frecuencia: 1–2 veces/día
>
> **Cadena de cadera y glúteo (sin comprometer el tendón)**
>
> - **Abducción de cadera** — De pie o en decúbito lateral, apoyo estable, sin dolor rotuliano.
>     - Series × repeticiones: 2–3 × 10–12
> - **Extensión de cadera / puente bilateral** — Rango controlado, sin flexión profunda de rodilla cargada.
>     - Series × repeticiones: 2–3 × 10
>
> **Pantorrilla y tobillo**
>
> - **Gastrocnemio / sóleo — elevación de talones** — Bilateral con apoyo de manos; sóleo sentado para rodilla flexionada cómoda.
>     - Series × repeticiones: 2–3 × 12–15
> - **Movilidad de tobillo (dorsiflexión)** — Rodilla-a-pared suave; prepara la mecánica de aterrizaje posterior.
>     - Series × repeticiones: 2 × 10
>
> **Movilidad y agentes**
>
> - **Movilidad patelar y de cadera** — Suave, sin provocar el polo inferior. Dosificación individualizada.
> - **Agentes físicos de apoyo** — Láser/fotobiomodulación en el foco, TECAR atérmica para analgesia, ultrasonido pulsado si hay edema, hielo tras la sesión; acompañan, no sustituyen la carga. Ver matriz. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> Saltar, aterrizar, correr. Sentadilla o cuclilla profunda y bajar escaleras rápido. Prensa o sentadilla pesadas. No forzar el rango en compresión del polo inferior.

**Modificador si DESGARRE parcial del polo inferior:** isométricos más suaves, rango aún más corto y especial cuidado con la cicatriz; progresar más lento y confirmar rangos y extensión activa con el fisioterapeuta/cirujano.

- **Criterios para avanzar:** dolor controlado con el semáforo, tolerancia al isométrico sin reacción a 24 h, rigidez matutina estable y extensión activa conservada.

### SEM 4–8 · M2 — Carga lenta-pesada (HSR), introducción

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Fuerza lenta-pesada (HSR) — rango controlado**
>
> - **Sentadilla (goblet con talones elevados)** — Tempo lento, rango controlado sin flexión profunda; progresar carga en escalones pequeños, nunca de golpe. En días alternos; al subir la carga se bajan las repeticiones (de 3 × 12–15 hacia 3 × 10–12).
>     - Series × repeticiones: 3 × 12–15 → 3 × 10–12
>     - Tempo: 3 s concéntrico / 3 s excéntrico
>     - Frecuencia: 3 días/semana
>     - RIR: 2–3 (repeticiones en reserva)
> - **Prensa de pierna** — Rango controlado, pelvis estable; no colapsar la rodilla.
>     - Series × repeticiones: 3 × 12–15 → 3 × 10–12
>     - Tempo: 3 s concéntrico / 3 s excéntrico
> - **Extensión de rodilla** — Arco controlado sin compresión profunda; monitorizar el polo inferior.
>     - Series × repeticiones: 3 × 12–15 → 3 × 10–12
>     - Tempo: 3 s concéntrico / 3 s excéntrico
>
> **Continuación de la etapa previa**
>
> - **Isométrico de cuádriceps** — Opción: mantener **solo si aporta analgesia en este paciente** antes o entre sesiones de carga; sin dolor. No obligatorio.
>     - Series × tiempo de sostén: 5 × 45 s
>     - Intensidad: ~70% CVM
>
> **Cadena de cadera, glúteo y pantorrilla**
>
> - **Cadera en cuatro direcciones / glúteo** — Con liga proximal, apoyo estable, sin torsión de rodilla.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Gastrocnemio / sóleo** — Progresar carga, bilateral.
>     - Series × repeticiones: 3 × 12–15
>
> **🚫 TODAVÍA NO**
>
> Saltos, pliometría, correr. Sentadilla profunda bajo carga y aterrizajes. Subir la carga de golpe.

**Modificador si DESGARRE parcial del polo inferior:** mantener el rango aún más corto y subir el peso más despacio — la cicatriz manda.

- **Criterios para avanzar:** tolera la carga lenta-pesada en rango controlado sin reacción a 24 h, rigidez matutina estable, técnica y tempo correctos.

### SEM 9–14 · M3 — Fuerza pesada (HSR), rango completo, unilateral

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Fuerza lenta-pesada pesada (bilateral → unilateral)**
>
> - **Sentadilla / prensa / extensión — opciones** — Progresar a carga pesada en rango completo si tolera, con énfasis en la bajada (excéntrico). Elegir las variantes por déficit, no sumar todas. En lo más avanzado, bajar hacia 4 × 6 con más carga.
>     - Series × repeticiones: 3–4 × 8 → 4 × 6
>     - Tempo: 3 s concéntrico / 3 s excéntrico
>     - Frecuencia: 3 días/semana
>     - RIR: 1–2
> - **Variante unilateral (una pierna)** — Sentadilla a una pierna, prensa o extensión unilateral; añadir cuando el bilateral sea sólido.
>     - Series × repeticiones: 3 × 8–10 por pierna
>     - Tempo: 3 s concéntrico / 3 s excéntrico
>
> **Cadena de cadera y pantorrilla (fuerza)**
>
> - **Cadera multiplanar con liga o peso** — Cuatro direcciones y diagonales, control de pelvis.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Gastrocnemio / sóleo unilateral** — Progresar a una pierna.
>     - Series × repeticiones: 3 × 10–15
>
> **🚫 TODAVÍA NO**
>
> Saltos de alta intensidad y carrera todavía. Romper la regla del dolor: si amanece peor, bajar un escalón.

- **Criterios para avanzar:** la fuerza progresa en escalones pequeños sin reacción a 24 h, tolera rango completo y trabajo unilateral, rigidez matutina estable.

### SEM 15–20 · M4 — Energía elástica y pliometría

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Almacenamiento de energía (pliometría progresiva)**
>
> - **Saltos y aterrizajes de baja amplitud** — De menos a más, volumen antes que intensidad, aterrizaje suave y controlado; bilateral antes que unilateral. Volumen inicial propuesto; dejar un día de recuperación del tendón entre sesiones.
>     - Series × repeticiones: 2–3 × 5–8
>     - Frecuencia: cada tercer día
> - **Desaceleración lineal** — Frenar en varios pasos, sin giro.
>     - Series × repeticiones: 2 × 5
>
> **Base de fuerza (mantener)**
>
> - **HSR pesado de base** — Mantener como base mientras se introduce la pliometría.
>     - Series × repeticiones: 3–4 × 6–8
>     - Frecuencia: 2 días/semana
>
> **🚫 TODAVÍA NO**
>
> Saltos máximos o competir antes de tolerar la pliometría. Cambios de dirección bruscos al inicio.

- **Criterios para avanzar:** tolera pliometría de bajo volumen sin reacción a 24 h, mantiene la fuerza, mecánica de aterrizaje controlada.

### SEM 21–24 · M5 — Readaptación deportiva

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Gesto deportivo y almacenamiento-liberación de energía**
>
> - **Salto, aterrizaje y cambios de dirección específicos** — Progresión de volumen, velocidad y complejidad; reintroducir el gesto deportivo con control y supervisión. Dosificación individualizada.
> - **HSR de mantenimiento** — Conservar la base de fuerza.
>     - Series × repeticiones: 3 × 6–8
>     - Frecuencia: 2 días/semana
>
> **🚫 TODAVÍA NO**
>
> Competir antes de cumplir TODOS los criterios de retorno. Aumentar la exposición con dolor del polo inferior o con rigidez matutina en ascenso.

- **Criterios para avanzar:** cumple los criterios de retorno (ver sección), tolera el gesto deportivo sin dolor ni reacción a 24 h, con autorización y progresión supervisada.

### Criterios de retorno — deben cumplirse TODOS

Hitos propuestos; el tiempo y una prueba aislada NUNCA bastan. No autorizar deporte por fecha ni por la escala clínica Sinergia. Para un retorno a salto/impacto (alta demanda), la fuerza se **mide con método objetivo o se deriva**; la escala clínica y el hop no sustituyen la medición.

| Criterio | Qué mirar (referencia, NO corte universal de alta) |
|---|---|
| Fuerza de cuádriceps | Capacidad y simetría por **medición objetiva** (dinamometría / isocinético) o derivar. La simetría sola no basta: una pierna contralateral débil o también afectada infla el porcentaje (falso 100%). El valor ≥90% proviene de poblaciones de retorno deportivo/postquirúrgico (extrapolación), **no está validado como alta en tendinopatía rotuliana** → úsalo como referencia, no como corte. |
| Saltos (hop test) | Batería de saltos unilaterales como medida de capacidad/control; **el hop NO sustituye la medición de fuerza**. La simetría ≥90% es referencia de baterías de retorno deportivo, no un alta por sí sola. |
| Función (cuestionario) | **VISA-P solo de seguimiento** (escala específica de tendón rotuliano, 0–100, autoadministrada), en ascenso sostenido. NO hay corte de VISA-P validado como umbral de alta; no usarlo como criterio de alta. |
| Gesto deportivo | Sin dolor en el polo inferior al saltar, aterrizar o en el gesto del deporte, sin reacción a 24 h. |

**Límites del LSI y de la escala clínica:** la simetría puede estar inflada si la pierna contralateral está desacondicionada o también afectada (la tendinopatía rotuliana suele ser bilateral en saltadores); una debilidad bilateral puede dar un falso 100%. Preferir medición objetiva de fuerza (capacidad absoluta, no solo simetría); un 9/10 en la escala Sinergia NO certifica simetría ni autoriza impacto. Si no hay medición objetiva disponible, **derivar o coordinar evaluación**. Considerar además tolerancia al volumen, mecánica, confianza y exposición gradual.

### Valoración, fuerza Sinergia 0–10 y diagnóstico funcional

No autogenerar hallazgos. Valorar según irritabilidad; posponer pruebas provocadoras si el cuadro está muy irritable.

| Dominio | Registro |
|---|---|
| Dolor y carga | EVA en reposo y con carga, localización (polo inferior vs difuso femoropatelar), carga que lo desencadena (salto, decline, escaleras), respuesta inmediata y a 24 h, rigidez matutina. |
| Irritabilidad | Cuánta carga provoca el síntoma y cuánto tarda en ceder; orienta la etapa de entrada. |
| Inspección / palpación | Dolor local al polo inferior de la rótula; descartar brecha palpable (sospecha de rotura), edema, calor. |
| ROM | Flexión y extensión activa/pasiva por separado; dorsiflexión de tobillo (limita la mecánica de aterrizaje). Confirmar extensión activa conservada. |
| Fuerza Sinergia 0–10 | Por músculo y lado (cuádriceps, isquiotibiales, glúteos, abductores/rotadores de cadera, gastrocnemio, sóleo); referencia clínica válida = 10, 5/10 ≈ estimación del 50% de esa referencia. NO es MRC/Daniels, dinamometría ni LSI. No asumir contralateral sano (la tendinopatía suele ser bilateral). Registrar no evaluado y motivo si está restringido. |
| Función | Sentadilla y sentadilla monopodal (decline) como prueba de carga y reproducción del dolor; escalones y aterrizaje cuando esté autorizado; calidad del gesto. |
| Resultado / deportivo | VISA-P para seguir la evolución; fuerza objetiva y saltos autorizados cuando proceda. No certificar simetría con la escala clínica. |

**Diagnóstico funcional** orientado a déficit: dolor por carga del polo inferior + déficit de capacidad del cuádriceps/tendón + factores de la cadena (cadera, pantorrilla, dorsiflexión, mecánica de aterrizaje) + historia de exposición de carga.

### Reglas de dosificación (HSR, isométricos, pliometría)

Elegir pocas tareas por sesión según etapa y déficit; no sumar todas las opciones. La CARGA es el tratamiento; los agentes acompañan. Progresar UNA variable a la vez (carga, rango o volumen), en escalones pequeños, nunca de golpe. Registrar la respuesta inmediata y a 24 h. RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva.

| Herramienta | Aplicación propuesta |
|---|---|
| Isométricos | **Opción según la respuesta de cada paciente** para analgesia/tolerancia en etapa irritable, **no obligatoria y sin analgesia garantizada**: p. ej. 5 × 45 s a ~70% CVM, sin dolor, 1–2 veces/día. El efecto analgésico es variable y no superior al isotónico a mediano plazo; mantener solo si alivia. |
| HSR (fuerza lenta-pesada) | Núcleo del tratamiento: tempo lento 3 s concéntrico / 3 s excéntrico (~6 s por repetición), 3 días/semana. Progresión de carga en rango de repeticiones decreciente de ~15RM → 12RM → 10RM → 8RM → 6RM a lo largo de ~12 semanas, anclada al ensayo específico en tendinopatía rotuliana **crónica** de Kongsgaard 2009 (identidad verificada; texto completo no abierto en esta sesión). En Sinergia se expresa como 3 × 12–15 → 3 × 10–12 → 3–4 × 8 → 4 × 6 (propuesta B de la clínica que aproxima esa progresión; ratificar). Empezar en rango controlado sin compresión profunda y ampliar a rango completo según tolerancia. **No extrapolar este protocolo a la rotura/reparación, al modificador de desgarre parcial sin ajuste, ni como criterio de alta universal.** |
| Rango y compresión | Diferenciar el rango controlado (sin flexión profunda cargada, menor compresión del polo inferior) del rango completo. El rango que se carga se fija por **irritabilidad y respuesta a la compresión del polo inferior, no por un grado universal**; separar siempre el ROM sin carga del ROM bajo carga y ampliar solo cuando la etapa, el dolor y la respuesta a 24 h lo permitan. |
| Pliometría | Introducir tras construir capacidad de fuerza: volumen antes que intensidad, bilateral antes que unilateral, con recuperación (p. ej. cada tercer día); mantener el HSR de base 2 días/semana. |
| Progresión | Por criterios (semáforo, respuesta a 24 h, rigidez matutina, capacidad), no por calendario; retroceder un escalón ante cualquier reacción. |

### Agentes físicos — matriz de decisión

Adyuvantes, NO sustitutos de la carga. La evidencia de alta calidad no respalda que los agentes aceleren la curación del tendón; su papel es analgesia/confort para facilitar la carga. **Por fase:** en la etapa reactiva/irritable los agentes pueden dar analgesia de apoyo; en las fases avanzadas (fuerza pesada, pliometría, gesto) casi se retiran — el foco es carga, potencia y gesto. Revisar sensibilidad, perfusión, piel, anticoagulación, dispositivos e implantes.

| Modalidad | Decisión y seguridad |
|---|---|
| Láser / fotobiomodulación | Apoyo puntual en el foco, no rutinario; objetivo definido y manual verificado, protección ocular; evitar sospecha de infección, zona tumoral y piel no autorizada. |
| TECAR atérmica | Analgesia de apoyo solo en modo atérmico. NO térmica, radiofrecuencia ni diatermia sobre material de osteosíntesis, prótesis o marcapaso; el modo atérmico no es garantía. No extrapolar la compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | Pulsado selectivo si hay edema en fase irritable; no rutinario para "cicatrizar" el tendón. NO ultrasonido térmico sobre material/implante sin verificación. |
| Crioterapia (hielo) | Selectiva tras la sesión para confort, 10–15 min orientativos, con barrera y vigilancia cutánea; evitar hipersensibilidad al frío o isquemia. |
| Ondas de choque (ESWT) | **No rutinaria y NO sustituto de la carga.** Indicación individual solo en caso **refractario** tras un programa de carga adecuado; requiere cribado y verificación de compatibilidad del dispositivo, y valoración especializada. La evidencia es conflictiva y NO respalda su adición rutinaria al ejercicio; **no se afirma beneficio sobre la calcificación**. NO en desgarre agudo ni sobre reparación reciente. |
| TENS / electroanalgesia | Analgesia selectiva para facilitar función, piel íntegra; no enmascarar alarmas; revisar dispositivos. |
| Calor superficial | Selectivo en tejido estable para confort; evitar sobre edema reactivo, infección o alteración sensitiva. |

**Seguridad (cuerpo visible):** nada de radiofrecuencia, diatermia, TECAR térmica ni ultrasonido térmico sobre material de osteosíntesis, prótesis o marcapaso. Precaución con anticoagulación, cáncer activo, embarazo y trombosis. Ningún agente sustituye la carga ni debe ocultar signos de complicación. La compatibilidad de equipos específicos de Sinergia no está comprobada aquí.

### 🚩 Banderas rojas y actuación

En todas las etapas; suspender la intervención provocadora y documentar. Las banderas rojas prevalecen sobre el EVA y el semáforo.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Rotura del tendón rotuliano | Dolor súbito intenso durante un esfuerzo CON cualquiera de: incapacidad de extender la rodilla o de elevar la pierna recta (SLR) —signo clave, basta por sí solo—, brecha palpable bajo la rótula, o rótula ascendida: NO cargar, movilizar ni probar; derivación ortopédica urgente el mismo día. (URGENCIA) |
| Compromiso neurovascular | Pie frío, pálido o azulado, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza/sensibilidad o dolor desproporcionado: acudir a urgencias de inmediato. (URGENCIA) |
| Embolia pulmonar | Disnea súbita, dolor torácico o síncope: llamar al 911; no enviar conduciendo. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Rotura parcial progresiva | Pérdida de fuerza para subir escaleras o levantarse de la silla, extensión que claudica o lag de extensión: suspender la carga provocadora y valorar el mismo día; confirmar extensión activa. |
| TVP (pantorrilla) | Hinchazón unilateral nueva, dolor o sensibilidad en pantorrilla, calor; puede no doler. Suspender la sesión y el ejercicio provocador, masaje, estiramiento, calor y presoterapia; **derivar a evaluación médica urgente el mismo día (idealmente inmediata), no esperar la siguiente cita**. No usar Homans ni la ausencia de dolor para descartar. |
| Infección / inflamación atípica | Aumento marcado de edema, calor, enrojecimiento en expansión o fiebre: derivar; no atribuir a sobrecarga. |

**⚠️ ÁMBAR:** la rigidez de la mañana empeora semana a semana, dolor que no cede o aumento de edema con la carga → vas sobrecargado: bajar la carga un escalón, reevaluar en 48–72 h y comunicar. Falta de progreso pese a buena adherencia → reevaluar el diagnóstico (femoropatelar, grasa de Hoffa, otra fuente) y coordinar.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización (polo inferior), carga que lo provoca, rigidez matutina, respuesta a 24 h de la sesión previa, función percibida (VISA-P si aplica). |
| O | Dolor a la carga (sentadilla / monopodal), ROM, dorsiflexión, fuerza Sinergia por grupo y lado, mecánica de aterrizaje cuando esté autorizada; descartar brecha o edema. |
| A | Etapa orientativa e irritabilidad, déficits reales, criterios cumplidos, respuesta a la carga y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, tipo de carga (isométrico/HSR/pliometría), rango, series, repeticiones, tempo, intensidad (RPE/RIR), agentes si se usaron y educación; diferenciar clínica/casa y la respuesta. |

Antes de cada sesión confirmar la irritabilidad, la respuesta a 24 h de la sesión previa y el criterio para cada actividad. La carga es el tratamiento; los agentes acompañan. Si hubo cirugía o material, la orden del cirujano prevalece sobre estos tiempos.

### Fuentes

- Malliaras P, Cook J, Purdam C, Rio E. Patellar Tendinopathy: Clinical Diagnosis, Load Management, and Advice for Challenging Case Presentations. J Orthop Sports Phys Ther. 2015. https://www.jospt.org/doi/10.2519/jospt.2015.5987 — Sustenta la clasificación por carga, el concepto de compresión del polo inferior en flexión profunda y la progresión isométrico → isotónico → almacenamiento de energía → gesto; no valida todas las dosis de este catálogo. (A para el marco de carga.)
- Rio E, et al. Isometric exercise induces analgesia and reduces inhibition in patellar tendinopathy. Br J Sports Med. 2015;49(19):1277-1283. https://pubmed.ncbi.nlm.nih.gov/25979840/ — Analgesia isométrica sostenida ~45 min (5 × 45 s a ~70% CVM); muestra muy pequeña (6 deportistas), hallazgo preliminar.
- Clifford C, et al. Effectiveness of isometric exercise in the management of tendinopathy: a systematic review and meta-analysis of randomised trials. BMJ Open Sport Exerc Med. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7406028/ — El isométrico no es superior al isotónico para el dolor en tendinopatía crónica (matiza el efecto analgésico).
- Kongsgaard M, et al. Corticosteroid injections, eccentric decline-squat training and heavy slow resistance training in patellar tendinopathy. Scand J Med Sci Sports. 2009;19(6):790-802. DOI 10.1111/j.1600-0838.2009.00949.x · PMID 19793213. https://pubmed.ncbi.nlm.nih.gov/19793213/ · https://onlinelibrary.wiley.com/doi/10.1111/j.1600-0838.2009.00949.x — Ensayo específico de HSR en tendinopatía **rotuliana crónica** (la fuente propia del HSR rotuliano). Según el artículo, la carga progresa de ~15RM a ~6RM a lo largo de 12 semanas (3×/semana, tempo lento). **Identidad verificada (DOI/PMID/URL de la resolución del laboratorio); texto completo no abierto en esta sesión.** No extrapolar a rotura/reparación, al modificador de desgarre parcial sin ajuste, ni como criterio de alta universal.
- Management of patellar tendinopathy: a systematic review and network meta-analysis of randomised studies (Challoumas et al.). 2021. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8634001/ — HSR / isométrico / moderate slow resistance prometedores; sin superioridad clara de un modo sobre otro.
- Lim HY, Wong SH. Effects of isometric, eccentric, or heavy slow resistance exercises on pain and function in individuals with patellar tendinopathy: a systematic review. Physiother Res Int. 2018. https://onlinelibrary.wiley.com/doi/10.1002/pri.1721 — Beneficio a corto plazo del isométrico, sin diferencia con isotónico a largo plazo; calidad baja-moderada.
- Silbernagel KG, Thomeé R, et al. Continued Sports Activity, Using a Pain-Monitoring Model, During Rehabilitation in Patients With Achilles Tendinopathy: A Randomized Controlled Study. Am J Sports Med. 2007. https://pubmed.ncbi.nlm.nih.gov/17307888/ — Modelo de monitoreo del dolor (origen en Aquiles); umbral habitual ≤5/10, retorno al basal al día siguiente.
- Effectiveness of Exercise Treatments with or without Adjuncts for Common Lower Limb Tendinopathies: A Living Systematic Review and Network Meta-analysis. 2023. https://pmc.ncbi.nlm.nih.gov/articles/PMC10409676/ — Añadir ESWT al ejercicio no aportó beneficio a corto plazo en tendinopatía rotuliana.
- Patellar Tendinopathy (Jumper's Knee). StatPearls. https://www.ncbi.nlm.nih.gov/books/NBK532969/ — Diagnóstico y manejo general.
- Patellar Tendon Rupture. StatPearls. https://www.statpearls.com/point-of-care/26730 — Signos de rotura: brecha palpable bajo el polo inferior, incapacidad de SLR (signo más fiable de rotura completa), rótula alta (Insall-Salvati), lag de extensión.
- VISA-P: Visentini PJ, et al. The VISA score: an index of severity of symptoms in patients with jumper's knee (patellar tendinosis). J Sci Med Sport. 1998. https://www.semanticscholar.org/paper/The-VISA-score:-an-index-of-severity-of-symptoms-in-Visentini-Khan/22c4288683a69d5bfe6f5e75f8da44d2fd0ca618 — Cuestionario validado de severidad/función del tendón rotuliano (0–100). Validación neerlandesa: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2734752/

**Nota interna (Rev02):** revisión de literatura dirigida, no revisión sistemática completa; los textos completos de revistas NO se abrieron en esta sesión. De las citas de este protocolo, SOLO **Kongsgaard 2009 (PMID 19793213)** tiene su identidad (DOI/PMID/URL) cotejada por el laboratorio (junto con **NICE NG158**, que el laboratorio verificó pero que no se cita en este protocolo); las demás citas (Malliaras, Rio, Clifford, Challoumas, Lim, Silbernagel, Living SR, StatPearls, VISA-P) son de **identidad declarada por el redactor, no cotejada por el laboratorio**. En ningún caso se leyó el texto completo. Dosificaciones, semáforo, rangos por etapa y ventanas son propuestas (B) a ratificar por Carlos (autor clínico de referencia); no es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Guía original Sinergia: Guia_Master_Rotuliano_SemanaSemana (referencia interna de Drive). **Cambios de Rev01 → Rev02 (resoluciones 06.1–06.6 + T1/T3/T4/T6):** (1) semáforo reescrito **por lógica de respuesta**, con el corte ≤4/>4–6/>6 solo como propuesta conservadora de tolerancia crónica, no número universal (T1); (2) rango de carga ligado a **irritabilidad + compresión del polo inferior + respuesta**, sin grado universal, separando ROM sin carga de ROM cargado; (3) HSR rotuliano anclado a **Kongsgaard 2009** (ensayo rotuliano crónico, 15→6 RM/12 sem según el artículo), retirando la atribución a Beyer (Aquiles) y prohibiendo extrapolar a rotura/reparación/alta universal; (4) isométrico como **opción según respuesta**, sin analgesia garantizada ni 5×45 obligatorio; (5) **VISA-P solo de seguimiento** (no umbral de alta) y **LSI ≥90% reframado a referencia** de retorno deportivo/postquirúrgico, no corte de alta en tendinopatía, con medición objetiva o derivación para impacto (T3); (6) **ESWT** reencuadrada: no rutinaria ni sustituto de carga, indicación refractaria individual con cribado/compatibilidad, sin afirmar beneficio en calcificación; (7) T6: valores de píldora largos separados de su descripción (CVM, condiciones) para eliminar overflow móvil; (8) bandera de rotura: un signo clave (incapacidad de extensión/SLR) basta para disparar la URGENCIA; (9) TVP (T2): derivación urgente el mismo día, idealmente inmediata. Se conservan la clasificación tendinopatía/desgarre parcial, la escalera M1–M5, las banderas rojas y la matriz de agentes conservadora. Bibliografía mantenida en fuente maestra, oculta del lector según convención.
## 🦵 RODILLA — síndrome de dolor patelofemoral (femoropatelar, manejo conservador)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10 (Rev02). Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos y adolescentes con dolor peri/retropatelar por carga, sin luxación ni bloqueo mecánico verdadero. El ejercicio dirigido (cuádriceps + cadera) y la educación/modificación de carga son el NÚCLEO del tratamiento; los agentes físicos, el vendaje y las ortesis solo acompañan, son adyuvantes SELECTIVOS (no para todos) y no corrigen la alineación ni la estructura de forma garantizada. El pronóstico es bueno con rehabilitación por carga, pero el cuadro NO es fiablemente autolimitado: un subgrupo relevante persiste con síntomas a años, por lo que la adherencia y la dosificación importan. Las dosis son propuestas orientativas del laboratorio (clase B), no un paquete validado en ensayos. Se progresa por CRITERIOS e irritabilidad, no por calendario; las semanas son orientativas. Confirmar el diagnóstico y descartar los diferenciales antes de aplicar este protocolo.

### Primero — qué es, qué NO es y a quién derivar

Dolor alrededor o detrás de la rótula por cómo se articula con el fémur al flexionar/extender en carga. Se provoca al bajar escaleras, ponerse en cuclillas, correr, saltar o tras estar mucho tiempo sentado con la rodilla flexionada (signo del cine/teatro). Casi nunca es quirúrgico. Antes de tratar como patelofemoral, separar de otros cuadros de dolor anterior de rodilla y descartar banderas; el examen de cadera y, en menores, el cribado de cadera son obligatorios. Esta diferenciación se preserva del documento original y se amplía.

| Cuadro | Rasgos que lo distinguen | Conducta |
|---|---|---|
| Dolor patelofemoral (lo común) | Dolor peri/retropatelar difuso con escaleras, cuclillas, carrera o sedestación prolongada; sin episodio de luxación. Buen pronóstico con carga. | Este protocolo: cuádriceps + glúteo/control + educación. |
| Inestabilidad/luxación rotuliana (OTRA cosa) | La rótula se "sale"/zafa o ya se ha luxado; aprensión lateral, signo en J al extender, sensación de fallo con desplazamiento. | NO es este cuadro. Lleva manejo propio (a veces estabilización medial/MPFL o corrección ósea). Derivar/valorar. |
| Tendinopatía rotuliana ("jumper's knee") | Dolor FOCAL en polo inferior de rótula/tendón, con salto y flexión profunda cargada, no retropatelar difuso. | Protocolo de tendón (carga progresiva), no éste. |
| Grasa de Hoffa (almohadilla infrapatelar) | Dolor anteroinferior difuso, peor con hiperextensión; prueba de Hoffa dolorosa. | Evitar hiperextensión provocadora; manejo específico. |
| Plica medial sintomática | Chasquido/dolor medial con flexión superficial repetida; banda palpable dolorosa. | Diferenciar; manejo específico si persiste. |
| Osgood-Schlatter / Sinding-Larsen-Johansson (adolescente) | Dolor e hinchazón en tuberosidad tibial o polo inferior de rótula, relacionado con crecimiento y carga. | Manejo propio; derivar si duda. |
| Meniscal / condral / cuerpo libre | Bloqueo verdadero, fallo mecánico, derrame recurrente, atrape que impide extender. | Derivar; no forzar. |
| Dolor referido de cadera o columna | Rodilla con examen normal, síntomas reproducidos desde cadera/lumbar; en niños/adolescentes descartar patología de cadera (p. ej. epifisiólisis, Perthes). | Explorar cadera y columna; derivar según hallazgo. |
| Bandera sistémica/tumoral | Dolor nocturno constante, síntomas sistémicos, masa, pérdida de peso (sobre todo en adolescente). | Suspender y derivar sin demora (ver banderas rojas). |

**Qué lo empeora y hay que dosificar:** carga de la rodilla en flexión profunda (sentadilla honda, bajar escaleras), aumento brusco de carrera/salto, sedestación prolongada en flexión, y el colapso de la rodilla hacia dentro (valgo dinámico, con frecuencia por control/glúteo insuficiente).

**Vendaje y liga — nota clave del documento original:** colocar la liga por ARRIBA de la rodilla en sentadillas y puentes favorece la activación del glúteo y ayuda a controlar el valgo dinámico; es un recurso central en este problema. El vendaje patelar y las ortesis plantares son adyuvantes mecánicos SELECTIVOS para analgesia de corto plazo o para facilitar la carga mientras se entrena; NO sustituyen el ejercicio y NO corrigen la alineación ni la estructura de forma garantizada (ver ligas/vendaje y la matriz).

### Semáforo del dolor y respuesta a 24 h

El criterio real es la LÓGICA de respuesta, no un número fijo: la molestia que se provoca con la carga es aceptable si es tolerable, no crece, conserva técnica y función, y cede hacia su nivel basal el día siguiente sin escalar semana a semana. La hinchazón nueva (derrame), el atrape mecánico o la sensación de fallo prevalecen sobre cualquier EVA. Los cortes numéricos de abajo son una propuesta conservadora [B/D] para tolerancia crónica, tomada del documento original: están subordinados a esa lógica, NO la sustituyen. No convertir un 4/10 en permiso automático ni un 6/10 aislado en emergencia; las banderas rojas escalan por el hallazgo clínico (derrame, bloqueo, luxación, signos vasculares/sistémicos), no por el número. No usar el semáforo para "probar" una actividad que el cuadro no tolera.

| Nivel | Decisión |
|---|---|
| VERDE (≤4/10 orientativo) | Molestia leve tolerable que cede el mismo día, sin hinchazón nueva ni aumento del dolor/pérdida de función al día siguiente, con técnica conservada. Mantener o progresar UNA variable si cumple criterios. |
| ÁMBAR (>4–6/10 orientativo, o molestia que persiste) | Reducir dosis, rango, carga o volumen (o mantener sin subir); revisar técnica, control del valgo y respuesta a 24 h. No progresar mientras el dolor crezca, la función empeore o haya reacción al día siguiente. |
| ROJO (>6/10 orientativo, se hincha o la rótula se "atora"/falla) | Suspender la actividad provocadora y valorar. Un episodio de luxación/aprensión, bloqueo verdadero o derrame obliga a reevaluar aunque el EVA sea bajo (las banderas prevalecen). |

### Línea de tiempo — hitos orientativos

| Ventana | Hito |
|---|---|
| SEM 1–2 · M1 | Bajar el dolor; activar cuádriceps y glúteo en rango indoloro; educación. |
| SEM 3–6 · M2 | Fuerza de cuádriceps y glúteo medio; control del valgo. |
| SEM 7–10 · M3 | Fuerza en rango creciente; control del aterrizaje y monopodal. |
| SEM 11–14 · M4 | Pliometría progresiva y retorno gradual a la carrera. |
| SEM 15+ · M5 | Readaptación al gesto deportivo y prevención. |

### SEM 1–2 · M1 — Control del dolor y activación (irritabilidad alta)

**Apoyo / carga:** Carga y marcha normales. Modificar actividad: evitar bajar escaleras rápido, cuclillas profundas y sedestación prolongada con la rodilla muy flexionada. Reducir temporalmente el volumen de impacto (carrera/salto) que provoque síntomas, sin reposo absoluto.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Educación y modificación de carga (pilar)**
>
> - **Educación y autogestión** — Explicar el problema y el buen pronóstico, el papel de la carga progresiva, la relación dolor-actividad y el semáforo; ajustar escaleras, sedestación, carrera/salto a nivel tolerable sin reposo total. Dosificación individualizada.
>
> **Cuádriceps**
>
> - **Isométrico de cuádriceps contra pared (wall-sit en ángulo indoloro, ~45°)** — Espalda apoyada, rodilla en el ángulo que no duela; aumentar ángulo solo si está indoloro. Opción de activación del documento original; posible alivio sintomático según respuesta individual, sin prometer analgesia.
>     - Series × tiempo: 5 × 45 s
>     - Descanso: 30–60 s
>     - Frecuencia: 1–2 veces/día
> - **Activación isométrica en extensión (quad set / co-contracción)** — Rodilla en extensión cómoda, contraer sin dolor agudo; progresar a elevación de pierna recta si no hay déficit de extensión (lag).
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5–10 s
>
> **Glúteo y control**
>
> - **Abducción en decúbito lateral con liga por arriba de la rodilla** — Pelvis estable, sin rotar el tronco; la liga proximal activa el glúteo medio y ayuda a controlar el valgo.
>     - Series × repeticiones: 2–3 × 10–15
> - **Almeja (clamshell) con liga proximal** — Talones juntos, abrir rodilla sin bascular la pelvis.
>     - Series × repeticiones: 2–3 × 12–15
> - **Puente bilateral** — Empuje de talones, activar glúteo sin hiperextender lumbar; liga por arriba de la rodilla para controlar el valgo.
>     - Series × repeticiones: 2–3 × 10
>
> **Movilidad y tejidos**
>
> - **Movilidad patelar y de rodilla** — Deslizamientos patelares suaves y movilidad en rango indoloro; sin presión dolorosa. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> Sentadilla/cuclilla profunda cargada, bajar escaleras rápido, correr, saltar, ni sedestación prolongada con la rodilla muy flexionada. No empujar ejercicios al dolor que crece, no cede a 24 h o que la hinchazón o el atrape acompañan.

- **Criterios para avanzar:** Dolor controlado (verde en actividades de la vida diaria), activación de cuádriceps y glúteo sin dolor en el rango disponible, tolerancia a los isométricos y buena respuesta a 24 h.


### SEM 3–6 · M2 — Fuerza de cuádriceps y glúteo, control del valgo (irritabilidad moderada)

**Apoyo / carga:** Carga normal. Progresar rango y resistencia en arco indoloro; el control del valgo es el objetivo técnico de la fase.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Cuádriceps en carga (cadena cerrada)**
>
> - **Sentadilla parcial en arco indoloro** — Rango controlado, rodilla alineada sobre el pie sin colapso hacia dentro; progresar profundidad solo si está indoloro.
>     - Series × repeticiones: 3 × 8–12
>     - Rango orientativo: 0–60°
>     - Tempo de descenso: 2–3 s
> - **Prensa de piernas en arco indoloro** — Pelvis estable, empuje sin bloquear bruscamente; carga tolerada.
>     - Series × repeticiones: 3 × 8–12
>     - Rango orientativo: 0–60°
>
> **Cuádriceps en cadena abierta**
>
> - **Extensión de rodilla en arco cómodo** — Resistencia baja en el arco que no provoque dolor retropatelar; es complemento de la cadena cerrada, no sustituto. Ajustar arco si aumenta el dolor anterior.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Glúteo medio (clave) y control del valgo**
>
> - **Abducción de cadera de pie con liga por arriba de la rodilla** — Apoyo estable, sin inclinar el tronco; la liga proximal facilita el glúteo.
>     - Series × repeticiones: 3 × 10–15
> - **Pasos laterales / "monster walks" con liga proximal** — Pasos cortos, rodillas separadas, sin pivotar ni colapsar.
>     - Series × pasos: 2–3 × 8–12 pasos
> - **Puente a una pierna** — Progresar desde bilateral; pelvis nivelada, sin caída del lado libre; liga por arriba de la rodilla si ayuda al control.
>     - Series × repeticiones: 2–3 × 8–10
> - **Control del valgo al bajar** — Entrenar descenso lento (escalón bajo / sentadilla) manteniendo la rodilla alineada sobre el pie. Dosificación individualizada.
>
> **Cadena posterior y distal (según déficit)**
>
> - **Isquiotibiales — curl o puente nórdico regresado** — Resistencia tolerada, columna y pelvis controladas.
>     - Series × repeticiones: 2–3 × 8–12
> - **Gastrocnemio y sóleo** — Elevación de talón de pie (rodilla extendida) y sentado (rodilla flexionada), por separado.
>     - Series × repeticiones: 3 × 10–15
>
> **🚫 TODAVÍA NO**
>
> Flexión profunda cargada dolorosa, impacto, carrera o salto. No progresar carga/rango si reaparece dolor que no cede a 24 h o si la rodilla colapsa en valgo sin control.

- **Criterios para avanzar:** Fuerza en progreso, control del valgo en sentadilla y escalón básico, tolerancia a la cadena cerrada en rango creciente sin reacción a 24 h.


### SEM 7–10 · M3 — Rango creciente, fuerza y control del aterrizaje

**Apoyo / carga:** Carga normal. Progresar hacia fuerza en rango mayor y control monopodal/aterrizaje.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Fuerza de cuádriceps y cadera en rango creciente**
>
> - **Sentadilla y prensa en rango creciente sin dolor** — Ampliar profundidad y carga de forma separada, manteniendo el control de la rodilla; cadena cerrada como base.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 6–8/10
> - **Fuerza lenta-pesada de cuádriceps/glúteo** — Progresión de carga con buen control; priorizar calidad sobre máximos.
>     - Series × repeticiones: 3–4 × 6–10
>     - Frecuencia: 2–3 días/semana
> - **Zancada / sentadilla búlgara corta** — Apoyo si lo requiere, rodilla alineada, rango tolerado.
>     - Series × repeticiones: 2–3 × 8–10
>
> **Control, descenso y propiocepción**
>
> - **Step-down controlado** — Bajar lento de un escalón sin que la rodilla colapse hacia dentro; altura según control.
>     - Series × repeticiones: 2–3 × 8
>     - Tempo de descenso: 2–3 s
> - **Step-up** — Subida controlada, pelvis nivelada, sin impulso.
>     - Series × repeticiones: 2–3 × 8–10
> - **Apoyo monopodal y alcances** — Control sin giro sobre el pie fijo; superficie firme.
>     - Series × tiempo: 3 × 20–30 s
>
> **Cadera y distal de soporte**
>
> - **Cadera con liga — 4 direcciones y diagonales** — Proximal o distal según control; anclaje firme, sin torsión ni compensación lumbar.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Gastrocnemio/sóleo progresivo** — Hacia unilateral si tolera; control del arco del pie.
>     - Series × repeticiones: 3 × 10–15
>
> **🚫 TODAVÍA NO**
>
> Cortes o cambios bruscos de dirección, impacto repetido o pliometría intensa no autorizados. No progresar sobre dolor que no cede a 24 h o con pérdida de control del valgo.

- **Criterios para avanzar:** Step-down y aterrizaje controlados sin valgo, fuerza en aumento objetivo, tolerancia a mayor rango y carga sin reacción a 24 h.


### SEM 11–14 · M4 — Pliometría y retorno a la carrera

**Apoyo / carga:** Carga normal. Introducir impacto de forma gradual y supervisada; volumen antes que intensidad.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Pliometría progresiva**
>
> - **Aterrizaje bilateral controlado** — Desde pequeña elevación o caída mínima; estabilizar, sin dolor ni valgo marcado.
>     - Series × repeticiones: 2 × 5
> - **Saltos bilaterales de baja amplitud** — Aterrizaje suave y silencioso; progresar volumen antes que altura.
>     - Series × repeticiones: 2 × 5–8
> - **Saltos/aterrizajes unilaterales iniciales** — Solo tras tolerar bilateral y cumplir fuerza/control; supervisar. Dosificación individualizada.
>
> **Retorno a la carrera (reeducación de la carrera)**
>
> - **Carrera-caminata (walk-run) gradual** — Alternar trote suave recto y caminata en llano; progresar la duración total antes que velocidad o pendiente; días no consecutivos. Retroceder al nivel tolerado si hay dolor que no cede a 24 h o hinchazón. Ejemplo orientativo [B]; ajustar por respuesta individual.
>     - Trote por ciclo: 30 s
>     - Caminata por ciclo: 2 min
>     - Ciclos: 4–6
>     - Frecuencia: 2 días no consecutivos/semana
> - **Reeducación de la carrera (cadencia / aterrizaje) — ensayo individual** — Probar un aumento modesto del ritmo de paso y un aterrizaje más suave en el corredor sintomático, ajustando por la respuesta de síntomas y retirando la señal de forma progresiva. La literatura biomecánica apoya que incrementar el ritmo de paso reduce la carga de rodilla y patelofemoral, pero el ajuste es INDIVIDUAL por respuesta, NO un porcentaje obligatorio. Dosificación individualizada.
>
> **Mantenimiento de fuerza**
>
> - **Fuerza de cuádriceps, glúteo y cadena posterior** — Mantener carga progresiva como base del retorno a impacto.
>     - Series × repeticiones: 3–4 × 6–10
>     - Frecuencia: 2–3 días/semana
>
> **🚫 TODAVÍA NO**
>
> Subir el volumen de carrera o los saltos de golpe; carrera con dolor que no cede a 24 h o con hinchazón; cambios de dirección/cortes reactivos antes de criterios.

- **Criterios para avanzar:** Fuerza de cuádriceps y glúteo adecuada, aterrizaje sin valgo, tolerancia a la carrera-caminata sin reacción a 24 h.


### SEM 15+ · M5 — Readaptación al deporte y prevención

**Apoyo / carga:** Carga normal; retorno progresivo por criterios, no por calendario.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, irritabilidad y criterios; no es una rutina acumulativa._
>
> **Readaptación y prevención**
>
> - **Gesto específico del deporte** — Progresión de velocidad, complejidad y fatiga en el gesto propio del deporte; retorno gradual. Dosificación individualizada.
> - **Entrenamiento preventivo continuado** — Mantener fuerza de cuádriceps/glúteo, control del valgo y técnica de aterrizaje tras el alta; no abandonar el programa al ceder el dolor. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> Volver al volumen pleno de entrenamiento/competición sin cumplir los criterios de retorno. No suspender el trabajo de fuerza y control por sentirse bien.

- **Criterios para avanzar:** Cumple los criterios de retorno de la sección siguiente, tolera la exposición progresiva al deporte y mantiene el control.

### Criterios para carrera, salto y retorno deportivo

Las ventanas son orientativas; el retorno se decide por criterios, no por fecha.

- **Síntomas:** sentadilla, escaleras y carrera sin dolor peri/retropatelar que no ceda a 24 h; sin hinchazón recurrente.
- **Fuerza:** cuádriceps y glúteo comparables al lado no afectado. La clínica propone ≥90% en comparación clínica lado a lado como referencia [D], NO como umbral de alta universal; esto NO es una medición instrumentada (LSI) ni la escala Sinergia 0–10 la certifica, y la simetría por sí sola no basta (una debilidad bilateral o un contralateral desentrenado pueden inflar el porcentaje; no asumir sano el lado no afectado). Si se requiere certificar un retorno de alta demanda (carrera/impacto, corte/pivote, deporte competitivo), medir la fuerza con un método objetivo válido o derivar; el test funcional, la calidad, la capacidad absoluta, los síntomas, la tolerancia y la confianza acompañan, no sustituyen, esa medición.
- **Control:** bajar de un escalón y aterrizar sin que la rodilla colapse hacia dentro (valgo), en tareas bilaterales y unilaterales.
- **Carga y confianza:** tolerancia al volumen de entrenamiento objetivo, exposición gradual y confianza para el gesto deportivo.

**Progresión de carrera:** una vez cumplidos síntomas, fuerza y control, iniciar caminata-trote en llano, días no consecutivos; progresar la duración total antes que velocidad y pendientes; puede apoyarse en la reeducación de la carrera (cadencia / aterrizaje) como ENSAYO INDIVIDUAL ajustado por la respuesta de síntomas, sin porcentaje obligatorio. Volver al nivel tolerado si aparece dolor que no cede a 24 h, hinchazón o pérdida de control. No usar la carrera para "probar" cicatrización.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor | EVA en reposo y con la actividad provocadora (escaleras, cuclillas, carrera, sedestación), localización (peri/retropatelar, polo inferior, medial, anteroinferior), respuesta inmediata y a 24 h. No depender solo del número. |
| Inspección y palpación | Alineación, atrofia del cuádriceps/VMO, derrame, puntos dolorosos (faceta patelar, polo inferior, tendón, grasa de Hoffa, plica); diferenciar del patelofemoral. |
| ROM | Flexión/extensión activa y pasiva por separado; descartar bloqueo mecánico. No forzar en flexión dolorosa. |
| Fuerza Sinergia 0–10 | Por músculo y lado (cuádriceps, glúteo medio/mayor, abductores/rotadores externos, isquios, gastrocnemio, sóleo); referencia clínica válida = 10, 5/10 ≈ estimación del 50% de esa referencia. No es MRC/Daniels, dinamometría ni LSI; no asumir contralateral sano (una debilidad bilateral puede dar falsa simetría). Registrar "no evaluado" y el motivo si procede. |
| Control motor / valgo dinámico | Sentadilla, step-down, aterrizaje y monopodal: observar colapso de rodilla hacia dentro, caída pélvica (Trendelenburg) y calidad del descenso. |
| Cadera y cribado | Explorar cadera siempre; en adolescentes cribar cadera (p. ej. epifisiólisis, Perthes) y columna como fuente de dolor referido. |
| Función/deporte | Escaleras, cuclillas, carrera, salto y gesto deportivo; tolerancia a volumen y a 24 h. Cuestionarios (p. ej. AKPS/escala de Kujala) si se dispone. Prueba de aprensión si se sospecha inestabilidad. |

### Reglas de dosificación, ligas, vendaje y ortesis

Elegir típicamente 4–8 tareas por fase según déficit e irritabilidad (no cuota obligatoria). Fuerza progresiva habitualmente 2–3 días/semana con recuperación; educación/activación y movilidad pueden ser más frecuentes. Progresar una variable cada vez; registrar respuesta inmediata y a 24 h. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, "dosificación individualizada"; no inventar. Todas las dosis son propuestas [B] para ratificación clínica.

| Recurso | Aplicación |
|---|---|
| Liga por arriba de la rodilla | Recurso central de este cuadro: en sentadilla, puente y pasos laterales activa el glúteo y ayuda a reducir el valgo dinámico. Asegurar que la rodilla empuje contra la liga sin pivotar. |
| Liga proximal vs distal | Proximal al muslo = palanca corta, menor exigencia, para iniciar control; distal (tobillo) = mayor brazo de palanca y demanda, introducir cuando el control lo permita. |
| Anclaje fijo (4 direcciones) | Flexión con anclaje posterior, extensión anterior, abducción medial, aducción lateral; anclaje firme, sin torsión ni compensación lumbar. |
| Vendaje patelar (McConnell/kinesio) | Adyuvante SELECTIVO para analgesia de corto plazo que facilite cargar y ejercitar; su efecto puede ser en parte sensorial y no supera al placebo en activación muscular. NO corrige la alineación/estructura de forma garantizada ni sustituye el ejercicio; reevaluar su utilidad individual y retirarlo si no aporta. |
| Ortesis plantar | Adyuvante SELECTIVO: considerar sobre todo si hay signos del pie (p. ej. pronación marcada) o dolor con la carrera; efecto de corto plazo, no tratamiento aislado ni corrección estructural garantizada. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio ni de la educación. En el dolor patelofemoral el pilar es la carga progresiva + educación; las guías desaconsejan basar el tratamiento en modalidades pasivas (no usarlas como núcleo). Revisar piel, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos y antecedente quirúrgico.

| Modalidad | Decisión y seguridad |
|---|---|
| Láser / fotobiomodulación | Opcional, solo para analgesia puntual que facilite el ejercicio; objetivo definido, manual verificado y protección ocular. No rutinario; evitar sospecha de infección o zona tumoral. |
| TECAR atérmica | Opcional para analgesia; NO aplicar modo térmico/radiofrecuencia/diatermia sobre material de fijación si hubo cirugía, ni sin validar equipo/indicación. El modo atérmico no es garantía por sí mismo. |
| Crioterapia | Selectiva tras actividad si hay molestia; 10–15 min orientativos, barrera y vigilancia cutánea; evitar hipersensibilidad al frío. |
| TENS | Analgesia selectiva para facilitar función; piel íntegra y sensibilidad adecuada; no enmascarar signos de alarma. |
| Ultrasonido terapéutico | No recomendado como tratamiento del dolor patelofemoral (sin beneficio demostrado); no usar de rutina ni como núcleo. |
| Electroestimulación de cuádriceps (NMES/EMS) | El CPG recomienda EN CONTRA de la electroestimulación como tratamiento del dolor patelofemoral; no usar como núcleo ni de rutina. A lo sumo, coadyuvante puntual de la activación voluntaria en déficit marcado, nunca en sustitución del ejercicio. |
| Terapia manual aislada / movilizaciones | No usar de forma aislada ni como tratamiento principal; solo coadyuvante puntual junto al ejercicio si está justificado. |
| Punción seca | No recomendada para el dolor patelofemoral; solo si hay indicación independiente cribada y autorizada. |
| Biofeedback por EMG o alineación visual | No recomendado para aumentar el ejercicio; el control se entrena con tareas funcionales. |
| Ondas de choque | No indicadas para el dolor patelofemoral; reservar a indicación independiente (p. ej. tendinopatía) con valoración especializada. |

No modificar las políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no está comprobada. Ningún agente sustituye el ejercicio ni debe ocultar signos de complicación.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender la intervención y documentar. Las banderas rojas prevalecen sobre cualquier EVA o semáforo.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hipoxemia o deterioro respiratorio: llamar 911; no trasladar conduciendo. (URGENCIA) |
| Compromiso neurovascular / lesión aguda grave | Trauma con deformidad, incapacidad súbita de apoyar o extender, pie frío/pálido/azulado o pérdida de pulso/sensibilidad: no cargar ni probar; urgencias inmediatas. (URGENCIA) |
| Infección articular / sistémica grave | Rodilla caliente, roja, muy dolorosa con derrame y fiebre/escalofríos, o deterioro general marcado con confusión, colapso o disnea: derivar sin demora; activar 911 si colapso/disnea. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Trombosis venosa profunda | Hinchazón unilateral nueva de pantorrilla/muslo, dolor o sensibilidad, calor; puede NO doler. Suspender la sesión y derivar a valoración médica urgente el mismo día (idealmente inmediata; no esperar la siguiente cita). No masaje, estiramiento, ejercicio provocador, calor ni presoterapia. No usar Homans para descartar ni descartar por ausencia de dolor. |
| Inestabilidad/luxación rotuliana | La rótula se "sale"/zafa, aprensión lateral o episodios de fallo con desplazamiento: NO es dolor patelofemoral; proteger y valorar (manejo propio, a veces quirúrgico). |
| Bloqueo o atrape mecánico verdadero | La rodilla se traba y no estira: sospechar meniscal/condral/cuerpo libre; no forzar, derivar. |
| Derrame recurrente | Se hincha de forma repetida con la actividad: reevaluar diagnóstico y carga; derivar si persiste. |
| Bandera sistémica/tumoral | Dolor nocturno constante, síntomas sistémicos, masa o pérdida de peso (sobre todo en adolescente): derivar sin demora. |

**⚠️ ÁMBAR:** dolor persistente que limita el ejercicio bien dosificado, valgo que no mejora, molestia creciente del tejido anterior o falta de progreso pese a un programa bien conducido: reevaluar técnica, carga, adherencia, diagnóstico y diferenciales; no esperar semanas para ajustar. En menores, mantener bajo el umbral para cribar cadera.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización, actividades provocadoras (escaleras, cuclillas, carrera, sedestación), respuesta a 24 h, función percibida, episodios de fallo/aprensión y cambios recientes. |
| O | ROM A/P, derrame, fuerza Sinergia por grupo/lado, control del valgo en sentadilla/step-down/aterrizaje/monopodal, marcha y pruebas realizadas. |
| A | Fase orientativa e irritabilidad, déficits reales (cuádriceps/glúteo/control), criterios cumplidos, diferenciales a vigilar y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, arco, resistencia, posición de liga, series, reps, tiempo, RPE, vendaje/ortesis si se usó, educación; diferenciar clínica/casa y la respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión confirmar diagnóstico, seguridad, respuesta previa y criterio para cada actividad. En el alta documentar objetivos alcanzados y plan de mantenimiento/prevención; el alta de vida diaria no equivale a autorización deportiva.

### Fuentes

- Willy RW, Hoglund LT, Barton CJ, et al. Patellofemoral Pain: Clinical Practice Guidelines (APTA, Academy of Orthopaedic Physical Therapy), J Orthop Sports Phys Ther 2019;49(9):CPG1-CPG95, https://www.jospt.org/doi/10.2519/jospt.2019.0302 ; PubMed https://pubmed.ncbi.nlm.nih.gov/31475628/ . [A] Identidad reconfirmada por búsqueda (2026-12-10): búsqueda de literatura 1960–mayo 2018; sustenta ejercicio progresivo (cadera + rodilla), vendaje/ortesis como adyuvantes, y EN CONTRA de ultrasonido, electroestimulación, manipulación/terapia manual aislada, punción seca y biofeedback como tratamiento del dolor patelofemoral. Texto completo no abierto.
- Collins NJ, Barton CJ, van Middelkoop M, et al. 2018 Consensus statement on exercise therapy and physical interventions (orthoses, taping and manual therapy) to treat patellofemoral pain (5th International Patellofemoral Pain Research Retreat, Gold Coast 2017). PubMed https://pubmed.ncbi.nlm.nih.gov/29925502/ . [A] Terapia de ejercicio (combinada cadera+rodilla) e intervenciones combinadas, ortesis plantares recomendadas; movilizaciones aisladas y agentes electrofísicos no recomendados. Identidad conforme a conocimiento de dominio; no reconfirmada hoy.
- Nascimento LR, Teixeira-Salmela LF, et al. Hip and Knee Strengthening Is More Effective Than Knee Strengthening Alone for Reducing Pain and Improving Activity in Individuals With Patellofemoral Pain: Systematic Review With Meta-analysis. J Orthop Sports Phys Ther 2018;48(1):19-31, https://www.jospt.org/doi/10.2519/jospt.2018.7365 . [A] Base del énfasis cadera+rodilla; metaanálisis con heterogeneidad. Identidad conforme a conocimiento de dominio; no reconfirmada hoy.
- Esculier JF, Bouyer LJ, Dubois B, et al. Patellofemoral pain: one-year results of a randomized trial comparing hip exercise, knee exercise, or free activity. PubMed https://pubmed.ncbi.nlm.nih.gov/31846113/ . [A] Mejoras en los tres grupos a 1 año; apoya programa de ejercicio y educación/modificación de carga. Identidad conforme a conocimiento de dominio; no reconfirmada hoy.
- Heiderscheit BC, Chumanov ES, Michalski MP, et al. Effects of step rate manipulation on joint mechanics during running. Med Sci Sports Exerc 2011;43(2):296-302, https://pubmed.ncbi.nlm.nih.gov/20581720/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC3022995 . [B] Identidad reconfirmada por búsqueda (2026-12-10). Estudio biomecánico en corredores recreativos sanos: incrementos sutiles del ritmo de paso (±5–10%) reducen la carga de cadera y rodilla. Evidencia de laboratorio a corto plazo, NO ensayo de tratamiento en dolor patelofemoral; la cadencia se maneja como ensayo individual por respuesta, no como porcentaje obligatorio. Texto completo no abierto.
- Lenhart RL, Thelen DG, Wille CM, et al. Increasing running step rate reduces patellofemoral joint forces. Med Sci Sports Exerc 2014;46(3):557-564, https://pubmed.ncbi.nlm.nih.gov/23917470/ . [B] Identidad reconfirmada por búsqueda (2026-12-10). Aumentar el ritmo de paso reduce la fuerza patelofemoral (modelo musculoesquelético); apoya la DIRECCIÓN de la reeducación de cadencia, no una dosis fija. Texto completo no abierto.
- Lankhorst NE, van Middelkoop M, et al. 5- to 8-year course and prognosis of patellofemoral pain. Osteoarthritis and Cartilage, https://www.oarsijournal.com/article/S1063-4584(15)00734-7/fulltext . [B] >50% con síntomas persistentes a 5–8 años; peor pronóstico con mayor duración y peor función basal. Identidad conforme a conocimiento de dominio; no reconfirmada hoy.
- ESSKA Consensus on first-time patellar dislocation (2024), https://cdn.ymaws.com/www.esska.org/resource/resmgr/docs/consensus_projects/2024_FTPM_Compete_Report.pdf ; Patella Dislocation, StatPearls, https://www.ncbi.nlm.nih.gov/books/NBK538288/ . [A/B] Base de la diferenciación con inestabilidad/luxación (aprensión, J-sign) y de la derivación; fiabilidad interevaluador limitada de J-sign/aprensión (cribado, no certeza). Identidad conforme a conocimiento de dominio; no reconfirmada hoy.
- Patellofemoral Pain Syndrome, AAFP 2019, https://aafp.org/pubs/afp/issues/2019/0115/p88.html ; Anterior Knee Pain: State of the Art, https://pmc.ncbi.nlm.nih.gov/articles/PMC9339054/ . [B] Diferenciales de dolor anterior de rodilla (tendinopatía, grasa de Hoffa, plica, Osgood-Schlatter/Sinding-Larsen, referido, banderas). Identidad conforme a conocimiento de dominio; no reconfirmada hoy.

**Nota interna (no visible en el lector):** revisión de literatura dirigida, NO revisión sistemática completa. **Rev02 (2026-12-10):** (1) se RETIRÓ la cita "Gait Retraining for Patellofemoral Pain in Runners: An Umbrella Review (2026)" (fuente futura no confirmada, texto no accesible) conforme a T4 y a la resolución 07; la reeducación de cadencia/carrera se reencuadra como ENSAYO INDIVIDUAL por respuesta, SIN porcentaje obligatorio, anclada en su DIRECCIÓN a literatura biomecánica clásica cuya identidad se reconfirmó por búsqueda (Heiderscheit 2011, Lenhart 2014) — evidencia de laboratorio a corto plazo, no un ensayo de tratamiento en dolor patelofemoral. (2) El semáforo se reencuadra por LÓGICA de respuesta a 24 h (T1): los cortes numéricos (VERDE ≤4, ÁMBAR >4–6, ROJO >6) son propuesta conservadora [B/D] del documento original, subordinada a la lógica, no un número universal; no se convierte un 4/10 en permiso automático ni un 6/10 aislado en emergencia. (3) La TVP se realineó al tier "suspender y derivar el mismo día" (T2), reservando el marcador de URGENCIA 911 para la embolia pulmonar, el compromiso neurovascular y la emergencia sistémica; la actuación (no masaje/estiramiento/calor/presoterapia, no Homans) se conserva. El criterio de fuerza ≥90% lado a lado es una comparación clínica de la clínica [D], NO un umbral de alta universal, NO LSI instrumentada ni certificable con la escala Sinergia 0–10; la simetría no basta (debilidad bilateral o contralateral desentrenado la inflan) → para retorno de alta demanda, medir con método objetivo o derivar (T3). El isométrico wall-sit 5 × 45 s es del documento original; el resto de series/reps/tempo/RPE/frecuencia son propuestas orientativas [B]. Verificación por búsqueda (resúmenes, sin abrir texto completo) el 2026-12-10 de Willy 2019, Heiderscheit 2011 y Lenhart 2014; las demás fuentes conservan identidad conforme a conocimiento de dominio y NO fueron reconfirmadas hoy. Clasificación: (A) recomendación de fuente; (B) propuesta clínica/dosis orientativa; (C) decisión del clínico/cirujano; (D) política conservadora de la clínica. Preservar seguridadClinica y PROTO_LIB; candidato NO validado para uso clínico/producción.
- Guía original Sinergia: Guia_Master_Senior_Patelofemoral (documento maestro de referencia, 3 páginas; Carlos Fernando Aranda González, Céd. Prof. 10940863). Se conserva la diferenciación patelofemoral vs inestabilidad, los aggravantes, el papel central de la liga por arriba de la rodilla, el semáforo, el mapa M1–M5, los criterios de retorno y las señales de alarma; se eleva a registro profesional, se amplían los diferenciales de dolor anterior de rodilla y la derivación, se organiza por irritabilidad/criterios, y se distingue la fuerza clínica Sinergia de la LSI instrumentada.
## 🦵 RODILLA — nota transversal de referencia (LCA, menisco y tendón rotuliano)

> **Nota de uso:** material de referencia para que el fisio ubique fase, restricciones y si el paciente va en tiempo. NO es prescripción automática: el cirujano manda sobre carga/ROM (sobre todo en reparación meniscal y lesiones concomitantes). La evidencia en rehabilitación de rodilla es desigual: fuerte para criterios de retorno al deporte en LCA (Grindem 2016), débil/consenso para menisco (EU-US 2024, mayoría GRADE C-D). Los tiempos son orientativos; **la progresión es por CRITERIOS, no por calendario** (van Melick 2016).

---

### Notas transversales de incertidumbre (marcar al afinar)
1. **Tiempos = orientativos, criterios = mandan.** Los rangos de semanas varían ampliamente entre instituciones; progresar por metas objetivas (van Melick 2016).
2. **LCA — OKC de cuádriceps:** los protocolos antiguos lo prohibían; la evidencia actual lo respalda como seguro y beneficioso desde ~6 sem en arco protegido. Área de desacuerdo residual.
3. **LCA — umbral de carrera:** 70% vs 80% de cuádriceps LSI según fuente; 80% sostenido es más defendible.
4. **LSI sobreestima** la recuperación (el lado sano también se debilita tras LCA) — comparar con basal pre-lesión cuando haya datos.
5. **Menisco:** evidencia mayormente GRADE C-D; el cirujano define carga/ROM por el TIPO y PATRÓN de rotura. No aplicar un protocolo genérico de reparación sin saber el tipo.
6. **Thessaly:** amplio rango de sens/esp entre el estudio original y los pragmáticos — no tratarlo como test definitivo.
7. No encontré una guía de práctica clínica JOSPT 2023-2024 formal y completa solo de fases de LCA; la referencia de fases más sólida sigue siendo van Melick 2016 + MOON + Grindem 2016 para retorno.
---
## 🦵 RODILLA — prótesis / artroplastia (TKA · nota de UKA)

Protocolo de consulta para fisioterapeutas (TKA/UKA · guía postoperatoria integral · revisión de seguridad 2026). La artroplastia sustituye las superficies articulares dañadas; la prioridad es recuperar **extensión, flexión, fuerza y marcha**. Aplicar según la técnica quirúrgica, el estado de la herida, las comorbilidades y la **orden del cirujano**. No es una prescripción universal: las ventanas y las dosis son orientativas, no umbrales validados.

### Primero — lo que hay que entender
- **TKA (reemplazo total):** se reemplaza toda la articulación. Lo más común. En casos no complicados suele permitirse **apoyo según tolerancia** desde el inicio.
- **UKA (reemplazo unicompartimental):** se reemplaza un solo compartimento; puede recuperar antes, **pero no se acelera por calendario**.
- Antes de progresar, **confirmar la carga permitida, las restricciones y los procedimientos asociados** (revisión, reparación, fractura, fijación y estabilidad). No deducir la carga solo por la cementación. La semana es una referencia, no una autorización automática.

### Semáforo del dolor y respuesta a 24 h
_Umbral específico de esta patología (TKA). Las banderas rojas prevalecen siempre sobre el semáforo._

| Nivel | Qué hacer |
|---|---|
| VERDE ≤3/10 | Dolor tolerable que cede, sin aumento de derrame ni pérdida de ROM al día siguiente: progresar. |
| AMARILLO 4–5/10 | Mantener o reducir carga, rango o volumen; reevaluar si aumenta el calor o el edema. |
| ROJO >5/10 | Suspender el ejercicio provocador y valorar. Fiebre, herida con secreción o pantorrilla hinchada requieren atención urgente, **independientemente del dolor**. |

### Línea de tiempo — hitos orientativos
_Alineada a las 6 ventanas. Las semanas son orientación; el avance es por criterios._

| Ventana | Hito orientativo |
|---|---|
| Sem 0–2 | Extensión hacia 0°; flexión cercana a 90° según tolerancia. |
| Sem 2–4 | Reducir ayudas si la marcha es segura y sin fallo de rodilla. |
| Sem 4–6 | Flexión alrededor de 110°; marcha progresivamente simétrica. |
| Sem 6–8 | Marcha sin compensaciones relevantes; escalón bajo controlado. |
| Sem 8–12 | Escaleras alternadas si hay control y fuerza suficientes. |
| Mes 3+ | Actividad de bajo impacto y fuerza progresiva; alta individualizada. |

### SEM 0–2 — Movimiento y edema
**Apoyo / muletas:** Andador o muletas; apoyo según autorización y tolerancia. Practicar transferencias y marcha corta frecuente.

**⚠️ UKA (0–2):** puede recuperar movilidad/activación antes; confirmar carga autorizada, herida y control muscular. _(orientación clínica extrapolada, no hito validado específico de UKA)_

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú por grupo muscular: elegir según el déficit del paciente; no es obligatorio hacer todos._
>
> **Movilidad**
>
> - **Extensión pasiva** — talón sobre rodillo, rodilla libre; progresar el tiempo sin dolor agudo. Prono con la pierna colgando solo si tolera y está autorizado.
>     - Duración: 3–5 min
>     - Frecuencia: 3–5 veces/día
> - **Flexión asistida** — deslizamiento de talón en supino o sentado con ayuda de la pierna contraria.
>     - Series × repeticiones: 2–3 × 10
>     - Frecuencia: varias veces/día
>
> **Fuerza de rodilla**
>
> - **Cuádriceps — activación isométrica (quad sets)** — contracción isométrica de cuádriceps.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5–10 s
> - **Extensión activa de rodilla** — extensión corta sobre rodillo y extensión sentada sin carga si tolera.
>     - Dosis del bloque: 2 × 8–12
> - **Elevación de pierna recta (SLR)** — en supino, solo sin lag de extensión relevante; si hay lag, asistir y priorizar la activación.
>     - Series × repeticiones: 2 × 8–12
>
> **Cadera**
>
> - **Cadera sin liga** — abducción y aducción deslizando el talón; flexión de cadera con la rodilla cómoda; extensión de cadera en bipedestación con apoyo.
>     - Series × repeticiones: 2 × 10
> - **Glúteo** — isométricos de glúteo.
>     - Series × repeticiones: 2 × 10
> - **Puente** — puente corto bilateral si tolera.
>
> **Tobillo y pie**
>
> - **Movilidad de tobillo** — bombeo de tobillo, frecuente.
>     - Repeticiones: 20–30
> - **Movilidad distal** — bombas de tobillo, círculos suaves, inversión/eversión activa y flexión/extensión de dedos.
>     - Series × repeticiones: 2 × 15–20
>     - Frecuencia: varias veces al día
> - **Sóleo** — elevación de talones sentado, sin carga adicional y con flexión cómoda.
>     - Series × repeticiones: 2 × 12–15
> - **Pie (intrínsecos)** — trípode plantar sentado.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Estiramientos**
>
> - **Estiramiento de gastrocnemio** — en supino, rodilla extendida y toalla en el antepié, dorsiflexión suave; sin dolor de pantorrilla ni tensión sobre la herida.
>     - Series × tiempo: 2–3 × 20 s
>
> **Función**
>
> - **Transferencias y marcha** — transferencia desde silla alta, cambios de peso con apoyo, marcha talón-punta; según tolerancia.
>     - Duración del bloque: 3–5 min
>
> **🚫 TODAVÍA NO**
>
> No forzar rangos, movilización patelar agresiva ni presión sobre la herida. No SLR con déficit de extensión activo sin asistencia; no pesos distales altos, sentadilla profunda, prensa pesada, zancadas, pivotes, impacto ni equilibrio sin apoyo. Evitar el reposo prolongado en flexión (la elevación temporal en flexión para el edema puede indicarse sin descuidar la extensión). No inmersión con herida abierta.

- **Criterios para avanzar** — herida estable, edema controlable, extensión en progreso, activación de cuádriceps y transferencias seguras. No exigir 90° como condición rígida.

### SEM 2–4 — Activación y fuerza inicial
**Apoyo / muletas:** Reducir ayudas solo si no hay claudicación marcada, fallo de rodilla ni inseguridad.

**⚠️ UKA (2–4):** retirar ayudas antes solo si la marcha es segura, sin fallo y con respuesta estable. _(orientación clínica extrapolada)_

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú por grupo muscular: elegir según el déficit del paciente; no es obligatorio hacer todos._
>
> **Fuerza de rodilla**
>
> - **Extensión de rodilla (OKC, cadena abierta)** — sentado, extensión activa de 90° hacia 0° según tolerancia; añadir resistencia ligera si hay control y buena respuesta.
>     - Series × repeticiones: 2–3 × 10–15
> - **Extensión terminal (TKE)** — liga anclada delante a la altura de la rodilla, por detrás de la rodilla operada; extender desde ligera flexión sin hiperextender.
>     - Series × repeticiones: 2–3 × 12
>
> **Cadera**
>
> - **Cadera con liga proximal** — minibanda por encima de las rodillas: abducción sentada, clamshell, puente con abducción suave.
>     - Series × repeticiones: 2–3 × 10–15
> - **Cadera en cuatro direcciones** — de pie con apoyo, liga anclada proximal al muslo: flexión, extensión, abducción y aducción hacia neutro; sin rotar la pelvis.
>     - Series × repeticiones por dirección: 2 × 10
> - **Aductores** — presión suave de una pelota entre los muslos.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Tobillo y pie**
>
> - **Tibial anterior** — sentado, liga ligera anclada: dorsiflexión; estabilizando la rodilla.
>     - Series × repeticiones: 2 × 12–15
> - **Tibial posterior** — sentado, liga ligera anclada: inversión con ligera flexión plantar; estabilizando la rodilla.
>     - Series × repeticiones: 2 × 12–15
> - **Peroneos** — sentado, liga ligera anclada: eversión; estabilizando la rodilla.
>     - Series × repeticiones: 2 × 12–15
> - **Gastrocnemios** — elevación bilateral de talones con apoyo de manos y rodillas extendidas.
>     - Series × repeticiones: 2–3 × 12–15
> - **Sóleo** — sóleo sentado con rodillas flexionadas a tolerancia.
>     - Series × repeticiones: 2–3 × 12–15
> - **Musculatura intrínseca del pie** — short foot sentado o de pie asistido, separación de dedos.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **Estiramientos y movilidad**
>
> - **Estiramiento de gastrocnemio y sóleo** — apoyo en pared; rodilla recta para gastrocnemio y flexionada para sóleo.
>     - Dosis del bloque: 2–3 × 20–30 s
> - **Estiramientos de isquiotibiales y flexores de cadera** — suaves; dosificación individualizada (sin cifra especificada en el protocolo).
> - **Movilidad de dorsiflexión rodilla-a-pared** — realizar según tolerancia.
>     - Series × repeticiones: 2 × 10
>
> **Equilibrio y marcha**
>
> - **Marcha y equilibrio — bloque de opciones** — step-up con barandal; transferencias laterales y anteroposteriores; tándem asistido. Seleccionar la modalidad y la dosis según el ejercicio elegido y el control del paciente.
>     - Altura del step-up: 5–10 cm
>     - Dosis del bloque (alternativas): 2 × 8 o 3 × 20 s
>
> **Función y cadena cerrada**
>
> - **Cadena cerrada** — sentadilla parcial 0–45°, sit-to-stand de silla alta, prensa bilateral ligera si tolera.
>     - Series × repeticiones: 2–3 × 8–12
>
> **Cardiovascular**
>
> - **Bicicleta** — sillín alto, balanceos parciales y luego vuelta completa sin forzar.
>     - Duración: 5–10 min
>
> **🚫 TODAVÍA NO**
>
> No retirar ayudas por fecha. No prensa pesada, sentadilla profunda, zancada larga, step-down alto, resistencia distal intensa ni bicicleta con resistencia alta si no hay control. No pivotes, impacto, estiramientos forzados ni masaje profundo sobre la herida o la pantorrilla dolorosa. No piscina hasta el cierre de la herida y la autorización.

- **Criterios para avanzar** — extensión cercana a 0°, flexión progresiva, marcha segura, sentarse y levantarse con control; respuesta estable a 24 h.

### SEM 4–6 — Fuerza y control multiplanar
**Apoyo / muletas:** Marcha con la menor ayuda que permita un patrón seguro; entrenar terreno llano y escalones.

**⚠️ UKA (4–6):** individualizar la resistencia y el rango por fuerza, control, edema y tolerancia. _(orientación clínica extrapolada)_

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú por grupo muscular: elegir según el déficit del paciente; no es obligatorio hacer todos._
>
> **Fuerza de rodilla**
>
> - **Cuádriceps (extensión de rodilla)** — extensión sentada con liga o tobillera ligera; descenso controlado.
>     - Series × repeticiones: 2–3 × 10–15
>     - Tempo de descenso: 2–3 s
> - **Isquiotibiales (flexión de rodilla)** — curl de rodilla de pie o sentado; descenso controlado.
>     - Series × repeticiones: 2–3 × 10–15
>     - Tempo de descenso: 2–3 s
>
> **Cadera**
>
> - **Liga distal en cadera** — anclaje bajo y banda al tobillo: flexión, extensión, abducción y aducción controladas; iniciando con apoyo bilateral de manos.
>     - Series × repeticiones por dirección: 2–3 × 10–12
> - **Movimientos compuestos** — abducción + extensión diagonal; flexión + abducción diagonal; retorno lento a neutro; evitando la torsión de rodilla y la compensación lumbar.
>     - Series × repeticiones: 2 × 10
> - **Desplazamientos con liga** — pasos laterales con banda sobre las rodillas (progresar a tobillos si hay control); caminata diagonal corta con banda proximal.
>     - Dosis del bloque: 2 × 6–10 pasos
>
> **Tobillo y pie**
>
> - **Tobillo con resistencia** — dorsiflexión, inversión y eversión con liga moderada; además, elevación de puntas con apoyo (sin dosis propia especificada), manteniendo la alineación sin rotar la rodilla.
>     - Series × repeticiones (dorsiflexión/inversión/eversión): 3 × 12–15
> - **Gastrocnemios** — talones de pie bilateral.
>     - Series × repeticiones: 3 × 12–15
>     - Tempo de descenso: 3 s
> - **Sóleo** — sóleo sentado con carga ligera sobre los muslos, lejos de la herida.
>     - Series × repeticiones: 3 × 12–15
> - **Control plantar** — trípode plantar en mini-sentadilla.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Core / estabilización**
>
> - **Estabilización lumbopélvica** — transferencias laterales, Pallof press con apoyo estable.
>     - Series × repeticiones: 2–3 × 10–12
>
> **Estiramientos y movilidad**
>
> - **Flexibilidad global** — tríceps sural, isquiotibiales, aductores y flexores de cadera; cuádriceps suave solo con herida cicatrizada y flexión tolerada.
>     - Series × tiempo: 2–3 × 30 s
>
> **Equilibrio y marcha**
>
> - **Escalones / equilibrio** — step-up 10–15 cm, step-down bajo asistido, balance monopodal con apoyo, alcance corto en tres direcciones.
>     - Series: 2–3
>
> **Función y cadena cerrada**
>
> - **Fuerza funcional** — sentadilla 0–60°, prensa bilateral, puente progresivo, bisagra de cadera, sit-to-stand de silla estándar.
>     - Series × repeticiones: 2–3 × 8–12
>
> **Cardiovascular**
>
> - **Cardiovascular** — bicicleta a resistencia baja; marcha por intervalos.
>     - Duración: 10–20 min
>
> **🚫 TODAVÍA NO**
>
> No impacto, pivotes, sentadilla profunda con carga alta, prensa máxima, descenso de escalón sin control, zancadas profundas ni apoyo unipodal inestable sin asistencia. No aumentar carga y rango a la vez; evitar la resistencia distal si provoca dolor, fallo o compensación.

- **Criterios para avanzar** — ROM funcional en progreso (flexión alrededor de 100–110°), control de escalón bajo, ausencia de fallo y derrame estable.

### SEM 6–8 — Fuerza unilateral y marcha
**Apoyo / muletas:** Marcha independiente cuando sea segura; practicar escaleras con barandal.

**⚠️ UKA (6–8):** progresar el trabajo unilateral y la función **por criterios, no por ser UKA**. _(orientación clínica extrapolada)_

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú por grupo muscular: elegir según el déficit del paciente; no es obligatorio hacer todos._
>
> **Fuerza de rodilla**
>
> - **Extensión de rodilla** — máquina, polea o liga con resistencia progresiva; manteniendo la extensión terminal activa.
>     - Series × repeticiones: 3 × 8–12
>     - RPE: 5–7/10
> - **Prensa y sentadilla** — prensa bilateral a unilateral asistida; sentadilla a caja y split squat corto con apoyo.
>     - Series × repeticiones: 3 × 8–12
>
> **Cadera**
>
> - **Cadera con liga distal** — cuatro direcciones y diagonales con banda al tobillo; progresar la tensión sin perder la alineación.
>     - Series × repeticiones: 3 × 10–15
> - **Cadera en apoyo** — con la pierna operada de apoyo, mover la contralateral con liga ligera en cuatro direcciones; con control de pelvis y rodilla.
>     - Series × repeticiones: 2 × 8–10
>
> **Cadena posterior**
>
> - **Cadena posterior** — puente unilateral asistido, peso muerto rumano bilateral, curl femoral, elevación de talones.
>     - Series × repeticiones: 3 × 10–12
>
> **Control excéntrico**
>
> - **Control excéntrico** — step-down 10–15 cm (el tempo de descenso corresponde al step-down); step-up lateral.
>     - Series × repeticiones: 2–3 × 8–10
>     - Tempo de descenso (step-down): 3 s
>
> **Tobillo y pie**
>
> - **Gastrocnemios** — elevaciones de talón de bilateral a unilateral asistida, rodilla recta.
>     - Series × repeticiones: 3 × 10–15
> - **Sóleo** — sóleo sentado con carga progresiva o de pie con ligera flexión.
>     - Series × repeticiones: 3 × 10–15
> - **Tibiales y peroneos** — liga más resistente o polea ligera; además, elevación de puntas apoyado en pared; balance monopodal con alcance anterior/lateral y trípode plantar.
>     - Series × repeticiones: 3 × 10–15
>
> **Equilibrio y propiocepción**
>
> - **Propiocepción** — balance monopodal, alcances, marcha lateral y hacia atrás supervisada.
> - **Reeducación de la marcha** — practicar contacto de talón, avance tibial y despegue sin compensación; dosificación individualizada (sin cifra especificada en el protocolo).
>
> **Cardiovascular**
>
> - **Cardiovascular** — bicicleta o elíptica si hay acceso seguro.
>     - Duración: 15–25 min
>
> **Estiramientos y movilidad**
>
> - **Movilidad de dorsiflexión rodilla-a-pared** — ejercicio de movilidad de tobillo.
>     - Series × repeticiones: 2 × 10
> - **Estiramientos de gastrocnemio y sóleo** — según déficit.
>     - Dosis del bloque: 3 × 30 s
>
> **🚫 TODAVÍA NO**
>
> No carrera, saltos, cambios bruscos de dirección, prensa o sentadilla a carga máxima, zancadas profundas con control insuficiente ni superficies inestables sin protección. No forzar la flexión profunda ni progresar si reaparece derrame o déficit de extensión.

- **Criterios para avanzar** — marcha sin compensaciones relevantes, escalón bajo controlado, fuerza en progreso y tolerancia a carga moderada sin reacción al día siguiente.

### SEM 8–12 — Fuerza avanzada y función
**Apoyo / muletas:** Marcha sin ayuda si cumple criterios; progresar escaleras alternadas y terreno variable.

**⚠️ UKA (8–12):** progresar resistencia, escaleras y autonomía por **pruebas funcionales y respuesta a 24 h**. _(orientación clínica extrapolada)_

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú por grupo muscular: elegir según el déficit del paciente; no es obligatorio hacer todos._
>
> **Fuerza de rodilla**
>
> - **Cuádriceps** — extensión de rodilla y prensa unilateral; según tolerancia.
>     - Series × repeticiones: 3–4 × 8–12
>     - RPE: 6–8/10
>
> **Cadera**
>
> - **Cadera multiplanar** — liga en los tobillos: pasos laterales, diagonales adelante/atrás, abducción-extensión y flexión-abducción.
>     - Series × repeticiones: 2–3 × 10–15
>
> **Fuerza integrada y potencia**
>
> - **Fuerza integrada** — sentadilla a caja con carga, split squat asistido, peso muerto rumano, hip thrust, step-up con carga ligera.
>     - Series × repeticiones: 3 × 8–12
> - **Excéntrico y potencia funcional** — step-down 15–20 cm según control; levantarse de la silla con subida intencionalmente rápida y bajada lenta, sin impacto.
>     - Series × repeticiones: 2–3 × 8
>
> **Tobillo y pie**
>
> - **Potencia distal sin impacto — elevaciones de talón** — con carga y subida ágil controlada, descenso lento; progresar a unilateral según control. Dosificación individualizada (sin cifra especificada en el protocolo).
> - **Sóleo sentado** — trabajo de sóleo sentado, dentro del bloque de potencia distal sin impacto.
>     - Series × repeticiones: 3 × 8–12
> - **Estabilidad dinámica — bloque de opciones** — eversión/inversión resistida, marcha lateral, alcance multidireccional y transporte de carga ligera; sin pivotes sobre el pie fijo. Seleccionar la modalidad y la dosis según el ejercicio elegido.
>     - Dosis del bloque (alternativas): 3 × 10–15 o 3 × 30 s
>
> **Estiramientos y movilidad**
>
> - **Movilidad específica** — mantener dorsiflexión y extensión de cadera; estirar tríceps sural, isquiotibiales, flexores y aductores según déficit.
>     - Series × tiempo: 2–3 × 30 s
>
> **Equilibrio y propiocepción**
>
> - **Propiocepción** — apoyo monopodal con alcances, perturbaciones suaves, cambios de dirección mediante pasos (sin pivote).
>     - Series × tiempo: 3 × 20–40 s
>
> **Resistencia**
>
> - **Resistencia** — bici o elíptica; caminata en terreno variable, progresando la duración antes que la velocidad (la caminata no toma automáticamente la cifra de bici/elíptica).
>     - Duración (bici/elíptica): 20–30 min
>
> **🚫 TODAVÍA NO**
>
> No carrera, pliometría ni contacto como rutina. Evitar cargas máximas, pivotes rápidos sobre el pie fijo, descensos altos sin control, flexión profunda cargada sintomática y fatiga que comprometa la marcha o el equilibrio. No progresar si hay reacción persistente a 24 h.

- **Criterios para avanzar** — escaleras con control, ROM suficiente para las actividades, mejora documentada de fuerza y pruebas funcionales, sin derrame reactivo.

### MES 3+ — Resistencia y vida normal
**Apoyo / muletas:** Actividad independiente según capacidad, objetivos y autorización médica.

**⚠️ UKA (mes 3+):** actividad de bajo impacto individualizada; **no autorizar impacto por el tipo de prótesis**. _(orientación clínica extrapolada)_

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú por grupo muscular: elegir según el déficit del paciente; no es obligatorio hacer todos._
>
> **Fuerza progresiva**
>
> - **Fuerza progresiva** — prensa, extensión de rodilla, sentadilla, bisagra de cadera, curl femoral y elevación de talón.
>     - Series × repeticiones: 3–4 × 6–12
>     - Frecuencia: 2–3 días/semana
>
> **Cadera**
>
> - **Cadera y control** — trabajo con liga proximal o distal, diagonales, pasos laterales, apoyo unilateral y resistencia progresiva.
>     - Series × repeticiones: 2–3 × 10–15
>
> **Tobillo y pie**
>
> - **Fuerza de tobillo y pie** — gastrocnemio y sóleo con carga progresiva, tibiales y peroneos con liga/polea; manteniendo el control del arco y la propulsión.
>     - Series × repeticiones: 3–4 × 8–15
>     - Frecuencia: 2–3 días/semana
>
> **Función avanzada**
>
> - **Función avanzada** — escaleras, levantarse de distintas alturas, transporte de cargas moderadas, marcha en pendientes suaves.
>
> **Resistencia y movilidad**
>
> - **Actividad de bajo impacto** — caminata, bicicleta, natación con herida cerrada y autorización, golf progresivo; aumentar el tiempo según la respuesta.
> - **Resistencia y movilidad** — caminata en pendientes suaves, bicicleta y escalones según tolerancia; movilidad de tobillo y cadera según déficit.
>
> **🚫 TODAVÍA NO**
>
> Evitar el alto impacto repetitivo, el contacto y los pivotes explosivos como rutina (valorar excepciones con el cirujano). No incrementar bruscamente el volumen, el peso o las pendientes; no entrenar sobre dolor agudo, nuevo derrame o pérdida de función.

- **Criterios para avanzar** — alta individualizada según metas, autonomía, fuerza, ROM y tolerancia funcional.

### Criterios de alta y fuerza Sinergia 0–10
Extensión hacia 0° y flexión funcional individualizada; marcha segura, escaleras según objetivos y transferencias independientes. Complementar con TUG, silla 30 s, velocidad/distancia de marcha y KOOS-JR según disponibilidad.

#### Fuerza — escala comparativa Sinergia 0–10
Registrar la fuerza clínica comparativa **Sinergia 0–10 por grupo muscular y lado**, con **referencia válida = 10** (5/10 ≈ estimación cercana al 50 % de la referencia). Es **estimación clínica**, no dinamometría ni Daniels/MRC. **No convertir** a esas escalas ni **asumir que el lado contralateral está sano**: comparar siempre con el basal; si la referencia es inválida, registrar la limitación.

### Reglas de dosificación y ligas
- Seleccionar **4–8 ejercicios según el déficit**; no realizar todo el catálogo.
- **Fuerza 2–3 días/semana** con recuperación; la movilidad y la marcha pueden ser diarias.
- **Progresar una sola variable a la vez** (repeticiones, tensión, rango, palanca o carga). Si hay reacción a 24 h, volver a la dosis previa.
- RPE = esfuerzo percibido de 0 a 10. Seleccionar también trabajo distal según el déficit.
- **No estirar ni ejercitar una pantorrilla con sospecha de TVP** hasta la valoración urgente.
- Las fechas de incorporación son propuestas clínicas, no requisitos universales.

#### Liga — selección de palanca
| Posición de la liga | Aplicación |
|---|---|
| Sobre las rodillas / muslo | Palanca corta; útil al inicio, para abducción, puente y control de pelvis. |
| Tobillos | Palanca larga; aumenta la demanda de cadera y el control de rodilla. Introducir cuando haya estabilidad y tolerancia. |
| Anclaje fijo | Permite aducción, flexión, extensión y diagonales con resistencia direccional. Ajustar la altura y la dirección de la tracción. |
| Pierna operada de apoyo | Mayor demanda de estabilidad y carga; comenzar con apoyo manual y resistencia baja. |

### Agentes físicos — matriz de decisión
No existe autorización universal por semana. Confirmar herida, sensibilidad, perfusión, anticoagulación, implantes electrónicos y **manual del equipo**. Los agentes **no sustituyen** el ejercicio, la movilidad ni la marcha, y **no deben enmascarar signos de alarma**.

| Modalidad | Decisión clínica y restricciones |
|---|---|
| Crioterapia · preferente | Desde la fase inicial, 10–20 min orientativos con barrera y vigilancia cutánea. Evitar ante hipersensibilidad al frío, isquemia importante o imposibilidad de vigilar la piel. Ajustar la dosis a la tolerancia. |
| NMES / EMS · preferente | Temprano sobre el cuádriceps, electrodos en piel íntegra, contracción visible a la intensidad máxima tolerable, idealmente diaria si está indicada. No aplicar con TVP sospechada, marcapasos a demanda o contraindicaciones del equipo; revisar cáncer activo y sensibilidad. No sobre la herida. |
| TENS · complementario | Analgesia selectiva si facilita el movimiento. Piel íntegra y sensibilidad suficiente; evitar la corriente cerca de dispositivos electrónicos sin autorización, TVP y herida. No enmascarar signos de alarma. |
| Láser / fotobiomodulación · selectivo | No rutinario. Solo con objetivo definido, parámetros y equipo verificados, protección ocular, sin sospecha de infección ni zona tumoral. Herida no cerrada: únicamente protocolo específico autorizado. |
| TECAR / radiofrecuencia / diatermia · restringido — restricción operativa Sinergia (compatibilidad de equipos pendiente) | **No aplicar sobre la zona protésica sin validación específica de compatibilidad** (equipo, implante y componentes, modalidad y criterio clínico); mientras no exista esa validación, **no usar ahí**. Evitar la diatermia térmica sobre la zona protésica y **no asumir que el modo atérmico elimina el riesgo**. No presentar la compatibilidad teórica como permiso. No extrapolar las reglas de onda corta a la TECAR de otro fabricante. |
| Ultrasonido terapéutico · no rutinario — restricción operativa Sinergia (compatibilidad de equipos pendiente) | **No usar de rutina** para la artroplastia o el edema. **No aplicar sobre la zona protésica sin validación de compatibilidad.** Matiz clínico: el metal **no es** una contraindicación universal al ultrasonido convencional, pero los **componentes plásticos y el cemento también requieren precaución**; verificar componentes, modo y manual. Evitar sobre tejido agudo, herida no autorizada o infección sospechada. |
| Ondas de choque · no rutinario | No aplicar sobre la artroplastia reciente ni sobre herida, sospecha de infección o fractura. Solo para una indicación independiente, con valoración especializada y compatibilidad del equipo; revisar la coagulación. |
| Presoterapia / compresión · condicionada | No usar presoterapia de rutina para el edema postoperatorio. No con sospecha de TVP, isquemia significativa o insuficiencia cardiaca descompensada. Diferenciar de la compresión neumática prescrita para profilaxis; respetar las indicaciones médicas. |
| Calor superficial · condicionado | Evitar en rodilla caliente, edema reactivo, sangrado, herida y sensibilidad/perfusión reducida. En fase estable, uso selectivo lejos de tejidos vulnerables si aporta beneficio. |
| CPM / movilización pasiva continua | No usar de rutina en TKA primaria no complicada. Excepciones solo bajo indicación individual del cirujano. |

#### Agentes físicos por fase
- **Ventana 0–2:** crioterapia, elevación y NMES según cribado.
- **Ventanas 2–6 (intermedias):** mantener solo si aportan un beneficio medible; priorizar la fuerza y la marcha.
- **Desde la ventana 6–8:** retirar los agentes que no mejoren la función.
- La **compresión prescrita para la prevención trombótica no se suspende** por este protocolo; no indicar presoterapia ni drenaje como rutina para el edema.

> **ℹ️ Alineación con la política de seguridad de la app:** se conserva la postura operativa conservadora y la alerta de seguridad clínica del expediente. La posibilidad teórica de compatibilidad **no** es un permiso; la armonización global de agentes queda para otra auditoría.

### 🚩 Banderas rojas y actuación
Aplican en **todas las fases**, incluida la de mantenimiento. La intensidad del dolor por sí sola no descarta una complicación. Registrar inicio, evolución, hallazgos, signos vitales si procede y el destino de la derivación.

#### ROJO — emergencia / atención inmediata
| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hemoptisis o deterioro respiratorio: suspender, llamar al 911; no enviar al paciente conduciendo. (URGENCIA) |
| Compromiso neurovascular | Pie frío, pálido o azulado, pulso ausente o claramente reducido, dolor desproporcionado, pérdida súbita de sensibilidad/fuerza: urgencias inmediatas. |
| Fractura, luxación o lesión del aparato extensor | Caída con deformidad, incapacidad súbita de apoyar o de extender activamente, dolor intenso nuevo: no movilizar ni cargar; urgencias. |
| Infección sistémica grave | Fiebre o sospecha de infección con confusión, dificultad respiratoria, colapso o deterioro general marcado: emergencia. |

#### ROJO — suspender y derivar el mismo día
| Sospecha | Hallazgos y actuación |
|---|---|
| Infección / herida | Enrojecimiento en expansión, secreción nueva o persistente, pus, dehiscencia, fiebre/escalofríos, dolor en aumento o calor progresivo. Contactar al cirujano el mismo día; urgencias si no hay acceso oportuno. No esperar a que haya fiebre para derivar. |
| Trombosis venosa profunda (TVP) | Hinchazón unilateral nueva, dolor de pantorrilla o muslo, calor y sensibilidad; no descartar por ausencia de dolor. Suspender ejercicio, masaje, estiramiento, calor y presoterapia; valoración urgente. No usar el signo de Homans para descartar. |
| Hemartrosis / sangrado | Derrame súbito o de crecimiento rápido, hematoma expansivo, sangrado de herida; especial atención en pacientes anticoagulados. Suspender la carga y derivar. |

**⚠️ ÁMBAR — reevaluar y comunicar oportunamente:** deterioro de ROM, derrame recurrente, dolor en reposo que aumenta, fallos de rodilla, nueva alteración sensitiva o ausencia de progreso → reevaluar, reducir carga y coordinar con el cirujano. No esperar varias semanas si la movilidad empeora. El calor leve y el edema esperado pueden ser normales; importa su evolución y su asociación con otros síntomas.

### SOAP y control de sesión
#### Cómo registrarlo en el SOAP
_Guía de documentación. El fisioterapeuta redacta y valida; no se autogeneran hallazgos, dolor, ROM, fuerza, pruebas ni tratamientos no realizados._

| Apartado | Qué registrar |
|---|---|
| S | Síntomas, EVA y respuesta a 24 h. |
| O | ROM activo/pasivo, lag de extensión, edema, fuerza (Sinergia 0–10), marcha y pruebas. |
| A | Fase, irritabilidad y criterios cumplidos. |
| P | Ejercicios elegidos, posición de la liga, carga, series, repeticiones, RPE, agentes y educación. |

#### Antes de iniciar cada sesión
| Comprobar | Registrar / actuar |
|---|---|
| Cirugía y restricciones | Tipo de implante, fecha, abordaje, revisión o reparación asociada, carga autorizada y restricciones del cirujano. |
| Seguridad | Herida, evolución de edema/calor, dolor nuevo, síntomas de pantorrilla o respiratorios, riesgo de caída y medicamentos relevantes. |
| Medidas objetivas | ROM activo/pasivo en grados, déficit de extensión activa, perímetros en puntos fijos, marcha y ayudas, fuerza por grupo y lado. |
| Fuerza Sinergia 0–10 | Referencia válida = 10; 5/10 ≈ estimación cercana al 50 % de la referencia. No convertir a MRC/Daniels ni presentar como dinamometría. Si la referencia es inválida, registrar la limitación. |
| Función | TUG, silla 30 s, velocidad/distancia de marcha y KOOS-JR según capacidad y seguridad. |
| Respuesta a la sesión | Carga, series, repeticiones, rango, palanca, RPE, asistencia y reacción inmediata/24 h. No aumentar la dosis con derrame persistente. |

**Antes de liberar una fase:** confirmar la ausencia de banderas rojas, el cumplimiento de restricciones, el control del movimiento, la tolerancia de la carga y la mejoría funcional. **La semana de calendario es una referencia, no una autorización automática.**

### Alcance
Adaptación ampliada del protocolo aportado por el laboratorio clínico (base 25/11/2026; revisión de seguridad 08/12/2026). Las ventanas y las dosificaciones son **orientativas**, no umbrales validados. Aplicación principal: **TKA primaria no complicada**; la extrapolación a UKA es individualizada. Las restricciones por fase son prudencia clínica de Sinergia, no prohibiciones universales respaldadas por ensayos; **no se verificaron los modelos de equipo de la clínica** ni todas las dosificaciones.

### Fuentes

- APTA. Physical Therapist Management of Total Knee Arthroplasty: Revision 2026. *Phys Ther.* https://doi.org/10.1093/ptj/pzag058 (TKA; no asumir validación de hitos de UKA).
- Houghton PE, Nussbaum EL, Hoens AM. Electrophysical Agents — Contraindications and Precautions (2010). https://pmc.ncbi.nlm.nih.gov/articles/PMC3031347/ (seguridad por modalidad; complementar con el manual del fabricante).
- Arthroplasty, Knee Unicompartmental. StatPearls. https://www.ncbi.nlm.nih.gov/books/NBK538267/ (carga según tolerancia cuando está autorizada; excepciones según hallazgos quirúrgicos).
- AAOS OrthoInfo — Total Knee Replacement; Infection After Joint Replacement. https://orthoinfo.aaos.org/ (signos de alarma y complicaciones).
## 🧩 CARTÍLAGO Y LESIONES OSTEOCONDRALES (rodilla y astrágalo)

> **Documento de referencia clínica — NO es prescripción automática.** La rehabilitación del cartílago es de las MÁS dependientes del procedimiento, la localización, el tamaño del defecto y los gestos quirúrgicos asociados (osteotomía, reconstrucción ligamentaria, meniscectomía). **El protocolo lo marca el cirujano.** Este material sirve para que el fisio: (1) ubique en qué FASE va el paciente, (2) conozca las RESTRICCIONES típicas (carga + rango), (3) detecte si el paciente **va en tiempo** o hay desfase, y (4) identifique BANDERAS ROJAS. Ante cualquier discrepancia con la indicación del cirujano, manda el cirujano. Los números finos están marcados con **[verificar]** porque se consolidaron de resúmenes de literatura, no del texto completo.

---

### 1. Por qué el cartílago es distinto (y por qué la rehab es lenta)

El cartílago articular es **avascular, aneural y alinfático**: no sangra, no duele hasta que se afecta el hueso subcondral, y no tiene vasos que traigan células reparadoras. Se nutre por **difusión del líquido sinovial**, y esa difusión depende del **movimiento y de ciclos de carga/descarga** (efecto esponja). De ahí las dos ideas rectoras de toda la rehab de cartílago:

- **El MOVIMIENTO (ROM/CPM) sin carga NUTRE y MODELA el tejido reparado** → se busca temprano.
- **La CARGA/CIZALLA prematura sobre el tejido inmaduro lo DESTRUYE** (desprende el coágulo, hunde el relleno, delamina el injerto) → se restringe por semanas.

El arte de la rehab de cartílago es **separar estos dos ejes**: dar movimiento sin dar carga, hasta que el tejido tolere la carga. Esto es lo opuesto a muchas cirugías ortopédicas donde carga y movimiento avanzan juntos.

#### 1.1 Las dos variables críticas en cada fase: CARGA (weight-bearing) + RANGO (ROM)

Para **cada** procedimiento y localización, lo que define las restricciones es la **combinación** de:
- **Carga (apoyo del peso corporal):** sin carga (NWB) → toque de dedos (touch-down, ~10%) → carga parcial progresiva (PWB, +~25%/sem) → carga total (FWB).
- **Rango articular bajo carga vs. sin carga:** cuánta flexión se permite, y si esa flexión es con o sin peso encima.

#### 1.2 EL CONCEPTO CLAVE: lesión en ZONA DE CARGA vs. lesión PATELOFEMORAL (son inversas)

Esta es **la distinción que más se confunde** y la que cambia por completo el protocolo. Depende de **dónde** está el defecto porque la biomecánica decide cuándo se "aplasta" el injerto:

**A) Lesión en zona de CARGA tibiofemoral — cóndilo femoral, platillo tibial (y, análogo, cúpula del ASTRÁGALO):**
- Al **estar de pie / apoyar** en extensión, el peso pasa directo por el cóndilo/platillo/astrágalo → el injerto se comprime y cizalla.
- Por eso se **RESTRINGE LA CARGA** semanas (NWB o PWB), **pero SÍ se permite ROM/CPM temprano SIN carga** (sentado/acostado): mover la rodilla no aplasta el cartílago mientras no haya peso encima; al contrario, lo nutre.
- Rodillera a menudo **bloqueada en extensión para la marcha** (para que cuando toque el piso, no cargue en flexión), y se abre para hacer ROM sin carga.

**B) Lesión PATELOFEMORAL — rótula o tróclea (es al REVÉS):**
- Cerca de la **extensión** completa, la rótula **casi no contacta** la tróclea (el cartílago PF está prácticamente "descargado") → **se permite APOYAR el peso TEMPRANO, en extensión** (con rodillera bloqueada en extensión para caminar).
- El problema aquí es la **FLEXIÓN bajo carga**: al flexionar, la rótula se mete en el surco troclear y el **área y la presión de contacto PF aumentan mucho** (sobre todo entre ~30° y ~90°). Eso cizalla el injerto PF.
- Por eso en PF se **RESTRINGE LA FLEXIÓN** (rango de flexión limitado, progresivo, con rodillera), y el fortalecimiento con carga se hace **solo en rangos cercanos a la extensión** (p. ej. sentadillas de arco corto 0–30/0–45°), evitando flexión profunda cargada por semanas/meses.

| | **Carga (apoyo) temprano** | **Flexión bajo carga temprana** | ROM sin carga |
|---|---|---|---|
| **Zona de carga** (cóndilo/platillo/astrágalo) | **NO** — restringida semanas | (irrelevante: no hay carga) | **SÍ**, temprano |
| **Patelofemoral** (rótula/tróclea) | **SÍ** — en extensión | **NO** — restringida (rango limitado) | **SÍ**, pero limitado y progresivo |

> **Regla mnemónica:** en el **cóndilo** restringes el **PESO**; en la **rótula/tróclea** restringes la **FLEXIÓN cargada**. Confundirlas hace fallar el injerto.

#### 1.3 CPM (movilización pasiva continua): en cartílago SÍ, a diferencia de la prótesis

- En **artroplastia total de rodilla (TKA)** el CPM cayó en desuso (no mejora resultados).
- En **cirugía de cartílago** se sigue recomendando ampliamente con **lógica biológica**: el movimiento pasivo repetido aumenta el flujo de líquido sinovial sobre el defecto y **favorece la condrogénesis** del tejido de reparación (más y mejor cartílago en modelos). Pauta típica: **~6 h/día durante 6–8 semanas** [verificar], iniciando a las pocas horas del posoperatorio; si no hay máquina, algunos protocolos sustituyen con **~500 repeticiones de flexo-extensión pasiva ×3/día** [verificar].
- **Honestidad de la evidencia:** el soporte es sobre todo **mecanístico/preclínico (animal) y de protocolos**; la evidencia CLÍNICA de que el CPM mejore los desenlaces de microfractura o ACI es **débil** (p. ej. Marder 2005: Lysholm mejoró igual con y sin CPM). Se usa porque es de bajo riesgo y biológicamente plausible, no porque haya ensayos contundentes. Si el paciente no tiene acceso a CPM, el ROM activo-asistido temprano sin carga es la alternativa razonable.

---

### 2. Biología de maduración POR procedimiento (explica por qué las fases duran distinto)

La duración de las fases NO es arbitraria: sigue a qué tan rápido madura el tejido de cada técnica.

- **Microfractura / estimulación de médula ósea (BMS):** se forma un **coágulo** de células de la médula que se transforma en **fibrocartílago** (tipo I, menos resistente que el hialino tipo II). El coágulo es **muy frágil las primeras semanas** → rehab la MÁS protectora al inicio. Maduración del relleno a lo largo de meses; calidad del tejido inferior y más propenso a degradarse con el tiempo.
- **OAT / OATS / mosaicoplastia (autoinjerto osteocondral):** se trasplantan **cilindros de hueso + cartílago hialino propio**. El cartílago es hialino verdadero desde el día 0, pero el **tapón ÓSEO debe integrarse al hueso receptor** (consolidación ~**6–12 semanas** [verificar]). La carga se gradúa según esa **integración ósea**, no según madurar cartílago → progresión de carga relativamente **más rápida** que microfractura/ACI, pero con respeto al hueso.
- **ACI / MACI (implante de condrocitos autólogos):** se implantan condrocitos cultivados (MACI = sobre matriz de colágeno). Maduración **la más lenta de todas**, en fases: **adhesión/proliferación** (0–~6 sem, tejido blando "como gelatina"), **transición/matriz que llena el defecto** (~7–12 sem), **remodelación** (~3–6 meses) y **maduración/endurecimiento** (~9–12 meses), con remodelado que continúa **hasta 1–3 años** [verificar]. Por eso ACI/MACI tiene **fases largas** y el retorno a impacto es el más tardío.
- **Aloinjerto osteocondral (OCA):** cartílago hialino de **donante** (condrocitos viables) sobre hueso de donante. El cartílago es maduro, pero el **hueso del aloinjerto debe incorporarse al huésped**, y esa **incorporación ósea es MÁS LENTA** que en autoinjerto → restricciones de carga **más conservadoras** y retorno al deporte tardío.
- **Fijación de OCD / osteocondral:** si el fragmento es viable y se fija con tornillos/pins, es **consolidación de hueso-cartílago in situ** (como una fractura intraarticular): se protege carga y flexión hasta que consolide (~6–8 sem), con deporte muy diferido.

---

### 3. Marco de fases por CRITERIOS (no por calendario) — común a todos

Las fechas son orientativas para detectar desfase; **el avance se decide por criterios cumplidos**, no por el día del calendario.

#### Fase 0–1 — PROTECCIÓN y activación (descarga + ROM/CPM)
- **Metas:** proteger el relleno/injerto, controlar derrame y dolor, **recuperar extensión pasiva completa**, reactivar cuádriceps (control, no fuerza), ROM progresivo **sin carga**, nutrir el tejido (CPM/ROM).
- **SÍ:** CPM/ROM pasivo-asistido sin carga; movilización rotuliana; contracciones isométricas suaves de cuádriceps/glúteo; trabajo de cadera y core sin cargar la rodilla; crioterapia y control de edema; marcha con muletas respetando la carga indicada.
- **NO:** apoyar más peso del indicado; flexión profunda bajo carga; cadena cinética abierta resistida agresiva sobre la zona reparada; impacto; pivote; cuclillas/escaleras cargadas.
- **Criterios para avanzar:** derrame mínimo/ausente, **extensión pasiva completa simétrica**, control activo de cuádriceps (elevación de pierna recta sin retraso extensor), ROM dentro de la meta de la fase, dolor controlado.

#### Fase 2 — TRANSICIÓN a carga progresiva y restauración funcional
- **Metas:** llegar a **carga total sin muletas** con marcha normal y sin derrame, ROM completo, iniciar fuerza funcional.
- **SÍ:** progresión de carga según pauta; destete de rodillera/muletas cuando hay control y marcha normal; cadena cerrada en **rangos seguros** (en PF, arcos cercanos a extensión); bicicleta estática sin resistencia → ligera; propiocepción; patrón de marcha.
- **NO:** avanzar si reaparece **derrame o dolor con la carga** (señal de sobrecarga del injerto); impacto; flexión cargada profunda antes de tiempo.
- **Criterios:** **carga total indolora**, marcha simétrica sin muletas, **ROM completo**, sin derrame que reaparezca con actividad, buen control neuromuscular.

#### Fase 3 — FUERZA y resistencia
- **Metas:** recuperar fuerza perdida en la descarga, resistencia, base para impacto futuro.
- **SÍ:** fortalecimiento progresivo (cadena cerrada y abierta en rangos tolerados), resistencia cardiovascular de bajo impacto (bici, elíptica, natación/ caminata), equilibrio avanzado.
- **NO:** correr/saltar/pivotar antes de los hitos del procedimiento (sección 5); progresar con dolor o derrame recurrentes.
- **Criterios:** fuerza aproximándose a **≥80–90% del lado sano**, sin dolor ni derrame con la carga de la fase.

#### Fase 4 — RETORNO a impacto / deporte (muy tardío en cartílago)
- **Metas:** reintroducir impacto gradual (marcha rápida → trote → carrera → pliometría → cambios de dirección → gesto deportivo → contacto/competencia), según ventana del procedimiento.
- **SÍ:** progresión escalonada de impacto con monitoreo de derrame/dolor a las 24 h; criterios funcionales cumplidos.
- **NO:** saltar etapas; volver a competir sin superar pruebas; impacto antes de la ventana biológica (sobre todo ACI/MACI y OCA).
- **Criterios (ver sección 7):** ROM y fuerza **≥90%** del contralateral, pruebas funcionales simétricas, sin derrame tras impacto, progresión de carrera tolerada, **ventana temporal del procedimiento cumplida**.

---

### 4. Restricciones típicas POR PROCEDIMIENTO y LOCALIZACIÓN

> Todas las cifras son **rangos típicos de protocolos de cirujano** y varían con tamaño de lesión y gestos asociados. **[verificar]** contra la indicación del cirujano.

#### 4.1 Microfractura / estimulación de médula ósea (BMS) — el coágulo es frágil

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Tras microfractura / estimulación de médula ósea (coágulo → fibrocartílago; la rehab más protectora al inicio). Carga típica: touch-down/NWB ~2 sem → carga parcial +~25%/sem → carga total ~6-8 sem [verificar] (lesiones >4 cm² se protegen más). Trote ~4-6 meses, impacto/deporte ~6-9 meses [verificar].
>
> **⛔ Contraindicaciones / cuándo derivar:** Derrame y/o dolor que aparecen o aumentan con la carga = sobrecarga/falla del relleno → retroceder y avisar. Bloqueo o resalto mecánico → coágulo/fragmento suelto, referir urgente. TVP (pantorrilla) o infección (fiebre, derrame turbio) → referir urgente.
>
> **⚠️ Precauciones:** Separar CARGA de ROM — el coágulo frágil no debe recibir cizalla al apoyar, pero SÍ movimiento sin carga que lo nutre. Zona de carga (cóndilo/platillo): restringir PESO semanas, ROM/CPM sin carga temprano, rodillera bloqueada en extensión para marcha. Patelofemoral (inverso): apoyar en extensión OK, restringir FLEXIÓN cargada (cadena cerrada solo en arco corto cercano a extensión). En cartílago el CPM SÍ se usa (nutre; ~6 h/día × 6-8 sem) [verificar]. Manda el cirujano.

**Cóndilo femoral / platillo tibial (zona de carga):**
- **Carga:** descarga protegida prolongada. Típico **touch-down/NWB las primeras ~2 semanas**, luego **carga parcial progresiva ~+25% del peso/semana**, llegando a carga total hacia **~6–8 semanas** [verificar]. Lesiones grandes (**>4 cm²**) se protegen más (4–6+ sem de carga restringida) [verificar].
- **ROM/CPM:** **temprano y sin carga** desde el día 1 (CPM ~6 h/día × 6–8 sem). Rodillera a menudo **bloqueada en 0° para la marcha ~6–8 sem** [verificar], abierta para ROM.
- **Lógica:** el coágulo no debe recibir cizalla al apoyar, pero sí movimiento sin carga para que madure a fibrocartílago.

**Patelofemoral (rótula/tróclea) — inverso:**
- **Carga:** **apoyo temprano permitido en EXTENSIÓN** con rodillera bloqueada en extensión.
- **Flexión:** **restringida** (flexión limitada progresiva, evitar flexión cargada profunda ~6–8 sem) para no cizallar; cadena cerrada solo en arco corto cercano a extensión [verificar].

#### 4.2 OAT / OATS / mosaicoplastia (autoinjerto osteocondral) — manda la integración del hueso

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Tras autoinjerto osteocondral (cilindros de hueso + cartílago hialino propio). Carga en cóndilo: NWB/touch-down 0-3/0-4 sem → PWB 25-50% sem 3-6 → carga total ~8 sem (algunos 10-12) [verificar]; ROM temprano permitido. Impacto diferido ~6 meses, deporte ~6-9 meses [verificar].
>
> **⛔ Contraindicaciones / cuándo derivar:** Derrame/dolor que aparecen o aumentan con la carga = sobrecarga del injerto → retroceder y avisar. Bloqueo/resalto → tapón desprendido o cuerpo libre, referir urgente. TVP o infección → referir urgente.
>
> **⚠️ Precauciones:** La progresión de carga sigue la INTEGRACIÓN del tapón ÓSEO (~6-12 sem [verificar]), no la maduración del cartílago. ROM temprano permitido (cartílago hialino propio); rodillera bloqueada en extensión para marcha/sueño ~2-4 sem. Patelofemoral: carga en extensión OK, flexión cargada restringida y rodillera en extensión más tiempo. Varía por tamaño y nº de tapones → manda el cirujano.

- **Carga (cóndilo):** varía por tamaño y nº de tapones. Rango de protocolos: **NWB/touch-down 0–3/0–4 sem → PWB 25–50% sem 3–6 → FWB ~8 sem** (algunos cirujanos más lentos: FWB 10–12 sem) [verificar]. La progresión sigue la **consolidación del tapón óseo**.
- **ROM:** generalmente **movilización temprana** permitida (el cartílago es hialino propio); rodillera bloqueada en extensión para marcha/sueño ~2–4 sem en algunos protocolos [verificar].
- **Impacto/deporte:** impacto diferido a **~6 meses**; retorno al deporte ~6–9 meses según demanda [verificar].
- **Patelofemoral:** mismo principio PF — carga en extensión OK, flexión cargada restringida; rodillera en extensión más tiempo.

#### 4.3 ACI / MACI (condrocitos autólogos) — maduración lenta, fases largas

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Tras implante de condrocitos autólogos (ACI / MACI sobre matriz de colágeno); maduración la MÁS lenta (adhesión 0-6 sem → transición 7-12 sem → remodelación 3-6 m → maduración 9-12 m, remodelado hasta 1-3 años [verificar]). Carga a total ~6(-8) sem; retorno a impacto el más tardío de la biblioteca.
>
> **⛔ Contraindicaciones / cuándo derivar:** Derrame/dolor que aparecen o aumentan con la carga = sobrecarga del injerto → retroceder y avisar. Bloqueo/resalto → injerto desprendido o cuerpo libre, referir urgente. TVP o infección → referir urgente.
>
> **⚠️ Precauciones:** Fases largas por maduración lenta → NO acelerar (frenar al paciente que quiere correr a los 3 meses); impacto/pivote NO antes de ~9 meses, frecuentemente 12-18 meses (PF y lesiones grandes lo más tardío) [verificar]. Extensión bloqueada ~48 h, luego ROM pasivo progresivo + CPM temprano. Patelofemoral: carga más lenta + rodillera con FLEXIÓN LIMITADA bajo carga (~60° en protocolos acelerados [verificar]); marcha en extensión, fortalecimiento en arco corto. Manda el cirujano.

- **Carga (cóndilo/tibiofemoral):** descarga protegida con **progresión ~+25%/semana a carga total hacia ~6(–8) semanas**; destete de rodillera ~sem 6 [verificar]. (Guía clínica JOSPT recomienda **progresión escalonada a carga total en 6–8 semanas** para lesiones de cartílago articular.)
- **ROM/CPM:** **extensión bloqueada las primeras ~48 h**, luego ROM pasivo progresivo + **CPM** temprano; recuperar extensión completa pronto.
- **Patelofemoral (clave):** la carga progresa **más lento** que en tibiofemoral y, sobre todo, se usa **rodillera con FLEXIÓN LIMITADA bajo carga** (p. ej. límite ~**60° para injertos PF** en protocolos acelerados de Ebert/D'Alessandro [verificar]; otros desbloquean la flexión conforme hay control de cuádriceps ~sem 7–12). Marcha en extensión; fortalecimiento en arco corto.
- **Fuerza:** meses **3–6** (recuperar lo perdido en la descarga).
- **Impacto/deporte:** trote **~7–9 meses**, carrera **~9–12 meses**, **impacto/pivote NO antes de ~9 meses** y con frecuencia **12–18 meses**, especialmente PF y lesiones grandes [verificar]. Es el procedimiento con **retorno MÁS tardío** por su maduración lenta.

#### 4.4 Aloinjerto osteocondral (OCA) — más conservador por incorporación ósea lenta

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Tras aloinjerto osteocondral (cartílago hialino + hueso de donante). Más conservador que el autoinjerto porque el hueso del donante se incorpora más lento: touch-down/PWB ~2 sem → ~50% sem 2-8 → carga total ~8-12 sem [verificar]; deporte ~9-12 meses o más (profesionales ~1.2 años [verificar]).
>
> **⛔ Contraindicaciones / cuándo derivar:** Derrame/dolor que aparecen o aumentan con la carga = sobrecarga del injerto → retroceder y avisar. Bloqueo/resalto → injerto desprendido o cuerpo libre, referir urgente. TVP o infección → referir urgente.
>
> **⚠️ Precauciones:** La incorporación del hueso del donante es MÁS LENTA que en autoinjerto → carga más conservadora y retorno tardío. Alta variabilidad entre cirujanos en los tiempos de carga → confirmar el protocolo. Patelofemoral más lento aún (carga en extensión OK, flexión cargada restringida). ROM temprano con rodillera en extensión para marcha. Manda el cirujano.

- **Carga:** **más conservadora que autoinjerto** porque la incorporación del hueso del donante tarda más. Rango de protocolos: **touch-down/PWB ~2 sem → ~50% sem 2–8 → FWB ~8–12 sem** [verificar]. **Alta variabilidad entre cirujanos** (encuesta de 76 cirujanos: desde NWB con FWB a las 12 sem hasta carga según tolerancia inmediata; los de mayor volumen tienden a ser menos restrictivos).
- **ROM:** movilización temprana habitual; rodillera en extensión para marcha.
- **Deporte:** **~9–12 meses o más** (profesionales: tiempo medio de retorno **~1.2 años** [verificar]); PF más lento.

#### 4.5 Lesión osteocondral del ASTRÁGALO (OLT) — zona de carga del tobillo

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Tras cirugía de lesión osteocondral del astrágalo (OLT, zona de carga del tobillo). BMS/microfractura: clásico NWB estricto 6-8 sem [verificar] + ROM de tobillo sin carga temprano; OAT/aloinjerto suele requerir osteotomía maleolar (NWB ~5-6 sem [verificar]). Retorno: BMS ~15 sem a ~5.5 meses (retorno ~76%); AMIC deporte ~6 m, medio ~12 m en >1.5 cm² [verificar].
>
> **⛔ Contraindicaciones / cuándo derivar:** Derrame/dolor que aparecen o aumentan con la carga = sobrecarga → retroceder y avisar. Bloqueo/resalto → fragmento suelto, referir urgente. TVP (riesgo alto por inmovilización/descarga) o infección → referir urgente.
>
> **⚠️ Precauciones:** Zona de carga del tobillo → restringir PESO (NWB) pero ROM de tobillo (dorsi/plantiflexión) sin carga temprano para nutrir y evitar rigidez. Si hay osteotomía maleolar → respetar su consolidación + hardware metálico: capturar en `seguridadClinica`, nada de calor profundo (RF/tecar térmica/onda corta/US térmico) sobre el material. Duración óptima de NWB sin consenso (6-8 sem es tradición, no verdad establecida) [verificar]. Manda el cirujano.

- **BMS/microfractura del astrágalo:** clásico **NWB estricto 6–8 semanas** para proteger el fibrocartílago [verificar]. **Debate actual:** carga temprana vs. tardía — el ECA de **Deal (2019)** mostró mejores puntajes a corto plazo con carga temprana pero **sin diferencia significativa a 2 años**; metaanálisis: **no concluyente**. Tendencia reciente a reanudar carga algo antes, pero muchas series mantienen 6 sem. **ROM de tobillo temprano sin carga** (dorsi/plantiflexión) para nutrir y evitar rigidez.
- **OAT/aloinjerto en astrágalo:** frecuentemente requiere **osteotomía maleolar** para acceder → la rehab también respeta la **consolidación de la osteotomía** (hardware metálico, ver sección 8). NWB ~**5–6 sem** [verificar], luego progresión.
- **AMIC (matriz + BMS) en astrágalo:** deporte competitivo desde **~6 meses**, retorno medio **~12 meses** para lesiones >1.5 cm² [verificar].
- **Retorno al deporte (OLT):** BMS/microfractura **~15 semanas a ~5.5 meses** (tasa de retorno ~**76%**, muchos no al nivel previo); pediátricos con lesiones pequeñas (<10 mm) hasta 100% de retorno [verificar]. OATS: la mayoría retorna pero con menor frecuencia de práctica. **Guía DGOU 2024:** sin ventaja clara de microfractura sobre micro-perforación; trasplante osteocondral para lesiones que fallaron a BMS.

#### 4.6 Osteocondritis disecante (OCD) de rodilla — ESTABLE vs INESTABLE, JUVENIL vs ADULTO

> **📋 Encuadre**
>
> **🎯 Indicaciones:** OCD de rodilla; la distinción ESTABLE/INESTABLE y JUVENIL/ADULTO define todo. Juvenil estable (fisis abiertas) → NO quirúrgico primero (restricción ± descarga/rodillera descargadora ~4-6 sem → carga según tolerancia 6-12 sem). Adulto inestable (fisis cerradas) → fijación del fragmento (tornillos/pins); carga protegida ~6-8 sem, deporte excluido ≥8 meses [verificar].
>
> **⛔ Contraindicaciones / cuándo derivar:** Fragmento inestable/suelto → BLOQUEO articular (referir urgente, posible cirugía). Derrame/dolor que aumentan con la carga → retroceder y avisar. TVP o infección → referir urgente.
>
> **⚠️ Precauciones:** Clasificar bien (estable vs inestable, juvenil vs adulto) porque cambia todo el manejo. Tras fijación: flexión a menudo limitada <90° ~6 sem para proteger la fijación [verificar]; fijación metálica → capturar en `seguridadClinica`, nada de calor profundo (RF/tecar térmica/onda corta/US térmico) sobre el material. Corregir malalineación u inestabilidad ligamentaria concomitante si existe. Evidencia mayormente de bajo nivel. Manda el cirujano.

**Distinción que define todo:**
- **Juvenil (fisis abiertas):** mayoría **estables** → suelen cicatrizar; **tratamiento NO quirúrgico** primero.
- **Adulto (fisis cerradas):** mayoría **inestables/sintomáticas** → suelen requerir cirugía (fijación del fragmento, o reparación si no es viable).

**OCD juvenil ESTABLE (no quirúrgico):**
- Restricción de actividad ± descarga parcial con muletas y/o **rodillera descargadora** ~**4–6 sem**, luego carga según tolerancia **6–12 sem** con ROM y fortalecimiento de bajo impacto de cuádriceps/isquios [verificar]. Objetivo: cicatrización radiográfica antes de volver a impacto.

**OCD INESTABLE → FIJACIÓN del fragmento (tornillos/pins, con frecuencia metal → sección 8):**
- **Carga:** protegida **~6–8 sem** (algunos NWB 3 sem → PWB 3–6 → FWB 6 sem) [verificar].
- **Flexión:** a menudo **limitada <90° ~6 sem** [verificar] para proteger la fijación.
- **Deporte:** **excluido ≥8 meses** [verificar] (consolidación hueso-cartílago).
- **Nota:** evidencia mayormente de bajo nivel; corregir malalineación (osteotomía) o inestabilidad ligamentaria concomitante si existe. **Fragmento inestable/suelto puede dar BLOQUEO articular → bandera roja (sección 6).**

---

### 5. Línea de tiempo de HITOS (para detectar desfase) y cuándo se permite impacto

> Úsese para responder "¿va en tiempo?". Un paciente **por detrás** de estos hitos (p. ej. aún con derrame y sin extensión completa a las 6–8 sem, o sin carga total a las 10–12 sem) debe **revisarse con el cirujano** antes de forzar. Un paciente que **se adelanta** (quiere correr a los 3 meses tras ACI) debe **frenarse**. Rangos típicos; **[verificar]**.

| Hito | Microfractura cóndilo | OAT/OATS | OCA | ACI/MACI | OLT astrágalo (BMS) | OCD fijación |
|---|---|---|---|---|---|---|
| Extensión pasiva completa | ~2–4 sem | ~2–4 sem | ~2–4 sem | ~2–6 sem | n/a (tobillo) | ~ según flexión limitada |
| Carga total sin muletas | ~6–8 sem | ~8 (–12) sem | ~8–12 sem | ~6–8 sem | ~8–10 sem (tras NWB estricto 6–8 sem) | ~6 sem |
| ROM completo | ~6–8 sem | ~6–8 sem | ~8 sem | ~8–12 sem | tobillo ~6–8 sem | tras liberar flexión |
| Bici/elíptica | ~6–8 sem | ~6 sem | ~8 sem | ~8–12 sem | ~8–12 sem | ~8–12 sem |
| **Trote/correr** | ~4–6 meses | ~4–6 meses | ~6–9 meses | **~7–12 meses** | ~3–4 meses | diferido |
| **Impacto / pivote / deporte** | ~6–9 meses | ~6–9 meses | **~9–12+ meses** | **~9–18 meses** (PF lo más tardío) | ~4–6 meses (BMS); 6–12 m (OAT/AMIC) | **≥8 meses** |

**Patrón general:** el impacto en cartílago es **muy tardío** y **ACI/MACI y OCA son los más lentos**; la lesión **patelofemoral** alarga aún más el retorno a flexión cargada e impacto. El astrágalo con BMS tiende a retornos funcionales más rápidos que la rodilla.

---

### 6. Banderas rojas y contraindicaciones (parar y referir)

- **Carga prematura en zona de carga** (apoyar más peso del indicado sobre cóndilo/platillo/astrágalo): **falla el relleno/injerto** (delaminación, hundimiento). La señal fisioterapéutica es **derrame y/o dolor que aparecen o aumentan con la carga** → retroceder y avisar.
- **Derrame persistente o recurrente:** sobrecarga del tejido reparado o reacción articular → no progresar; evaluar.
- **Bloqueo articular / resalto mecánico / "se traba":** sospecha de **fragmento suelto** (OCD inestable, cuerpo libre, tapón/injerto desprendido) → **referir urgente** (posible fragmento que requiere cirugía).
- **Signos de TVP:** dolor/edema/calor en pantorrilla, empeoramiento unilateral (riesgo alto por inmovilización/descarga + cirugía de MMII) → **referir urgente**, no masaje ni ejercicio hasta descartar.
- **Infección:** fiebre, eritema, calor, dolor desproporcionado, secreción, derrame turbio → **referir urgente**.
- **Flexión cargada profunda en lesión patelofemoral** antes de tiempo (cuclillas, escaleras cargadas, flexión >límite con rodillera): **cizalla el injerto PF**.
- **Dolor nuevo en zona del injerto con el impacto** (sobre todo si reaparece derrame a las 24 h): sobrecarga → regresar de fase.
- **Pérdida de extensión que no progresa / artrofibrosis incipiente:** priorizar extensión; avisar.

---

### 7. Valoración y pruebas relevantes

- **Derrame:** prueba de barrido (stroke/sweep test), peloteo rotuliano. El derrame es el **termómetro de sobrecarga** en cartílago: si aparece con una actividad nueva, esa actividad fue demasiado.
- **ROM:** goniometría de **extensión** (prioridad: debe igualar al lado sano temprano) y flexión según meta de fase; en astrágalo, dorsi/plantiflexión.
- **Fuerza:** cuádriceps (clave; inhibición post-descarga), isquios, glúteos; dinamometría o pruebas funcionales; **índice de simetría de extremidad (LSI)**.
- **Marcha:** patrón, apoyo, uso de muletas/rodillera, descarga antálgica.
- **Pruebas funcionales de retorno (no hay batería específica de cartílago; se adapta la de LCA):**
  - **Fuerza de cuádriceps ≥90% del lado sano** (algunos usan ≥85% cuádriceps / ≥90% isquios) [verificar].
  - **Batería de saltos** (hop simple, triple, cruzado, 6 m cronometrado) con **LSI ≥90%** en cada uno.
  - **ROM completo e indoloro, sin derrame.**
  - **Progresión de carrera/impacto tolerada sin derrame a 24 h.**
  - **Ventana temporal del procedimiento cumplida** (criterio no negociable; ver sección 5).
- **Advertencia sobre el LSI:** el índice de simetría **puede sobrestimar** la función (ambas piernas se desacondicionan); complementar con fuerza absoluta y calidad del gesto, no solo simetría.
- **PROMs/imagen (seguimiento del cirujano):** escalas clínicas (Lysholm, IKDC, KOOS); RM con **MOCART** para madurez del injerto (lo interpreta el cirujano, no define el alta fisioterapéutica por sí solo).

---

### 8. Seguridad de AGENTES FÍSICOS con fijación metálica (ligar a `seguridadClinica` / `_soapSeguridadHTML`)

Muchos de estos pacientes llevan **fijación metálica**: tornillos/pins de OCD, tornillos de osteotomía maleolar (acceso al astrágalo), tornillos/placas de osteotomía tibial (TTO) o de alineación, o algún injerto fijado. **Capturar el implante en `seguridadClinica` para que salte la alerta de metal** (la caja roja "🛑 CUIDADO" y `_soapSeguridadHTML` ya detectan osteosíntesis/placa/clavo/tornillo). Reglas de seguridad de agentes físicos sobre o cerca del material metálico:

- **NO aplicar calentamiento profundo sobre el implante:** **radiofrecuencia / tecarterapia en modo TÉRMICO, diatermia por onda corta (shortwave) y ultrasonido TÉRMICO (continuo) NO sobre el metal.** El metal y los tejidos vecinos pueden sobrecalentarse de forma no controlada (riesgo de quemadura profunda). La onda corta es **contraindicación tradicional clásica sobre implantes metálicos** (consenso >90%); la tecar/RF térmica sigue la **misma lógica térmica** → evitarla sobre el material (no hay evidencia que la avale sobre metal).
- **Ultrasonido:** el US **refleja ~90%** en el metal y **no lo calienta** como se temía; la evidencia dice que **no está formalmente contraindicado** sobre implantes metálicos. Aun así, en el posoperatorio de cartílago **evitar el US TÉRMICO/continuo** sobre la zona por prudencia (fase inflamatoria, tejido reparado inmaduro); si se usa, preferir **pulsado/atérmico** y nunca como sustituto de la descarga.
- **Implantes ELECTRÓNICOS activos = contraindicación ABSOLUTA** para diatermia/onda corta/microonda/US terapéutico cerca: **marcapasos, desfibrilador (DAI), neuroestimulador, bomba implantable.** Los cables/leads se calientan **mucho más rápido** que un tornillo → riesgo grave. (Ya cubierto por la alerta roja de `seguridadClinica`: marcapaso/desfibrilador/DAI.)
- **Electroterapia (TENS/EMS):** no sobre marcapasos/DAI ni sobre la herida/injerto fresco; en general segura lejos del implante activo.
- **Otras contraindicaciones de agentes físicos a recordar:** **TVP** (no termo/US/masaje sobre la zona), **infección activa**, **malignidad** en la zona, **embarazo** (según agente/zona). Todas ya contempladas en `seguridadClinica`.
- **Mensaje operativo para el fisio:** si el paciente tiene tornillos de OCD, osteotomía maleolar, TTO u osteotomía → **marcar el metal en `seguridadClinica`** y, sobre el material, **nada de calor profundo (RF/tecar térmica/onda corta/US térmico)**. Crioterapia, ejercicio terapéutico, terapia manual y electroanalgesia lejos del implante activo son la base segura.

---

### Fuentes

**Fundacionales (citar por nombre):**
- **Steadman JR, Rodkey WG, Briggs KK.** Microfractura: técnica descrita por Steadman (introducida ~1997–1999); "Microfracture: Its History and Experience of the Developing Surgeon", *Cartilage* 2010;1(2):78–86. [verificar cita exacta]
- **Brittberg M, et al.** Implante de condrocitos autólogos (ACI), primera descripción 1994, *N Engl J Med*. Revisión de actualización: Brittberg, "Clinical articular cartilage repair—an up to date review", *Annals of Joint*.
- **Hangody L, et al.** Mosaicoplastia (autoinjerto osteocondral), Hungría.
- **Ebert JR, et al.** "Clinical Rehabilitation Guidelines for Matrix-Induced Autologous Chondrocyte Implantation on the Tibiofemoral Joint", *JOSPT* 2014;44(2) — consenso Delphi. https://www.jospt.org/doi/10.2519/jospt.2014.5055 ; MACI Rehabilitation Manual (maci.com).
- **Reinold MM, Wilk KE, Macrina LC, Dugas JR, Cain EL.** "Current Concepts in the Rehabilitation Following Articular Cartilage Repair", *JOSPT* 2006;36(10):774–794.
- **Current Concepts for Rehabilitation and Return to Sport After Knee Articular Cartilage Repair in the Athlete**, *JOSPT* 2012;42(3). https://www.jospt.org/doi/10.2519/jospt.2012.3665

**Guías / revisiones recientes (2021–2026):**
- **Knee Pain and Mobility Impairments: Meniscal and Articular Cartilage Lesions, Revision 2018 (JOSPT CPG, APTA)** — progresión escalonada a carga total en 6–8 sem. https://www.jospt.org/doi/10.2519/jospt.2018.0301
- **Rehabilitation and Return to Play Protocols Following Osteochondral Autograft and Allograft Transplantation for Knee Chondral Lesions in Athletic Populations** (revisión 2025–2026). https://pmc.ncbi.nlm.nih.gov/articles/PMC13197494/ · https://link.springer.com/article/10.1007/s12178-026-10033-y
- **Osteochondral Allograft in Professional Athletes: Rehabilitation and Return to Play**, *IJSPT*. https://ijspt.scholasticahq.com/article/22085 · Allahabadi/Cole et al. 2024, *OJSM*. https://doi.org/10.1177/23259671241226738
- **Rehabilitation and Return-to-Play Criteria After Fresh Osteochondral Allograft Transplantation: A Systematic Review**, PubMed 2021. https://pubmed.ncbi.nlm.nih.gov/34377714
- **Enhancing Bone–Cartilage Interface Healing in OAT: BMAC and Rehabilitation** (2025). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12300502/
- **Deal JB, et al.** "Early vs Delayed Weightbearing After Microfracture of Osteochondral Lesions of the Talus: A Prospective Randomized Trial", 2019/2022. https://pubmed.ncbi.nlm.nih.gov/35097322/
- **Is Early or Delayed Weightbearing Better After Microfracture for OLT? Meta-analysis** (2021). https://www.sciencedirect.com/science/article/abs/pii/S1067251621001630
- **Operative management of osteochondral lesions of the talus: 2024 recommendations (DGOU, working group clinical tissue regeneration)**, *EFORT Open Reviews* 2024;9(3). https://eor.bioscientifica.com/view/journals/eor/9/3/EOR-23-0075.xml
- **Return to Sports After Microfracture for OLT in Skeletally Immature Children** (2024). https://doi.org/10.1177/10711007241241067 · **Return to Play after Microfracture for OLT in Young Elite Athletes**. https://pmc.ncbi.nlm.nih.gov/articles/PMC8702659/ · **OLT current concepts**. https://jassm.org/osteochondral-lesions-of-the-talus-current-concepts/ · **RTS after AMIC for OLT** (2025), *JFAS*. https://www.jfas.org/article/S1067-2516(25)00178-4/fulltext
- **An update on osteochondritis dissecans of the knee** (Orthopedic Reviews). https://orthopedicreviews.openmedicalpublishing.org/article/38829 · **OCD of the knee in adolescents: How to treat them?** https://pmc.ncbi.nlm.nih.gov/articles/PMC9900018/ · **Juvenile Knee OCD**, Mitchell, *Arthroscopy* 2025. https://arthroscopyjournals.onlinelibrary.wiley.com/doi/10.1016/j.arthro.2025.07.021
- **Patellofemoral Cartilage Repair** (*Curr Rev Musculoskelet Med* 2018). https://link.springer.com/article/10.1007/s12178-018-9474-3 · **Comprehensive Patellofemoral Cartilage Restoration: Trochlear OCA, Patellar MACI, and TTO** (2026). https://pmc.ncbi.nlm.nih.gov/articles/PMC13305384/ · **Cartilage Restoration of Patellofemoral Lesions: A Systematic Review**. https://pmc.ncbi.nlm.nih.gov/articles/PMC8808938/
- **Patellofemoral joint contact area increases with knee flexion and weight-bearing** (base biomecánica de la distinción carga vs PF). https://www.sciencedirect.com/science/article/abs/pii/S0736026604001822
- **CPM:** "The Physiologic Basis of CPM for Articular Cartilage Healing and Regeneration" (*ScienceDirect*). https://www.sciencedirect.com/science/article/abs/pii/S0749071221012841 · "CPM following Cartilage Surgery: Does a Common Protocol Exist?" · CPM en modelo de conejo (*Int J Mol Sci* 2019). https://doi.org/10.3390/ijms20020259
- **Ren et al. 2026**, "Long-Term Efficacy of Microfracture + Autologous Collagen-Induced Chondrogenesis: 5-Year RCT", *Orthopaedic Surgery*. https://onlinelibrary.wiley.com/doi/10.1111/os.70226
- **Morphological Assessment of MACI Grafts** (histología de maduración), Beck/Ebert et al. 2021. https://doi.org/10.1177/1947603519890754
- **Agentes físicos / seguridad:** "Electrophysical Agents — Contraindications and Precautions: An Evidence-Based Approach" (*Physiother Can*, PMC3031347). https://pmc.ncbi.nlm.nih.gov/articles/PMC3031347/ · "Can Pulsed Shortwave Diathermy be Used Over Surgically-Implanted Metal?", *IJATT* 2017. · Short Wave Diathermy / Ultrasound Diathermy overviews (ScienceDirect).
- **Protocolos de cirujano consultados** (ejemplos de rangos de carga/ROM; no son guías): OrthoVirginia (Owusu-Akyaw), UVA osteochondral allograft, Hazelwood OATS, Harris OAT/OCA, D'Alessandro accelerated MACI, Gilmer/Redler MACI patelofemoral, MACI Rehabilitation Manual (maci.com), OrthopedicONE.

### Incertidumbres [verificar]

- **Números finos de carga/semanas** de cada procedimiento: tomados de resúmenes de literatura y handouts de cirujano, **no del texto completo** (WebFetch no disponible). Confirmar contra el protocolo del cirujano tratante; hay **gran variabilidad inter-cirujano** documentada (sobre todo OCA: encuesta de 76 cirujanos con rangos muy amplios).
- **Límite exacto de flexión en rodillera para injerto patelofemoral:** se documentó **60°** (protocolo acelerado Ebert/D'Alessandro) y abordajes de "desbloqueo según control de cuádriceps ~sem 7–12"; **no se confirmó** la cifra 0–45° que a veces se cita. Rango de flexión segura = decisión del cirujano según localización/tamaño.
- **Duración óptima de NWB en astrágalo (BMS):** sin consenso; evidencia (Deal 2019, metaanálisis) **no concluyente** entre carga temprana vs. tardía. "6–8 sem estricto" es tradición, no verdad establecida.
- **CPM:** beneficio clínico **no demostrado** en ensayos (evidencia mecanística/animal); dosis exacta (horas/día, semanas) varía por protocolo.
- **Fases de maduración ACI/MACI:** los límites temporales (6 sem / 12 sem / 3–6 m / 9–12 m, remodelado hasta 1–3 años) provienen de manuales de fabricante/clínica, **no de estudios histológicos controlados de curso temporal**. Orientativos.
- **OCD:** evidencia de tiempos de carga/inmovilización mayormente **de bajo nivel**; estable vs. inestable y juvenil vs. adulto cambian todo.
- **Tecar/radiofrecuencia sobre metal:** no hay estudios específicos; la recomendación de **evitar modo térmico sobre el implante** se extrapola de la lógica térmica de la diatermia (bien documentada para onda corta). El ultrasonido NO está formalmente contraindicado sobre metal, pero se recomienda prudencia con el US térmico sobre tejido reparado reciente.
- **Criterios de retorno al deporte:** **no existe batería validada específica de cartílago**; se adapta la de LCA (≥90% LSI fuerza y saltos), reconociendo que el **LSI sobrestima** la función. La **ventana temporal del procedimiento** (sección 5) es el criterio más firme.

---

#### Nota de integración con la app (Clínica Sinergia)
Este documento es análogo a `docs/biblioteca_protocolos.md` (MSK) y `docs/biblioteca_dermatofuncional.md`: material de **referencia/biblioteca**, no prescripción. Encaja con la lógica ya existente de la app: progresión **por criterios** (no calendario), **semáforo del dolor/derrame** como termómetro de sobrecarga, y **seguridad de agentes físicos ligada a `seguridadClinica`/`_soapSeguridadHTML`** (la alerta de metal/osteosíntesis ya existe desde PR #419 — aquí se refuerza: capturar tornillos de OCD / osteotomía maleolar / TTO para que salte la caja roja y no se aplique RF/tecar térmica/onda corta/US térmico sobre el material). Si algún día se arma una pestaña 📋 Protocolo de cartílago, la carga (weight-bearing) y el ROM/flexión por fase serían las dos variables a modelar, con la distinción **zona de carga vs patelofemoral** como eje central.

---
## 🦶 TOBILLO — esguince sindesmal (alto), reparación lateral Broström (post-op) y pruebas de exploración

> Material de referencia para que el clínico revise y afine. No es prescripción automática. Progresar por **criterios**, no por calendario; los tiempos son orientativos para detectar desfases. Grados ROM, carga y cuñas verificables contra el protocolo del cirujano tratante (en post-qx manda el cirujano).

**Regla de descarte de fractura aplicable a TODO trauma agudo de tobillo/pie (puerta de entrada antes de rehabilitar):**
- **Reglas de Ottawa (tobillo):** Rx si hay dolor en zona maleolar **Y** (dolor óseo en borde posterior/punta de maléolo lateral o medial [6 cm distales] **o** incapacidad de dar 4 pasos inmediatamente y en urgencias). **Pie:** dolor en zona medio-pie **Y** (dolor óseo en base del 5º metatarsiano o navicular **o** incapacidad de 4 pasos). · **Sens ~98–99%** (muy buen descarte, VPN cercano a 100%), **Esp baja ~26–35%** (metaanálisis Bachmann, BMJ 2003, 27 estudios; metaanálisis adultos 2022 Sens ~91–92%). **Deciden la NECESIDAD de radiografía** por fractura de tobillo/mediopié: un resultado negativo hace improbable la fractura, pero **no descarta otras lesiones** (sindesmal, osteocondral, de partes blandas) ni sustituye el juicio clínico ni el resto del cribado. Orientan la imagen, no confirman el diagnóstico.

---

### Esguince lateral de tobillo — pruebas de exploración (referencia diagnóstica)

#### Diagnóstico — pruebas especiales
- **Cajón anterior de tobillo** (integridad LPAA/ATFL): tobillo ~10–15° flexión plantar, se traslada el talón/pie hacia anterior sobre la tibia fija; positivo = desplazamiento aumentado ± "succión/hoyuelo". · **Sens ~54–74% / Esp ~38–87%** (muy variable; Croy 2013 Sens 74%/Esp 38%). · **Clave temporal:** en agudo la Sens es baja (~21%); a los **4–5 días** sube a ~61% → **reexplorar diferido** (van Dijk, 1996). Mejor para "rule-in".
- **Talar tilt / inversión forzada** (LPAA + ligamento peroneocalcáneo/CFL): inversión pasiva comparando bostezo astragalino con el lado sano. · **Esp alta ~82–100% (rule-in) / Sens baja ~17–66%** (fuentes secundarias; confirmar). Un talar tilt negativo no descarta.
- (Descartar fractura con Ottawa, arriba.)

---

### 2) Esguince SINDESMAL / "high ankle sprain" (ambos: conservador si estable · quirúrgico si inestable)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Lesión de la sindesmosis ("high ankle sprain"). Conservador estructurado si ESTABLE (West Point/Calder I–IIA); estabilización quirúrgica si INESTABLE (IIB–III o diástasis en imagen).
>
> **⛔ Contraindicaciones / cuándo derivar:** Diástasis en imagen / inestabilidad → no rehabilitar como estable, valorar cirugía. Dolor proximal en peroné → descartar fractura de Maisonneuve. Ningún test clínico es a la vez sensible y específico → ante sospecha, imagen (Rx en carga/estrés, TC/RM) para medir diástasis y estabilidad.
>
> **⚠️ Precauciones:** ~2× más lento que el esguince lateral. Fase 1 con inmovilización en bota, frecuentemente sin carga o carga parcial protegida ~2–3 sem. Evitar rotación externa y dorsiflexión forzada (reproducen el mecanismo); dorsiflexión progresiva solo al final. No pliometría/cambios de dirección hasta tener fuerza y dorsiflexión funcionales. En post-qx (tornillo/suture-button) manda el cirujano; nada térmico (RF/diatermia/tecar/US térmico) sobre el material.

#### Diagnóstico — pruebas especiales
- **Squeeze test** (compresión de tibia-peroné a mitad de pantorrilla reproduce dolor distal en sindesmosis): · **Esp ~85% (IC 81–89) / Sens baja ~30%** (metaanálisis 2021; estudio individual Sens 30%/Esp 93.5%). Rule-in.
- **Prueba de estrés en rotación externa (ER test)** (rodilla 90°, tobillo neutro, rotación externa del pie reproduce dolor en sindesmosis): · **Esp ~78% (IC 73–82) / Sens baja ~20%** (metaanálisis 2021; estudio individual Sens 20%/Esp 84.8%). Rule-in.
- **Dorsiflexión-compresión / dorsiflexión en estocada** y **palpación de la sindesmosis**: las más **sensibles** → úsalas para agrupar y descartar; luego confirma con squeeze/ER (clúster recomendado por el metaanálisis).
- Conclusión del metaanálisis: **ningún test clínico es a la vez muy sensible y muy específico** → ante sospecha, **imagen** (Rx en carga/estrés; TC/RM de alta Sens-Esp) para medir diástasis y estabilidad.

#### Rehabilitación por fases
**Fase 1 — Protección (sem ~0–3 · criterio de entrada: lesión estable confirmada, sin diástasis):**
- Metas: proteger, controlar dolor/edema.
- Restricciones: **inmovilización** en bota, frecuentemente **sin carga o carga parcial protegida ~2–3 sem** (más conservador que el lateral). **Evitar rotación externa y dorsiflexión forzada** (reproducen el mecanismo).
- SÍ: isométricos suaves, movilidad en flexión plantar indolora, manejo del edema.
- NO: rotación externa, dorsiflexión forzada, carga dolorosa, carrera.
- Criterios para AVANZAR: dolor controlado, carga protegida tolerada, pruebas de estrés menos reactivas.

**Fase 2 — Movilidad y fuerza (subaguda):**
- Metas: restaurar ROM (progresar dorsiflexión al final), fuerza, control.
- SÍ: carga progresiva fuera de bota, movilidad, fortalecimiento, equilibrio/propiocepción; dorsiflexión progresiva según tolerancia.
- NO: pliometría/cambios de dirección hasta tener fuerza y dorsiflexión funcionales.
- Criterios: ROM ~simétrico, marcha normal sin dolor, fuerza adecuada.

**Fase 3 — Avanzada / retorno (prepara deporte):**
- SÍ: perturbaciones, agilidad, pliometría, carrera y entrenamiento específico del deporte (Williams & Allen).
- Criterios: ver retorno al deporte.

#### Criterios de RETORNO AL DEPORTE (objetivos)
- Progresión por función: correr → cortar/pivotar → saltar, sin dolor en sindesmosis.
- Salto monopodal simétrico, fuerza y equilibrio simétricos, pruebas de estrés indoloras.
- Se usa el **single-leg hop test** como criterio en varios protocolos quirúrgicos.

#### Timeline típico (para detectar desfase)
- **Clave: ~2× más lento que el lateral.** Esguince lateral típico vuelve en ~2–6 sem; el sindesmal tarda notablemente más.
- **No operatorio (estable):** retorno medio **~29–39 días** (algunas series) a **~46 días** (metaanálisis, no-op 41.7 vs op 55.2 días).
- **Quirúrgico (inestable):** protocolos **~12–16 sem**; **tornillo** clásico 3–6 meses vs **suture-button/tightrope + rehab acelerada <2 meses** (comentario 2024). Fútbol profesional post-qx grado IIB/III: **~72±28 días** a entrenamiento con equipo (D'Hooghe et al.). Tasa de retorno agrupada en élite **~96%**.
- Grado III, lesión condral asociada y mayor edad → retornos más largos.

#### Clasificación / indicación quirúrgica (para encuadrar el caso)
- **West Point / Calder** por estabilidad: **estable (I–IIA)** → rehab conservadora estructurada; **inestable (IIB–III, o diástasis en imagen)** → **estabilización quirúrgica**. Grado III = disrupción completa con diástasis franca.

#### Contraindicaciones / banderas rojas
- Diástasis en imagen / inestabilidad → no rehabilitar como estable; valorar cirugía.
- Dolor proximal en peroné (fractura de **Maisonneuve** — explorar peroné proximal).
- Osificación heterotópica/sinostosis, dolor persistente con pivote.

#### Fuentes
- Williams GN, Allen EJ. **Rehabilitation of Syndesmotic (High) Ankle Sprains, Sports Health 2010.** · Metaanálisis de tests clínicos de sindesmosis (revisión sistemática 2021). · Metaanálisis retorno al deporte en sindesmosis (élite, 2025; pooled 96%). · D'Hooghe et al. (cohorte fútbol profesional, West Point IIB/III). · Comentario tightrope + rehab acelerada, 2024.

---

### 3) Reparación/reconstrucción de ligamento lateral — Broström-Gould (quirúrgico, post-op)

> **🔗 Referencia complementaria por técnica quirúrgica.** Para dosificación y progresión, consultar RUTA B del protocolo de inestabilidad crónica lateral MASTER SENIOR y respetar las órdenes específicas del cirujano. Los tiempos de esta referencia no constituyen permiso de carga, inversión, carrera o impacto. Ante discrepancia, mantener la restricción más protectora hasta confirmación del equipo quirúrgico.

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Post-operatorio de reparación/reconstrucción lateral (Broström-Gould); indicación quirúrgica = inestabilidad lateral crónica sintomática que falló a rehabilitación.
>
> **⛔ Contraindicaciones / cuándo derivar:** No hay protocolo único (varía por técnica —reparación simple vs aumentada con suture tape/InternalBrace— y por cirujano) → manda el protocolo del cirujano. Dehiscencia/infección de herida, dolor neuropático (nervio sural) o rigidez marcada persistente → revalorar.
>
> **⚠️ Precauciones:** Evitar inversión y flexión plantar forzadas sem 0–2 (tensan la reparación); restringir inversión hasta ~sem 4–6. Carga según protocolo (convencional: sin carga sem 0–2; acelerado/aumentado: carga en bota desde el inicio). Caída/torcedura en fase protegida = riesgo de fallo de la reparación. **Agentes físicos sobre el material/región intervenida:** No aplicar RF/TECAR/diatermia ni ultrasonido terapéutico sobre la región intervenida o material implantado sin verificar el equipo, implante, componentes, modo, manuales y criterio clínico. Evitar diatermia térmica; modo atérmico o distancia del implante no garantizan seguridad. No utilizar como tratamiento rutinario del edema postoperatorio. Si no hay compatibilidad documentada, mantener veto en esa región. Seguir las contraindicaciones específicas del agente y la orden médica. Progresar por criterios.

> ⚠ **No hay protocolo único**: los tiempos difieren por técnica (reparación simple vs **aumentada con suture tape / InternalBrace**) y por cirujano. Manda el protocolo del cirujano. Abajo, el rango convencional vs acelerado.

#### Diagnóstico — pruebas especiales (contexto pre-qx: inestabilidad crónica)
- **Cajón anterior** y **talar tilt** positivos/aumentados vs lado sano (ver #1 para Sens/Esp); se confirman clínicamente + Rx de estrés. Indicación quirúrgica = inestabilidad lateral crónica sintomática que falló a rehab. · **Referencia diagnóstica (contexto pre-qx / inestabilidad crónica), NO autorización de carga ni de estrés en el injerto:** no realizar estas maniobras provocativas (cajón, talar tilt, inversión forzada) sobre una reparación reciente ni en fase protegida; en el post-operatorio manda el cirujano.

#### Rehabilitación por fases
**Fase 1 — Protección/cicatrización (sem ~0–2 a 0–6 según protocolo):**
- Metas: proteger la reparación, controlar edema, cicatrización de herida.
- Restricciones:
  - **Convencional (p.ej. Tri-Service/SOMOS):** **sin carga** en férula/yeso corto sem **0–2**; carga según tolerancia con precauciones sem **2–4**; bota CAM progresando a carga total sem **4–6**. **ROM:** inicio ~sem 3; **restringir inversión las primeras ~4–6 sem.**
  - **Acelerado/aumentado (Ohio State suture-tape; Seybold InternalBrace):** **carga según tolerancia en bota desde el inicio/≤2 sem** (bota 22–23 h/día hasta la 1ª revisión 10–14 días) → tobillera lace-up ≥4 sem; **PT formal desde sem 2.**
- SÍ: isométricos suaves, movilidad en planos seguros, manejo de edema, carga según el protocolo.
- NO: **inversión y flexión plantar forzadas sem 0–2** (tensan la reparación), ROM agresivo, estrés en el injerto.
- Criterios para AVANZAR: herida cerrada, edema controlado, carga protegida tolerada.

**Fase 2 — ROM y fuerza (sem ~2–8):**
- Metas: recuperar ROM (dorsiflexión, eversión, flexión plantar), fuerza, marcha normal.
- Restricciones: **inversión progresiva y cautelosa**; en varios protocolos se limita inversión hasta **sem 6**. ROM ~simétrico al lado sano hacia **sem 7–8**.
- SÍ: movilidad progresiva, fortalecimiento (peroneos/eversores), propiocepción/equilibrio, bici.
- NO: inversión forzada temprana, correr/saltar.
- Criterios para AVANZAR: ROM casi simétrico, fuerza buena, equilibrio monopodal, marcha normal sin bota.

**Fase 3 — Retorno a impacto/deporte (sem ~12–16+):**
- SÍ: carrera progresiva (jogging ~sem 13+), agilidad, pliometría, gesto deportivo; retirar tobillera gradualmente con el deporte en los 1–2 meses siguientes.
- Criterios: ver retorno al deporte.

#### Criterios de RETORNO AL DEPORTE (objetivos)
- ROM y fuerza simétricos, equilibrio/propiocepción, hop tests simétricos, sin dolor ni aprensión en inversión.
- Progresión estructurada de carrera antes de cortes/saltos.

#### Timeline típico (para detectar desfase)
- **Carrera/salto ~14+ sem** (Seybold InternalBrace); jogging **13+ sem** (BCS).
- Retorno a actividad previa: **~13.3 sem con aumento (suture tape) vs ~17.5 sem sin aumento**; élite (Broström no aumentado): entrenamiento personal ~1.9 m, con equipo ~2.9 m, competencia ~3.9 m.
- **Recuperación completa puede tomar hasta ~1 año.** Si a las ~8 sem no camina sin bota con ROM casi simétrico → revisar (rigidez, protección excesiva, dolor).
- ⚠ Dato de baja calidad: "yeso 6 sem estándar, algunos reportan mejor función con 3 sem" (Wikipedia) — no usar como referencia principal.

#### Contraindicaciones / banderas rojas
- Inversión forzada temprana (riesgo de fallo de la reparación), caída/torcedura en fase protegida.
- Dehiscencia/infección de herida, dolor neuropático (nervio sural), rigidez marcada persistente.

#### Fuentes
- Protocolo Tri-Service/SOMOS (Modified Broström, 2020). · Estudio Ohio State: carga inmediata post-Broström aumentado con suture tape (revisión retrospectiva, protocolo acelerado). · Seybold — Modified Broström + InternalBrace rehab (2020). · BCS Orthopedics — guía Modified Broström. · Cohorte élite (retorno al juego post-Broström).

---

### Avisos transversales de seguridad clínica (ligar con `seguridadClinica` de la app)
Rige la **seguridad transversal (PARTE 0b)** — anticoagulación, embarazo, cáncer, marcapaso/DAI. Específico de tobillo/pie:
- **Metal/osteosíntesis/tornillos de sindesmosis o fijación (incluye post-Broström con anclas y post-sindesmosis con tornillo/suture-button):** No aplicar RF/TECAR/diatermia ni ultrasonido terapéutico sobre la región intervenida o material implantado sin verificar el equipo, implante, componentes, modo, manuales y criterio clínico. Evitar diatermia térmica; modo atérmico o distancia del implante no garantizan seguridad. No utilizar como tratamiento rutinario del edema postoperatorio. Si no hay compatibilidad documentada, mantener veto en esa región. Seguir las contraindicaciones específicas del agente y la orden médica.
- **TVP:** vigilar en inmovilización prolongada (sobre todo Aquiles).

### Incertidumbres marcadas (revisar antes de fijar)
1. ⚠ "No dorsiflexión más allá de neutro / no estiramiento del tríceps sural precoz" en Aquiles: convención muy usada, pero **no encontré un umbral con cita primaria directa**; la tendencia moderna admite movilidad activa temprana a neutro. Confirmar con el cirujano/protocolo local.
2. ⚠ Grados exactos de recomendación (A/B/C) de la CPG JOSPT 2021 para inmovilización vs movilización, terapia manual, equilibrio y bracing: necesité el texto completo de la tabla de recomendaciones (no accesible en esta sesión). La dirección (favorecer carga óptima, terapia manual para DF, entrenamiento neuromuscular grado A, bracing grado A para prevención) es consistente, pero confirmar las letras.
3. ⚠ Sens/Esp de varias pruebas provienen de fuentes secundarias (Physiopedia/blogs) que repiten estudios primarios; verificar van Dijk 1996, Croy 2013, Wang 2013 y el metaanálisis de sindesmosis 2021 antes de citar cifras exactas.
4. Protocolos post-op (Broström, sindesmosis qx) **varían mucho**; presenté el rango convencional vs acelerado. Siempre manda el cirujano.

---
## 🦶 TOBILLO — esguince lateral agudo (inversión; grados I–III)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión (Rev02), 2026-12-10. Consulta profesional; no prescripción automática ni autorización por fecha. Aplicable a adultos con esguince lateral agudo del complejo ligamentario externo (habitualmente peroneo-astragalino anterior, con/sin peroneo-calcáneo), manejado de forma conservadora. Las dosis son propuestas orientativas del laboratorio, no un paquete validado en ensayos. Esta guía NO cubre la inestabilidad crónica de tobillo (esguinces de repetición o sensación de que el tobillo "se va"): ver su protocolo. Antes de iniciar, usar la regla de Ottawa para decidir si se necesita radiografía (no descarta otras lesiones) y cribar esguince alto/sindesmal y lesión osteocondral; el grado III inestable, la sospecha de inestabilidad y toda fractura los define el ortopedista. Si hubo fractura fijada o cirugía, respetar la orden del especialista.

### Primero — qué es, qué descartar y qué proteger

Registrar mecanismo (inversión ± flexión plantar), fecha, lado, capacidad de apoyo, inflamación/equimosis y zona de dolor. Clasificar la gravedad de forma orientativa: **grado I** (estiramiento, dolor/edema leves, apoyo posible), **grado II** (desgarro parcial, edema/equimosis y dolor moderados, apoyo doloroso), **grado III** (desgarro completo, edema/equimosis marcados, inestabilidad y apoyo muy limitado). La gravedad orienta la protección y los tiempos, pero la progresión se decide por criterios y respuesta, no por el grado aislado. El grado III, la sospecha de inestabilidad y toda fractura los define el ortopedista, que indica si procede inmovilización o derivación.

El manejo actual favorece el **soporte funcional** (férula semirrígida, tobillera o vendaje) con **carga temprana protegida según tolerancia** por encima de la inmovilización prolongada con yeso o el reposo absoluto, salvo fractura o grado III inestable definido por el especialista **(A)**. La movilidad, la fuerza y, sobre todo, el **control propioceptivo precoz** son el tratamiento que reduce la recaída, no solo la analgesia.

Antes de entrenar, cribar lo que exige otra ruta o derivación:

| Sospecha | Datos clave y conducta |
|---|---|
| Fractura (regla de Ottawa) | No pudo dar 4 pasos al lesionarse ni puede darlos ahora, o dolor óseo a la palpación en el borde posterior o la punta del maléolo lateral o medial (6 cm distales), el navicular o la base del 5.º metatarsiano: solicitar radiografía antes de cargar/progresar. La regla decide la NECESIDAD de imagen por fractura de tobillo/mediopié; es muy sensible (un resultado negativo hace improbable la fractura), pero NO descarta otras lesiones (sindesmal, osteocondral, de partes blandas) ni sustituye el juicio clínico ni el resto del cribado. |
| Esguince alto / sindesmal | Dolor proximal al tobillo (entre tibia y peroné), que empeora con la rotación externa o la dorsiflexión forzada y al subir escaleras; las pruebas de squeeze y rotación externa se consideran poco sensibles (un positivo orienta, un negativo NO descarta). Recupera más lento que el lateral y se maneja distinto (limitar la rotación externa, soporte prolongado): este protocolo solo lo criba; confirmar/derivar antes de progresar carga rotacional. |
| Lesión osteocondral | Chasquido o bloqueo verdadero, dolor profundo que no cede o derrame persistente pese a manejo adecuado: imagen/derivación especializada; no forzar. |
| Inestabilidad crónica | Esguinces de repetición o sensación de que el tobillo "se va": corresponde al protocolo de inestabilidad crónica, no a esta ruta aguda. |
| Deformidad / compromiso neurovascular | Deformidad evidente, pie frío/pálido/azulado, pulso ausente o pérdida de sensibilidad/fuerza: no cargar ni probar; ver banderas rojas. |

**Marco PEACE & LOVE (propuesta de manejo del laboratorio, basada en editorial de consenso) (B):** los primeros días **PEACE** — Proteger (descarga breve 1–3 días, el dolor y la función mandan) · Elevar · Antiinflamatorios y hielo: **la indicación o suspensión de antiinflamatorios es decisión del médico tratante; el fisioterapeuta no la indica.** El hielo es opcional y breve, solo para analgesia si se tolera, sin prometer que acelere la cicatrización · Comprimir (vendaje) · Educar (la carga y el movimiento graduados curan, no el reposo prolongado). Después **LOVE** — carga progresiva (Load) · Optimismo · Vascularización (movimiento y aeróbico suave sin dolor) · Ejercicio (fuerza y equilibrio tempranos). La sugerencia del editorial de limitar hielo/antiinflamatorios NO tiene consenso unánime y no sustituye la decisión médica sobre fármacos.

### Semáforo del dolor y respuesta a 24 h

Propuesta clínica conservadora de la clínica (umbrales heredados de la guía original de Sinergia), pendiente de ratificación **(B/D)**. En el esguince agudo las variables rectoras son el **edema y la función**, no el dolor aislado; el dolor orienta al inicio, pero un ejercicio es seguro solo si no deja más hinchazón ni peor función al día siguiente. Cruzar un número no autoriza ni obliga nada por sí solo; las banderas rojas prevalecen sobre cualquier umbral, independientemente del EVA.

| Nivel | Decisión |
|---|---|
| VERDE ≤4/10 | Molestia tolerable que no crece, con técnica y función conservadas; sin aumento de hinchazón ni pérdida de función al día siguiente. Mantener o progresar una sola variable si cumple criterios. |
| AMARILLO 5–6/10, o se hincha algo tras la actividad | Reducir o mantener la dosis/rango/carga, no subir volumen ni dificultad; revisar técnica, apoyo y respuesta a 24 h. Reevaluar si el dolor crece, la función empeora o hay reacción al día siguiente. |
| ROJO >6/10, o aumenta la hinchazón o no puede apoyar | Suspender el estímulo provocador y reevaluar. El edema y la pérdida de función mandan sobre el dolor aislado. Dolor súbito, bloqueo, nueva inestabilidad o signos de alarma exigen valoración aunque el dolor sea bajo. |

### Línea de tiempo — hitos orientativos

| Ventana | Hito |
|---|---|
| DÍAS 0–5 | PEACE: protección relativa, control de edema, marcha protegida y movilidad indolora. |
| SEM 1–2 | LOVE: carga progresiva, rango completo (dorsiflexión) e inicio del equilibrio. |
| SEM 2–4 | Fuerza (énfasis en eversión/peroneos) y propiocepción progresiva. |
| SEM 4–8 | Potencia, pliometría, agilidad y carrera progresivas. |
| SEM 8+ | Retorno gradual al deporte con soporte en actividad de riesgo y prevención de recaída. |

Los impedimentos pueden persistir meses (hasta cerca de un año) y una proporción de casos desarrolla inestabilidad crónica si no se rehabilitan la fuerza y el equilibrio; las estimaciones de frecuencia son muy variables en la literatura y no se fija aquí una cifra única. Por eso la propiocepción se mantiene más allá del alta.

### DÍAS 0–5 — PEACE: protección relativa y carga precoz

**Apoyo / muletas:** Carga según tolerancia con el dolor y la función de guía; vendaje, tobillera o férula semirrígida. Muletas solo si no puede apoyar; retirarlas cuando la marcha sea segura, no por fecha. Evitar forzar la inversión.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Control de edema y carga**
>
> - **Elevación y compresión** — Pierna elevada con vendaje compresivo; retirar para dormir según indicación. Complemento del control de edema, no sustituye la movilidad.
>     - Duración: 15–20 min varias veces al día
> - **Marcha protegida** — Pasos cómodos sin cojera marcada, con soporte y ayudas si se requieren; progresar distancia según tolere.
>     - Duración: 2–5 min por bloque según tolerancia
>
> **Movilidad indolora**
>
> - **Bombeo de tobillo** — Dorsiflexión y flexión plantar activas en rango indoloro; mejora circulación y movilidad distal.
>     - Repeticiones: 20–30
>     - Frecuencia: frecuente durante el día
> - **Abecedario con el pie** — "Dibujar" las letras con la punta del pie, movimiento suave en todas direcciones indoloras, sin forzar la inversión.
>     - Series × repeticiones: 2 × 1 abecedario
> - **Movilidad de dedos** — Flexión/extensión y separación de dedos; mantiene movilidad distal sin cargar el ligamento.
>     - Series × repeticiones: 2 × 10
>
> **Activación isométrica suave**
>
> - **Dorsiflexión y flexión plantar isométricas** — Empuje suave contra una resistencia fija (mano/pared) sin dolor; submáximo.
>     - Series × repeticiones: 2 × 8–10
>     - Sostén: 5 s
> - **Eversión isométrica suave** — Llevar el pie "hacia afuera" contra resistencia fija, sin dolor; activa peroneos sin cargar el ligamento lesionado.
>     - Series × repeticiones: 2 × 8–10
>     - Sostén: 5 s
>
> **Acondicionamiento**
>
> - **Ergómetro de brazos** — Sentado, sin cargar el tobillo; mantiene actividad aeróbica sin impacto. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No forzar la inversión del pie. No correr, saltar, pivotar ni cambios de dirección. No reposo total en cama ni inmovilización prolongada innecesaria. No cargar con dolor intenso o si el tobillo falla.

- **Criterios para avanzar:** Edema en descenso, marcha protegida segura, movilidad indolora en progreso y respuesta estable a 24 h; descartada la fractura si estaba indicada.


### SEM 1–2 — LOVE: carga, movilidad completa e inicio del equilibrio

**Apoyo / muletas:** Marcha normal según tolere; retirar muletas. Mantener tobillera o vendaje si mejora el patrón o en actividad de mayor demanda.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad**
>
> - **Dorsiflexión rodilla-a-pared** — Rodilla hacia la pared con el talón apoyado, recuperar el rango de dorsiflexión comparando con el otro lado; sin dolor ni despegar el talón.
>     - Series × repeticiones: 2–3 × 10
> - **Movilidad global del tobillo** — Dorsiflexión, flexión plantar, inversión y eversión en rango indoloro, progresando amplitud sin forzar.
>     - Series × repeticiones por dirección: 2 × 10
>
> **Fuerza inicial con liga**
>
> - **Eversión con liga** — Pie llevado "hacia afuera" contra banda ligera, rodilla y cadera estables; énfasis en peroneos.
>     - Series × repeticiones: 2–3 × 12–15
> - **Dorsiflexión con liga** — Punta del pie hacia arriba contra banda; tibial anterior.
>     - Series × repeticiones: 2 × 12–15
> - **Elevación de talón bilateral** — De pie con apoyo de manos, subir y bajar controlado; tríceps sural.
>     - Series × repeticiones: 2 × 10–12
>
> **Equilibrio (inicio)**
>
> - **Apoyo monopodal con apoyo** — Pararse en la pierna lesionada cerca de un soporte, ojos abiertos; progresar tiempo y reducir apoyo de la mano.
>     - Series × tiempo: 3 × 20–30 s
>
> **Cardiovascular**
>
> - **Bicicleta fija o aeróbico suave** — Sin dolor, resistencia ligera; vascularización y tolerancia general.
>     - Duración: 10–15 min
>
> **🚫 TODAVÍA NO**
>
> No impacto, carrera ni saltos. No terreno irregular todavía. No forzar la inversión ni progresar si reaparece hinchazón o dolor marcado a 24 h.

- **Criterios para avanzar:** Marcha normal sin cojera, dorsiflexión cercana al lado sano, edema controlado, equilibrio monopodal básico tolerado y buena respuesta a 24 h.


### SEM 2–4 — Fuerza (eversión/peroneos) y control propioceptivo

**Apoyo / muletas:** Marcha normal. Soporte solo en actividad de mayor demanda o terreno irregular si da seguridad.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza de tobillo — 4 direcciones**
>
> - **Eversión con liga — énfasis** — Resistencia progresiva, control de pie sin compensar con la cadera; grupo clave para prevenir recaída.
>     - Series × repeticiones: 3 × 12–15
>     - Tempo de descenso: 2–3 s
> - **Inversión, dorsiflexión y flexión plantar con liga** — Completar las otras direcciones con carga controlada y rango autorizado y tolerado; condicionada a diagnóstico, estabilidad, rango no provocador y respuesta a 24 h; no forzar la inversión.
>     - Series × repeticiones por dirección: 2–3 × 12–15
>
> **Tríceps sural por separado**
>
> - **Gastrocnemio — elevación de talón** — De pie, rodilla recta; progresar a apoyo unilateral asistido cuando controle.
>     - Series × repeticiones: 3 × 12–15
> - **Sóleo — elevación de talón sentado** — Rodilla flexionada, carga progresiva; aísla el sóleo.
>     - Series × repeticiones: 2–3 × 12–15
>
> **Propiocepción progresiva**
>
> - **Monopodal sin apoyo y con ojos cerrados** — Progresar de ojos abiertos a cerrados en suelo firme; soporte cercano por seguridad.
>     - Series × tiempo: 3 × 20–30 s
> - **Monopodal en superficie inestable** — Cojín o bosu con ojos abiertos; añadir alcances cortos con la pierna libre o lanzamientos ligeros.
>     - Series × tiempo: 3 × 20–30 s
> - **Alcances multidireccionales (tipo Y)** — De pie sobre la pierna lesionada, alcanzar con la otra adelante y a los lados sin perder el apoyo ni pivotar.
>     - Series × repeticiones por dirección: 2 × 6–8
>
> **Función**
>
> - **Caminar rápido y escalones** — Progresar marcha rápida y subir/bajar escalón con control; sin dolor ni hinchazón posterior.
>     - Duración: 10–15 min
>
> **🚫 TODAVÍA NO**
>
> No volver al deporte ni a los cortes antes de tener fuerza y equilibrio. No saltos ni carrera si no tolera la fuerza unilateral y el equilibrio en inestable. No progresar si reaparece edema reactivo.

- **Criterios para avanzar:** Fuerza de eversión y tríceps sural en progreso con buena tolerancia, equilibrio monopodal en inestable y con ojos cerrados similar al otro lado, y tolerancia a la marcha rápida sin reacción a 24 h.
- **Seguridad:** Sospecha de sindesmosis o inestabilidad significativa → evaluación y no progresar hasta aclarar. No extrapolar a reparación de Broström.


### SEM 4–8 — Potencia, pliometría y gesto deportivo

**Apoyo / muletas:** Marcha y actividad normales. Soporte funcional en entrenamiento de impacto o riesgo según criterio.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Pliometría progresiva**
>
> - **Saltos bilaterales de baja amplitud** — En el sitio y hacia adelante, aterrizaje suave y alineado; progresar volumen antes que altura.
>     - Series × repeticiones: 2–3 × 6–8
> - **Aterrizaje y desaceleración** — Caer de un escalón bajo y estabilizar sin dolor ni colapso del tobillo; frenar en varios pasos.
>     - Series × repeticiones: 2–3 × 5
> - **Saltos unilaterales y hops** — Salto a una pierna adelante y lateral (side hop) solo tras tolerar el bilateral; controlar aterrizaje.
>     - Series × repeticiones: 2–3 × 5
>
> **Agilidad y carrera**
>
> - **Carrera progresiva** — Recta en llano primero; progresar volumen y luego velocidad; después curvas amplias. No subir distancia y velocidad a la vez.
>     - Duración: 10–20 min orientativos
> - **Cambios de dirección controlados** — Ángulos amplios a velocidad submáxima, progresando a cortes más cerrados según calidad y tolerancia.
>     - Series × repeticiones: 2–3 × 4–6
> - **Gesto deportivo parcial** — Introducir patrones del deporte poco a poco, sin fatiga que comprometa la técnica. Dosificación individualizada.
>
> **Fuerza y propiocepción de mantenimiento**
>
> - **Peroneos y tríceps sural unilateral** — Continuar fuerza unilateral progresiva; base de la prevención.
>     - Series × repeticiones: 3 × 10–15
> - **Equilibrio dinámico y reactivo** — Perturbaciones y tareas duales en superficie estable/inestable; integrar con el gesto.
>     - Series × tiempo: 3 × 20–30 s
>
> **🚫 TODAVÍA NO**
>
> No competir ni cortes máximos antes de tolerar los saltos sin dolor ni hinchazón al día siguiente. No contacto ni pivote reactivo máximo sin cumplir criterios. No entrenar con fatiga que deteriore la técnica.

- **Criterios para avanzar:** Tolera pliometría bilateral y unilateral y la carrera sin dolor ni hinchazón a 24 h; fuerza de eversión y control del aterrizaje adecuados para tareas de agilidad.


### SEM 8+ — Retorno al deporte y prevención

**Apoyo / muletas:** Actividad normal. Usar tobillera o vendaje en deporte de riesgo los primeros meses como prevención de recaída.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Retorno específico**
>
> - **Exposición progresiva al deporte** — De entrenamiento individual a grupal y a competición, graduando volumen, intensidad y complejidad según tolerancia y confianza. Dosificación individualizada.
> - **Gestos y escenarios reactivos** — Cortes, pivotes y acciones del deporte a intensidad creciente con estímulos reactivos supervisados. Dosificación individualizada.
>
> **Prevención (mantener)**
>
> - **Programa de equilibrio/propiocepción** — Continuar el entrenamiento de equilibrio como prevención de recaída; es lo que más reduce la recurrencia.
>     - Frecuencia: 2–3 días/semana
> - **Fuerza de peroneos y tríceps sural** — Mantener fuerza unilateral; no abandonarla tras el alta.
>     - Series × repeticiones: 2–3 × 10–15
> - **Soporte externo en actividad de riesgo** — Tobillera o vendaje en los primeros meses de retorno a deporte de pivote/salto; reduce la recaída en quienes ya tuvieron esguince.
>
> **🚫 TODAVÍA NO**
>
> No abandonar la propiocepción: es lo que evita que se vuelva a torcer. No retorno pleno a competición si no cumple los criterios, aunque hayan pasado las semanas.

- **Criterios para avanzar:** Cumple los criterios de retorno (equilibrio, fuerza, saltos y función) sin reacción a 24 h; plan de prevención establecido.

### Criterios para carrera, salto y retorno deportivo

Las ventanas son orientativas; el retorno se decide por **criterios cumplidos y tolerancia**, no por fecha ni por una sola prueba. Marco PAASS para estructurar la decisión, usado como **dominios** a valorar (no como cortes porcentuales): **Dolor** (en actividad y a 24 h), **Impedimentos del tobillo** (rango, fuerza, resistencia, potencia), **Percepción del deportista** (confianza y disposición psicológica), **Control sensoriomotor** (propiocepción y equilibrio dinámico) y **Rendimiento deportivo/funcional** (saltos, agilidad, completar una sesión). El marco define QUÉ evaluar, no cuánto; aquí NO se fija un porcentaje universal de alta. (Identidad de la fuente del consenso no verificada en texto completo en esta ronda.)

| Hito | Evaluación antes de progresar |
|---|---|
| Carrera | Marcha sin dolor ni cojera, dorsiflexión y fuerza cercanas al otro lado, edema ausente o mínimo, y equilibrio monopodal tolerado; iniciar en recta y llano, progresar volumen antes que velocidad. |
| Saltos y pliometría | Tolerar saltos bilaterales antes de unilaterales; aterrizaje controlado sin dolor ni hinchazón a 24 h. |
| Agilidad y cambio de dirección | Control de tronco/cadera/rodilla/pie, tolerancia a carrera y saltos, desaceleración lineal antes de cortes planificados; luego estímulos reactivos supervisados. |
| Retorno al deporte | Cumplir los dominios PAASS valorados en conjunto: equilibrio monopodal (incluso con ojos cerrados) comparable al otro lado, fuerza de eversión/peroneos recuperada, pruebas de salto (hop tests) con buena calidad y simetría entre piernas, y función (correr, saltar y cambiar de dirección) sin dolor ni hinchazón al día siguiente, con confianza del deportista. NO se fija un corte porcentual universal; la simetría por sí sola no basta (un contralateral débil puede dar un falso 100%). Si el deporte de alto riesgo (pivote, contacto, salto) exige un objetivo de fuerza porcentual, medir con método objetivo válido o derivar. |

No equiparar una única prueba con el alta deportiva; una extremidad contralateral desentrenada infla la simetría y el hop test no sustituye la medición de fuerza. Si faltan mediciones objetivas, derivar/coordinar evaluación. Considerar herramientas validadas cuando estén disponibles (p. ej. FAAM para función del tobillo; Ankle-GO para apoyar la decisión de retorno). La fuerza clínica en escala Sinergia NO certifica simetría objetiva ni autoriza por sí sola el retorno.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor y edema | EVA en reposo y actividad, localización (lateral, sindesmal proximal, medial, posterior), respuesta inmediata y a 24 h. Perímetros en puntos reproducibles para seguir el edema; equimosis. |
| Seguridad y cribado | Regla de Ottawa si aplica, signos de síndrome compartimental o compromiso neurovascular, signos de trombosis en pantorrilla; antecedentes y medicación relevante (anticoagulación). |
| ROM | Dorsiflexión (rodilla-a-pared), flexión plantar, inversión y eversión, activo y pasivo por separado; comparar con el lado no lesionado. No forzar la inversión en fase aguda. |
| Fuerza Sinergia 0–10 | Por grupo y lado (peroneos/eversores, tibial anterior, tibial posterior/inversores, gastrocnemio y sóleo por separado, intrínsecos); referencia clínica válida = 10, 5/10 ≈ estimación del 50% de dicha referencia. No es MRC/Daniels, dinamometría ni LSI. No asumir el contralateral sano. Registrar "no evaluado" y motivo si la prueba es dolorosa o está restringida. |
| Equilibrio y control | Apoyo monopodal (ojos abiertos/cerrados, firme/inestable), alcances multidireccionales, calidad del aterrizaje; comparar con el otro lado. |
| Marcha y función | Patrón de marcha, cojera, apoyo y ayudas, escalones, carrera, saltos y agilidad cuando estén autorizados; registrar calidad y tolerancia a 24 h. |

### Reglas de dosificación y soporte funcional

Elegir típicamente 4–8 tareas según fase y déficit (no cuota obligatoria). Fuerza progresiva habitualmente 2–3 días/semana con recuperación; movilidad, activación y equilibrio pueden ser más frecuentes. Priorizar la **eversión/peroneos** y el **equilibrio** como ejes del protocolo. Progresar una variable cada vez (volumen antes que carga; bilateral antes que unilateral; estable antes que inestable; lineal antes que reactivo); registrar respuesta inmediata y a 24 h. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, dosificación individualizada; no inventar.

| Decisión de soporte | Aplicación |
|---|---|
| Vendaje / tobillera / férula semirrígida | Soporte funcional en fase aguda y en retorno a actividad de riesgo; permite carga protegida y limita la inversión sin inmovilizar. Preferible a yeso/reposo salvo fractura o grado III inestable definido por el especialista. |
| Carga según tolerancia | Guiada por dolor y función, no por calendario; retirar muletas cuando la marcha sea segura. |
| Liga para fuerza | Resistencia progresiva en las 4 direcciones; eversión como prioridad. Aumentar carga solo cuando el rango y el control lo permitan y sin dolor. |
| Progresión de equilibrio | Ojos abiertos → cerrados; firme → inestable; estático → dinámico/reactivo; añadir tarea dual y gesto deportivo al final. |
| Soporte externo en deporte | Tobillera/vendaje los primeros meses de retorno en deporte de riesgo como prevención de recaída; retirar progresivamente según control y confianza. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio, la carga progresiva ni la profilaxis médica. Revisar piel, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos, embarazo, cáncer activo y sospecha de trombosis. Si hubo fractura fijada o cirugía, respetar el material de osteosíntesis.

| Modalidad | Decisión y seguridad |
|---|---|
| Compresión y elevación | Primera línea los primeros días para el edema; vendaje elástico y elevación. Evitar compresión excesiva que comprometa perfusión; retirar ante signos de compromiso neurovascular. |
| Crioterapia | Opcional y breve para analgesia en fase inicial (no obligatoria), 10–15 min orientativos con barrera y vigilancia cutánea; no acelera la cicatrización y el uso prolongado/excesivo no aporta. Evitar hipersensibilidad al frío o isquemia. |
| TENS / corriente | Analgesia y manejo del edema para facilitar función; piel íntegra y sensibilidad adecuada. No enmascarar signos de alarma. |
| Láser / fotobiomodulación | No rutinario; objetivo definido y manual verificado, protección ocular. Evitar sospecha de infección, zona tumoral y heridas no autorizadas. |
| TECAR / radiofrecuencia / diatermia | Solo modo atérmico para analgesia en tejido estable y con equipo apropiado. NO aplicar modo térmico ni sobre material de osteosíntesis si hubo fractura fijada o cirugía; el modo atérmico no es garantía. No extrapolar compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | No rutinario; sin evidencia sólida de que acelere la cicatrización del esguince. No usar modo térmico sobre material de fijación o tejido reciente sin verificación específica. |
| Ondas de choque | No aplicar en la fase aguda del esguince; reservar para indicaciones independientes con valoración especializada. |
| Presoterapia / compresión neumática | No rutinaria; útil puntual para edema. EVITAR ante sospecha de trombosis, isquemia o insuficiencia cardiaca descompensada; respetar la profilaxis prescrita. |
| Calor superficial | Evitar en fase aguda/edema reactivo o sangrado; selectivo en tejido estable y con sensibilidad/perfusión normales. |

No modificar las políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no está comprobada. No masajear, estirar, calentar ni aplicar presoterapia en la pantorrilla ante sospecha de trombosis. No usar agentes para ocultar signos de complicación.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender la intervención y documentar. Las banderas rojas prevalecen independientemente del EVA.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Síndrome compartimental | Dolor desproporcionado y creciente, tensión del compartimento, dolor al estiramiento pasivo, parestesias, pie frío/pálido: no vendar apretado ni elevar en exceso; urgencias inmediatas. (URGENCIA) |
| Compromiso neurovascular | Pie frío, pálido o azulado, pulso disminuido o ausente, pérdida progresiva de sensibilidad o fuerza: urgencias inmediatas. (URGENCIA) |
| Fractura-luxación / lesión grave | Deformidad evidente, dolor súbito intenso, incapacidad súbita de apoyo tras trauma: no cargar, movilizar ni probar; inmovilizar y urgencias inmediatas. (URGENCIA) |
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope o deterioro respiratorio (puede seguir a una trombosis): llamar al 911; no trasladar conduciendo. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Fractura (Ottawa positivo) | No puede apoyar/dar 4 pasos o dolor óseo en maléolos, navicular o base del 5.º metatarsiano: no cargar ni progresar; radiografía y valoración. |
| Trombosis venosa profunda | Pierna/pantorrilla hinchada, roja, caliente o dolorosa de forma unilateral (puede no doler; la ausencia de dolor NO la descarta): suspender la sesión —nada de masaje, estiramiento, ejercicio provocador, calor ni presoterapia— y derivar a valoración médica urgente el mismo día, idealmente de inmediato, sin esperar a la siguiente cita. No usar la maniobra de Homans para descartar. El tratamiento de la TVP corresponde al médico. |
| Esguince alto / sindesmal | Dolor proximal entre tibia y peroné, peor con rotación externa o al subir escaleras: suspender carga rotacional, soporte y derivar/confirmar; recupera más lento y se maneja distinto. |
| Lesión osteocondral | Chasquido o bloqueo verdadero, dolor profundo persistente o derrame que no cede: suspender, proteger y derivar para imagen. |
| Infección / herida (si hubo cirugía) | Secreción, dehiscencia, enrojecimiento en expansión, fiebre/escalofríos: contactar al cirujano el mismo día; no esperar fiebre. |

**⚠️ ÁMBAR:** edema recurrente, dolor que no cede con el manejo, sensación de inestabilidad o esguinces de repetición, o falta de progreso: reevaluar, replantear la carga y coordinar derivación. El tobillo que "se va" repetidamente corresponde a inestabilidad crónica (ver su protocolo), no a prolongar indefinidamente esta fase aguda.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización, síntomas mecánicos (chasquido/bloqueo/fallo), respuesta a 24 h, función percibida, confianza y nuevas órdenes médicas. |
| O | Edema/perímetros, equimosis, ROM activo/pasivo por dirección, fuerza Sinergia por grupo/lado, equilibrio, marcha y pruebas funcionales autorizadas. |
| A | Fase orientativa y gravedad, déficits reales (fuerza de eversión, propiocepción, dorsiflexión), criterios cumplidos y necesidad de derivar (fractura, sindesmal, osteocondral, inestabilidad crónica). |
| P | Solo lo indicado/realizado: ejercicio, dirección, resistencia/liga, series, reps, tiempo, progresión de equilibrio, soporte usado y educación; diferenciar clínica/casa y respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión confirmar el cribado de fractura/sindesmal, la seguridad y la respuesta previa. En el alta documentar objetivos alcanzados y plan de prevención (propiocepción y soporte en deporte de riesgo); el alta de vida diaria no equivale a autorización deportiva.

### Fuentes

- Martin RL, et al. Ankle Stability and Movement Coordination Impairments: Lateral Ankle Ligament Sprains Revision 2021 (JOSPT Clinical Practice Guideline). J Orthop Sports Phys Ther 2021;51(4):CPG1–CPG80, doi 10.2519/jospt.2021.0302, https://www.jospt.org/doi/10.2519/jospt.2021.0302 (PDF: https://www.orthopt.org/uploads/content_files/files/jospt.2021.0302.pdf). Sustenta: Ottawa para imagen; soporte funcional + carga temprana sobre inmovilización prolongada; rehabilitación supervisada de fuerza/coordinación/propiocepción/función; entrenamiento de equilibrio para prevención; impedimentos hasta 12 meses. No valida las dosis de este catálogo.
- Bachmann LM, et al. Accuracy of Ottawa ankle rules to exclude fractures of the ankle and mid-foot: systematic review. BMJ 2003 (resumen AAFP: https://www.aafp.org/pubs/afp/issues/2003/0815/p745a.html). Las reglas de Ottawa son altamente sensibles y se usan para decidir la NECESIDAD de radiografía por fractura de tobillo/mediopié, no para descartar otras lesiones. Cifra agrupada de sensibilidad NO verificada en texto completo en esta ronda; no fijar un porcentaje sin la fuente primaria.
- Dubois B, Esculier JF. Soft-tissue injuries simply need PEACE and LOVE. Br J Sports Med 2020;54(2):72–73, doi 10.1136/bjsports-2019-101253, https://bjsm.bmj.com/content/54/2/72 ; PubMed https://pubmed.ncbi.nlm.nih.gov/31377722/ . Marco PEACE & LOVE; la recomendación de evitar hielo/antiinflamatorios no tiene consenso unánime.
- Marco PAASS (Pain, Ankle impairments, Athlete perception, Sensorimotor control, Sport/functional performance) para la decisión de retorno tras esguince lateral agudo (consenso internacional, Br J Sports Med 2021). Define los 5 DOMINIOS a valorar, NO cortes porcentuales. Identidad exacta de la referencia (autoría/DOI) NO verificada en texto completo en esta ronda; se usa solo como estructura de dominios, sin cifras.
- Kerkhoffs GMMJ, et al. Immobilisation and functional treatment for acute lateral ankle ligament injuries in adults (Cochrane Review). https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003762/abstract . El tratamiento funcional favorece el retorno más rápido a trabajo/deporte y mayor satisfacción; verificar versión vigente.
- TVP/EP — NICE NG158 (Venous thromboembolic diseases: diagnosis, management; https://www.nice.org.uk/guidance/ng158/chapter/recommendations ): ante sospecha, derivación urgente para diagnóstico (ecografía según probabilidad clínica); EP con disnea/dolor torácico/síncope → emergencia. La derivación aquí es para valoración médica urgente; el tratamiento y cualquier inmovilización de una TVP confirmada los decide el médico. Identidad no abierta en texto completo esta ronda.
- Pruebas sindesmales (squeeze, rotación externa): la exploración física se considera poco sensible y relativamente específica (un positivo orienta, un negativo no descarta); la lesión sindesmal recupera más lento y se maneja distinto → cribar y derivar/confirmar antes de progresar carga rotacional. Las cifras de sensibilidad/especificidad y la referencia primaria NO están verificadas en esta ronda; se RETIRA la atribución previa a un PMID no confirmado (antes citado como 22381194). No fijar cifras sin la fuente.
- Inestabilidad crónica y simetría de hop tests: estimaciones de frecuencia muy variables por cohorte/definición y falta de consenso en los cortes de retorno; en esta Rev02 NO se fija ninguna cifra (ni la de recurrencia ~25–40% ni cortes de simetría 80–90%) por no estar verificada en fuente primaria. Usar los dominios PAASS y la medición objetiva/derivación cuando se requiera.

**Nota interna (Rev02):** revisión de literatura dirigida, no revisión sistemática completa; WebFetch/curl a PubMed/JOSPT/PMC/BJSM/Cochrane/NICE bloqueados en el entorno → identidades de cita no abiertas en texto completo esta ronda. Cambios Rev02: Ottawa reencuadrado como decisión de necesidad de imagen (no descarta todas las lesiones); PAASS usado como DOMINIOS (sin corte porcentual universal); RETIRADOS del cuerpo y de la bibliografía activa la sensibilidad ~97–98% de Ottawa, las sens/espec sindesmales con su PMID no confirmado, la cifra de inestabilidad crónica ~25–40% y el corte de simetría 80–90%; antiinflamatorios = decisión médica (no se indica su suspensión); frío breve y opcional solo para analgesia (sin prometer cicatrización); TVP con derivación el mismo día e idealmente inmediata (T2, NICE NG158). Semáforo, ventanas por fase y dosificaciones (B) son propuestas para validación de Carlos y del equipo médico. No es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener la bibliografía en la fuente maestra, oculta del lector según convención.
- Guía original Sinergia: Guia_Master_Esguince_Lateral_Agudo (documento maestro de referencia interna). Se conserva el cribado (Ottawa, sindesmal, osteocondral, inestabilidad crónica), la clasificación por grados, el marco PEACE & LOVE, el soporte funcional con carga temprana, el semáforo (≤4 / 5–6 / >6, umbral heredado de la clínica), el énfasis en eversión/peroneos y equilibrio, la pliometría/agilidad de retorno y los criterios de retorno; se eleva a registro profesional, se añade el marco PAASS como dominios y la matriz de agentes. En Rev02 se retiran las cifras no verificadas (sensibilidad de Ottawa, sens/espec sindesmales, inestabilidad crónica, cortes de simetría) y se aclara que los fármacos son decisión médica y el frío es opcional para analgesia.
## 🦶 TOBILLO — inestabilidad CRÓNICA lateral (funcional, mecánica y post-reparación de Broström)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos con inestabilidad lateral CRÓNICA del tobillo: episodios repetidos de torcedura o de "fallo" ("se me va") en el borde externo tras uno o varios esguinces, con déficit de fuerza de eversores, de dorsiflexión, de control neuromuscular y de confianza. Las dosis son propuestas orientativas del laboratorio, no un paquete validado en ensayos. **Este cuadro es una inestabilidad por esguinces de repetición; NO es un esguince agudo (ver protocolo de esguince lateral agudo) ni una fractura.** El tratamiento base es el ejercicio: fuerza de peroneos, equilibrio/propiocepción y reeducación del aterrizaje; los agentes físicos y las órtesis solo acompañan. Lo PRIMERO y lo que decide la ruta es distinguir el tipo (funcional / mecánica / operada). En el operado, la orden del cirujano prevalece sobre inmovilización, carga, rango, inicio de eversión, inversión, impacto y tiempos; **no se usan los plazos del cuadro crónico conservador** (las ventanas en semanas de la RUTA A no rigen al operado). Antes de cargar, descartar causas que no son inestabilidad de ligamento (fractura/osteocondral, pinzamiento, lesión del tendón peroneo, inestabilidad medial o sindesmal, neural).

### Primero — qué tipo de inestabilidad es y qué descartar antes de cargar

Registrar lado, deporte/gesto y superficie donde falla; número y mecanismo de esguinces previos; frecuencia de episodios de "fallo" (giving way) y de aprensión; tiempo desde el último esguince y rehabilitación previa; uso de tobillera/vendaje; cirugía previa. Medir con un cuestionario validado (p. ej. FAAM: subescala de vida diaria y subescala de deporte) para objetivar la limitación y seguir el progreso. No inferir el tipo solo del dolor ni de la semana: distinguir inestabilidad **mecánica** (laxitud ligamentaria real) de **funcional** (sensación de fallo con ligamento aún competente, por déficit sensoriomotor); con frecuencia coexisten.

| Tipo | Rasgos y conducta |
|---|---|
| FUNCIONAL (sin cirugía) | El tobillo da sensación de fallo ("se me va") pero el ligamento aún aguanta; predominan el déficit de fuerza de eversores, de control neuromuscular y de confianza. Es el patrón más común y la mayoría mejora con ejercicio: fuerza de peroneos + equilibrio/propiocepción + reeducación del aterrizaje. Ruta principal de esta guía (RUTA A). |
| MECÁNICA (laxitud real) | El ligamento quedó laxo de verdad (laxitud a la prueba de cajón anterior / inclinación talar, **evaluada solo si está autorizada y sin provocar** — no reproducir el episodio de esguince). Primero se ofrece el mismo programa conservador; si los episodios de fallo persisten pese a un programa bien dosificado y ejecutado —**sin un plazo fijo**—, o si se sospecha una lesión asociada o un defecto mecánico, un grado de laxitud puede no compensarse solo con entrenamiento funcional: corresponde **revisión ortopédica** para valorar reparación lateral tipo Broström. Hasta la valoración/decisión quirúrgica, se sigue la RUTA A. |
| POST-REPARACIÓN (Broström operado) | Te cosieron/reinsertaron el ligamento. La reparación manda: el cirujano fija inmovilización, carga, inicio de eversión, rango e impacto. Nada de forzar la inversión (la posición que tensa la reparación) y **no iniciar inversión resistida ni impacto hasta permiso explícito** del cirujano. Progresión más lenta, con los tiempos del cirujano, **no los del cuadro crónico conservador**. Ruta distinta (RUTA B). |

**Diferenciales a descartar antes de cargar (si están presentes, derivar/valorar):**

- **Fractura o lesión osteocondral del astrágalo:** dolor que no cede, dolor a la carga, bloqueo o clic doloroso con derrame, antecedente de torcedura intensa; aplicar reglas de tobillo de Ottawa ante un episodio agudo y derivar para imagen si corresponde. La inestabilidad crónica puede coexistir con una lesión osteocondral que requiere ruta propia.
- **Lesión/subluxación del tendón peroneo:** dolor y chasquido retromaleolar lateral, dolor a la eversión resistida, sensación de "resorte" detrás del maléolo; no confundir con laxitud ligamentaria; valorar antes de cargar eversión agresiva.
- **Inestabilidad sindesmal ("esguince alto") o medial (deltoideo):** dolor alto entre tibia y peroné o en el lado interno; mecanismo y localización distintos; ruta y tiempos diferentes.
- **Dolor de origen neural o referido:** parestesias, dolor que no reproduce el gesto de torcedura, déficit sensitivo/motor; cribar y derivar si el patrón no es mecánico local.

**Cuándo NO evaluar provocando ni cargar:** esguince agudo reciente con hinchazón y dolor marcados, sospecha de fractura/osteocondral sin cribar, operado sin orden del cirujano, o sospecha de infección (sobre todo en operados).

**⚠️ Precaución transversal (agentes físicos):** en el OPERADO, nada de radiofrecuencia, diatermia, TECAR térmica ni ultrasonido térmico sobre las anclas/suturas de la reparación; evitar también sobre prótesis o marcapaso/dispositivo electrónico. Precaución con anticoagulación, cáncer activo, embarazo y sospecha de trombosis. Detalle en la matriz de agentes.

### Semáforo del dolor, la inflamación y el "fallo"

Propuesta clínica de este protocolo, pendiente de aprobación; umbral conservador de la clínica. La lógica es la misma en todas las lesiones, no un número universal: VERDE = molestia tolerable que NO va en aumento, con técnica y función conservadas y sin reacción a 24 h; se reduce o se mantiene si el síntoma crece, la función empeora o hay reacción a 24 h; se suspende el ejercicio provocador y se valora ante hallazgos clínicos (la urgencia la marcan esos hallazgos, no el EVA). Los números de abajo son una referencia conservadora (franja postoperatoria 0–3 / >3–5 / >5): **un 4/10 aislado NO autoriza progresar y un 5–6/10 aislado NO es una emergencia** por sí mismo. En inestabilidad lo que decide NO es un número de dolor aislado: pesan más la **inflamación nueva** y la **reaparición de episodios de fallo/aprensión**, junto con la respuesta a 24 h y la tendencia semana a semana. El dolor suele ser bajo; un tobillo que se hincha o "se va" de nuevo manda bajar un escalón aunque la EVA sea baja. Las banderas rojas prevalecen sobre el semáforo; el semáforo no sirve para "probar" una actividad prohibida.

| Nivel | Decisión |
|---|---|
| VERDE ≤3/10 que cede, sin hinchazón nueva ni episodio de fallo | Carga tolerada; mantener o progresar UNA variable (superficie, carga, velocidad o complejidad) si cumple criterios. |
| AMARILLO 4–5/10, o más hinchado al día siguiente, o sensación de inseguridad al progresar | Mantener el nivel, no subir; revisar superficie, volumen, velocidad y técnica de aterrizaje; reevaluar a 24 h. |
| ROJO >5/10, o se hincha, o el tobillo "se va" / aparece aprensión franca en el gesto | Bajar un escalón y reevaluar. Un esguince nuevo, dolor que no cede o deformidad tras un traumatismo exigen valoración aunque la EVA sea baja. |

### Mapa de la rehabilitación — hitos orientativos por capacidad

Las ventanas son orientativas; se avanza por criterios (fuerza, control, tolerancia y ausencia de fallo), no por calendario. En el operado los tiempos se amplían y manda el cirujano.

| Ventana orientativa (RUTA A) | Hito por capacidad |
|---|---|
| SEM 1–2 | Bajar dolor/edema, recuperar rango (dorsiflexión) y apoyo, activar peroneos. |
| SEM 3–6 | Fuerza de eversores y resto del tobillo; equilibrio estático (apoyo monopodal). |
| SEM 7–10 | Control neuromuscular dinámico y propiocepción progresiva (superficie inestable, ojos, alcances). |
| SEM 11–14 | Fuerza/potencia, pliometría, aterrizajes y cambios de dirección controlados. |
| SEM 15+ | Readaptación al gesto del deporte y retorno por criterios. |

### RUTA A · FASE 1 — control del dolor, movilidad del tobillo y activación de peroneos (orientativo sem 1–2)

**Apoyo / muletas:** apoyo según tolerancia; evitar terreno irregular. Objetivo: bajar dolor/edema, recuperar dorsiflexión y activar los eversores sin provocar fallo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit y criterios; no es una rutina acumulativa._
>
> **Activación de peroneos / eversores**
>
> - **Isométrico de eversión** — Empujar el borde externo del pie contra un tope fijo (pared, mano o la otra pierna), sin dolor; activa los eversores sin cargar un rango inestable.
>     - Series × sostén: 3–5 × 10 s
>     - Frecuencia: 1–2 veces/día según tolerancia
> - **Eversión activa sin resistencia** — Llevar el borde externo hacia afuera en rango cómodo, controlando el retorno.
>     - Series × repeticiones: 2–3 × 10
>
> **Movilidad del tobillo (dorsiflexión / talo-crural)**
>
> - **Movilidad activa en rango sin dolor** — Dorsiflexión y plantiflexión, y eversión/inversión suaves dentro del rango indoloro; recuperar el deslizamiento articular.
>     - Series × repeticiones por dirección: 2–3 × 10
> - **Bomba de tobillo** — Movimiento activo repetido para edema y movilidad distal.
>     - Repeticiones: 20–30
>     - Frecuencia: frecuente durante el día
> - **Automovilización de dorsiflexión en estocada** — Rodilla hacia la pared sobrepasando los dedos sin despegar el talón, induciendo deslizamiento posterior del astrágalo; útil si hay déficit de dorsiflexión. Puede acompañarse de movilización articular posterior del terapeuta (ver reglas de dosificación).
>     - Series × repeticiones: 2–3 × 10
>
> **Cadena proximal y acondicionamiento**
>
> - **Activación de glúteo medio** — Abducción de cadera en decúbito lateral o con minibanda proximal, pelvis estable; base de control para el apoyo monopodal posterior.
>     - Series × repeticiones: 2 × 10–12
> - **Agentes y hielo** — Agentes analgésicos y hielo para dolor/edema antes/después de la sesión. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No caminar en terreno irregular, no correr ni saltar, no giros ni cambios de dirección. No forzar la inversión en rango doloroso ni cargar superficies inestables. No provocar episodios de fallo para "probar".

- **Criterios para avanzar:** dolor y edema controlados, dorsiflexión y apoyo recuperados, eversión activa indolora y sin episodios de fallo en la vida diaria.

### RUTA A · FASE 2 — fuerza de eversores y equilibrio estático (orientativo sem 3–6)

**Apoyo / muletas:** marcha normal. Objetivo: fuerza de eversores y del resto del tobillo, y equilibrio estático en apoyo monopodal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit y criterios; progresar una sola variable por vez._
>
> **Eversores / peroneos (fuerza)**
>
> - **Eversión con banda, progresiva** — Llevar el borde externo hacia afuera contra la liga, rango controlado, sin compensar con la cadera; progresar resistencia en escalones pequeños. Corrige el déficit de fuerza concéntrica de eversión descrito en inestabilidad crónica.
>     - Series × repeticiones: 2–3 × 12–15
>     - Tempo: controlado, 2 s afuera / 2 s regreso
>
> **Resto del tobillo (invertor, flexores plantares, tibial anterior)**
>
> - **Inversión con banda controlada — SOLO NO OPERADO (funcional / mecánica)** — Tibial posterior; rango indoloro y controlado, sin forzar. **Nunca en el operado:** la inversión resistida tensa la reparación lateral y está prohibida en la RUTA B hasta permiso explícito del cirujano.
>     - Series × repeticiones: 2–3 × 12–15
> - **Dorsiflexión con banda** — Tibial anterior, control del pie; sin elevar el talón.
>     - Series × repeticiones: 2–3 × 12–15
> - **Elevación de talón — gastrocnemio** — De pie con apoyo de manos, rodilla extendida; bilateral.
>     - Series × repeticiones: 2–3 × 12
> - **Elevación de talón — sóleo** — Sentado o de pie con rodilla flexionada cómoda.
>     - Series × repeticiones: 2–3 × 12–15
>
> **Equilibrio estático y cadera**
>
> - **Apoyo monopodal** — Progresar ojos abiertos → ojos cerrados en suelo firme, con apoyo cercano por seguridad; buscar un pie estable sin "bailar".
>     - Series × tiempo: 2–3 × 20–30 s
> - **Fuerza de cadera (glúteo medio)** — Abducción con minibanda proximal, pasos laterales cortos sin pivotar; control proximal del valgo dinámico.
>     - Series × repeticiones: 2–3 × 10–12
>
> **🚫 TODAVÍA NO**
>
> No superficies muy inestables todavía, no saltos ni cortes. No forzar la inversión. No progresar si reaparece hinchazón o sensación de fallo.

- **Criterios para avanzar:** eversión con banda tolerada y en progreso, apoyo monopodal estable con ojos cerrados, sin episodios de fallo ni reacción a 24 h.

### RUTA A · FASE 3 — control neuromuscular dinámico y propiocepción progresiva (orientativo sem 7–10)

**Apoyo / muletas:** marcha normal. Objetivo: control dinámico en apoyo monopodal, progresando de superficie estable a inestable, de ojos abiertos a cerrados y añadiendo movimiento y perturbación. El entrenamiento de equilibrio/propiocepción es el componente mejor respaldado en inestabilidad crónica.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit y criterios; progresar una sola variable por vez (superficie, visión, movimiento o perturbación)._
>
> **Propiocepción progresiva**
>
> - **Alcances multidireccionales en apoyo monopodal (Y-balance / SEBT)** — Alcanzar con el pie libre en direcciones anterior, posteromedial y posterolateral manteniendo el control del tobillo de apoyo; suelo firme al inicio.
>     - Series × repeticiones por dirección: 2–3 × 6–8
> - **Apoyo monopodal con movimiento de brazos/tronco o pase de balón** — Añadir carga cognitiva/atencional y perturbación autoinducida sobre la base estable antes de la superficie inestable.
>     - Series × tiempo: 3 × 20–30 s
> - **Superficies inestables (cojín, bosu)** — Apoyo monopodal sobre superficie inestable; introducir solo cuando el control en suelo firme es sólido. Progresar simpleza → complejidad con cautela (añadir complejidad demasiado pronto reduce el beneficio sobre el sentido de posición articular).
>     - Series × tiempo: 2–3 × 20–30 s
> - **Perturbaciones controladas** — Toques suaves del terapeuta o reacciones a un balón mientras mantiene el apoyo monopodal; introducir según control.
>     - Series × repeticiones: 2–3 × 6–8
>
> **Fuerza de soporte (mantener)**
>
> - **Eversores y tríceps sural unilateral** — Progresar eversión con banda y elevación de talón hacia el apoyo unilateral, como base de fuerza para la fase dinámica.
>     - Series × repeticiones: 3 × 10–15
>
> **🚫 TODAVÍA NO**
>
> No cambios de dirección bruscos (cortes) todavía, no pliometría intensa. No añadir superficie inestable + ojos cerrados + perturbación todo a la vez. No progresar sobre un tobillo que se hincha o falla.

- **Criterios para avanzar:** control monopodal estable en superficie inestable y con alcances, sin episodios de fallo; tolera perturbación sin reacción a 24 h.

### RUTA A · FASE 4 — fuerza, potencia, pliometría y agilidad (orientativo sem 11–14)

**Apoyo / muletas:** marcha normal. Objetivo: fuerza/potencia del tobillo y cadena, pliometría y aterrizajes controlados, y cambios de dirección progresivos. Dominar el aterrizaje antes que la velocidad o el corte.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit y criterios; dominar el aterrizaje antes de progresar a velocidad/corte._
>
> **Fuerza y potencia**
>
> - **Elevación de talón unilateral con carga** — Gastrocnemio y sóleo por separado (rodilla recta / flexionada), progresar resistencia; potencia de propulsión del pie.
>     - Series × repeticiones: 3 × 10–15
> - **Eversores con carga progresiva** — Mantener el déficit de eversión corregido con mayor resistencia y control.
>     - Series × repeticiones: 3 × 12–15
>
> **Pliometría y aterrizaje**
>
> - **Saltos a dos pies con aterrizaje controlado** — Amortiguar sin valgo ni colapso del tobillo, aterrizaje suave y silencioso; progresar volumen antes que altura.
>     - Series × repeticiones: 2–3 × 5–8
> - **Saltos a un pie / brincos** — Tras dominar el bipodal; aterrizaje estable sin fallo, suelo firme.
>     - Series × repeticiones: 2–3 × 5
> - **Desaceleración y frenado lineal** — Trotar y frenar en varios pasos con control del tobillo, sin giro.
>     - Series × repeticiones: 2–3 × 5
>
> **Agilidad inicial**
>
> - **Cambios de dirección progresivos (cortes planificados)** — Ángulos pequeños a velocidad submáxima, progresar según calidad del aterrizaje y del apoyo; patrón conocido antes que reactivo.
>     - Series × repeticiones: 2–3 × 4–6
>
> **🚫 TODAVÍA NO**
>
> No competir ni hacer cortes máximos antes de controlar el aterrizaje. No cambios de dirección reactivos/no planificados todavía. No fatiga que degrade la técnica. No progresar con hinchazón o aprensión.

- **Criterios para avanzar:** aterrizajes bipodales y unipodales controlados sin fallo, tolera cortes planificados submáximos, fuerza en progreso y sin reacción a 24 h.

### RUTA A · FASE 5 — readaptación al gesto deportivo y retorno (orientativo sem 15+)

**Apoyo / muletas:** marcha normal. Objetivo: reproducir el gesto del deporte por etapas y retornar por criterios, no por calendario.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por demanda y criterios; progresión supervisada._
>
> **Gesto y agilidad reactiva**
>
> - **Cambios de dirección reactivos** — Cortes y reacciones a estímulo (señal visual/compañero) tras dominar los planificados; progresar velocidad, ángulo y complejidad.
>     - Series × repeticiones: 2–3 × 4–6
> - **Drills específicos del deporte** — Reproducir el gesto real por etapas (velocidad, complejidad, carga, fatiga, contacto si aplica), supervisado. Dosificación individualizada.
>
> **Soporte externo en el retorno**
>
> - **Tobillera o vendaje funcional** — Considerar como apoyo durante el retorno deportivo temprano, en entrenamiento y competición y según tolerancia; en tobillo con esguinces de repetición el soporte externo —sobre todo la tobillera— reduce la recurrencia (magnitud sin cifra respaldada por fuente primaria accesible). No sustituye la fuerza ni el control. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No volver a competir sin cumplir los criterios de retorno (fuerza de eversores pareja, equilibrio simétrico, sin fallo ni aprensión). No abandonar la fuerza y el control tras el retorno (mantenimiento preventivo).

- **Criterios para avanzar:** cumple los criterios de retorno; tolera el gesto por etapas sin fallo, aprensión ni reacción a 24 h.

### RUTA B — reparación lateral tipo Broström (post-operado): qué cambia

Ruta distinta. **El cirujano fija el orden y los tiempos de inmovilización, carga, inicio de eversión, rango, inversión e impacto; la orden quirúrgica prevalece.** Lo que NO se rompe: respetar la bota/férula el tiempo que indique el cirujano; **no forzar la inversión (la posición que tensa la reparación) y no iniciar inversión resistida ni impacto hasta permiso explícito del cirujano**; no apoyar sin la bota antes de tiempo. La progresión es más lenta que en la RUTA A y la gobierna el cirujano. **No se aplican los plazos del cuadro crónico conservador: las ventanas en semanas de la RUTA A no rigen al operado;** los tiempos son los que marque el cirujano y pueden diferir entre protocolos acelerados (reparación aumentada) y convencionales. Si se desconoce una restricción crítica (carga, rango, uso de bota, cuándo se permite eversión o inversión), contactar al cirujano antes de progresar.

### RUTA B · FASE 1 — proteger la reparación (orientativo sem 0–4)

**Apoyo / muletas:** bota/férula; carga según el cirujano. Objetivo: proteger la reparación, controlar edema y mantener el resto del cuerpo.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: según orden del cirujano; no es una rutina acumulativa._
>
> **Protección y cuidado de la herida**
>
> - **Hielo, elevación y cuidado de la cicatriz** — Control de edema y dolor; cuidar la incisión. Dosificación individualizada.
> - **Movilidad de dedos** — Mover los dedos del pie para circulación y edema, sin cargar la reparación.
>     - Repeticiones: 20–30
>     - Frecuencia: frecuente durante el día
> - **Isométricos suaves si lo autorizan** — Activación submáxima indolora, respetando la restricción de inversión. Dosificación individualizada.
>
> **Entrenar lo que no toca el tobillo operado**
>
> - **Núcleo, tren superior y pierna sana** — Mantener acondicionamiento sin cargar ni mover el tobillo operado fuera de lo permitido.
>     - Series × repeticiones: 2–3 × 10–15
>
> **🚫 TODAVÍA NO**
>
> No girar el pie hacia adentro (inversión) ni inversión resistida con banda (reservada a NO operados), no apoyar sin la bota, no impacto. No forzar rango. No iniciar inversión resistida hasta permiso explícito del cirujano. No retirar la bota por fecha; manda el cirujano.

- **Criterios para avanzar:** herida estable, edema controlado y autorización del cirujano para progresar rango y carga.

### RUTA B · FASE 2 — rango y fuerza inicial (orientativo sem 4–8)

**Apoyo / muletas:** dejar la bota según el cirujano. Objetivo: recuperar rango sin forzar la inversión e iniciar fuerza de eversores suave.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: según orden del cirujano; progresión por criterios._
>
> **Rango (sin forzar inversión)**
>
> - **Recuperar dorsiflexión y plantiflexión** — Movilidad activa en rango permitido, recuperando sobre todo la dorsiflexión; sin llevar el pie a la inversión que tensa la reparación.
>     - Series × repeticiones: 2–3 × 10
>
> **Fuerza inicial del tobillo**
>
> - **Eversión con banda suave** — Resistencia ligera, rango controlado, sin dolor; base de fuerza del eversor protegiendo la reparación.
>     - Series × repeticiones: 2–3 × 12–15
>
> **Equilibrio asistido y cardiovascular**
>
> - **Apoyo monopodal asistido** — Con soporte de manos, dentro de carga autorizada; reintroducir control del tobillo de forma protegida.
>     - Series × tiempo: 2–3 × 20 s
> - **Bicicleta fija** — Acondicionamiento de bajo impacto, resistencia ligera, sin forzar el tobillo.
>     - Duración: 10–15 min
>
> **🚫 TODAVÍA NO**
>
> No impacto, no saltar, no terreno irregular. No forzar la inversión ni inversión resistida con banda (reservada a NO operados) hasta permiso explícito del cirujano. No adelantar fases sin la autorización del cirujano.

- **Criterios para avanzar:** rango funcional recuperado (sin forzar inversión), eversión suave tolerada, apoyo monopodal asistido estable y autorización del cirujano.

### RUTA B · FASE 3 — reintegración siguiendo la Ruta A (orientativo sem 8+)

**Apoyo / muletas:** normal según el cirujano. Objetivo: retomar la progresión funcional con tiempos ampliados y visto bueno del cirujano.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: seguir la progresión funcional de la RUTA A, con tiempos ampliados y autorización del cirujano para cada salto de fase._
>
> **Progresión funcional (como RUTA A)**
>
> - **Fuerza de eversores y del tobillo → equilibrio → propiocepción dinámica → pliometría/agilidad** — Retomar la progresión funcional de la RUTA A por criterios. Se toman de la RUTA A la **selección de ejercicios y el orden**, NO sus ventanas en semanas (son del cuadro conservador y no rigen al operado): los tiempos los fija el cirujano y suelen ser más largos. La inversión resistida, el impacto, los saltos y los cortes solo tras permiso explícito del cirujano. Dosificación como en la RUTA A.
>
> **🚫 TODAVÍA NO**
>
> No adelantar fases sin la autorización del cirujano. No inversión resistida ni impacto/cortes antes del permiso explícito, aunque "se sienta bien". No abandonar fuerza y control en el retorno.

- **Criterios para avanzar:** criterios de retorno de la RUTA A cumplidos y autorización del cirujano para progresar a impacto y deporte.

### Criterios de retorno al deporte

El retorno se decide por criterios multidominio, no por tiempo ni por una sola prueba. No existen criterios de retorno prospectivamente validados para inestabilidad crónica; los umbrales de abajo son propuesta razonada de la clínica, no un alta garantizada. La escala clínica Sinergia NO equivale a una prueba instrumental de fuerza; si la demanda es alta y faltan mediciones objetivas, derivar/coordinar evaluación.

| Dominio | Criterio propuesto |
|---|---|
| Dolor | Sin dolor significativo en el gesto ni a 24 h; sin hinchazón nueva. |
| Fuerza | Eversores (peroneos) parejos con el otro lado, además del resto del tobillo; no asumir sano el contralateral. Para retorno de alta demanda (pivote, contacto, impacto en operado) medir la fuerza con un método objetivo válido o derivar; la escala Sinergia 0–10 no es una medida instrumental. |
| Equilibrio / control | Apoyo monopodal y alcances (Y-balance / SEBT) simétricos respecto al lado sano. |
| Función / salto | Pruebas de salto (p. ej. hop) ≥90% del lado sano como REFERENCIA propuesta (no validada en inestabilidad crónica), no un alta; el hop mide simetría de salto, NO fuerza, y la simetría puede ser engañosa si ambos lados están débiles. Aterrizaje y desaceleración controlados sin fallo. |
| Estabilidad / confianza | Sin episodios de "fallo" y sin aprensión en el gesto; tolera cortes reactivos y fatiga. |
| Soporte externo | Considerar tobillera o vendaje en el retorno temprano para reducir recurrencia; no sustituye fuerza ni control. |
| Operado | Autorización del cirujano para impacto, saltos y cortes. |

No certificar el retorno por tiempo ni por un único salto simétrico; una extremidad contralateral desentrenada puede inflar la simetría. Mantener el trabajo de fuerza y control como prevención tras el retorno.

### Valoración, fuerza Sinergia 0–10 y diagnóstico funcional

| Dominio | Registro |
|---|---|
| Dolor y edema | EVA en reposo y con la actividad; localización; respuesta inmediata y a 24 h; presencia de hinchazón nueva (señal clave en inestabilidad). |
| Historia de inestabilidad | Número y mecanismo de esguinces, frecuencia de episodios de fallo/aprensión, tiempo desde el último esguince y rehabilitación previa; cuestionario validado (FAAM vida diaria y deporte) para objetivar y seguir. |
| Inspección y palpación | Zona del ligamento lateral; descartar dolor peroneo retromaleolar, punto sindesmal alto o dolor medial; buscar calor/tumefacción si procede. |
| Clasificación mecánica vs funcional | Laxitud a la prueba de cajón anterior e inclinación talar (si pertinente y autorizado) para distinguir inestabilidad mecánica; la sensación de fallo con laxitud negativa orienta a funcional. No forzar pruebas provocativas en un tobillo agudo/irritable. Cuantificar la laxitud mecánica es difícil; ante duda, valoración ortopédica. |
| ROM | Dorsiflexión (prueba de la estocada en carga, distancia dedos–pared) y plantiflexión; inversión/eversión; comparar con el lado sano; en operado, respetar la restricción de inversión. |
| Fuerza Sinergia 0–10 | Por grupo y lado: eversores/peroneos, invertores (tibial posterior), tibial anterior, gastrocnemio y sóleo, y cadera (glúteo medio). Referencia clínica válida = 10; 5/10 ≈ 50% de esa referencia. No es MRC/Daniels, dinamometría ni LSI; no asumir el contralateral sano. Registrar "no evaluado" y el motivo si la prueba está restringida. |
| Equilibrio y función | Apoyo monopodal (ojos abiertos/cerrados), alcances Y-balance/SEBT, control del aterrizaje y de la desaceleración, pruebas de salto si autorizadas; registrar simetría y episodios de fallo. |
| Diagnóstico funcional | Orientado a déficit (fuerza de eversores, dorsiflexión, control neuromuscular, confianza, demanda del gesto) y al tipo (funcional/mecánica/operada); no autogenerar hallazgos. |

### Reglas de dosificación, progresión de superficie y carga

Elegir 4–6 tareas por fase según déficit, no una cuota obligatoria. La fuerza se progresa típicamente 2–3 días/semana con recuperación; la movilidad, la activación y el equilibrio pueden ser más frecuentes. Progresar **una variable a la vez** (superficie, visión, carga, velocidad o complejidad) y por criterios, no por calendario. Registrar la respuesta inmediata y a 24 h, la hinchazón y cualquier episodio de fallo. RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, escribir "dosificación individualizada"; no inventar.

| Parámetro / progresión | Aplicación |
|---|---|
| Superficie | Progresar de suelo firme → cojín/bosu → superficie muy inestable; dominar cada nivel sin fallo antes de subir. |
| Visión y atención | Progresar de ojos abiertos → ojos cerrados y añadir movimiento de brazos/tronco, balón o doble tarea una vez estable. El equilibrio simple ("estático") es el que más rinde para el sentido de posición articular; añadir complejidad demasiado pronto reduce ese beneficio. |
| Perturbación | Introducir toques/empujes suaves y reacciones solo cuando el control monopodal es sólido. |
| Eversión con banda | Progresar resistencia en escalones pequeños, rango controlado, sin compensar con la cadera; es la corrección del déficit de fuerza de eversión de la inestabilidad crónica. |
| Dorsiflexión (talo-crural) | Si hay déficit de dorsiflexión, combinar automovilización en estocada en carga con movilización articular posterior del astrágalo; la evidencia de ganancia de dorsiflexión/equilibrio es de corto plazo y mixta, no definitiva (propuesta). |
| Impacto / pliometría | Dominar el aterrizaje bipodal antes del unipodal, y ambos antes de los cortes; patrón planificado antes que reactivo; volumen antes que intensidad/altura. |
| Soporte externo | Tobillera o vendaje funcional como adyuvante en el retorno para reducir recurrencia en tobillo con esguinces previos; no reemplaza fuerza/control y no es prevención primaria demostrada. |

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio. Apoyan antes/después de la sesión en fase de carga. Revisar piel, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos y, en el operado, el material de las anclas/suturas.

| Modalidad | Decisión y seguridad |
|---|---|
| Láser / fotobiomodulación | Opción analgésica como adyuvante; objetivo definido y manual verificado, protección ocular. El láser de baja potencia NO se contraindica por el metal de las anclas y puede usarse cuando las modalidades térmicas están vetadas; evitar sobre sospecha de infección o zona tumoral. |
| TECAR / radiofrecuencia / diatermia | Solo en modo ATÉRMICO analgésico y lejos de la zona reparada; **NO aplicar térmico ni sobre las anclas/suturas del operado, ni sobre prótesis o marcapaso/dispositivo**. El modo atérmico no es garantía; no extrapolar compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | Ultrasonido pulsado como adyuvante si hay edema o dolor local; no sobre el tejido reciente/anclas sin verificación específica. El metal no equivale a contraindicación universal del US convencional, pero no es permiso de uso sobre la reparación. No rutinario para "cicatrizar" el ligamento. |
| Crioterapia | Hielo para dolor/edema, con barrera y vigilancia cutánea, sobre todo tras la sesión o un episodio reactivo; evitar hipersensibilidad al frío o incapacidad de monitorizar. |
| TENS / electroanalgesia | Analgesia selectiva para facilitar el ejercicio, piel íntegra y sensibilidad adecuada; no enmascarar banderas. |
| Compresión / elevación | Para edema, respetando perfusión y profilaxis prescrita; evitar presoterapia si sospecha de trombosis. |
| Tobillera / vendaje funcional | Soporte externo con buen respaldo para reducir la recurrencia en tobillo con esguinces previos; útil en el retorno. No sustituye el ejercicio y su efecto sobre el sentido de posición articular es limitado. |
| Punción seca | Solo si pertinente (p. ej. punto gatillo en el peroneo), cribada y autorizada; no de rutina. Sin ventosas ni acupuntura. |
| Ondas de choque | No para la inestabilidad en sí ni sobre una reparación reciente; solo indicación independiente (p. ej. tendinopatía peronea asociada) con valoración especializada. |

No modificar las políticas de seguridad del equipo; la compatibilidad de equipos específicos de la clínica no se ha comprobado. No usar agentes para ocultar signos de complicación. El ejercicio es el tratamiento; los agentes solo acompañan.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender la intervención y documentar. Las banderas rojas prevalecen sobre el EVA y sobre el semáforo.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hipoxemia o deterioro respiratorio (riesgo mayor en el operado inmovilizado o con sospecha de TVP): activar 911; no trasladar conduciendo. (URGENCIA) |
| Compromiso neurovascular agudo | Pie frío, pálido o azulado, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza/sensibilidad o dolor desproporcionado: atención de urgencias de inmediato. (URGENCIA) |
| Lesión aguda grave tras trauma | Caída/torcedura intensa con deformidad, dolor súbito que impide todo apoyo o sospecha de luxación/fractura: no cargar ni probar; atención de urgencias. (URGENCIA) |
| Infección con deterioro sistémico (operado) | Tobillo/herida caliente e hinchado con fiebre/escalofríos, confusión o deterioro general marcado: activar 911. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| Esguince nuevo | Torcedura nueva con hinchazón y dolor fuerte: suspender la progresión, aplicar manejo agudo y valorar antes de seguir; descartar fractura (reglas de Ottawa). |
| Infección / herida (operado) | Secreción nueva o persistente, pus, dehiscencia, enrojecimiento en expansión, dolor/calor progresivo, fiebre: contactar al cirujano el mismo día; urgencias si no hay acceso. No esperar fiebre. |
| Trombosis venosa profunda | Hinchazón unilateral nueva de la pantorrilla, dolor/sensibilidad y calor; puede no doler. Suspender la sesión y derivar a valoración médica urgente el **mismo día, idealmente inmediata** (no esperar la próxima cita); no masaje, estiramiento, ejercicio provocador, calor ni presoterapia. No usar la maniobra de Homans ni descartar por ausencia de dolor. |
| Fractura / lesión osteocondral | Dolor que no cede a la carga, bloqueo o clic doloroso con derrame, incapacidad de apoyar tras un episodio: no cargar como inestabilidad; derivar para imagen. |

**⚠️ ÁMBAR:** inestabilidad recurrente o mecánica con episodios de fallo que persisten pese a un programa conservador adecuado y bien ejecutado —**sin un plazo fijo**—, o sospecha de lesión asociada o defecto mecánico (p. ej. lesión osteocondral, tendón peroneo) → **revisión ortopédica** para valorar reparación lateral (Broström); la laxitud se explora solo si está autorizada y sin provocar, no se fuerza el gesto de esguince. Dolor peroneo retromaleolar o chasquido creciente → sospechar lesión del tendón peroneo. Falta de progreso, hinchazón recurrente o aprensión persistente → reevaluar diagnóstico y dosificación. No subir de fase sobre un tobillo que reacciona.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y localización, hinchazón, episodios de "fallo"/aprensión, superficie o gesto donde falla, respuesta a 24 h de la sesión previa, función percibida y cualquier orden médica nueva. |
| O | ROM (dorsiflexión en estocada, plantiflexión, inv/eversión), fuerza Sinergia por grupo/lado (eversores, invertores, tibial anterior, tríceps sural, cadera), equilibrio monopodal y alcances, control del aterrizaje, laxitud si evaluada, estado de la herida en operados. |
| A | Tipo (funcional/mecánica/operada) y fase por capacidad, déficits reales (fuerza de eversores, dorsiflexión, control, confianza), criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, superficie, visión, carga/resistencia, series, repeticiones, tiempo, perturbación, RPE, agentes, soporte externo y educación; diferenciar clínica/casa y registrar la respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión confirmar órdenes (especialmente en operados), seguridad, respuesta previa y criterio para cada actividad. En alta documentar objetivos alcanzados y plan de mantenimiento de fuerza/control; el alta para la vida diaria no equivale a autorización para el gesto deportivo máximo.

### Fuentes

- Martin RL, Davenport TE, Fraser JJ, et al. "Ankle Stability and Movement Coordination Impairments: Lateral Ankle Ligament Sprains Revision 2021." Clinical Practice Guidelines, Academy of Orthopaedic Physical Therapy (APTA). J Orthop Sports Phys Ther. 2021;51(4):CPG1–CPG80, https://www.jospt.org/doi/10.2519/jospt.2021.0302 . Aborda tanto el esguince agudo como la inestabilidad crónica (CAI); sustenta el uso de ejercicio terapéutico y entrenamiento de equilibrio, medidas de resultado validadas (FAAM, LEFS) y el uso de órtesis/bracing para reducir recurrencia. No valida las dosis de este catálogo. NOTA: texto completo NO abierto en esta sesión (host bloqueado); contenido tomado de resúmenes de búsqueda, pendiente de verificación directa.
- Smith MD, Vicenzino B, Bahr R, et al. "Return to sport decisions after an acute lateral ankle sprain injury: introducing the PAASS framework—an international multidisciplinary consensus." Br J Sports Med. 2021. Dominios Pain, Ankle impairments, Athlete perception, Sensorimotor control, Sport/functional performance. Diseñado para esguince agudo; declara explícitamente que NO captura el espectro completo de déficits centrales de la CAI. Espejo de acceso: https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2022.902886/full (fuente secundaria). Base para los dominios de retorno; no provee cortes numéricos validados para CAI. Verificado vía resúmenes de búsqueda.
- Gribble PA, Delahunt E, Bleakley C, et al. "Selection Criteria for Patients With Chronic Ankle Instability in Controlled Research: A Position Statement of the International Ankle Consortium." J Orthop Sports Phys Ther. 2013, https://www.jospt.org/doi/10.2519/jospt.2013.0303 . Define el perfil de CAI para investigación: antecedente de esguince significativo, episodios recurrentes de "fallo", FAAM vida diaria <90% y deporte <80%. Usado para encuadrar la historia de inestabilidad y los PROM. Verificado vía resúmenes; texto completo no abierto.
- Delahunt E, Bleakley CM, Bossard DS, et al. "Clinical assessment of acute lateral ankle sprain injuries (ROAST): 2019 consensus statement and recommendations of the International Ankle Consortium." Br J Sports Med. 10 dominios de valoración (dolor, edema, ROM, artrocinemática, fuerza, equilibrio, marcha, actividad física, PROM) que orientan la valoración tanto del esguince agudo como de la CAI. Verificado vía resúmenes de búsqueda; texto completo no abierto.
- Revisión sistemática y metaanálisis de entrenamiento de equilibrio en inestabilidad crónica de tobillo, https://pmc.ncbi.nlm.nih.gov/articles/PMC10860262/ . El entrenamiento de equilibrio mejora capacidad funcional, función motora y equilibrio dinámico; efecto comparable al de fuerza para estabilidad dinámica y mayor en escalas funcionales. Verificado vía resumen; cifras no extraídas (texto completo no abierto).
- "Can Therapeutic Exercises Improve Proprioception in Chronic Ankle Instability? A Systematic Review and Network Meta-analysis." Arch Phys Med Rehabil 2022, https://www.sciencedirect.com/science/article/abs/pii/S0003999322003963 . El equilibrio estático simple fue el mejor clasificado para el sentido de posición articular; añadir complejidad redujo el beneficio; el fortalecimiento de pie/tobillo también mejora la propiocepción. Base de la regla "equilibrio simple primero". Verificado vía resumen.
- Vicenzino B, Branjerdporn M, Teys P, Jordan K. "Initial Changes in Posterior Talar Glide and Dorsiflexion of the Ankle After Mobilization With Movement in Individuals with Recurrent Ankle Sprain." J Orthop Sports Phys Ther. 2006, https://www.jospt.org/doi/10.2519/jospt.2006.2265 . Movilización con movimiento mejora el deslizamiento posterior del astrágalo y la dorsiflexión; evidencia de corto plazo y mixta en la literatura posterior. Sustenta el componente de dorsiflexión como propuesta, no definitivo. Verificado vía resumen.
- Hertel J, Corbett RO. "An Updated Model of Chronic Ankle Instability." J Athl Train. 2019;54(6):572, https://meridian.allenpress.com/jat/article/54/6/572/420867/An-Updated-Model-of-Chronic-Ankle-Instability . Marco de CAI (mecánica vs funcional, déficits sensoriomotores) y déficit concéntrico de eversión reportado de forma consistente en metaanálisis. Base conceptual de la clasificación por tipo y del objetivo de eversores. Verificado vía resumen.
- "The peroneal strength deficits in patients with chronic ankle instability compared to ankle sprain copers and normal individuals." Foot Ankle Surg, https://www.sciencedirect.com/science/article/abs/pii/S1268773117313309 . Déficit de fuerza peroneal (candidatos a Broström) frente a copers y sanos. Verificado vía resumen.
- Doherty C, Bleakley C, Delahunt E, Holden S. "Treatment and prevention of acute and recurrent ankle sprain: an overview of systematic reviews with meta-analysis." Br J Sports Med. 2017, https://pure.ulster.ac.uk/ws/portalfiles/portal/77773649/Ankle_sprain_MA_BJSM_2016.pdf . Evidencia fuerte para el bracing y moderada para el entrenamiento neuromuscular en la prevención de la recurrencia; prevención primaria incierta. Sustenta el soporte externo en el retorno de forma CUALITATIVA; en el cuerpo NO se usa la cifra "50–70%" ni otro porcentaje de reducción de recurrencia (sin fuente primaria accesible que lo verifique). Verificado vía resumen/PDF de repositorio; texto completo no abierto.
- NICE NG158 "Venous thromboembolic diseases: diagnosis, management and thrombophilia testing" (2020, actualizado), https://www.nice.org.uk/guidance/ng158/chapter/recommendations . Marco de la actuación ante sospecha de TVP: evaluación/derivación médica urgente y ecografía según probabilidad clínica; no interpretar como orden de inmovilizar toda TVP (el tratamiento lo decide el médico). Sustenta la conducta de la bandera roja de TVP y el escalado a 911 ante signos de embolia pulmonar (T2). Identidad verificada (URL de la guía); recomendaciones no leídas íntegras en esta sesión.
- Protocolos de rehabilitación post-Broström (modificado de Broström-Gould y aumentado): inmovilización ~2 semanas, carga en bota/tobillera hasta ~6 semanas, deporte entre ~12 semanas y 3–6 meses según protocolo, cirujano y aumento de la reparación. Material de cirujanos/clínicas (p. ej. Brigham and Women's; revisión retrospectiva de protocolo acelerado con carga inmediata en reparación aumentada). Evidencia de bajo nivel (protocolos y series retrospectivas); los tiempos de la RUTA B son orientativos y los gobierna el cirujano. Verificado vía resúmenes de búsqueda; no se abrieron textos completos.

**Nota interna (Rev02, 2026-12-10):** edición quirúrgica sobre Rev01 según resoluciones del laboratorio 15.1–15.6 + transversales T1–T7. Cambios: (15.1/15.4) el orden de inmovilización, carga, inicio de eversión, inversión e impacto en el operado es del cirujano y no se usan los plazos del cuadro crónico conservador; (15.2) no iniciar inversión resistida ni forzar inversión hasta permiso explícito; (15.3) la tarjeta de inversión con banda se rotuló "SOLO NO OPERADO" y la inversión resistida quedó en TODAVÍA NO en toda la RUTA B; (15.5) gatillo de revisión ortopédica por inestabilidad recurrente/mecánica con fallos pese a programa adecuado o sospecha de lesión asociada/defecto mecánico, sin plazo fijo, laxitud solo si autorizada y sin provocar; (15.6) ninguna cifra de reducción de recurrencia con soporte externo (se retira "50–70%", sin primaria). T1: semáforo con lógica cualitativa, números como referencia conservadora (franja postoperatoria 0–3/>3–5/>5), un 4/10 no autoriza y un 5–6/10 no es emergencia por sí mismo. T2: se añadió bandera de embolia pulmonar (911, URGENCIA) y se precisó la de TVP (derivar el mismo día/idealmente inmediata, sin Homans ni descartar por ausencia de dolor; NICE NG158). T3: retorno con fuerza por método objetivo o derivación en alta demanda, el hop mide simetría no fuerza y la simetría puede ser engañosa si ambos lados están débiles. T6: la píldora textual de frecuencia de la tobillera se pasó a la descripción para evitar desborde en móvil (sin cambiar cifras). Revisión de literatura dirigida, NO revisión sistemática completa, y limitada por el bloqueo de red (JOSPT, PubMed, NCBI/PMC, BJSM y Cochrane no resolvieron en esta sesión; el contenido se tomó de resúmenes de búsqueda y los textos completos quedan por verificar). Clasificación de decisiones: equilibrio/propiocepción como base del tratamiento (A, CPG 2021 + metaanálisis); fuerza de eversores y resto del tobillo (A/B); dorsiflexión/movilización talo-crural (B, evidencia de corto plazo y mixta); soporte externo en el retorno para reducir recurrencia (A/B); criterios de retorno (hop ≥90%, simetría de equilibrio) son propuesta razonada (B), NO prospectivamente validados en CAI; semáforo y umbral ≤3/10 con énfasis en hinchazón/fallo (D, política conservadora de la clínica); tiempos y restricciones de la RUTA B (C, decisión del cirujano). Dosificaciones (series/reps/sostenes/tempos), ventanas por fase y progresiones de superficie son propuestas para validación de Carlos y, en operados, del equipo quirúrgico. No es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Mantener bibliografía oculta del lector según convención.

- Guía original Sinergia: "Tobillo — inestabilidad lateral, guía por tipo (funcional, mecánica y post-reparación Broström)" (Carlos Fernando Aranda González, 3 páginas), referencia interna de Drive. Se conservan: clasificación por tipo (funcional/mecánica/post-reparación) con la decisión quirúrgica de la mecánica; fuerza de peroneos + equilibrio + reeducación del aterrizaje como base; mapa M1–M5 de la RUTA A (dolor/activación → fuerza+equilibrio → propiocepción dinámica → pliometría/agilidad → readaptación); RUTA B de Broström (proteger la reparación, no forzar inversión, dejar la bota según cirujano, reintegración a la RUTA A); semáforo ≤3/10 con hinchazón/"fallo"; agentes (láser, TECAR atérmica, US pulsado, hielo) y su seguridad; criterios de retorno (eversores parejos, Y-balance simétrico, hop ≥90%, sin fallo ni aprensión); y señales de alarma (esguince nuevo, inestabilidad creciente, tobillo caliente+fiebre en operado, dolor/deformidad tras trauma). Se AMPLÍA: distinción mecánica vs funcional con base conceptual, déficit de dorsiflexión y movilización talo-crural, organización por capacidad/criterios con catálogo por déficit (eversores, invertores/tibial posterior, tibial anterior, gastrocnemio/sóleo, cadera), progresión graduada de superficie/visión/perturbación, PROM validados (FAAM) y marco de retorno (PAASS, criterios IAC), matriz de agentes y banderas rojas en registro profesional. Se CORRIGE/MATIZA: los criterios de retorno (hop ≥90%, simetría) se declaran propuesta no validada en CAI y la escala Sinergia no equivale a prueba instrumental; la ganancia de la movilización de dorsiflexión se declara de corto plazo/mixta; el soporte externo se respalda para recurrencia pero no como prevención primaria; los tiempos de la RUTA B se marcan orientativos y gobernados por el cirujano.
## 🦶 TOBILLO — tendón de Aquiles: tendinopatía (porción media / insercional) y tendón roto o reparado (rutas distintas)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos. La **carga progresiva es el tratamiento**; los agentes físicos (láser, TECAR, ultrasonido) solo acompañan, no sustituyen el ejercicio. Lo PRIMERO es identificar el tipo, porque la carga que mejora a una presentación puede empeorar a la otra: en la **insercional** la compresión contra el calcáneo es el problema, en la **porción media** el estiramiento bajo carga llega a ser terapéutico. El termómetro más fiable es la **rigidez o el dolor de la mañana siguiente**: si amanece peor, hubo sobrecarga aunque durante el ejercicio no doliera. Se progresa por **criterios, no por calendario**: las semanas (M1–M5) son orientativas. En la insercional, limitar la compresión **al inicio** es la regla, pero **no es un veto permanente**: el rango funcional de dorsiflexión se restaura de forma progresiva por tolerancia y criterios. El **tendón roto o reparado (y la rotura no operada en bota) es una ruta aparte** (protección de la reparación, sin estiramiento ni dorsiflexión forzada temprana) donde **manda el equipo tratante** (cirujano o médico tratante) sobre carga, cuñas, bota, dorsiflexión, estiramiento y resistencia. Las dosis son propuestas del laboratorio, no un paquete validado en ensayos; requieren visto bueno de Carlos.

### Primero — qué tipo de Aquiles es y qué proteger

Ubicar el dolor y confirmar la presentación antes de elegir ruta y dosis. No es lo mismo el tendón irritado que el roto; y dentro del irritado, no es lo mismo arriba que pegado al hueso. Registrar: lado, tiempo de evolución, deporte/gesto, carga semanal reciente y cambios de carga, calzado, dolor y rigidez matutina, y antecedentes (tendinopatía previa, infiltración, quinolonas, metabólico). Si hubo cirugía, bota o cuñas, confirmar el procedimiento, tiempos, carga y restricciones con el cirujano **antes** de iniciar o progresar.

| Presentación | Dónde duele, qué la distingue y qué proteger |
|---|---|
| Porción media (la más común) | Dolor en el cordón del tendón, 2–6 cm por encima de la inserción, de inicio gradual, con dolor a la palpación de esa zona. Mejor pronóstico. Aquí el estiramiento bajo carga y, en fases avanzadas, el déficit (bajar el talón por debajo del escalón) pueden ayudar. Ruta: tendinopatía (M1–M5). |
| Insercional | Dolor justo donde el tendón se inserta en el calcáneo (posterior-inferior); a veces un bulto duro posterior (Haglund) o bursitis retrocalcánea. Evolución más lenta. La dorsiflexión profunda cargada **aplasta (comprime) la inserción contra el hueso** → **al inicio** no se baja del escalón y se limita la carga/estiramiento en dorsiflexión profunda (una talonera o alza puede reducir la compresión si ayuda). El **rango funcional de dorsiflexión se recupera de forma progresiva** por tolerancia, criterios y respuesta matutina; limitar la compresión al inicio **no es un veto permanente** a la dorsiflexión funcional. Un programa de baja compresión tiene respaldo en insercional **crónica seleccionada** (ECA 2025), no en rotura/reparación. Ruta: tendinopatía (M1–M5) con las adaptaciones de cada fase. |
| Roto / reparado (incl. rotura no operada en bota) | El tendón se rompió (operado, o manejado en bota con cuñas sin cirugía). Otra ruta por completo: primero se protege la reparación/cicatrización y se progresa despacio; **no se estira ni se lleva a dorsiflexión forzada temprano** (riesgo de alargamiento o re-rotura). Manda el **equipo tratante** (cirujano/médico) sobre carga, cuñas, bota, dorsiflexión, estiramiento, resistencia y tiempos. Ir a la ruta "tendón roto o reparado". |

**Diferenciar tendinopatía de rotura antes de cargar:** ante dolor súbito tipo "pedrada" o patada, chasquido, hematoma y dificultad para empujar con el pie/ponerse de puntas, **sospechar rotura**: prueba de Thompson (falta de flexión plantar al apretar la pantorrilla con el paciente en decúbito prono) y palpación de un hueco (gap) en el cordón. La sospecha de rotura **no entra en esta ruta de tendinopatía**: suspender, no cargar ni probar, y derivar para valoración el mismo día. Confirmar la presentación es (A) coherente con la guía de práctica clínica de porción media (dolor 2–6 cm proximal + palpación); la separación insercional/porción media es (A/B): el principio de evitar compresión en insercional está respaldado por razonamiento mecánico y estudios limitados.

### Semáforo del dolor (modelo de Silbernagel) y respuesta a 24 h

Propuesta clínica para este protocolo, pendiente de aprobación. Aplica al **tendón irritado (tendinopatía)**; el modelo de Silbernagel **NO se generaliza a la rotura/reparación** ni sirve para "probar" actividad en un tendón reparado o para descartar complicaciones. En tendinopatía se permite **molestia tolerable durante la carga** siempre que se normalice y que **no aumente la rigidez matutina**; el dolor aislado durante el ejercicio no es señal de daño. **Manda el criterio cualitativo** (molestia tolerable **no creciente**, técnica y función conservadas, respuesta a 24 h y rigidez matutina), no el número aislado: los cortes son una propuesta conservadora, no un permiso automático por EVA. Las banderas rojas prevalecen sobre cualquier color, aunque el EVA sea bajo.

| Nivel | Decisión |
|---|---|
| VERDE ≤3/10 | Molestia leve tolerable **no creciente** durante la carga, con **técnica y función conservadas**, que cede a su nivel previo en 24 h y **sin más rigidez matutina** al día siguiente. Mantener o progresar una sola variable si cumple criterios. |
| AMARILLO 4–5/10 | Molestia que tarda en irse o reacción leve a 24 h. Mantener la carga, **no subir**, repetir la semana y reevaluar la respuesta matutina. |
| ROJO >5/10 | Dolor alto durante o después, **la rigidez matutina empeora**, o el síntoma dura más de 24 h: bajar un escalón de carga y reevaluar en 48–72 h. Dolor súbito, pérdida de fuerza para empujar, chasquido o signos de alarma exigen derivación aunque el EVA sea bajo. |

El **modelo** de monitoreo del dolor de Silbernagel (dolor tolerable que se normaliza al día siguiente y no escala semana a semana, con la rigidez matutina como guía) es (A); el corte numérico exacto del modelo (dolor tolerable hasta ~5/10) está [verificar] contra la fuente primaria. El **número** verde ≤3/10 que usa la Clínica es (D) una política conservadora propia (más estricta que el ~5/10 del modelo), no un dato del estudio; se conserva la **rigidez/dolor matutino como termómetro principal**. Este semáforo **no se aplica** a la rotura/reparación.

### Línea de tiempo — hitos orientativos (tendón irritado / tendinopatía)

Las semanas son guía; se avanza por criterios, no por fecha.

| Ventana | Hito |
|---|---|
| M1 · SEM 1–2 | Analgesia e isométricos; despertar el tendón. |
| M2 · SEM 3–6 | Carga lenta pesada (HSR): introducción. |
| M3 · SEM 7–12 | Fuerza pesada (HSR), progresión a unilateral. |
| M4 · SEM 13–18 | Energía elástica (rebote, pliometría progresiva). |
| M5 · SEM 19–24 | Readaptación, carrera y gesto deportivo. |

### SEM 1–2 · M1 — Analgesia e isométricos (tendón irritado)

**Apoyo / muletas:** Marcha normal. No se requiere descarga; sí modular la carga provocadora (cuestas, escaleras, volumen de carrera) sin reposo absoluto.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Carga del tendón — isométricos**
>
> - **Isométrico de gemelo (plantiflexión sostenida)** — De puntas, aguantar arriba; en rango **neutro**, a intensidad submáxima tolerable (~70% del esfuerzo máximo). En INSERCIONAL mantener en neutro o en puntas (plantiflexión), **nunca con el talón caído**; no estirar hacia dorsiflexión. **Opción**, no obligatorio; **no se promete efecto analgésico** (evidencia mixta) — usar según respuesta. Frecuencia diaria o en días alternos según la respuesta a 24 h.
>     - Series × tiempo: 5 × 45 s
>     - Intensidad: ~70%
>     - Descanso entre series: ~1–2 min
>     - Frecuencia: diaria o días alternos
>
> **Movilidad y control**
>
> - **Movilidad suave de tobillo** — Dentro de rango sin dolor; en INSERCIONAL evitar el extremo de dorsiflexión. Dosificación individualizada.
> - **Fuerza de cadera y core — mantenimiento** — Glúteo, abductores y tronco sin provocar el tendón; conservar capacidad del miembro. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No correr, saltar ni brincar. No cuestas ni escaleras pesadas. En INSERCIONAL, no estiramientos que lleven el tobillo a dorsiflexión ni déficit en escalón (comprimen la inserción). No romper la regla del dolor matutino.

- **Criterios para avanzar:** Dolor controlado en actividades de vida diaria, isométrico tolerado sin aumento de rigidez matutina y respuesta a 24 h estable.

### SEM 3–6 · M2 — Carga lenta pesada (HSR): introducción (tendón irritado)

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Carga lenta pesada (HSR)**
>
> - **Elevación de talón de pie (gastrocnemio, rodilla extendida)** — Tempo lento controlado, subir y bajar; progresar de bipodal a unipodal según tolerancia; tres veces por semana en días alternos. En PORCIÓN MEDIA, rango completo (más adelante puede añadir déficit en escalón). En INSERCIONAL, ejecutar **en el piso de 0° a puntas, sin bajar el talón por debajo del escalón** por ahora (el rango de dorsiflexión y el déficit se progresan más adelante por tolerancia y respuesta matutina).
>     - Tempo: 3 s sube / 3 s baja
>     - Series × repeticiones: 3 × 12–15
>     - Frecuencia: 3 veces/semana
> - **Elevación de talón sentado (sóleo, rodilla flexionada)** — Misma lógica de tempo lento, tres veces por semana en días alternos; trabaja el sóleo al tener la rodilla flexionada. Mantener la restricción insercional (sin déficit) al inicio.
>     - Tempo: 3 s sube / 3 s baja
>     - Series × repeticiones: 3 × 12–15
>     - Frecuencia: 3 veces/semana
>
> **Agentes y coadyuvantes**
>
> - **Láser / TECAR atérmica antes o después de la carga** — Objetivo analgésico puntual; no sustituye la carga. Dosificación individualizada según equipo y manual.
>
> **🚫 TODAVÍA NO**
>
> No saltar, correr ni pliometría. No subir la carga de golpe (el tendón castiga el salto brusco de carga). En INSERCIONAL, no bajar el talón del escalón ni cargar en dorsiflexión. No progresar si empeora la rigidez matutina.

- **Criterios para avanzar:** Tolera el volumen de HSR a tempo lento sin reacción a 24 h, sin aumento de rigidez matutina, con transición bipodal→unipodal iniciada.

### SEM 7–12 · M3 — Fuerza pesada (HSR), unilateral (tendón irritado)

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza pesada (HSR) progresiva**
>
> - **Elevación de talón unilateral, carga pesada** — Mantener tempo 3-3; subir el peso en escalones pequeños, nunca de golpe; tres veces por semana con recuperación entre sesiones pesadas. De pie (gastrocnemio) y sentado (sóleo). En PORCIÓN MEDIA, ya puede introducir **déficit controlado** (bajar del escalón) si no hay dolor matutino. En INSERCIONAL, mantener la carga sin déficit por ahora (de 0° a puntas); la **recuperación del rango de dorsiflexión** y, si se tolera, el **déficit controlado**, se introducen **más adelante por criterios y respuesta matutina** — no es un veto permanente.
>     - Tempo: 3 s sube / 3 s baja
>     - Progresión de carga: hacia 3 × 8 (≈8RM)
>     - Frecuencia: 3 veces/semana
> - **Prensa de gemelo / elevación con mancuerna o barra** — Alternativa para progresar carga con control; mismo tempo y reglas de progresión.
>     - Tempo: 3 s sube / 3 s baja
>     - Series × repeticiones: 3 × 8–12
>
> **Capacidad de la cadena**
>
> - **Fuerza de cadera, rodilla y core** — Sentadilla, bisagra/peso muerto y trabajo de glúteo según déficit, para sostener la futura carrera; sin provocar el tendón.
>     - Series × repeticiones: 2–3 × 8–12
>
> **🚫 TODAVÍA NO**
>
> No saltos de alta intensidad ni carrera todavía. No romper la regla del dolor (si amanece peor, bajar un escalón). En INSERCIONAL, no forzar déficit en escalón ni carga en dorsiflexión profunda **todavía** (se progresan más adelante por tolerancia y criterios, no se vetan de forma permanente).

- **Criterios para avanzar:** Fuerza pesada tolerada a tempo lento, progresión unilateral establecida, sin reacción a 24 h ni empeoramiento matutino; fuerza de plantiflexores en ascenso objetivo (comparar con lado sano).

### SEM 13–18 · M4 — Energía elástica (rebote y saltos) (tendón irritado)

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Almacenamiento de energía / pliometría progresiva**
>
> - **Skipping, pogos y saltos progresivos** — Introducir rebote de baja amplitud; **volumen (contactos) antes que altura/velocidad**, superficie regular al inicio, en sesiones no consecutivas. Supervisar técnica y respuesta a 24 h. En INSERCIONAL, introducir el impacto más despacio: la caída en dorsiflexión comprime la inserción.
>     - Frecuencia: 2–3 veces/semana
> - **Desaceleración y cambios de apoyo controlados** — Preparar el gesto antes de velocidad; sin terreno irregular al inicio. Dosificación individualizada.
>
> **Base de fuerza**
>
> - **HSR pesado de mantenimiento** — Conservar la fuerza lograda como base mientras se añade pliometría.
>     - Series × repeticiones: 3 × 6–8
>     - Frecuencia: 2 veces/semana
>
> **🚫 TODAVÍA NO**
>
> No correr a alta intensidad antes de tolerar los saltos. No saltar en terreno irregular al inicio. No aumentar volumen e intensidad a la vez. En INSERCIONAL, vigilar la mañana siguiente y frenar si la rigidez matutina sube.

- **Criterios para avanzar:** Tolera pliometría de bajo volumen sin reacción a 24 h, conserva fuerza pesada de base y mantiene control del aterrizaje.

### SEM 19–24 · M5 — Readaptación y carrera (tendón irritado)

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Readaptación a correr**
>
> - **Programa de carrera progresivo** — Alternar caminar y trotar; progresar volumen total antes que velocidad o pendiente; días no consecutivos; volver al nivel tolerado si hay dolor matutino o reacción a 24 h. Requiere cumplir primero los criterios de fuerza y salto.
>     - Frecuencia: 2–3 veces/semana
> - **Gesto específico del deporte y cambios de dirección** — Progresar velocidad, complejidad y fatiga de forma gradual. Dosificación individualizada.
>
> **Mantenimiento de fuerza**
>
> - **HSR / fuerza de plantiflexores de mantenimiento** — Conservar fuerza y capacidad del tendón tras el alta de síntomas.
>     - Series × repeticiones: 3 × 6–10
>     - Frecuencia: 2 veces/semana
>
> **🚫 TODAVÍA NO**
>
> No competir ni correr al máximo antes de cumplir los criterios de retorno (fuerza, salto, VISA-A y carrera sin dolor matutino). No abandonar la fuerza tras ceder el dolor.

- **Criterios para avanzar:** Cumple los criterios de retorno (ver sección específica); tolera carrera y gesto sin reacción a 24 h.

### Ruta distinta — tendón roto o reparado: principios y línea de tiempo (manda el equipo tratante)

Ruta **diferente** de la tendinopatía. Si el tendón se rompió (operado **o manejado en bota con cuñas sin cirugía**), primero se protege la reparación/cicatrización y se sube la carga despacio. **NO se estira el tendón ni se fuerza la dorsiflexión temprano**: puede alargarse o volver a romperse. El **equipo tratante** (cirujano o médico tratante en la rotura no operada) manda sobre **la carga, las cuñas, la bota, la dorsiflexión, el estiramiento, la resistencia y los tiempos**; la evidencia respalda **rehabilitación funcional temprana con carga protegida** cuando el equipo tratante la autoriza. Las semanas de la tabla son orientativas, no autorizaciones por fecha. Confirmar siempre el procedimiento y las restricciones específicas antes de iniciar o progresar.

| Hito (lo que la persona logra) | ¿Cuándo, aprox.? (según el equipo tratante) |
|---|---|
| Bota con cuñas, carga protegida | SEM 0–2 |
| Empieza a quitar cuñas (destete) | SEM 2–6 |
| Deja la bota, marcha normal | ~SEM 8 |
| Empieza la fuerza (HSR) | SEM 8–12 |
| Saltos y carrera | MES 3–6 |
| Vuelve al deporte | 6–9 meses |

### SEM 0–2 · Roto/reparado — Proteger la reparación

**Apoyo / muletas:** Bota con cuña de talón (pie en plantiflexión). Carga según el cirujano (a veces parcial, con muletas). En esta fase **el enemigo es estirar**: todo movimiento que lleve el pie a dorsiflexión pone en riesgo la reparación.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Protección y tejido**
>
> - **Movilidad de los dedos del pie** — Mantener movilidad distal sin tocar el tendón ni la dorsiflexión. Dosificación individualizada.
> - **Cuidado de la cicatriz, hielo y elevación** — Control de edema y herida. Dosificación individualizada.
> - **Isométricos muy suaves de gemelo (solo si el cirujano lo autoriza)** — Contracción submáxima sin dorsiflexión; omitir si no hay autorización expresa. Dosificación individualizada.
>
> **Capacidad del resto del cuerpo**
>
> - **Acondicionamiento de lo que no toca la pierna operada** — Core, tren superior y pierna sana, sin cargar ni estabilizar con el pie operado fuera de la bota.
>     - Series × repeticiones: 2–3 × 8–12
>
> **🚫 TODAVÍA NO**
>
> No estirar el tendón ni llevar el tobillo a dorsiflexión. No quitar las cuñas por cuenta propia. No apoyar sin la bota. No impacto.

- **Criterios para avanzar:** Herida estable, dolor controlado y autorización del cirujano para iniciar el destete de cuñas.

### SEM 2–6 · Roto/reparado — Destete de cuñas (según el cirujano)

**Apoyo / muletas:** Destete de las cuñas (según el cirujano), llevando el pie de puntas hacia **neutro** (no más arriba). Carga parcial → total con la bota.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Movilidad protegida**
>
> - **Rango activo sin pasar de neutro** — El pie llega a plano, no más arriba; sin forzar dorsiflexión. Dosificación individualizada.
> - **Isométricos de gemelo progresivos** — Contracción sostenida submáxima que progresa según tolerancia y autorización del equipo tratante.
>     - Series × tiempo: 3–5 × 20–45 s
>     - Intensidad: submáxima
>
> **Acondicionamiento**
>
> - **Bicicleta con la bota (si se puede)** — Mantener capacidad aeróbica sin comprometer la reparación. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No llevar el pie a dorsiflexión más allá de neutro. No impacto ni saltar. No caminar sin bota antes de que lo autoricen.

- **Criterios para avanzar:** Destete de cuñas completado según el cirujano, rango activo hasta neutro sin dolor, autorización para dejar la bota.

### SEM 6–8 · Roto/reparado — Dejar la bota

**Apoyo / muletas:** Dejar la bota (según el cirujano) y pasar a marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Recuperar rango y activación**
>
> - **Recuperación progresiva del rango completo** — Ya se permite llegar a dorsiflexión **sin forzar** y de forma gradual. Dosificación individualizada.
> - **Isométricos y elevación de talón bipodal asistida** — Reintroducir carga plantiflexora con apoyo de manos; progresar tolerancia.
>     - Series × repeticiones: 2–3 × 10–12
> - **Movilización de la cicatriz** — Según estado de la herida. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No saltar ni correr. No forzar el estiramiento de golpe (dorsiflexión brusca o cargada).

- **Criterios para avanzar:** Marcha normal sin bota tolerada, rango recuperándose sin dolor, elevación bipodal asistida tolerada.

### SEM 8–12 · Roto/reparado — Empezar la fuerza (HSR)

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Fuerza lenta pesada (HSR)**
>
> - **Elevación de talón HSR BILATERAL, tempo 3-3** — Carga plantiflexora bilateral; subir la carga en escalones pequeños, tres veces por semana con recuperación. De pie (gastrocnemio) y sentado (sóleo). La progresión a **UNILATERAL no se autoriza por fecha** (no por estar en la ventana 8–12): solo cuando se cumplan criterios (capacidad bilateral sólida, rango recuperado, sin reacción a 24 h) **y** el equipo tratante lo autorice; mientras tanto, **mantener bilateral o asistida**.
>     - Tempo: 3 s sube / 3 s baja
>     - Series × repeticiones: 3 × 8–15
>     - Frecuencia: 3 veces/semana
> - **Prensa de gemelo / con mancuerna** — Progresar carga con control, mismo tempo. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No impacto, carrera ni saltos todavía. No subir la carga de golpe. **No elevación de talón unilateral por calendario** ni sin criterios cumplidos + autorización del equipo tratante. No forzar la dorsiflexión ni estirar el tendón.

- **Criterios para avanzar:** Fuerza progresando, rango completo, elevación bilateral sólida sin reacción a 24 h, y autorización del equipo tratante para la progresión unilateral y para iniciar impacto (no por fecha).

### MES 3–6 · Roto/reparado — Energía elástica y carrera

**Apoyo / muletas:** Marcha normal.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, autorización y criterios; no es una rutina acumulativa._
>
> **Pliometría y carrera**
>
> - **Saltos progresivos (volumen de contactos antes que altura/velocidad), luego programa de carrera** — Reintroducir rebote y, al tolerar, carrera alternando caminar y trotar, en sesiones no consecutivas. Supervisar respuesta a 24 h. Requiere autorización del equipo tratante para el impacto.
>     - Frecuencia: 2–3 veces/semana
> - **Gesto del deporte** — Progresión gradual de velocidad, complejidad y fatiga. Dosificación individualizada.
>
> **🚫 TODAVÍA NO**
>
> No competir ni volver al deporte antes de cumplir los criterios de retorno **y** del visto bueno del cirujano.

- **Criterios para avanzar:** Cumple criterios de retorno + autorización del equipo tratante; orientativamente no antes de 6–9 meses desde la lesión/cirugía (tiempo necesario, no suficiente).

### Criterios de retorno a correr y al deporte

Hitos distintos; cumplir **todos** antes de progresar, no por fecha ni por una sola prueba. Tiempo y pruebas nunca aislados. Si faltan mediciones objetivas, derivar/coordinar evaluación; la escala clínica Sinergia no certifica aptitud deportiva.

| Criterio | Meta propuesta |
|---|---|
| Fuerza / capacidad del plantiflexor | Elevación de talón unilateral comparando **repeticiones, altura y trabajo total** con el lado sano **y en términos absolutos** (una contralateral desentrenada infla la simetría; un déficit bilateral puede dar un falso 100%). El ~90% de simetría es una **referencia habitual, no un alta universal** [verificar]. Para retorno a impacto/deporte: **medición objetiva o derivación**, no la escala clínica Sinergia. |
| Saltos / capacidad elástica | Hop/salto simétrico es **orientativo**: la simetría **no sustituye** la medición de fuerza. No probar saltos si el tejido no está autorizado para impacto; para deporte, medición objetiva/derivación. El corte de simetría [verificar]. |
| Cuestionario funcional | VISA-A como **seguimiento** de la función del Aquiles (ascenso sostenido); **sin un corte de alta ni una DMCI verificados** — no fijar un umbral de puntos. |
| Carrera | Corre sin dolor ni rigidez aumentada la mañana siguiente, con progresión de volumen antes que velocidad. |
| Dolor en vida diaria | Dolor mínimo (≈1–2/10) o nulo en actividades de vida diaria antes de iniciar carrera/salto [verificar; propuesta del programa de retorno, no corte validado]. |
| Si fue rotura | Además: autorización del equipo tratante / cirujano y, orientativamente, 6–9 meses desde la lesión/cirugía. |

Una extremidad contralateral desentrenada puede inflar la simetría; el ~90% es referencia habitual, no alta universal, y la simetría no sustituye la fuerza medida ni la capacidad absoluta. La readaptación a carrera, salto, agilidad y contacto son fases distintas; no usar la carrera para "demostrar" cicatrización. Para el retorno de impacto/deporte, cuando se exige fuerza porcentual, medir con método objetivo válido o derivar.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor y rigidez | EVA en reposo y durante/después de la carga; **rigidez/dolor matutino** (termómetro de sobrecarga); localización (cordón 2–6 cm proximal vs inserción posterior-inferior); respuesta inmediata y a 24 h. No depender solo del EVA. |
| Inspección y palpación | Engrosamiento/nódulo del cordón, bulto posterior (Haglund), dolor a la palpación de la zona sintomática; descartar gap/hueco (sospecha de rotura). Signos de infección en tendón reparado. |
| ROM | Dorsiflexión y plantiflexión activa y pasiva por separado, con rodilla extendida y flexionada (gastrocnemio vs sóleo). En insercional, documentar tolerancia a la dorsiflexión. En reparado, respetar el límite autorizado (no forzar dorsiflexión). |
| Fuerza Sinergia 0–10 | Por músculo y lado: gastrocnemio (rodilla extendida), sóleo (rodilla flexionada), tibial anterior/posterior, peroneos, intrínsecos; referencia clínica válida = 10, 5/10 ≈ estimación del 50% de dicha referencia. No es MRC/Daniels, dinamometría ni LSI; no asumir contralateral sano. Registrar "no evaluado" y motivo si está restringido. |
| Capacidad funcional | Elevación de talón unilateral: **número de repeticiones, altura y trabajo total** comparados con el lado sano **y en capacidad absoluta** (no solo % de simetría); marcha; capacidad de ponerse de puntas. Pruebas de salto/hop solo cuando autorizado para impacto; para deporte, medición objetiva/derivación. |
| Evaluación deportiva | Fuerza/capacidad elástica objetiva si se dispone o se deriva; VISA-A; tolerancia a carga de carrera; gesto específico. No certificar simetría con escala clínica. |

### Reglas de dosificación y carga del tendón

Elegir típicamente 3–6 tareas por fase según déficit e irritabilidad (no cuota obligatoria). La **carga lenta pesada (HSR)** usa tempo lento (3 s concéntrico / 3 s excéntrico) y progresa de más repeticiones a más carga (p. ej. 15RM → 8RM) subiendo el peso **en escalones pequeños**, habitualmente 3 veces/semana con recuperación; el método es (A) coherente con el ensayo de HSR en **porción media** (la progresión exacta de reps es adaptación clínica (B) sobre esa base, y **no se extrapola** como demostrada a insercional ni a rotura). Los **isométricos** (p. ej. 5 × 45 s a intensidad submáxima) son una **opción** del protocolo original, **no obligatoria**; **no se promete efecto analgésico** (la evidencia de analgesia por isométricos en tendón es mixta) — usar según respuesta (B). RPE = esfuerzo percibido 0–10; RIR = repeticiones en reserva (no equivalentes al RM). Progresar **una sola variable a la vez**; registrar respuesta inmediata y a 24 h, con la **rigidez matutina** como criterio rector. Si una tarjeta ofrece opciones, elegir la indicada sin sumar dosis por defecto. Si no hay cifra apropiada, "dosificación individualizada"; no inventar. En rotura/reparación la carga, el tempo y la progresión los gobierna el **equipo tratante**; no se traslada el cronograma de tendinopatía.

| Principio | Aplicación |
|---|---|
| Localización (insercional vs porción media) | Insercional: **al inicio** cargar de 0° a plantiflexión, sin déficit (sin bajar del escalón) y limitando la dorsiflexión profunda cargada, que **comprime** la inserción (alza/talonera si ayuda). El **rango funcional de dorsiflexión se restaura de forma progresiva** por tolerancia, criterios y respuesta matutina; el déficit en escalón, si se introduce, es **tardío y cauteloso** — **no es un veto permanente**. Un programa de **baja compresión** tiene respaldo en insercional **crónica seleccionada** (ECA 2025), **no** en rotura/reparación. Porción media: rango completo; déficit en escalón cuando lo tolera (M3+). |
| Separar gastrocnemio de sóleo | Elevación de pie (rodilla extendida) para gastrocnemio; sentado (rodilla flexionada) para sóleo. Trabajar ambos. |
| Progresión de carga | Subir en pasos pequeños; el tendón reacciona mal al salto brusco de carga. No aumentar volumen e intensidad a la vez. |
| Isométricos | Rango neutro/plantiflexión; en insercional nunca con el talón caído. |
| Pliometría / energía elástica | Introducir volumen antes que intensidad; superficie regular al inicio; en insercional, más lento por la compresión en la caída. |
| Regla del dolor y recuperación | Guiarse por el semáforo + respuesta matutina; dejar días de recuperación entre sesiones pesadas. |

### Agentes físicos — matriz de decisión

Adyuvantes, **no sustitutos de la carga**. Revisar piel, sensibilidad, perfusión, anticoagulación, dispositivos electrónicos, material de osteosíntesis/prótesis y estado tisular. En tendón reparado, confirmar con el cirujano antes de aplicar modalidades sobre la zona.

| Modalidad | Decisión y seguridad |
|---|---|
| Carga / ejercicio (HSR, isométricos, pliometría) | Tratamiento de primera línea; (A) coherente con la guía de práctica clínica para tendinopatía no aguda. Los agentes la acompañan, no la reemplazan. |
| Láser / fotobiomodulación | Objetivo analgésico puntual en el foco, antes o después de la carga; evidencia contradictoria según la guía de porción media → no rutinario, objetivo definido y manual verificado; protección ocular; evitar sospecha de infección o zona tumoral. |
| TECAR / radiofrecuencia / diatermia | Solo **atérmica** para analgesia como acompañante; **nunca térmica**. No aplicar radiofrecuencia/diatermia/TECAR térmica sobre material de osteosíntesis, prótesis o marcapaso. En tendón reparado reciente, evitar sobre la zona sin autorización. No extrapolar compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | Pulsado para edema en fase aguda como acompañante; no rutinario; no térmico sobre tejido reciente, material de fijación ni tendón reparado sin verificación. |
| Ondas de choque | Útil en tendinopatía **crónica o calcificante** (más en insercional con calcificación), como coadyuvante de la carga. **No** en sospecha de rotura, desgarre agudo ni sobre tendón reciente reparado. Valoración especializada. |
| Crioterapia (hielo) | Selectiva tras la sesión para analgesia, 10–15 min orientativos, con barrera y vigilancia cutánea; evitar hipersensibilidad al frío o alteración sensitiva. |
| Taloneras / alza de talón | En insercional puede reducir la compresión y los síntomas como coadyuvante de la carga; (B) coherente con un programa de **baja compresión** en insercional **crónica seleccionada** (ECA 2025, educación + alzas). No aplicar a rotura/reparación como sustituto de las órdenes del equipo tratante sobre cuñas. |
| Vendaje elástico terapéutico (kinesio) | No usar para reducir dolor ni mejorar función: la guía de porción media **no lo recomienda**. |
| Férula nocturna | No usar para mejorar síntomas en porción media (recomendación en contra de la guía). |
| Presoterapia / calor sobre pantorrilla | No rutinarios; **contraindicados ante sospecha de TVP** (no masaje, estiramiento, calor ni presoterapia): derivar. |

No modificar políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no ha sido comprobada. No usar agentes para ocultar signos de complicación.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender intervención y documentar. Las banderas rojas prevalecen independientemente del EVA o del semáforo.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Rotura aguda del tendón | Dolor súbito tipo "pedrada" o patada + chasquido + incapacidad de empujar con el pie / ponerse de puntas; Thompson positivo (sin flexión plantar al apretar la pantorrilla) o hueco palpable. No cargar, movilizar ni probar; derivar para valoración el mismo día. No es la ruta de tendinopatía. (URGENCIA) |
| Compromiso neurovascular | Pie frío, pálido o azulado, pulso disminuido/ausente, pérdida súbita o progresiva de fuerza/sensibilidad o dolor desproporcionado: atención inmediata. (URGENCIA) |
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hipoxemia o deterioro respiratorio: llamar 911; no enviar conduciendo. (URGENCIA) |
| Infección en tendón reparado | Herida/zona caliente, hinchada, con secreción/pus, dehiscencia + fiebre o deterioro general: contactar al cirujano de inmediato; activar 911 si hay colapso o disnea. (URGENCIA) |

#### ROJO — suspender y derivar el mismo día

| Sospecha | Hallazgos y actuación |
|---|---|
| TVP (sospecha) | Hinchazón unilateral nueva de pantorrilla, dolor/sensibilidad, calor; **puede no doler** (no descartar por ausencia de dolor). **Suspender la sesión** y **derivar a evaluación médica urgente el MISMO día, idealmente de inmediato** (no esperar la siguiente cita). **No masaje, estiramiento, ejercicio provocador, calor ni presoterapia**; no usar Homans para descartar. Si aparece disnea súbita, dolor torácico o síncope → **911**. |
| Infección / herida (reparado) | Secreción nueva o persistente, enrojecimiento en expansión, dolor/calor progresivo, fiebre/escalofríos: contactar al cirujano el mismo día; urgencias si no hay acceso. No esperar a la fiebre. |
| Sospecha de re-rotura (reparado) | Nueva pérdida de fuerza para empujar, chasquido o hueco palpable tras esfuerzo: suspender, proteger y valoración el mismo día. |
| Pérdida de fuerza / edema que no cede | Pérdida marcada de fuerza para ponerse de puntas, aumento de edema o dolor que no cede: suspender y reevaluar/derivar. |

**⚠️ ÁMBAR:** la **rigidez matutina empeora semana a semana** (va sobrecargado → bajar la carga y avisar); falta de progreso, reacción recurrente a 24 h o dolor creciente: reevaluar, bajar un escalón de carga y coordinar con el médico tratante. No forzar el tendón ni "empujar" a través de una reacción que escala.

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor y su localización (cordón vs inserción), **rigidez/dolor matutino**, respuesta a 24 h de la sesión previa, función percibida, carga semanal y nuevas órdenes médicas. |
| O | ROM dorsiflexión/plantiflexión (rodilla extendida y flexionada), inspección/palpación, fuerza Sinergia por grupo/lado, elevación de talón (repeticiones/altura vs lado sano), marcha; en reparado, estado de herida y límite autorizado. |
| A | Presentación (porción media / insercional / reparado), fase orientativa e irritabilidad, déficits reales, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, tempo, carga, rango (con/sin déficit), series, reps, tiempo, RPE, agentes y educación; diferenciar clínica/casa y respuesta a 24 h. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión, confirmar presentación, órdenes (en reparado), semáforo y respuesta previa para cada actividad. En alta documentar objetivos alcanzados, criterios de retorno y plan de mantenimiento de fuerza; el alta de vida diaria no equivale a autorización deportiva.

### Fuentes

- Martin RL, Chimenti R, Cuddeford T, Houck J, Carcia CR, et al. **Achilles Pain, Stiffness, and Muscle Power Deficits: Midportion Achilles Tendinopathy Revision 2018** (JOSPT clinical practice guideline). J Orthop Sports Phys Ther. 2018;48(5):A1–A38. https://www.jospt.org/doi/10.2519/jospt.2018.0302 . Sustenta: diagnóstico por dolor 2–6 cm proximal + palpación; carga mecánica / ejercicio pesado lento (grado A) en tendinopatía no aguda; recomendación en contra de férula nocturna y de vendaje elástico terapéutico; evidencia contradictoria para láser/órtesis. (A)
- Beyer R, Kongsgaard M, Hougs Kjær B, Øhlenschlæger T, Kjær M, Magnusson SP. **Heavy Slow Resistance Versus Eccentric Training as Treatment for Achilles Tendinopathy: A Randomized Controlled Trial.** Am J Sports Med. 2015;43(7):1704–1711. doi:10.1177/0363546515584760 ; https://pubmed.ncbi.nlm.nih.gov/26018970/ . Sustenta: HSR a tempo lento (~3 s/3 s), 3×/semana, con mejora de dolor/función comparable a excéntricos; base del tempo 3-3 y la progresión de carga. (A)
- Silbernagel KG, Thomeé R, Eriksson BI, Karlsson J. **Continued Sports Activity, Using a Pain-Monitoring Model, During Rehabilitation in Patients With Achilles Tendinopathy: A Randomized Controlled Study.** Am J Sports Med. 2007. https://pubmed.ncbi.nlm.nih.gov/17307888/ . Sustenta: modelo de monitoreo del dolor (dolor tolerable durante la carga que se normaliza y no escala); base del semáforo. Corte numérico exacto a verificar contra la fuente primaria. (A para el modelo; B para el corte exacto)
- Silbernagel KG, Hanlon S, Sprague A. **Current Clinical Concepts: Conservative Management of Achilles Tendinopathy.** J Athl Train. 2020;55(5):438–447. doi:10.4085/1062-6050-356-19 ; https://pubmed.ncbi.nlm.nih.gov/32267723/ . Sustenta: modificación de actividad + carga progresiva como foco; marco de progresión por etapas (isométricos → carga pesada lenta → almacenamiento de energía → retorno). (A para el marco; detalle de etapas no leído a texto completo)
- Silbernagel KG, Crossley KM. **A Proposed Return-to-Sport Program for Patients With Midportion Achilles Tendinopathy: Rationale and Implementation.** J Orthop Sports Phys Ther. 2015;45(11):876–886. doi:10.2519/jospt.2015.5885 ; https://www.jospt.org/doi/10.2519/jospt.2015.5885 . Sustenta: dolor mínimo (≈1–2/10) en vida diaria antes de correr/saltar; control de intensidad/duración/frecuencia de carga; días de recuperación entre cargas pesadas. (A/B)
- Chimenti RL, et al. (revisión) **Insertional and mid-substance Achilles tendinopathies: eccentric training is not for everyone.** J Man Manip Ther. 2018. https://pmc.ncbi.nlm.nih.gov/articles/PMC6055959/ . Sustenta: diferenciar insercional de porción media; evitar el excéntrico hacia dorsiflexión (déficit en escalón) en insercional por compresión. (B; razonamiento mecánico con evidencia limitada)
- **Effectiveness of reducing tendon compression in the rehabilitation of insertional Achilles tendinopathy: a randomised clinical trial** (2025). DOI 10.1136/bjsports-2024-109138 ; https://bjsm.bmj.com/content/early/2025/02/26/bjsports-2024-109138 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12171478/ ; https://pubmed.ncbi.nlm.nih.gov/40011018/ . **Identidad verificada** (DOI 10.1136/bjsports-2024-109138 · PMID 40011018 · PMC12171478). Ensayo que compara carga con compresión limitada vs alta + educación + alzas de talón en **tendinopatía insercional crónica seleccionada**; respalda un programa de **baja compresión** para ese subgrupo. Lecturas de resultado **parcialmente discordantes** → beneficio razonado, evidencia limitada; identidad verificada pero **texto completo no leído** (lectura de resultados a confirmar). **Ámbito: insercional crónica seleccionada — NO aplicable a rotura/reparación.** (B)
- **Rehabilitation following operative treatment of acute Achilles tendon ruptures: a systematic review and meta-analysis.** EFORT Open Rev. 2022;7(10):680. https://journals.bioscientifica.com/eor/article/7/10/680/2425/ . Sustenta: la rehabilitación funcional temprana con carga protegida es segura y favorece el retorno cuando el equipo quirúrgico la autoriza; los protocolos estrictos muestran las menores tasas de re-rotura. (A para el principio; tiempos y restricciones los define el cirujano)

**Nota interna (oculta del lector) — Rev02:** revisión de literatura dirigida, NO revisión sistemática completa; WebFetch/acceso a texto completo bloqueado en el entorno, por lo que las afirmaciones provienen de resúmenes de búsqueda verificados por URL y los números finos están marcados [verificar]. No se pudo localizar una guía de práctica clínica específica y verificada para la **tendinopatía insercional** ni una CPG de JOSPT para **rotura de Aquiles**; las rutas insercional y de rotura/reparación se apoyan en razonamiento mecánico, consensos institucionales y la revisión sistemática de rehabilitación post-quirúrgica, y dependen del **equipo tratante**. Cambios Rev02 (resolución 16.1–16.6 + T1–T3/T6): (1) insercional pasa de un veto perpetuo a **limitar la compresión al inicio** con **restauración progresiva del rango funcional de dorsiflexión** por tolerancia/criterios; (2) el **ECA 2025 (PMC12171478 / PMID 40011018, identidad verificada)** respalda un programa de baja compresión en **insercional crónica seleccionada**, NO en rotura/reparación; (3) rotura/reparación/no operada cede carga, cuñas, bota, dorsiflexión, estiramiento y resistencia al **equipo tratante**, y la progresión a **elevación de talón unilateral NO se autoriza por fecha** (criterios + autorización; bilateral/asistida si no); (4) **T3**: heel-rise comparado por repeticiones/altura/trabajo y **capacidad absoluta** (no solo % simetría), medición objetiva/derivación para impacto/deporte; **VISA-A como seguimiento sin DMCI ni corte de alta** (se retiró el "+10 puntos"); (5) **T1**: semáforo con el criterio cualitativo + rigidez matutina como rector, Silbernagel NO generalizado a rotura; (6) **T2**: TVP (sospecha estable) movida al tier de **derivación urgente el mismo día** (sin el token 911, reservado a EP/compromiso de extremidad); (7) **isométrico declarado opción, sin promesa de analgesia**; (8) **T6**: valores largos de píldora separados de la condición textual (sin cambiar cifras/unidades) para evitar overflow. Dosificaciones, semáforo, cortes de retorno (90% orientativo, 1–2/10) y ventanas por fase son propuestas para validación de Carlos y del equipo quirúrgico; NO constituyen autorización para uso clínico/producción ni automatización. Preservar seguridadClinica y PROTO_LIB; mantener esta bibliografía oculta del lector según convención.
- Guía original Sinergia: Guia_Master_Aquiles_SemanaSemana.pdf (referencia interna). Se conservan: clasificación por tipo (porción media / insercional / roto-reparado), escalera M1–M5 de carga, isométrico 5×45 s ~70%, HSR tempo 3-3, principio de compresión insercional (sin déficit), ruta de rotura/reparación con destete de cuñas y mando del cirujano, criterios de retorno (≥90% elevación de talón, hop ≥90%, VISA-A, carrera sin dolor matutino) y señales de alarma. Se eleva a registro profesional (valoración, fuerza Sinergia 0–10, matriz de agentes, banderas rojas) y se separan explícitamente las rutas incompatibles; se marca como [verificar] todo corte numérico no confirmado a texto completo.
## 🦶 PIE (no traumático) — tibial posterior, peroneos, Morton, hallux

> **Alcance y uso.** Documento de referencia clínica para la biblioteca de la clínica. **Complementa** la sección de tobillo (esguince lateral, lesión sindesmal, reconstrucción de Broström, tendinopatía aquílea); aquí se cubre la **patología del pie no traumática / por sobreuso**, con foco en la **fasciopatía plantar** (muy frecuente, ~65 pacientes). La carga del tríceps sural solo se referencia (ver sección de Aquiles del documento de tobillo).
> **Esto NO es prescripción automática.** Es evidencia sintetizada para razonar el plan; el fisio individualiza. La progresión se rige por **CRITERIOS**, no por calendario (los tiempos son para fijar expectativas).
> **Seguridad primero.** Antes de cualquier agente físico, revisar `seguridadClinica` (metal/osteosíntesis, marcapaso/DAI, anticoagulación, cáncer, embarazo, diabetes con neuropatía). Ver la sección final "Seguridad de agentes físicos".

### Principios transversales (aplican a todos los cuadros)

> **Aplican las reglas de oro del inicio** (la carga es el motor · criterios > calendario). Lo **específico del pie** (patología mayormente tendinopática/por sobreuso):

- **Monitoreo del dolor transversal (semáforo tipo Silbernagel).** Regla práctica usada en tendinopatías y aplicable aquí:
  - **Verde (seguir):** dolor durante el ejercicio ≤3/10 **y** sin empeorar a las 24 h (rigidez/dolor del primer paso de la mañana igual o mejor que la semana previa).
  - **Ámbar (con calma):** dolor 4-5/10 o ligero aumento que cede en 24 h → mantener carga, no progresar.
  - **Rojo (bajar y reevaluar):** dolor >5/10, o dolor matutino peor 3 días seguidos, o dolor nocturno/en reposo → reducir carga y descartar bandera roja.
  La **"regla de las 24 h"** (el síntoma vuelve a su basal a la mañana siguiente) es el termómetro más útil en carga del pie [verificar: umbrales exactos 2/3/4-10 varían entre fuentes, no hay ensayo validado del umbral].
- **Individualizar** por edad, peso corporal, ocupación (bipedestación prolongada), deporte/gesto, calzado, comorbilidades (diabetes, artropatía inflamatoria) y estado del tejido.

---

### 2. Tendinopatía del tibial posterior (disfunción del tibial posterior / pie plano adquirido del adulto, PPAA)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Insuficiencia del tibial posterior con pérdida del arco longitudinal medial / pie plano adquirido del adulto (clasificación Johnson y Strom). El conservador es más eficaz en estadios I–II (deformidad flexible); el estadio II es el clave para el fisio.
>
> **⛔ Contraindicaciones / cuándo derivar:** Deformidad RÍGIDA (estadio III–IV, suelen ser quirúrgicos), fracaso de 3–6 meses de conservador bien hecho, dolor incapacitante persistente o colapso progresivo del arco → valoración de cirugía ortopédica.
>
> **⚠️ Precauciones:** No cargar en valgo sin soporte; evitar impacto repetitivo en fase irritable. Ortesis (soporte de arco medial / AFO corta) más eficaz mientras la deformidad es flexible. Fortalecimiento excéntrico/progresivo del tibial posterior y control del arco; progresar por criterios (heel-rise unipodal controlado, sin flare a 24 h). Agentes físicos según `seguridadClinica`.

#### 2.1 Concepto y estadios
Insuficiencia progresiva del tibial posterior → pérdida del arco longitudinal medial, retropié en valgo y antepié en abducción. Clasificación de referencia: **Johnson y Strom (1989)**, con el **Estadio IV de Myerson (1996)**. Terminología moderna propone "tendinopatía del tibial posterior" para estadios iniciales.
- **Estadio I:** tendón intacto pero doloroso/engrosado, **sin deformidad**, pie aún móvil. Dolor/edema posteromedial.
- **Estadio II:** elongación/disfunción del tendón, **deformidad flexible** (reductible), "too many toes", heel-rise unipodal débil o imposible. **Es el estadio clave para el fisio.**
- **Estadio III:** deformidad **rígida/fija**, cambios degenerativos subtalares.
- **Estadio IV:** valgo del tobillo por insuficiencia del ligamento deltoideo.
> **Regla de oro:** el tratamiento conservador es más eficaz en **estadios I-II (deformidad flexible)**; III-IV suelen ser quirúrgicos.

#### 2.2 Evaluación
- **Single-leg heel rise** (ver 7): incapacidad de elevar el talón unipodal, o sin inversión del retropié al elevarse → sugiere disfunción.
- **Signo "too many toes"** (demasiados dedos): visto por detrás, se ven **>1.5-2 dedos** laterales por abducción del antepié/valgo del retropié.
- Palpación/dolor a lo largo del trayecto posteromedial (maléolo medial → navicular).
- Fuerza de inversión resistida (en flexión plantar) dolorosa/débil.

#### 2.3 Manejo conservador (estadios I-II) — por fases/criterios
**Fase 1 — Descarga y control** *(irritable)*
- **Metas:** bajar carga del tendón, soportar el arco.
- **Qué SÍ:** **ortesis** (plantilla con soporte de arco medial / cuña, u **ortesis tobillo-pie articulada corta** en casos más marcados — la ortesis es más eficaz mientras la deformidad es flexible); modificación de actividad; control de dolor.
- **Qué NO:** cargar en valgo sin soporte; impacto repetitivo.

**Fase 2 — Carga progresiva** *(dolor controlado)*
- **Qué SÍ:** fortalecimiento **excéntrico/progresivo del tibial posterior** (inversión resistida con banda en flexión plantar), elevaciones de talón progresando a unipodal, control del arco e intrínsecos, equilibrio/propiocepción. El protocolo no-operatorio de referencia (**Alvarez et al., 2006**) combinó ortesis + **ejercicio de alta repetición agresivo**, con éxito elevado en estadios I-II (~89%, ~11% requirió cirugía) [verificar cifras].
- **Criterio de avance:** heel-rise unipodal posible y controlado, sin flare a 24 h.

**Fase 3 — Función/retorno:** reintroducir marcha prolongada, impacto y gesto deportivo por dosis; mantener ortesis según necesidad.

#### 2.4 Criterios de derivación
Deformidad **rígida** (estadio III-IV), fracaso de 3-6 meses de manejo conservador bien hecho, dolor incapacitante persistente, o colapso progresivo del arco → **valoración de cirugía ortopédica**.

---

### 3. Tendinopatía de los peroneos (breve)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Sobrecarga del peroneo largo/corto en la cara lateral del tobillo/pie, a menudo tras inestabilidad lateral (nexo con el cuadro de esguince lateral).
>
> **⛔ Contraindicaciones / cuándo derivar:** Diferenciar de subluxación/luxación de peroneos (chasquido, inestabilidad del tendón) y de esguince lateral. Fracaso de 3–6 meses de conservador, o sospecha de inestabilidad/luxación tendinosa → ortopedia. Evidencia débil (consenso nivel V, sin protocolo de carga validado específico).
>
> **⚠️ Precauciones:** Control de carga inicial → progresión isométrico → concéntrico → excéntrico de eversión/flexión plantar. Evitar impacto lateral agresivo en fase irritable. Corregir el déficit de estabilidad lateral asociado; vendaje/órtesis en deporte de contacto. Recuperación estimada ~6–12 sem en casos no complicados [verificar].

- **Concepto:** sobrecarga de peroneo largo/corto en la cara **lateral** del tobillo/pie (a menudo tras inestabilidad lateral — nexo con la sección de tobillo). Diferenciar de subluxación/luxación de peroneos (chasquido, inestabilidad del tendón) y de esguince lateral.
- **Evidencia:** **débil** (consenso ESSKA-AFAS 2018 clasifica el manejo conservador como nivel V, opinión de experto; no hay protocolo de carga validado específico para peroneos).
- **Manejo (por criterios):** control de carga inicial → **progresión isométrico → concéntrico → excéntrico** de eversión/flexión plantar, control del retropié y propiocepción; vendaje/órtesis en deporte de contacto; corregir el déficit de estabilidad lateral asociado.
- **Qué SÍ / NO:** sí carga progresiva y trabajo de estabilidad del tobillo; evitar impacto lateral agresivo en fase irritable.
- **Derivación:** fracaso de 3-6 meses de conservador, o sospecha de inestabilidad/luxación tendinosa → ortopedia.
- **Recuperación:** estimada ~6-12 semanas en casos no complicados [verificar: dato de fuentes clínicas, no de ensayo].

---

### 4. Metatarsalgia / neuroma de Morton (breve)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Neuroma de Morton = fibrosis perineural del nervio interdigital (típico 3er espacio): dolor plantar en antepié, sensación de "piedra en el zapato", disestesias a los dedos, peor con calzado estrecho/tacón. Metatarsalgia general = dolor por sobrecarga del antepié.
>
> **⛔ Contraindicaciones / cuándo derivar:** Descartar fractura por estrés metatarsiana (bandera roja) y artropatía inflamatoria. Derivar si persiste >6 semanas; escalones siguientes: corticoide → excisión quirúrgica.
>
> **⚠️ Precauciones:** Modificación de calzado (puntera ancha, bajar tacón); almohadilla metatarsiana colocada PROXIMAL a las cabezas (no justo bajo el punto doloroso) para abrir el espacio; descarga/modificación de actividad. Apoyar el dx con imagen (ecografía/RM) si hay duda (prueba de Mulder de sensibilidad muy variable).

- **Neuroma de Morton:** fibrosis perineural del nervio interdigital (típico 3er espacio), dolor plantar en antepié, "piedra en el zapato", disestesias a los dedos, peor con calzado estrecho/tacón.
- **Prueba de Mulder (click):** compresión latero-lateral de las cabezas metatarsianas ± presión plantar → dolor/click palpable reproducible. Sensibilidad reportada muy variable (desde ~60-70% hasta 94-98% según fuente; especificidad alta ~90%) [verificar: discrepancia no resuelta entre fuentes]; apoyar con imagen (ecografía/RM) si duda.
- **Manejo conservador:** **modificación de calzado** (puntera ancha, bajar tacón), **almohadilla metatarsiana colocada PROXIMAL a las cabezas** (no justo bajo el punto doloroso) para abrir el espacio, modificación de actividad/descarga. Derivar si persiste >6 semanas; escalón siguiente: corticoide, luego excisión quirúrgica.
- **Metatarsalgia (general):** descarga del antepié (plantilla/almohadilla), calzado, control de carga; descartar fractura por estrés metatarsiana (bandera roja) y artropatía inflamatoria.

---

### 5. Hallux valgus y hallux rigidus (breve, conservador)

#### 5.1 Hallux valgus ("juanete")

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Deformidad en valgo del hallux ("juanete"); manejo conservador de 1ª línea en casos leve-moderados.
>
> **⛔ Contraindicaciones / cuándo derivar:** Fracaso de medidas conservadoras adecuadas tras ~3 meses con dolor/discapacidad persistente (umbral NICE) → cirugía (p. ej. osteotomía en chevron), que supera a la ortesis cuando el síntoma principal es dolor al caminar y no garantiza evitar recurrencia.
>
> **⚠️ Precauciones:** La evidencia de la fisioterapia aislada es limitada; el soporte da alivio sintomático solo a corto plazo. Ejercicio combinado con soporte externo (separador interdigital / férula nocturna / taping), pauta ~3×/semana ≥8 semanas; calzado ancho y analgesia.
- **Conservador de 1ª línea:** ortesis/plantillas, **ejercicio** (combinado con **separador interdigital**, férula nocturna o taping; una red de metaanálisis sugiere que ejercicio + soporte externo reduce ángulo/dolor; pauta ~**3×/semana ≥8 semanas** para leve-moderado), analgesia, calzado ancho. El soporte da alivio sintomático a corto plazo; la evidencia de la fisioterapia **aislada** es limitada.
- **Cuándo derivar (umbral NICE):** fracaso de medidas conservadoras adecuadas tras **~3 meses** con dolor/discapacidad persistente. La cirugía (p. ej. osteotomía en chevron) supera a la ortesis cuando el síntoma principal es **dolor al caminar**; no garantiza evitar recurrencia.

#### 5.2 Hallux rigidus (artrosis de la 1ª metatarsofalángica)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Artrosis de la 1ª articulación metatarsofalángica; manejo conservador (evidencia débil-moderada).
>
> **⛔ Contraindicaciones / cuándo derivar:** Dolor/limitación persistente → queilectomía (enfermedad moderada) o artrodesis (avanzada), con evidencia moderada.
>
> **⚠️ Precauciones:** Calzado de suela rígida/rocker (balancín que limita la dorsiflexión del hallux), modificación de actividad, movilidad articular tolerada / terapia manual (evidencia débil) y control del dolor. AINEs con evidencia insuficiente.
- **Conservador (evidencia débil-moderada):** moderada para **ortesis/calzado a medida** (suela rígida/balancín que limita la dorsiflexión del hallux) e infiltración de ácido hialurónico; **movilidad/terapia manual** con evidencia débil; AINEs insuficiente.
- **Qué SÍ:** calzado de suela rígida/rocker, modificación de actividad, movilidad articular tolerada, control del dolor.
- **Derivación:** dolor/limitación persistente → **queilectomía** (enfermedad moderada) o **artrodesis** (avanzada) con evidencia moderada.

---

### 7. Pruebas / evaluación (resumen con sensibilidad/especificidad donde existe)

| Prueba | Para qué | Técnica (resumen) | Rendimiento diagnóstico |
|---|---|---|---|
| **Windlass test** | Fasciopatía plantar | Dorsiflexión pasiva del hallux (mejor **en carga**, de pie sobre taburete) → dolor en origen de la fascia | **Muy específico, poco sensible**: ~**100% esp / ~32% sens** (en carga 31.8%; De Garceau 2003). **Confirma, NO excluye** (un negativo no descarta por su sensibilidad baja). Fiabilidad intra/inter-examinador alta (ICC ~96-99%). Variante "Windlass Shield" 2026 más sensible pero preliminar (n=45) |
| **Palpación tubérculo calcáneo medial** | Fasciopatía plantar | Dolor focal plantar-medial en el origen | Dolor plantar (no lateral) orienta a fascia vs fractura |
| **Test de dorsiflexión en carga (lunge/estocada)** | Rango de dorsiflexión (factor de FP; objetivo de tto) | Rodilla hacia la pared, talón apoyado; medir distancia dedo-pared o ángulo tibial | Sin cutoff único consensuado: ~**30°** o ~**9-10 cm** como referencia de normalidad; limitación = factor de riesgo de FP. Fiabilidad buena [verificar MDC] |
| **Single-leg heel rise** | Tibial posterior / resistencia tríceps | Elevación de talón unipodal; observar nº de reps e **inversión del retropié** | Incapacidad o ausencia de inversión → disfunción del tibial posterior. Fiabilidad test-retest ICC ~**0.78-0.96** (sano) |
| **Signo "too many toes"** | PPAA / tibial posterior | Visto por detrás; contar dedos laterales visibles | Afectado: **>1.5-2 dedos** visibles. Fiabilidad **moderada**, depende del ángulo de observación |
| **Prueba de Mulder (click)** | Neuroma de Morton | Compresión latero-lateral de metatarsianos ± presión plantar | Sens muy variable (**~60-98%**), esp ~90% [verificar discrepancia]; apoyar con imagen |
| **Test de compresión/squeeze del calcáneo** | Fractura por estrés del calcáneo (bandera roja) | Compresión medial-lateral del calcáneo → dolor | Dolor en los **lados** del calcáneo (vs plantar en FP). Sens/esp aprox ~64%/~80% [verificar, fuente no primaria] |
| **Tinel sobre túnel del tarso** | Atrapamiento del nervio tibial posterior (bandera roja) | Percusión posteromedial al maléolo medial → disestesias irradiadas | Apoya dx; confirmar con NCS/EMG + RM si masa |

---

### 8. Banderas rojas (derivar / no tratar como sobreuso)

- **Fractura por estrés del calcáneo o metatarsiano:** dolor que **empeora con la carga** (y tras la actividad, a diferencia del dolor de "primer paso" de la FP), posible **dolor nocturno/en reposo**, **test de compresión del calcáneo positivo** (dolor en los lados, no plantar), antecedente de aumento rápido de carga/carrera. Radiografía precoz suele ser normal → puede requerir RM/gammagrafía/TC. **No cargar agresivamente; derivar.**
- **Atrapamiento del nervio tibial posterior (síndrome del túnel del tarso):** dolor **quemante/hormigueo/irradiado** posteromedial y plantar, **dolor en reposo** (ayuda a distinguir de FP), a veces **sensibilidad del talón preservada** (lesión distal), Tinel positivo. Confirmar con NCS/EMG + RM (descartar masa ocupante). Diferenciar de FP y de neuroma de Morton.
- **Artropatía inflamatoria** (espondiloartritis, AR): dolor **multiarticular**, **rigidez matutina prolongada**, entesitis en varios sitios, síntomas sistémicos → derivar a reumatología.
- **Rotura de la fascia plantar** (clásicamente **post-infiltración** de corticoide): dolor súbito plantar con chasquido/equimosis/caída del arco. Diferente del dolor insidioso de la FP.
- **Pie de riesgo en diabético:** signos neuropáticos (pérdida de sensibilidad protectora) y/o **vasculares** (ausencia de pulsos, piel fría, úlcera, cambios tróficos) → precaución máxima; valorar pie diabético antes de cargar agente/ejercicio de impacto (ver sección 9).

---

### 9. Seguridad de agentes físicos (liga a `seguridadClinica`)

> Antes de aplicar cualquier agente, revisar en el expediente `seguridadClinica` (implantes, condiciones, banderas rojas, contraindicaciones). La alerta del expediente salta ROJA ante: marcapaso/desfibrilador, anticoagulación, cáncer/metástasis, osteosíntesis/prótesis/placa/clavo/tornillo, embarazo, trombosis.

- **Ondas de choque (ESWT):** contraindicaciones habituales (consenso ISMST / criterios de exclusión en ensayos) [verificar lista vigente en ISMST]:
  - **Tumor/neoplasia en la zona de tratamiento** (el tumor local es contraindicación; el cáncer como enfermedad de base se valora caso a caso),
  - **Marcapaso/dispositivos implantados**, **coagulopatía/anticoagulación**, **embarazo**,
  - **fisis abiertas** (niños/adolescentes) en la zona, **infección o lesión cutánea** en el sitio.
  - Adversos esperables: dolor local y eritema transitorios.
- **Material de osteosíntesis / implante metálico (si hubo cirugía del pie):** **NO** aplicar **radiofrecuencia/tecar térmica, diatermia ni ultrasonido térmico sobre el metal** (riesgo de calentamiento del implante). Usar modalidades atérmicas o alejadas del material; preferir carga/ejercicio.
- **Diabético con neuropatía / sensibilidad alterada:** **precaución con agentes térmicos** (termoterapia, US térmico, tecar/RF térmica): el paciente puede no percibir el sobrecalentamiento → riesgo de quemadura. El **ejercicio NO está contraindicado** (es 1ª línea aun con pérdida de sensibilidad protectora), pero debe ser **gradual, supervisado y con inspección del pie**.
- **Marcapaso/DAI:** no RF/diatermia/tecar ni ESWT sin autorización; evitar corrientes sobre el tórax/cercanía del dispositivo.
- **Embarazo, cáncer activo, trombosis/TVP, anticoagulación:** valorar individualmente; muchos agentes quedan contraindicados o restringidos.
- **Jerarquía:** la carga (ejercicio terapéutico) es el motor; los agentes físicos son **coadyuvantes** de dolor que facilitan cargar. La CPG de JOSPT 2023 favorece **terapia manual, estiramiento y ortesis** por encima de las modalidades electroterapéuticas en la fasciopatía plantar.

---

### Fuentes (guía / autor / año + enlaces)

**Fasciopatía plantar — guía y tratamientos**
- JOSPT CPG Heel Pain—Plantar Fasciitis, Revisión 2023 (Koc, Bise, Neville, Carreira, Martin, McDonough): https://www.jospt.org/doi/10.2519/jospt.2023.0303 · PDF AOPT: https://www.orthopt.org/uploads/content_files/files/Heel_Pain_Plantar_Fasciitis_Revision_2023.pdf
- JOSPT CPG Revisión 2014 (McPoil/Martin et al.): https://www.jospt.org/doi/10.2519/jospt.2014.0303
- Comentario internacional a la CPG 2023 (JOSPT 2025): https://www.jospt.org/doi/10.2519/jospt.2025.0202
- Rathleff et al. 2015, carga de alta intensidad, Scand J Med Sci Sports (PMID 25145882): https://pubmed.ncbi.nlm.nih.gov/25145882/ · PDF: https://braceworks.ca/wp-content/uploads/2016/04/Rathleff-og-M%C3%B8lgaard-2014_High-load-strength-training-improves-outcome-in-patients-with-plantar-fasciitis-A-randomized-controlled-trial-with-12-month-follow-up.pdf
- DiGiovanni et al., estiramiento fascia-específico, JBJS 2003 y seguimiento 2 años 2006: https://www.kintec.net/wp-content/uploads/2016/12/DiGiovanni.-Stretching-and-PF-RCT-JBJS.pdf · https://www.jbjs.org/reader.php?rsuite_id=837726
- Windlass test (De Garceau 2003), PubMed: https://pubmed.ncbi.nlm.nih.gov/12793489/ · Physiotutors: https://www.physiotutors.com/wiki/windlass-test/ · variante Windlass Shield 2026: https://doi.org/10.1177/24730114261486025
- ESWT fasciopatía crónica (metaanálisis RCT): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5403108/ · ESWT vs US (revisión sistemática): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8803385/
- Riesgos del corticoide (rotura de fascia / atrofia almohadilla): https://pmc.ncbi.nlm.nih.gov/articles/PMC2684947/ · Cochrane corticoides dolor de talón: https://pmc.ncbi.nlm.nih.gov/articles/PMC6481652/ · red metaanálisis mínimamente invasivos 2026: https://www.nature.com/articles/s41598-026-40038-z
- Ejercicio de intrínsecos / short foot: revisión sistemática (ScienceDirect): https://www.sciencedirect.com/science/article/abs/pii/S1466853X1630075X · activación por RM: https://pmc.ncbi.nlm.nih.gov/articles/PMC5094843/
- Dorsiflexión / lunge test (revisión fiabilidad/MDC): https://www.researchgate.net/publication/272524534_Reliability_and_minimal_detectable_change_of_the_weight-bearing_lunge_test_A_systematic_review
- Pronóstico/trayectoria a 12 meses: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12266988/ · AAFP Plantar Fasciitis 2019: https://www.aafp.org/pubs/afp/issues/2019/0615/p744.html

**Tibial posterior / PPAA**
- Johnson y Strom (1989) + modificación Myerson: https://www.inova.org/sites/default/files/education/podiatric_residency/Johnson_and_Strom_Myerson_Modification.pdf
- Alvarez et al. 2006, protocolo no-operatorio (ortesis + ejercicio): https://www.bcsorthopedics.com/articles/alvarez-post-tib-dysfunction-managed-with-orthosis%20.pdf
- Revisión fisioterapia PTTD (narrativa, 2025): https://www.researchgate.net/publication/399562201_Physiotherapy_point_of_view_on_posterior_tibial_tendon_dysfunction_A_narrative_review · Physiopedia: https://www.physio-pedia.com/Posterior_Tibial_Tendon_Dysfunction
- Single-leg heel rise (fiabilidad): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8514424/ · "too many toes" (precisión): https://pmc.ncbi.nlm.nih.gov/articles/PMC13337338/

**Peroneos**
- Consenso ESSKA-AFAS 2018 (vía resumen): https://physio-learning.com/en/ressources/exercices-tendinopathie-fibulaires/ · Physiopedia: https://www.physio-pedia.com/Peroneal_Tendinopathy

**Neuroma de Morton / metatarsalgia**
- AMBOSS Morton neuroma: https://www.amboss.com/us/knowledge/morton-neuroma · Orthobullets: https://www.orthobullets.com/foot-and-ankle/7041/interdigital-mortons-neuroma · prueba de Mulder: https://www.michiganfootdoctors.com/mulders-click-test/

**Hallux valgus / rigidus**
- Hallux valgus, actualización basada en NICE: https://pmc.ncbi.nlm.nih.gov/articles/PMC12699283/ · RCT cirugía vs ortesis vs espera (JAMA): https://jamanetwork.com/journals/jama/fullarticle/193839 · ejercicio + soporte externo (red metaanálisis): https://www.sciencedirect.com/science/article/abs/pii/S1268773125002024
- Hallux rigidus, manejo no operatorio (revisión): https://pmc.ncbi.nlm.nih.gov/articles/PMC5318145 · algoritmo basado en evidencia: https://www.elsevier.es/en-revista-revista-espanola-cirugia-ortopedica-traumatologia-429-articulo-proposed-global-treatment-algorithm-for-S1988885614001096

**Banderas rojas / diagnóstico diferencial / seguridad de agentes**
- AAFP Heel Pain: Diagnosis and Management 2018: https://www.aafp.org/pubs/afp/issues/2018/0115/p86.html · diferencial de dolor de talón: https://www.hmpgloballearningnetwork.com/site/podiatry/a-guide-to-the-differential-diagnosis-of-heel-pain
- Fractura por estrés del calcáneo (caso/retraso dx): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12121967/
- Túnel del tarso: Physiopedia https://www.physio-pedia.com/Tarsal_Tunnel_Syndrome · Orthobullets https://www.orthobullets.com/foot-and-ankle/7042/tarsal-tunnel-syndrome · StatPearls tibial neuropathy: https://www.ncbi.nlm.nih.gov/books/NBK582151/
- Agentes físicos y neuropatía diabética / precauciones: https://musculoskeletalkey.com/physical-agent-modalities-2/ · Physiopedia Diabetic Neuropathy: https://www.physio-pedia.com/Diabetic_Neuropathy

### Incertidumbres [verificar]
- **Dosis exacta de Rathleff 2015** (3×12RM → 4×10RM → 5×8RM, tempo 3-2-3, día por medio): la progresión proviene de guías derivadas; **confirmar contra el artículo original** (Scand J Med Sci Sports 2015;25(3):e292-300). El beneficio fue superior al estiramiento a los 3 meses pero **sin diferencia a 6 y 12 meses**.
- **Umbrales del semáforo del dolor y "regla de 24 h"** (2/3/4-10): heurísticos de fuentes clínicas; no hay ensayo que valide un umbral específico frente a recurrencia.
- **Windlass test**: ~100% esp / ~32% sens de un estudio pequeño (n=45 grupos mezclados); la variante "Windlass Shield" es preliminar (n=45, 2026).
- **Mulder (neuroma)**: discrepancia grande entre fuentes (60-70% vs 94-98% sens); no resuelta.
- **Squeeze del calcáneo**: ~64%/~80% proviene de página clínica, no de estudio primario.
- **Corticoide**: rotura 2.4-10% y atrofia 1.5-40% son de series retrospectivas pequeñas, subreportadas → incidencia real incierta.
- **Contraindicaciones de ESWT**: confirmar lista vigente en el consenso ISMST actual (y consenso en alemán) antes de barridos.
- **Cutoff de dorsiflexión en lunge** (30° / 9-10 cm): sin consenso único; métodos de medición dispares.
- **Alvarez 2006 (~89% éxito estadios I-II, ~11% cirugía)**: estudio no reciente; confirmar cifras.
- **Tiempos de recuperación** (peroneos 6-12 sem; FP crónica 3-6 meses; ~70% a 1 año): mezcla de datos de cohorte y estimaciones de fuentes clínicas; usar como expectativa, no como garantía.
- Búsqueda limitada a resúmenes de WebSearch (sin acceso a texto completo); las cifras finas deben cotejarse con la fuente primaria antes de usarse en decisiones clínicas.

---
## 🦶 PIE — fasciopatía plantar / dolor plantar del talón (manejo conservador)

Clínica Sinergia · MASTER SENIOR · candidato clínico para revisión, 2026-12-10. Consulta profesional; no es prescripción automática ni autorización por fecha. Aplicable a adultos con dolor plantar de talón de patrón mecánico (fasciopatía plantar). Las dosis son propuestas orientativas del laboratorio, no un paquete validado en ensayos. Es un cuadro crónico y de buen pronóstico que casi nunca se opera; se trata con carga progresiva de la fascia, estiramiento específico, fuerza de pie/tobillo/pantorrilla y calzado/ortesis, y se progresa por irritabilidad, tolerancia y capacidad, no por calendario. Antes de cargar o estirar con fuerza, confirmar que el cuadro ES fasciopatía plantar y NO uno de sus imitadores de seguridad (estrés óseo del calcáneo, atrofia de la almohadilla grasa, atrapamiento neural o rotura de la fascia): cada uno cambia la conducta. El termómetro de monitoreo es el dolor de los primeros pasos de la mañana y la respuesta a 24 h.

### Primero — qué registrar y qué descartar antes de cargar

Registrar: inicio y duración; intensidad del dolor de arranque matutino (primeros pasos al levantarte o tras estar sentado); qué lo agrava (pisar descalzo en piso duro, estar de pie, caminar/correr), qué lo alivia; cambios recientes de carga (subida de kilometraje/entrenamiento, tiempo de pie, peso corporal); calzado habitual (plano, gastado, sin soporte); antecedente de cirugía o material en pie/tobillo; comorbilidades relevantes para agentes físicos y para nervio (anticoagulación, cáncer activo, embarazo, diabetes, insuficiencia vascular/sensibilidad). Si el dolor es bilateral en una persona joven con otras articulaciones molestas, o nocturno/en reposo, pensar en causa inflamatoria o neural antes que mecánica y derivar. No guiarse solo por dónde señala el dedo: el dolor del talón irradia, y el origen puede estar más arriba (raíz lumbar S1, nervio tibial en el tobillo). Si una bandera roja o un diferencial de seguridad están presentes, resolver eso antes de iniciar o progresar carga de la fascia.

### ¿Qué es y qué NO es? — diferenciales de seguridad

El diagnóstico define el tratamiento; no todos los dolores de talón se cargan ni se estiran igual. Confirmar el patrón antes de aplicar carga de la fascia; ante duda, derivar para valoración/imagen.

| Cuadro | Patrón que lo sugiere | Conducta |
|---|---|---|
| Fasciopatía plantar (lo común) | Dolor en la base o cara interna del talón (tubérculo medial del calcáneo), peor en los primeros pasos de la mañana y al pisar descalzo en piso duro; mejora al moverte y vuelve con la carga; test del molinete (windlass) tiende a reproducir el dolor. | Carga progresiva de la fascia + estiramiento específico + calzado/ortesis; progresión por criterios. |
| Tendinopatía de Aquiles insercional | Dolor en la parte POSTERIOR del talón (donde se inserta el tendón de Aquiles), no en la base ni la cara interna; peor al subir escaleras/cuestas. | No es carga de la fascia; corresponde al protocolo de Aquiles insercional (16). |
| Estrés óseo del calcáneo | Dolor que empeora con la actividad, más difuso en el talón, y duele al apretar el calcáneo de lado a lado (compresión medial-lateral, "squeeze test"); sobre todo tras subir el entrenamiento de golpe. La radiografía temprana puede ser normal. | NO cargar ni correr; suspender impacto y derivar para valoración/imagen (resonancia ante sospecha). |
| Atrofia de la almohadilla grasa ("falsa fascitis") | Dolor en el CENTRO del talón, peor en piso duro y con presión directa; el dolor de la mañana es menos marcado; llevar los dedos hacia arriba (molinete) NO lo empeora; almohadilla visiblemente delgada. | Amortiguar (copa/talonera de gel), calzado blando; NO cargar ni estirar con fuerza la fascia. |
| Atrapamiento neural (nervio de Baxter / primera rama del nervio plantar lateral; túnel tarsiano) | Ardor, hormigueo o calambre que irradia por la planta o los dedos, a veces de noche; el molinete NO lo empeora; Tinel positivo al percutir el nervio; en crónicos, debilidad del abductor del dedo chico. | Enfoque de nervio (liberar atrapamiento, deslizamientos neurales, corregir pronación); valorar origen proximal (lumbar S1, tibial en tobillo); derivar si hay déficit. |
| Seno del tarso | Dolor por fuera del tobillo (hoyito delante y debajo del maléolo externo) con sensación de inestabilidad, tras esguinces o en pie plano/pronador. | Propiocepción y control de la pronación; no es carga de fascia. |
| Rotura de la fascia plantar | "Chasquido" o desgarro súbito con moretón en el arco. | Suspender carga y estiramiento, derivar. |
| Causa inflamatoria/reumática | Dolor en ambos talones en persona joven, con otras articulaciones molestas, rigidez. | Derivar para valoración; no forzar carga. |

### Semáforo del dolor y respuesta a 24 h

Propuesta adaptada de la guía original de Sinergia, con el principio de monitoreo del dolor de los primeros pasos de la mañana como termómetro (propuesta clínica, pendiente de aprobación). En este cuadro el corte útil NO es el "EVA ≤3/10" universal, porque una molestia de 4/10 durante la carga de la fascia puede ser tolerable y adaptativa: lo que manda es que los primeros pasos de la mañana no empeoren al día siguiente. Los cortes numéricos de abajo (≤4 / 5–6 / >6) son una propuesta conservadora para tolerancia crónica, a ratificar por Carlos: un 4/10 no autoriza progresar por sí solo (manda la mañana y la función a 24 h) y un 6/10 aislado no es una emergencia. No promete evolución lineal; las banderas rojas prevalecen sobre cualquier color y sobre el EVA.

| Nivel | Decisión |
|---|---|
| VERDE | Molestia tolerable NO creciente durante la actividad (orientativo ≤4/10) Y los primeros pasos de la mañana NO empeoran al día siguiente, con técnica y función conservadas. Mantener o progresar una variable si cumple criterios. |
| AMARILLO | Dolor creciente o 5–6/10 durante, la mañana tarda más en "soltar" que lo habitual, o leve reacción a 24 h. Reducir carga/rango/volumen (no subir); revisar técnica, calzado y respuesta a 24 h; reevaluar si no cede. |
| ROJO | Dolor >6/10 que no cede, la mañana empeora día a día, o dolor en reposo/nocturno. Suspender el ejercicio provocador y valorar; bajar un escalón de carga; descartar imitador de seguridad (estrés óseo, nervio, inflamatorio). Las banderas rojas obligan a suspender y valorar independientemente del EVA. |

### Línea de tiempo — hitos orientativos

Las semanas son orientativas; el avance es por irritabilidad, tolerancia y capacidad, no por fecha.

| Ventana | Hito |
|---|---|
| Sem 1–3 · M1 | Calmar el dolor de arranque; estiramiento de fascia y pantorrilla + carga suave tolerada. |
| Sem 4–8 · M2 | Carga pesada de la fascia (toalla bajo los dedos) + fuerza de pantorrilla. |
| Sem 9–14 · M3 | Progresar carga, tolerancia a caminar y estar de pie; impacto bajo. |
| Sem 15–20 · M4 | Retorno progresivo a correr y saltar. |
| Sem 21+ · M5 | Readaptación al deporte; mantener la carga de la fascia como base. |

### SEM 1–3 · M1 — Calmar el dolor de arranque (alta irritabilidad)

**Apoyo / calzado:** Marcha normal; evitar pisar descalzo en piso duro al levantarte; calzado con soporte. Si el cuadro es atrofia de almohadilla grasa, priorizar amortiguación (copa/talonera) sobre carga/estiramiento fuerte.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, tolerancia y criterios; no es una rutina acumulativa._
>
> **Estiramiento**
>
> - **Estiramiento específico de la fascia plantar** — Sentado, cruzar la pierna afectada sobre la otra; con la mano llevar los dedos del pie hacia arriba (dorsiflexión) hasta sentir tensa la banda plantar; sostener. Hacerlo antes del primer paso de la mañana y tras periodos sentado.
>     - Repeticiones × sostén: 10 × 10 s
>     - Frecuencia: 2–3 veces/día
> - **Estiramiento de gastrocnemio** — De pie frente a la pared, pierna atrás con rodilla extendida y talón en el suelo; sin dolor de pantorrilla ni torsión.
>     - Series × tiempo: 2–3 × 20–30 s
> - **Estiramiento de sóleo** — Igual que gastrocnemio pero con rodilla flexionada; apoyar y no forzar.
>     - Series × tiempo: 2–3 × 20–30 s
>
> **Carga suave de la fascia y pantorrilla**
>
> - **Elevación de talón bipodal sin dolor** — De pie con apoyo de manos; subir y bajar en rango cómodo sin reproducir dolor agudo; preparar la tolerancia antes de la carga pesada.
>     - Series × repeticiones: 2–3 × 10–15
>     - Tempo: controlado, sin rebote
>
> **Movilidad de tobillo y pie**
>
> - **Movilidad activa de tobillo** — Dorsiflexión/flexión plantar e inversión/eversión suaves, sin dolor.
>     - Series × repeticiones por dirección: 2 × 10–15
> - **Rodado plantar con botella fría** — Rodar una botella congelada bajo el arco tras la actividad; analgesia y movilidad suave.
>     - Duración: 5–10 min según tolerancia
>
> **🚫 TODAVÍA NO**
>
> No correr, saltar ni caminatas largas. No subir de golpe los pasos/tiempo de pie. No pisar descalzo en piso duro al levantarte. No cargar ni estirar con fuerza si el cuadro es almohadilla grasa, nervio, estrés óseo o rotura.

- **Criterios para avanzar:** Dolor de arranque matutino controlado y que no empeora a 24 h con la carga suave; tolera el estiramiento específico y la elevación bipodal sin reacción; descartados los imitadores de seguridad.

### SEM 4–8 · M2 — Carga pesada de la fascia (construir tolerancia)

**Apoyo / calzado:** Marcha normal con buen soporte. Introducir el ejercicio clave de carga de la fascia; mantener los estiramientos.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, tolerancia y criterios; no es una rutina acumulativa._
>
> **Carga de la fascia (ejercicio clave)**
>
> - **Elevación de talón con toalla bajo los dedos** — De pie en un escalón, toalla enrollada bajo los dedos para dorsiflexionarlos al máximo en la punta del movimiento (tensa la fascia por el mecanismo de molinete); subir lento, sostener arriba y bajar lento. Progresar bipodal → unipodal → añadir peso con mochila en escalones chicos (p. ej. a 4 × 10 al añadir carga). Es el ejercicio de carga clave del programa: el ejercicio/carga es la base del tratamiento, aunque la ventaja específica de esta variante con toalla frente al estiramiento proviene de un ECA pequeño y se atenúa a 12 meses (propuesta clínica, no evidencia de grado A).
>     - Series × repeticiones: 3 × 8–12
>     - Tempo: 3 s subida / 2 s sostén / 3 s bajada
>     - Frecuencia: días alternos
>
> **Fuerza de pantorrilla (tríceps sural por separado)**
>
> - **Gastrocnemio — elevación de talón con rodilla extendida** — Bipodal con apoyo de manos; progresar a unipodal según control.
>     - Series × repeticiones: 3 × 10–15
> - **Sóleo — elevación de talón sentado o con rodilla flexionada** — Carga baja progresiva; enfatiza sóleo.
>     - Series × repeticiones: 2–3 × 12–15
>
> **Estiramiento (continuar)**
>
> - **Fascia plantar, gastrocnemio y sóleo** — Mantener el plan del M1 (SEM 1–3) por déficit; priorizar el estiramiento de fascia antes del primer paso de la mañana.
>     - Repeticiones × sostén (fascia): 10 × 10 s
>     - Series × tiempo (pantorrilla): 2–3 × 20–30 s
>
> **Fuerza intrínseca del pie**
>
> - **"Short foot" (acortamiento del arco)** — Sentado o de pie, acercar la base de los dedos al talón formando domo del arco sin garra de dedos; sostener.
>     - Series × repeticiones: 2 × 10
>     - Sostén: 5 s
>
> **🚫 TODAVÍA NO**
>
> No impacto, carrera ni saltos. No subir la carga de golpe: si la mañana empeora al día siguiente, bajar un escalón (menos carga/reps o volver a bipodal). No añadir peso si no domina la elevación unipodal con buen control.

- **Criterios para avanzar:** Tolera la carga pesada de la fascia (progresando hacia unipodal/con peso) sin empeorar el dolor matutino a 24 h; fuerza de pantorrilla en progreso; buena técnica y respuesta estable.

### SEM 9–14 · M3 — Progresar carga, marcha y bipedestación; impacto bajo

**Apoyo / calzado:** Marcha normal. Aumentar tolerancia a caminar y estar de pie de forma graduada.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, tolerancia y criterios; no es una rutina acumulativa._
>
> **Carga de la fascia y pantorrilla (progresión)**
>
> - **Elevación de talón con toalla bajo los dedos — unipodal con carga** — Progresar peso (mochila) en escalones chicos; mantener tempo lento y control del arco.
>     - Series × repeticiones: 3–4 × 8–12
>     - Tempo: 3 s subida / 2 s sostén / 3 s bajada
>     - Frecuencia: días alternos
> - **Elevación de talón unipodal (gastrocnemio/sóleo)** — Progresar resistencia/volumen según tolerancia; alternar rodilla extendida y flexionada.
>     - Series × repeticiones: 3 × 10–15
>
> **Fuerza y control de pie/tobillo**
>
> - **Tibial posterior — inversión resistida** — Con liga, pie estabilizado, rango controlado; soporta el arco.
>     - Series × repeticiones: 2–3 × 12–15
> - **Peroneos — eversión resistida** — Con liga, controlar sin compensar con la cadera.
>     - Series × repeticiones: 2–3 × 12–15
> - **Tibial anterior — dorsiflexión resistida** — Con liga o carga ligera.
>     - Series × repeticiones: 2 × 12–15
> - **Intrínsecos del pie** — "Short foot" progresivo y variantes (sujetar toalla con los dedos); mejorar sostén del arco.
>     - Series × repeticiones: 2–3 × 10
>     - Sostén: 5 s
>
> **Movilidad y equilibrio**
>
> - **Dorsiflexión de tobillo (rodilla a la pared)** — Mejorar rango de dorsiflexión; sin despegar el talón ni dolor.
>     - Series × repeticiones: 2 × 10
> - **Apoyo monopodal** — Suelo firme, progresar a superficie inestable según control; sin dolor plantar.
>     - Series × tiempo: 2–3 × 20–30 s
>
> **Impacto bajo / cardiovascular**
>
> - **Caminar rápido, elíptica o bicicleta** — Aumentar tiempo de pie y caminata de forma graduada; preparar tolerancia aeróbica antes del impacto.
>     - Duración: 15–25 min orientativos
>
> **🚫 TODAVÍA NO**
>
> No volver a correr pleno ni saltar antes de tolerar la carga pesada sin dolor matutino. No subir simultáneamente tiempo de pie y volumen de impacto. No progresar si la mañana empeora a 24 h.

- **Criterios para avanzar:** Tolera la carga pesada de la fascia sin dolor matutino significativo; tolera caminar y estar de pie sin dolor que dure al día siguiente; fuerza de pantorrilla y pie en progreso; control monopodal adecuado.

### SEM 15–20 · M4 — Retorno progresivo a correr y saltar (capacidad)

**Apoyo / calzado:** Marcha normal; calzado deportivo con soporte adecuado.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, tolerancia y criterios; no es una rutina acumulativa._
>
> **Base de fuerza (mantener)**
>
> - **Carga de la fascia con toalla + elevación unipodal con peso** — Mantener como base de capacidad del tendón/fascia.
>     - Series × repeticiones: 3–4 × 8–12
>     - Tempo: 3 s subida / 2 s sostén / 3 s bajada
>     - Frecuencia: 2–3 días/semana
>
> **Retorno a impacto**
>
> - **Programa de carrera progresivo (caminar–trotar)** — Alternar caminata y trote suave en llano, días no consecutivos; progresar duración total antes que velocidad o pendiente. Vigilar la mañana siguiente como termómetro. Dosificación individualizada por tolerancia.
> - **Saltos suaves progresivos** — Iniciar de baja amplitud y volumen bajo, aterrizaje suave; progresar volumen antes que altura; supervisar técnica.
>     - Series × repeticiones: 2 × 5–8
>
> **🚫 TODAVÍA NO**
>
> No subir el volumen de carrera o los saltos de golpe. No continuar la progresión de impacto si la mañana amanece peor (señal de sobrecarga): reducir y reevaluar. No correr con dolor en reposo o nocturno.

- **Criterios para avanzar:** Tolera carrera progresiva y saltos suaves sin reaparición del dolor de arranque ni empeoramiento a 24 h; mantiene fuerza y carga de la fascia.

### SEM 21+ · M5 — Readaptación deportiva y mantenimiento (capacidad plena)

**Apoyo / calzado:** Marcha y deporte normales; calzado adecuado a la actividad.

> **✅ YA PUEDE — ejercicios y dosificación**
>
> _Menú de consulta: elegir por déficit, tolerancia y criterios; no es una rutina acumulativa._
>
> **Readaptación**
>
> - **Gesto del deporte y retorno gradual** — Progresar complejidad, velocidad y volumen según tolerancia y objetivos; exposición graduada. Dosificación individualizada.
> - **Mantenimiento de la carga de la fascia** — Conservar la carga de la fascia como base preventiva tras el alta de síntomas.
>     - Frecuencia: 2 días/semana
>
> **🚫 TODAVÍA NO**
>
> No volver al máximo sin cumplir los criterios de retorno. No abandonar la carga de la fascia como base al desaparecer el dolor.

- **Criterios para avanzar:** Cumple criterios de retorno (abajo), tolera la actividad objetivo sin reaparición del dolor ni pérdida de función a 24 h.

### Criterios de retorno a marcha, carrera y deporte

Las ventanas son orientativas; el retorno es por criterios de capacidad y tolerancia, no por fecha. Propuesta clínica basada en la guía original y en principios de carga del tejido; las ventanas de tiempo son solo orientativas.

| Hito | Criterios antes de progresar |
|---|---|
| Carga / fuerza | Elevación de talón con toalla bajo los dedos sin dolor y con capacidad comparable al otro lado (el original propone ≈90% del lado no afectado; valoración clínica, NO instrumental, sin asumir sano el contralateral). |
| Síntomas | Primeros pasos de la mañana sin dolor o mínimo; caminar y estar de pie sin dolor que dure al día siguiente. |
| Función | Correr o realizar la actividad objetivo sin que reaparezca el dolor ni empeore la mañana a 24 h. |

La escala clínica de fuerza y el conteo de elevaciones de talón NO equivalen a una medición instrumental de simetría y no se debe asumir sano el lado contralateral; para el retorno a carrera/impacto de alta demanda, medir la fuerza con un método objetivo válido o derivar. No usar la tolerancia a caminar como prueba de que el tejido está listo para correr; progresar por exposición graduada.

### Valoración, fuerza Sinergia 0–10 y criterios funcionales

| Dominio | Registro |
|---|---|
| Dolor | EVA en reposo y actividad; intensidad del dolor de arranque matutino (termómetro); localización (tubérculo medial del talón vs centro del talón vs cara posterior vs cara lateral); respuesta inmediata y a 24 h. Dolor nocturno/en reposo exige descartar imitador. |
| Inspección / palpación | Punto doloroso: tubérculo medial del calcáneo (fascia) vs centro del talón (almohadilla grasa); grosor/consistencia de la almohadilla; piel, calzado, alineación (pie plano/pronador), callosidades. Compresión medial-lateral del calcáneo (squeeze) si se sospecha estrés óseo. |
| Pruebas orientadoras | Test del molinete (windlass): alta especificidad y baja sensibilidad; un positivo apoya fasciopatía, un negativo NO la descarta. Tinel sobre el nervio si hay síntomas neurales (ardor/hormigueo). No usar una sola prueba como diagnóstico. |
| Movilidad | Dorsiflexión de tobillo activa y pasiva (rodilla extendida y flexionada por separado), primer dedo; déficit de dorsiflexión como factor de carga. |
| Fuerza Sinergia 0–10 | Por grupo y lado: gastrocnemio y sóleo por separado, tibial posterior, peroneos, tibial anterior, intrínsecos del pie; incluir capacidad de elevación de talón (número de repeticiones unipodal como medida funcional). Referencia clínica válida = 10; 5/10 ≈ estimación del 50% de esa referencia. No es MRC/Daniels, dinamometría ni LSI; no asumir contralateral sano; registrar "no evaluado" y motivo si está restringido. |
| Marcha y función | Patrón de marcha, carga, tolerancia a bipedestación y caminata, impacto; calzado y uso de ortesis/taloneras. Registrar calidad y asistencia. |

### Reglas de dosificación

Elegir típicamente 4–8 tareas por fase según déficit (no cuota obligatoria). La carga de la fascia (elevación de talón con toalla) es el ejercicio de carga principal del programa desde la Fase 2 (M2) en adelante: tempo lento (3 s subida / 2 s sostén / 3 s bajada), días alternos, progresando de bipodal a unipodal y luego con peso; se acepta molestia tolerable durante la carga mientras la mañana no empeore a 24 h. Los estiramientos (fascia específica y pantorrilla) y la movilidad pueden ser más frecuentes (diario o varias veces/día). La fuerza de pantorrilla/pie habitualmente 2–3 días/semana con recuperación. Progresar una variable cada vez (volumen → carga → unipodal → impacto); registrar respuesta inmediata y a 24 h. Cuando una tarjeta ofrece opciones, elegir la indicada y no sumar dosis por defecto. Si no hay cifra apropiada, dosificación individualizada; no inventar. El dolor de arranque matutino es el indicador para avanzar, mantener o retroceder.

### Agentes físicos — matriz de decisión

Adyuvantes, no sustitutos del ejercicio; el tratamiento central es la carga progresiva de la fascia + estiramiento + calzado/ortesis. Revisar piel, sensibilidad, perfusión, anticoagulación, dispositivos y material de fijación antes de aplicar.

| Modalidad | Decisión y seguridad |
|---|---|
| Crioterapia / hielo | Rodar botella congelada bajo el arco o hielo tras la actividad; analgesia y movilidad suave, 5–15 min orientativos, barrera y vigilancia cutánea; evitar hipersensibilidad al frío o isquemia. |
| Láser / fotobiomodulación | Opción de analgesia con objetivo definido y manual verificado; evidencia de beneficio sin superioridad clara sobre otras modalidades; protección ocular; evitar sospecha de infección, zona tumoral, embarazo según equipo. |
| TECAR / radiofrecuencia / diatermia | Solo modo atérmico para analgesia y con objetivo claro. NO aplicar térmico ni sobre material de fijación si hubo cirugía; el modo atérmico no es garantía; precaución con anticoagulación, cáncer activo y embarazo. No extrapolar compatibilidad de onda corta a TECAR. |
| Ultrasonido terapéutico | No usar como tratamiento central ni para "potenciar" el estiramiento; la guía desaconseja su uso con ese fin (el grado exacto no se verificó en el texto completo, no leído). No sobre material/tejido reciente sin verificación. |
| Ondas de choque (ESWT) | Opción SELECTIVA en fasciopatía persistente tras un manejo conservador adecuado (carga + estiramiento + calzado) sin respuesta; evidencia de certeza baja-moderada, SIN superioridad clara ni beneficio garantizado; requiere valoración especializada y verificación/disponibilidad del dispositivo. El original sugiere considerarla cuando el cuadro lleva >3 meses sin ceder; no usar ese plazo como corte universal. No sobre reconstrucción/reparación reciente. |
| Taping (antipronación / low-dye) | Combinado con el resto del tratamiento, para mejoría de dolor y función a corto plazo; revisar piel. |
| Ortesis / taloneras / plantillas | Combinadas con el resto del tratamiento, no como intervención aislada; útiles para soporte del arco; copa/talonera de gel en atrofia de almohadilla grasa. |
| Férula nocturna | Opción para quienes persisten con dolor marcado en los primeros pasos de la mañana; duración individualizada según respuesta (sin un programa de duración universal verificado). |
| Punción seca (NO acupuntura) | Opción NO rutinaria, SOLO por personal capacitado, con consentimiento informado y cribado/seguridad; beneficio a corto plazo descrito sobre puntos gatillo de pantorrilla/pie. Confirmar si la clínica la ofrece y su protocolo. |

No modificar las políticas de seguridad del equipo; la compatibilidad de equipos específicos de Sinergia no está comprobada. No usar agentes para ocultar signos de complicación ni como sustituto de la carga progresiva.

### 🚩 Banderas rojas y actuación

Todas las fases; suspender la intervención provocadora y documentar. Las banderas rojas prevalecen sobre el EVA y el semáforo.

#### ROJO — emergencia / atención inmediata

| Sospecha | Hallazgos y actuación |
|---|---|
| Infección con compromiso sistémico | Talón caliente, hinchado y rojo con fiebre/escalofríos y deterioro general (confusión, colapso): activar 911 / urgencias inmediatas. (URGENCIA) |
| Compromiso neurovascular agudo | Pie frío, pálido o azulado, pulso disminuido/ausente, pérdida súbita de fuerza/sensibilidad o dolor desproporcionado: urgencias inmediatas. (URGENCIA) |
| Embolia pulmonar | Disnea súbita, dolor torácico, síncope, hipoxemia o deterioro respiratorio (posible complicación de una TVP): activar 911; no enviar conduciendo. (URGENCIA) |

#### ROJO — suspender y derivar / valorar

| Sospecha | Hallazgos y actuación |
|---|---|
| Fractura por estrés del calcáneo | Dolor que empeora con la actividad + dolor al apretar el talón de lado a lado (squeeze), sobre todo tras subir el entrenamiento. No cargar ni correr; suspender impacto; derivar para valoración/imagen (la radiografía temprana puede ser normal; considerar resonancia). |
| Rotura de la fascia plantar | "Chasquido"/desgarro súbito con moretón en el arco: suspender carga y estiramiento, derivar. |
| Atrapamiento neural con síntomas/déficit | Ardor, hormigueo o adormecimiento irradiado a la planta/dedos, a veces nocturno; Tinel positivo; debilidad del abductor del dedo chico en crónicos: enfoque de nervio y derivar; valorar origen proximal (lumbar S1, tibial en tobillo). |
| Causa inflamatoria/reumática | Dolor en ambos talones en persona joven con otras articulaciones molestas o rigidez: derivar para valoración reumatológica. |
| Dolor nocturno / en reposo persistente | Dolor que no cede en reposo o despierta por la noche, sin patrón mecánico claro: no forzar carga; reevaluar y derivar para descartar causa ósea, neural, tumoral o inflamatoria. |
| TVP (trombosis venosa profunda) | Hinchazón o dolor/sensibilidad unilateral NUEVOS en pantorrilla o muslo, calor o enrojecimiento (puede no doler). NO masaje, estiramiento, ejercicio provocador de pantorrilla, calor ni presoterapia; suspender la sesión y derivar a valoración médica urgente el MISMO día (idealmente inmediata). No usar Homans ni descartar por ausencia de dolor. |

**⚠️ ÁMBAR:** el dolor de arranque matutino empeora día a día, falta de progreso tras varias semanas de carga bien dosificada, o reaparición al subir impacto: reevaluar carga, calzado y diferencial; ajustar y, si no mejora, coordinar valoración. No insistir con la misma dosis si la mañana empeora a 24 h. Como el programa incluye estiramiento y fuerza de pantorrilla, ante edema o dolor unilateral NUEVO de pantorrilla NO estirar ni forzar: suspender y descartar TVP (ver fila TVP).

### SOAP y control de sesión

| Apartado | Registrar |
|---|---|
| S | Dolor de arranque matutino (termómetro), dolor en reposo/nocturno, localización, qué agrava/alivia, cambios de carga/calzado, respuesta a 24 h de la sesión previa, síntomas neurales. |
| O | Punto doloroso y palpación, molinete/Tinel si aplican, dorsiflexión A/P (rodilla extendida y flexionada), fuerza Sinergia por grupo/lado, capacidad de elevación de talón, marcha, calzado/ortesis. |
| A | Fase por irritabilidad/tolerancia/capacidad, diferencial confirmado o pendiente, déficits reales, criterios cumplidos y necesidad de derivar. |
| P | Solo lo indicado/realizado: ejercicio, carga, tempo, series, reps, frecuencia, estiramiento, agente aplicado, taping/ortesis y educación; diferenciar clínica/casa y respuesta. |

No autogenerar hallazgos ni tratamientos. Antes de la sesión confirmar diferencial, seguridad y respuesta previa. En el alta documentar objetivos alcanzados y plan de mantenimiento (conservar la carga de la fascia como base); el alta de síntomas no equivale a autorización deportiva sin cumplir criterios.

### Fuentes

- Heel Pain — Plantar Fasciitis: Revision 2023. Guía de práctica clínica JOSPT / Academy of Orthopaedic Physical Therapy. DOI 10.2519/jospt.2023.0303, PMID 38037331, https://pubmed.ncbi.nlm.nih.gov/38037331/ . **Identidad (DOI/PMID) verificada por el laboratorio; NO se leyó el texto completo (WebFetch bloqueado) → la autoría y los GRADOS específicos (A/B/C) de cada recomendación NO están verificados uno a uno y NO se fijan en el cuerpo.** Direcciones que sustenta (sin grado asertado): estiramiento específico de fascia + gastrocnemio/sóleo a corto plazo; ejercicio terapéutico con fuerza de musculatura de pie y tobillo; taping antipronación como adyuvante selectivo a corto plazo; ortesis combinadas (no aisladas); férula nocturna para el dolor matutino de los primeros pasos; preferir terapia manual/estiramiento/ortesis sobre electroterapia; desaconsejar el ultrasonido para "potenciar" el estiramiento; punción seca de puntos gatillo de pantorrilla/pie como opción. Confirmar grados y redacción exacta en el texto completo.
- Rathleff MS, et al. High-load strength training improves outcome in patients with plantar fasciitis: a randomized controlled trial with 12-month follow-up. Scand J Med Sci Sports 2015, PubMed 25145882, https://pubmed.ncbi.nlm.nih.gov/25145882/ . **No se leyó el texto completo (WebFetch bloqueado).** Sustenta el ENFOQUE de carga pesada de la fascia (elevación de talón con toalla, tempo lento, días alternos) con mejor Foot Function Index a corto plazo frente al estiramiento; a 12 meses las diferencias se atenúan (dato de resúmenes secundarios). Las cifras finas de progresión (RM/series) NO se verificaron en el texto primario; las del cuerpo son la propuesta del original Sinergia, orientativas.
- DiGiovanni BF, et al. Tissue-specific plantar fascia-stretching exercise enhances outcomes in patients with chronic heel pain: a prospective, randomized study. J Bone Joint Surg Am 2003, PubMed 12851352, https://pubmed.ncbi.nlm.nih.gov/12851352/ ; seguimiento a 2 años, 2006, PubMed 16882901, https://pubmed.ncbi.nlm.nih.gov/16882901/ . Sustenta el estiramiento específico de la fascia (dorsiflexión de los dedos) con ventaja a corto plazo sobre el estiramiento de Aquiles; a 2 años las diferencias desaparecen una vez que ambos grupos reciben el estiramiento específico.
- De Garceau D, et al. The association between diagnosis of plantar fasciitis and Windlass test results. PubMed 12793489, https://pubmed.ncbi.nlm.nih.gov/12793489/ . **No se leyó el texto completo.** Sustenta cualitativamente que el test del molinete tiene alta especificidad y baja sensibilidad (un positivo apoya el diagnóstico, un negativo no lo descarta). Las cifras exactas de sensibilidad/especificidad NO se verificaron y NO se exponen al lector; estudio pequeño.
- Plantar Fasciitis: An Updated Review, PMC10802877, PMID 38264606, https://pubmed.ncbi.nlm.nih.gov/38264606/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10802877/ ; Comprehensive Review and Evidence-Based Treatment Framework for Optimizing Plantar Fasciitis Diagnosis and Management, PMC12294660, PMID 40717873, https://pubmed.ncbi.nlm.nih.gov/40717873/ ; https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12294660/ . Sustentan el listado de diferenciales (fractura por estrés del calcáneo, atrofia de almohadilla grasa, neuropatía de Baxter/primera rama del nervio plantar lateral, túnel tarsiano, rotura de fascia, causas inflamatorias/tumorales) y el squeeze test del calcáneo como señal de estrés óseo. Textos de revisión, no guía.
- Extracorporeal Shockwave Therapy Versus Ultrasound Therapy for Plantar Fasciitis: A Systematic Review and Meta-Analysis, PMC8803385, PMID 35145778, https://pubmed.ncbi.nlm.nih.gov/35145778/ ; https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8803385/ . **No se leyó el texto completo.** Sustenta la ESWT como opción SELECTIVA en cuadro persistente/refractario con certeza baja-moderada, sin superioridad clara ni beneficio garantizado; no fija un corte temporal universal.

**Nota interna:** revisión de literatura dirigida, NO revisión sistemática completa; WebFetch bloqueado en el entorno, cifras tomadas de resúmenes de búsqueda y verificadas solo por existencia de URL y coherencia con la fuente. Dosificaciones, semáforo, ventanas y grados A/B/C/D son propuestas para validación de Carlos (autor clínico) y equipo. No es autorización para uso clínico/producción ni automatización; preservar seguridadClinica y PROTO_LIB. Candidato para revisión humana, no validado. **Rev02 (2026-12-10):** se retiraron del cuerpo los grados de evidencia (A/B/C/D) no verificados en texto completo (se conservan como clasificación interna en el informe); se retiró la afirmación de que la carga con toalla es "lo que más cura"; se precisó la identidad del JOSPT 2023 (DOI/PMID) sin fijar grados ni autoría; férula nocturna sin duración universal; ESWT sin corte de 3 meses universal ni beneficio garantizado; punción seca = no acupuntura, con personal capacitado/consentimiento/cribado; se añadió la caución de TVP de pantorrilla y la embolia pulmonar como urgencia 911 (T2); se restauraron los rótulos SEM · M1–M5 para la navegación por fases (fidelidad al original); y se separaron descripción/condición del valor en las píldoras largas (T6, overflow móvil).
- Guía original Sinergia: Fascitis plantar (fasciopatía plantar) — dolor del talón, Guía Master Senior (3 páginas), referencia interna. Se conservan: diferenciales de seguridad (almohadilla grasa, seno del tarso, nervio de Baxter/túnel tarsiano, fractura por estrés, rotura de fascia, inflamatorio), el ejercicio clave de carga de la fascia con toalla (tempo 3-2-3, 3×8–12, días alternos, bipodal→unipodal→mochila), estiramiento específico de fascia (10×10 s antes del primer paso), estiramiento de pantorrilla, calzado/ortesis/férula nocturna, hielo con botella, el semáforo basado en el dolor matutino y la progresión por criterios. Se conservan los rótulos M1–M5 del original y las ventanas SEM (M1 sem 1–3 … M5 sem 21+), reorganizadas por irritabilidad/tolerancia/capacidad. Se separan gastrocnemio y sóleo y se añade fuerza de tibial posterior/peroneos/tibial anterior e intrínsecos. La afirmación del original de que la carga con toalla "es el ejercicio que más cura" se corrige a una formulación mesurada (ejercicio/carga = base del tratamiento; la ventaja específica de la variante con toalla se atenúa a 12 meses). Se restaura también el diferencial de Aquiles insercional (dolor POSTERIOR del talón → protocolo 16). No se añaden tratamientos incompatibles.
## 🏃 LESIONES DEPORTIVAS DE TEJIDO BLANDO (conservador)

### 1. Lesión de ISQUIOTIBIALES / hamstring strain (conservador)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Lesión muscular de isquiotibiales (hamstring strain) de manejo conservador; clasificación por BAMIC (RMN). Rehabilitación por criterios con excéntricos tempranos guiados por dolor + agilidad/estabilización de tronco (CPG JOSPT 2022, L-protocol de Askling, vía Aspetar).
>
> **⛔ Contraindicaciones / cuándo derivar:** Dolor proximal muy cercano a la tuberosidad isquiática + equimosis extensa / "gap" palpable / debilidad marcada → sospechar avulsión proximal / rotura de tendón libre (puede ser quirúrgica) → derivar. Dolor que no cede, parestesias/ciática o dolor nocturno óseo → descartar referido lumbar o patología ósea.
>
> **⚠️ Precauciones:** Fase aguda: evitar estiramiento agresivo, carrera, contracción máxima dolorosa y excéntrico en rango largo doloroso. Dosis que no deje dolor residual >2/10 al día siguiente; progresar por criterios. Afectación intratendinosa ("c") con más cautela, pero NO como timeline fijo. No competir hasta superar el H-test y pruebas de campo; antecedente de lesión previa sube el riesgo de re-lesión.

#### Diagnóstico — pruebas / clasificación
- **BAMIC (British Athletics Muscle Injury Classification):** clasificación por RMN; grados 0–4, y cada grado 1–4 se subdivide en **a** (miofascial/periférico), **b** (unión miotendinosa) y **c** (intratendinoso). Grado 0 = RMN normal o edema difuso sin desgarro. Es el sistema más usado y confiable hoy · (Pollock et al., 2014; revisiones 2022–2023). Ojo: algunas fuentes describen 0–3 y otras 0–4 — **[verificar la escala exacta en Pollock 2014]**.
- **Significado pronóstico del sufijo "c" (intratendinoso):** evidencia MODERADA e inconsistente de que la afectación del tendón intramuscular prolonga el RTP y sube el riesgo de re-lesión · (revisión sistemática JSAMS 2023). Donde difieren: un estudio en fútbol 2022 halló 36 vs 24 días con/sin tendón; otros estudios no hallaron diferencia 2b vs 2c ni efecto sobre re-lesión (Vermeulen; cohortes retrospectivas). → **tratar "c" con más cautela pero NO como timeline fijo.**
- **Palpación / longitud:** mapear longitud y localización del dolor a la palpación (distancia a tuberosidad isquiática = proximal, peor pronóstico); evaluar fuerza y longitud muscular, NO la flexibilidad como factor de riesgo (la CPG lo descarta) · (JOSPT CPG, Martin et al., 2022).
- **Askling H-test:** ver sección 3 (prueba balística de aprensión; criterio final de RTS).

#### Rehabilitación por fases
Síntesis de la vía Aspetar (6 estadios: 3 de fisioterapia + 3 específicos del deporte), la CPG JOSPT 2022 (excéntricos tempranos guiados por dolor + agilidad/estabilización de tronco) y el L-protocol de Askling (extender/diver/glider).

**Fase 1 — Protección / control (días ~0–5 · entrada: lesión aguda):**
- Metas: controlar dolor y edema, recuperar marcha normal, activación indolora.
- Restricciones/precauciones: respetar el dolor; evitar poner el tejido en rango largo bajo tensión dolorosa.
- SÍ: isométricos submáximos INDOLOROS en rango acortado/medio, control lumbopélvico y de tronco, movilidad indolora, caminar; hielo/compresión fase aguda.
- NO: estiramiento agresivo, carrera, contracción máxima dolorosa, trabajo excéntrico en rango largo doloroso.
- Criterios para AVANZAR: marcha indolora, isométricos indoloros, palpación en descenso.

**Fase 2 — Carga progresiva / fuerza (semana ~1–3 · entrada: criterios Fase 1):**
- Metas: progresar concéntrico→excéntrico, introducir rango largo controlado, reintroducir trote.
- Restricciones: dosis que NO deje dolor residual >2/10 al día siguiente; progresar por tolerancia al dolor (CPG JOSPT 2022).
- SÍ: **excéntricos TEMPRANOS guiados por dolor** (recomendación clave JOSPT 2022, Martin et al.); **L-protocol de Askling** — Extender (2×/día, 3×12), Diver (día por medio, 3×6); **agilidad progresiva + estabilización de tronco** (reduce re-lesión, JOSPT 2022); progresión de carrera lineal.
- NO: sprint / velocidad máxima; rango largo que provoque dolor franco.
- Criterios para AVANZAR: déficit de fuerza isométrica <~10–15% vs pierna sana **[umbral clínico común, evidencia limitada]**; trote indoloro; Extender/Diver indoloros.

**Fase 3 — Alta velocidad / específico del deporte (semana ~3+ · entrada: criterios Fase 2):**
- Metas: sprint progresivo a velocidad máxima, cambio de dirección (COD), gestos del deporte.
- Restricciones: no competir hasta superar H-test y pruebas de campo.
- SÍ: **Glider de Askling** (día por medio, 3×4 — el de mayor demanda de frenado excéntrico, va al final); sprint progresivo; COD; **3 sesiones específicas de 30–45 min** a esfuerzo pleno (Aspetar) repartidas en 3–4 días.
- NO: retorno a partido/competición sin criterios objetivos cumplidos.
- Criterios para AVANZAR a retorno: ver abajo.

(Dosis del L-protocol: las fuentes difieren en series/reps — algunos dan Diver 3×6, Glider 3×4; **tratar como punto de partida y verificar contra el protocolo original de Askling** 2013/2014.)

#### Criterios de RETORNO AL DEPORTE (objetivos)
- **Sin dolor, rango completo, fuerza completa, y gestos específicos del deporte completados a máxima velocidad sin dolor** (resumen para paciente de la CPG JOSPT 2022, Martin et al.).
- **Askling H-test sin inseguridad/aprensión** → criterio final asociado a bajo riesgo de re-lesión (pero prolonga la rehabilitación) · (Askling; revisiones de RTS).
- Ponderar con dinamómetro: **fuerza de isquios**, **dolor al momento de la lesión** y **días desde la lesión a RTS** (CPG JOSPT 2022).
- Completar las 3 sesiones específicas a esfuerzo pleno sin dolor durante ni después (Aspetar). Retorno escalonado a partido (p. ej. 1er partido al 50% o 30 min).
- Umbral de fuerza para manejo de carga (NO de alta): un déficit de fuerza isométrica **>14%** (reconfirmado el mismo día) sugiere modificar cargas · (guía Aspetar). **No hay un corte de fuerza validado como test único de alta** (Aspetar).

#### Timeline típico / tasa de re-lesión — para saber si van en tiempo
- **L-protocol (Askling, longitud) vs C-protocol (convencional):** en fútbol, **28 días vs 51 días** a RTS, 0 re-lesiones vs 1 a 12 meses (Askling 2013, RCT, n=75); en velocistas/saltadores, **49 vs 86 días**, 0 vs 2 re-lesiones (Askling 2014, RCT). → el enfoque de carga en rango largo acorta el RTS. Caveat: 2 RCT pequeños del mismo grupo, falta replicación independiente.
- **Por BAMIC en fútbol profesional:** cada grado adicional suma ~**3 días** de RTP (lím. sup. 4) · (cohorte fútbol profesional). Un estudio: grado 2 ≈ 14 días, "c"/intratendinoso ≈ 36–48 días. **El grado NO debe ser el único criterio de alta** (estudio en cricket; revisiones).
- **Re-lesión:** antecedente de lesión previa de isquios es factor de riesgo clave — **+33%** con 1 previa, **~+77%** con 2 previas (Aspetar). La re-lesión suele ser en las primeras semanas tras el retorno.

#### Banderas rojas
- Dolor proximal muy cercano a tuberosidad isquiática + equimosis extensa / "gap" palpable / debilidad marcada → sospechar **avulsión proximal / rotura de tendón libre** (puede ser quirúrgica; la CPG excluye tendones proximal/distal aislados) → derivar.
- Dolor que no cede, parestesias/ciática, dolor nocturno óseo → descartar referido lumbar, tendinopatía proximal o patología ósea.

#### Fuentes
- Martin et al., **Hamstring Strain Injury in Athletes: Clinical Practice Guidelines (ICF)**, JOSPT 2022;52(3):CPG1-44 — jospt.org/doi/10.2519/jospt.2022.0301 y resumen 0501.
- Askling et al., RCT fútbol **BJSM 2013** y velocistas/saltadores **BJSM 2014** (L vs C protocol).
- **The Aspetar Hamstring Injury Rehabilitation Pathway**, JOSPT Open 2026 — jospt.org/doi/10.2519/josptopen.2026.0213.
- Pollock et al., **British Athletics Muscle Injury Classification**, BJSM 2014; revisión intramuscular tendon JSAMS 2023; scoping review RTP fútbol (Tandfonline 2024).

---

### 2. Dolor INGUINAL del deporte / ADUCTORES (pubalgia del deportista) (conservador)

> **📋 Encuadre**
>
> **🎯 Indicaciones:** Dolor inguinal del deportista relacionado con aductores (y demás entidades de Doha: iliopsoas, inguinal, púbica); manejo conservador. Aguda de aductor por protocolo criteria-based de Aspetar/Serner; larga evolución (LSAGP) con el programa activo de Hölmich (± Copenhagen).
>
> **⛔ Contraindicaciones / cuándo derivar:** Hernia inguinal palpable, masa, o dolor que aumenta con Valsalva/tos → valoración quirúrgica. Dolor de cadera con bloqueo/chasquido o pérdida de rango → cadera-relacionado (FAI/labrum), imagen de cadera. Dolor óseo nocturno/en reposo, fiebre, pérdida de peso, o dolor púbico desproporcionado en adolescente → descartar fractura por estrés/avulsión apofisaria, infección, tumor.
>
> **⚠️ Precauciones:** Fase aguda: evitar estiramiento provocador del aductor, aducción resistida máxima dolorosa, carrera y Copenhagen de palanca larga. Progresar por criterios "clínicamente pain-free" antes del entrenamiento específico (Serner 2020). En crónicos (LSAGP) el retorno es LENTO (mediana ~18.5 semanas) aun con ejercicio — esperable, no necesariamente falla del tratamiento.

#### Diagnóstico — pruebas / clasificación
- **Acuerdo de Doha (taxonomía clínica):** 3 grandes categorías → (A) **4 entidades definidas**: relacionada con **aductores**, con **iliopsoas**, **inguinal**, y **púbica**; (B) dolor **relacionado con la cadera**; (C) **otras causas**. Reemplaza términos viejos ("tendinopatía del aductor", "osteítis del pubis", "pubalgia") por el formato "-relacionado con" · (Weir/Brukner/Hölmich et al., Doha agreement, BJSM 2015).
- **Aductor-relacionado:** dolor/tenderness en aductores + **dolor en aducción resistida** · (Doha 2015).
- **Iliopsoas-relacionado:** tenderness de iliopsoas + dolor en flexión de cadera resistida y/o en estiramiento del flexor · (Doha 2015).
- **Inguinal-relacionado:** dolor y tenderness en el canal inguinal, SIN hernia inguinal palpable (debe descartarse) · (Doha 2015). (Es lo más cercano a la "hernia del deportista / sports hernia"; si falla conservador puede requerir valoración quirúrgica.)
- **Púbica-relacionado:** tenderness local sobre la sínfisis del pubis y hueso adyacente; sin test de resistencia asignado · (Doha 2015).
- Limitación de Doha: define las entidades pero **no especifica cómo ejecutar los tests ni su reproducibilidad** (crítica posterior; estudios de confiabilidad inter-examinador en curso).
- **Squeeze test** y **test de 5 segundos:** ver sección 3.

#### Rehabilitación por fases
Para lesión **AGUDA de aductor** se usa el protocolo criteria-based de Aspetar/Serner (2 componentes: progresión de ejercicio de ingle + protocolo progresivo de carrera/deporte; 6 fases de manejo). Para dolor **de larga evolución** (LSAGP) el estándar es el programa activo de Hölmich (± Copenhagen).

**Fase 1 — Aguda / control (semana ~1 · entrada: lesión aguda):**
- Metas: controlar dolor, recuperar marcha normal, activación indolora.
- Restricciones: respetar dolor; evitar provocación en estiramiento.
- SÍ: **isométricos de aductor submáximos INDOLOROS**, movilidad, core, bici suave.
- NO: estiramiento provocador del aductor, aducción resistida máxima dolorosa, carrera, Copenhagen de palanca larga.
- Criterios para AVANZAR: palpación en descenso, isométricos indoloros, caminar sin dolor.

**Fase 2 — Carga progresiva (semana ~1–3 · entrada: criterios Fase 1):**
- Metas: fuerza aductora progresiva, reintroducir trote.
- SÍ (ejercicios del programa de Hölmich/Serner): balanceos de pierna, círculos de cadera de pie + aducción, rotación de tronco, "tension arc" con banda elástica, coordinación en una pierna, y **ejercicio de aducción Copenhagen palanca corta→media**. Trabajo de ingle en **días alternos, 3×/semana**. Trote lineal a baja intensidad.
- NO: sprint, COD brusco, Copenhagen palanca larga si es doloroso.
- Criterios para AVANZAR: correr indoloro a intensidad baja-media; progresión del Copenhagen tolerada.

**Fase 3 — Carrera / COD / específico (semana ~3+ · entrada: criterios Fase 2):**
- Metas: carrera de alta intensidad, cambio de dirección, gesto deportivo.
- SÍ: progresión de carrera — **movimientos de carrera indoloros al 30%** → **correr indoloro 15 min hasta 60%+** → sprint y COD progresivos (Aspetar permite progresar la carrera a diario según el atleta); Copenhagen palanca larga; aducción resistida sin dolor.
- NO: partido/competición sin cumplir criterios "clínicamente pain-free".
- Criterios para AVANZAR a retorno (abajo).

**Para LSAGP (larga evolución):** programa activo de **Hölmich** (fuerza estática y dinámica de aductores + abductores + abdominales; progresión por módulos) durante **~8–12 semanas**. El Copenhagen suele dosificarse **2–3 sesiones/semana, ~180–320 reps totales, progresando por síntomas durante ~8 semanas** (revisión sistemática 2026; mayor volumen → mejores resultados). El Hölmich **original EXCLUYE el estiramiento del aductor**; una versión modificada que lo añade reportó RTS posiblemente más rápido (estudio pequeño, Yousefzadeh 2018 — **[tratar como preliminar]**). Cronograma módulo-a-módulo original: **[verificar en Hölmich et al. 1999]**.

#### Criterios de RETORNO AL DEPORTE (objetivos)
- **Criterios "clínicamente pain-free"** antes de pasar a entrenamiento específico supervisado: **palpación del aductor indolora, estiramiento del aductor indoloro, aducción resistida indolora, y test de agilidad específico del deporte indoloro** · (Serner et al., 2020). Lista completa en Apéndice del paper — **[verificar valores exactos]**.
- Restaurar fuerza (varias fuentes citan recuperar simetría de fuerza vs lado sano) + completar al menos **1 sesión completa de entrenamiento con el equipo** · (revisión sistemática RTP 2024–2026).
- Continuum: return to participation → return to play → return to performance.

#### Timeline típico / tasa de re-lesión — para saber si van en tiempo
- **Aductor AGUDO (criteria-based, Serner 2020, cohorte prospectiva):** grados RMN 0–2 → clínicamente sin dolor a **~2 semanas**, retorno a entrenamiento completo a **~3 semanas**; grado 3 (rotura/avulsión) → **~3 meses**. **Re-lesión a 1 año: 8%.**
- **LSAGP (crónico):** retorno LENTO aun con ejercicio — mediana **~18.5 semanas** tras el programa de Hölmich; en un RCT posterior solo **~55% retornó a deporte pleno a ~17 semanas**. → si llevan semanas y no avanzan, es esperable en crónicos, no necesariamente falla del tratamiento.
- Difieren: una fuente de bajo nivel dice "correr a las 6 semanas, retorno ~4 meses" (anecdótico, no fiar).

#### Banderas rojas
- Hernia inguinal palpable, masa, o dolor que aumenta con Valsalva/tos → valoración quirúrgica (descartar hernia verdadera; inguinal-relacionado puede ser "sports hernia").
- Dolor de cadera con bloqueo/chasquido doloroso, pérdida de rango → **cadera-relacionado** (FAI/labrum) → imagen de cadera.
- Dolor óseo nocturno/en reposo, fiebre, pérdida de peso, dolor púbico desproporcionado en adolescente → descartar fractura por estrés/avulsión apofisaria, infección, tumor.

#### Fuentes
- Weir, Brukner, Thorborg, Hölmich et al., **Doha agreement meeting on terminology and definitions in groin pain in athletes**, BJSM 2015 (PubMed 26031643).
- Serner, Weir, Tol, Thorborg, Hölmich et al., **Return to Sport After Criteria-Based Rehabilitation of Acute Adductor Injuries**, OJSM 2020;8(1) (doi 10.1177/2325967119897247); y progresión de fuerza/flexibilidad/palpación JOSPT 2021.
- Hölmich et al., programa activo (Lancet 1999); versión modificada Yousefzadeh et al. 2018 (PMC5867683).
- Revisión sistemática Copenhagen adduction, Apunts 2026; **Aspetar — Acute Adductor Injuries Treatment Protocol** (guía clínica).

---

### 3. Pruebas y evaluación (isquiotibiales y aductores)

**Askling H-test (isquiotibiales — RTS):**
- Qué es: elevación activa de pierna recta en supino (SLR activo) realizada a **máxima velocidad** y en **rango completo**, buscando **inseguridad/aprensión** en el isquio.
- Cómo se usa: criterio FINAL de retorno — se aplica cuando los ejercicios ya son indoloros y hay rango completo; se considera superado cuando NO produce inseguridad (se mide la aprensión, típicamente por EVA). Asociado a **bajo riesgo de re-lesión pero prolonga la rehabilitación** · (Askling; revisiones de RTS). Encarna el principio de Askling de cargar y progresar aun con molestia controlada ("challenging the pain-free rule") en lugar de exigir ausencia total de dolor en todo el proceso.

**Palpación / longitud de isquios:**
- Localizar el punto más doloroso y medir su **distancia a la tuberosidad isquiática** (más proximal / más cercano al isquion = peor pronóstico, mayor tiempo de RTP); documentar longitud del área dolorosa. La **flexibilidad** NO es factor de riesgo según la CPG · (JOSPT CPG 2022). Evaluar fuerza (dinamómetro) y longitud, más medidas específicas del deporte.

**Squeeze test de aductores (ángulos):**
- Posiciones: **0°** (piernas extendidas), **45°** (caderas flexionadas 45°, rodillas flexionadas) y **90°** (caderas y rodillas a 90°). Se aprieta contra el puño/dinamómetro/esfigmomanómetro del examinador.
- **45° es la posición óptima**: genera los **mayores valores de presión** y la **menor variabilidad** (menor SEM/MDC) · (estudio de laboratorio, Delahunt et al., 2011). Confiabilidad intra-examinador alta en los tres ángulos (ICC **0.89 a 0.92**: 0°=0.89, 45°=0.92, 90°=0.90) · (Malliaras/Delahunt, Gaelic games, 2009/2011).
- Interpretación clínica: **positivo = reproduce el dolor familiar de ingle/aductor** durante el apriete (test de provocación). Testar en varios ángulos ayuda a diferenciar: aductor longus más provocativo a **0–45°**, dolor púbico más provocativo a **mayor flexión** · (guía clínica; evidencia limitada).
- Fuerza: aductor con **fuerza isométrica máxima < ~465 N** se asoció a **+72% de probabilidad** de lesión de ingle · (estudio prospectivo; es fuerza isométrica máxima, NO directamente lectura de squeeze → no trasladar el número literal). Un corte citado de "<200 mmHg" con esfigmomanómetro para dolor de ingle de larga evolución NO lo pude verificar — **[tratar con cautela]**.

**Test de 5 segundos (Copenhagen 5-second squeeze / palanca larga):**
- Es un squeeze de palanca larga con componente objetivo de fuerza (sostener ~5 s, medir). Considerado por expertos como **probablemente el abordaje más valioso** para dolor de ingle relacionado con aductor · (comentario clínico IJSPT). ES OPINIÓN: **no encontré datos de confiabilidad/validación específicos del protocolo de 5 s** → marcar como no validado formalmente.

**Prueba de fuerza/dolor para retorno (ambas regiones):**
- Isquios: dinamometría (déficit de fuerza vs lado sano; umbral de manejo de carga >14% Aspetar; umbral de alta clínico común <10%, poco validado) + H-test sin inseguridad.
- Aductores: aducción resistida INDOLORA + squeeze indoloro + recuperar simetría de fuerza + test de agilidad específico indoloro (Serner 2020).

---

### 4. Otras lesiones deportivas (nota breve para añadir después)

**Pantorrilla — gastrocnemio / "tennis leg":** desgarro de la unión miotendinosa del **gastrocnemio medial** (clásico en el deportista de mediana edad, dolor agudo tipo "pedrada" o latigazo en el gemelo). Grado 1 ≈ **1–3 semanas** (media reportada ~17 días), grado 2 ≈ **3–8 semanas** (media ~25 días), grado 3 ≈ **6 semanas–6 meses** (ocasional cirugía). Manejo: fase aguda protección/compresión, luego carga progresiva del tríceps sural con progresión de elevaciones de talón (bilateral→unilateral→pliometría) y retorno a carrera por función. **Criterio de alta por función, no por calendario** (p. ej. elevaciones de talón a una pierna simétricas con el lado sano). Recurrencia frecuente dentro de los **6 meses**. Ojo: el **sóleo** (lesión más insidiosa, dolor con rodilla flexionada) y descartar **TVP** siempre (dolor de pantorrilla + edema). Fuentes: fact sheets SMA; estudios poblacionales de RTP (datos de blogs clínicos → aproximados).

**Cuádriceps / recto femoral:** típico en gesto de pateo/sprint. Desgarro muscular periférico (grado 1) con programa criteria-based ≈ **~6 semanas**. Clave pronóstica: la **afectación del TENDÓN CENTRAL** ("bull's-eye"/diana en RMN) alarga mucho la recuperación (**~27 vs ~9 días** para lesiones periféricas en una serie) y las roturas completas del tendón central pueden requerir **cirugía** con RTS a **2.5–4 meses**; avulsiones proximales a menudo manejo conservador. Progresión de excéntrico + control de cadera/tronco + sprint/pateo graduado. Fuentes: revisión sistemática proximal rectus femoris (PMC10108758); case reports criteria-based (PMC11338860).

**Esguince de LCM/ligamento colateral medial de rodilla:** el LCM cicatriza muy bien en manejo conservador, incluso grado III aislado. Grado I ≈ **1–2 sem** (media ~10.6 días en fútbol americano universitario), grado II ≈ **2–6 sem** (media ~19.5 días; otras fuentes 5–6 sem), grado III aislado ≈ **6–9 sem** (media ~9.2 sem para roturas completas aisladas). Manejo: **rodillera articulada (hinged brace)**, rango de movimiento y carga precoces, fortalecimiento progresivo, retorno por pruebas funcionales (no solo calendario). Derivar/sospechar lesión combinada si hay inestabilidad rotatoria, derrame grande o bloqueo (descartar LCA/menisco). Fuentes: Sports Injury Bulletin; estudios de cohorte en deportistas (números de estudios primarios más fiables que los blogs).

**Síndrome de estrés tibial medial (periostitis / "shin splints"):** dolor difuso en el borde posteromedial de la tibia relacionado con carga. **Primera línea = manejo de carga** (reducir volumen/intensidad/frecuencia de carrera, educación) + **programa de carga gradual** y **fortalecimiento de tríceps sural/pie** (excéntrico, progresando a unilateral y pliometría). Corregir factores de riesgo (caída navicular/pronación, IMC alto, sexo femenino, historia previa, rango de rotación de cadera). **Reentrenamiento de la marcha** (p. ej. subir cadencia ~5–10%, reducir cargas tibiales): **eficaz en PREVENCIÓN** (reducción ~75% de riesgo en reclutas militares a 26 sem) pero con **evidencia de tratamiento aún limitada** (RCT RUNMETRES pendiente). **Ondas de choque (ESWT)** como coadyuvante: evidencia **débil e inconsistente** — "la más prometedora" entre modalidades pasivas, pero un piloto sham-controlado fue negativo; úsala solo como adjunto, no como base. **Bandera roja:** dolor FOCAL puntual (no difuso), dolor nocturno o que empeora → descartar **fractura por estrés tibial** (imagen). Fuentes: StatPearls; revisiones sistemáticas de ESWT (Winters 2013; 2022); protocolo RUNMETRES (PMC11296717).

---

#### Nota de incertidumbre / dónde difieren las fuentes (resumen)
- **BAMIC "b" vs "c":** evidencia mixta sobre si el tendón intramuscular prolonga el RTP (sí en algunos estudios de fútbol/soccer, no en otros). No usar el grado como timeline fijo; mandan los criterios clínicos/funcionales seriados.
- **Dosis del L-protocol de Askling** y **cronograma módulo-a-módulo del Hölmich original:** las cifras exactas varían entre fuentes secundarias → verificar contra los papers originales antes de fijarlas.
- **Umbrales de fuerza de alta** (LSI <10%, squeeze en mmHg): de uso clínico común pero **poco validados** como test único de retorno.
- **Test de 5 segundos / Copenhagen squeeze:** recomendado por opinión experta, sin validación formal publicada que haya encontrado.
- **ESWT en MTSS y versión modificada del Hölmich:** estudios pequeños, baja calidad metodológica → preliminar.
- Limitación de sesión: WebFetch bloqueado; todo proviene de búsqueda web extendida (síntesis de la literatura), no de lectura íntegra de cada PDF primario.

#### Fuentes principales (enlaces)
- Hamstring CPG: [JOSPT 2022.0301](https://www.jospt.org/doi/10.2519/jospt.2022.0301) · [resumen 0501](https://www.jospt.org/doi/10.2519/jospt.2022.0501)
- Aspetar hamstring pathway 2026: [JOSPT Open](https://www.jospt.org/doi/10.2519/josptopen.2026.0213)
- Askling L-protocol RCTs: [BJSM 2014 (velocistas, PDF)](https://aphc.be/Articles/Br%20J%20Sports%20Med-2014-Askling-532-9.pdf) · [rehab y RTS (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6189266/)
- BAMIC: [Radsource grading](https://radsource.us/grading-hamstring-injuries-using-the-british-athletics-muscle-injury-classification-bamic/) · [BAMIC como predictor RTP (ScienceDirect 2022)](https://www.sciencedirect.com/science/article/abs/pii/S1466853X22001225) · [tendón intramuscular RTP (JSAMS 2023)](https://www.jsams.org/article/S1440-2440(23)00423-1/fulltext)
- Doha agreement 2015: [PubMed 26031643](https://pubmed.ncbi.nlm.nih.gov/26031643/) · [PDF](https://pcrmm.org.uk/wp-content/uploads/2021/01/600c68cf66087.pdf)
- Serner criteria-based adductor 2020: [SAGE OJSM](https://journals.sagepub.com/doi/10.1177/2325967119897247) · [repositorio PDF](https://repub.eur.nl/pub/124413/Repub_124413_O-A.pdf) · [progresión fuerza/palpación JOSPT 2021](https://www.jospt.org/doi/10.2519/jospt.2021.9951)
- Hölmich modificado: [PMC5867683](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5867683/) · Copenhagen revisión: [Apunts 2026](https://www.apunts.org/en-the-influence-copenhagen-adduction-exercise-articulo-S2666506926000027)
- Squeeze test 45°: [ScienceDirect (Delahunt 2011)](https://www.sciencedirect.com/science/article/abs/pii/S1356689X11000488) · tests clínicos ingle confiabilidad: [ScienceDirect 2023](https://www.sciencedirect.com/science/article/pii/S1466853X23001554)
- Pantorrilla: [SMA gastrocnemius fact sheet](https://sma.org.au/resources/injury-fact-sheets/gastrocnemius-calf-strain/) · Recto femoral: [revisión sistemática proximal (PMC10108758)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10108758/) · [case report criteria-based (PMC11338860)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11338860/)
- MCL: [Sports Injury Bulletin](https://www.sportsinjurybulletin.com/anatomy/medial-collateral-ligament-strain-back-to-activity) · MTSS: [StatPearls](https://www.ncbi.nlm.nih.gov/sites/books/NBK538479/) · [RUNMETRES protocolo (PMC11296717)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11296717/) · [ESWT revisión (PubMed 23979968)](https://pubmed.ncbi.nlm.nih.gov/23979968/)

---

Observación para la integración en la app: esto encaja con el modelo de `docs/biblioteca_protocolos.md` y `PROTO_LIB` (periodización por criterios, carga como motor, agentes físicos coadyuvantes, semáforo del dolor transversal). Estas 2 condiciones conservadoras (isquios P8, aductor/ingle P9) y las 4 notas breves son candidatas a nuevas entradas de la biblioteca MSK.

---
