# SOAP funcional — Etapa 2 · Resultados (P1–P6) + refinamientos Fase C (R1–R7)

**Rama:** `claude/soap-funcional-auditoria` (NO fusionada, SIN desplegar, SIN bump de versión).
**Estética:** se conserva la 29d de producción (capa visual intacta).
**Invariantes (todos respetados):** CERO cambios a `saveDB`, permisos, sincronización, avisos, autoría, al esquema persistente de la nota ni a las reglas de validación obligatorias. Todo es UI/presentación que lee campos existentes y escribe a los MISMOS campos del SOAP.
**Dónde se probó:** réplica aislada (`index.html` real + stub de Firebase + 15 pacientes ficticios). `vm.Script` 9/0 en cada paso.

## Refinamientos Fase C (R1–R7) — correcciones puntuales de ChatGPT

- **R1** `_fzPrevRefMap` ahora indexa la referencia de fuerza por **músculo + lado**; la tabla muestra la referencia **compatible** con el lado elegido (no mezcla der/izq).
- **R2** al compilar la fuerza se hace **upsert** por músculo+lado en `f-ofuerza`: corregir el mismo músculo/lado **reemplaza** (no duplica ni contradice) y conserva lo manual de otros lados/zonas.
- **R3** el re-render conserva la selección pendiente; al **guardar**, si hay fuerza seleccionada sin agregar, se pregunta antes (no se pierde en silencio).
- **R4** resumen, objetivos, basal y restricción del plan se leen del **episodio seleccionado** (`_soapDatosEpisodio`), no siempre del actual; consultar un motivo anterior muestra SUS datos con un aviso.
- **R5** al **editar** (nota activa o histórica/migrada) la referencia se ancla a la **fecha/episodio de la nota editada**; el pool del resolver incluye la caché FST (migrados).
- **R6** tocar "Sin restricciones" avisa si el plan tiene una **restricción médica vigente** (no deja un texto contradictorio; no toca el plan).
- **R7** si el Análisis quedó **solo con atajos**, un aviso suave pide completar el porqué (no bloqueante, no es campo nuevo).

## Etapa 2 (P1–P6)

- **P1 · Asistente de nota.** Un panel ÚNICO por campo alimentado por: (a) extractor **local offline** (`_asistExtraerLocal`, extractivo, **nunca inventa**) o (b) el resultado de IA (`_asistExtraerIA`, reusa `generarSoapIA`). El fisio dicta/escribe de corrido y revisa/aplica **campo por campo** (**Usar** reemplaza · **Agregar** conserva lo manual · **Descartar**), con EVA y modalidades aparte. Muestra **exactamente** lo que se escribirá y **NADA se aplica solo**. Botones «🧩 Organizar por campo» (offline) y «🧠 Acomodar con IA».
- **P2 · Goniómetro → O·ROM.** Importa mediciones ya confirmadas de `p.biomecanica` (goniometría / ROM de cámara) al ROM de la nota, mostrando **fecha, articulación, movimiento, lado y método**; **agrega** sin borrar ni **duplicar**; **no** toca `valoracion.rom` (valoración inicial) ni los algoritmos del medidor.
- **P3 · Hallazgos.** 10 grupos de atajos **reversibles** (marcha, apoyo/carga, inflamación, palpación, estabilidad, sensibilidad, cicatriz, control motor, aditamentos, pruebas especiales) que **agregan** a `f-ohallazgos`. **Nada se auto-selecciona.**
- **P4 · Especialidades.** Lente de enfoque (ortopedia · postquirúrgica · deportiva · neurológica · geriátrica · pediátrica · dermatofuncional) que adapta los atajos de captura. Es **un solo SOAP** y **session-local** (no se persiste → sin cambio de esquema). En neuro/geri/pedia muestra una nota para usar **escala observacional** (PAINAD/FLACC) si el paciente no puede dar EVA, **sin relajar** la validación.
- **P5 · Tratamientos.** Aparatología con **atajos de parámetros** (zona/tiempo/modo/dosis por equipo) que insertan solo la **etiqueta**, nunca un valor → **no auto-recomienda dosificación**. Se refuerza la distinción **clínica (hoy) vs rutina de casa** (la dosis de casa vive en la pestaña Ejercicios).
- **P6 · Evolución.** Panel «📈 Evolución (mediciones verificadas)»: compara SOLO **EVA numérico** (por episodio) y **goniometría/biomecánica** por articulación (series ≥2 puntos, con Δ). **No convierte** el texto libre de notas viejas en números.

## Validación (réplica aislada)

| Bloque | Resultado |
|---|---|
| Refinamientos R1–R7 | **16/16** |
| P1 Asistente | **13/13** (incluye el dictado de ejemplo: EVA 4→2, ROM flexión 120°, cuádriceps 8/10 der, tecar; no inventa hallazgos) |
| P2 Goniómetro→ROM | **9/9** |
| P3 Hallazgos | **6/6** |
| P4 Especialidades | **12/12** |
| P5 Tratamientos | **9/9** |
| P6 Evolución | **8/8** |
| Flujo integrado (1 nota con P1+P2+P3+P4+fuerza+P6 → GUARDA) | **10/10** |
| Regresión Fase C (C8 parte 1 + 2) | **44/44** |
| **Total** | **127 verificaciones · 0 fallos · 0 errores JS** |

**8 notas consecutivas (criterio de entrega):** 8/8 guardadas, texto final correcto, ≈ **9 taps / 46 teclas por nota** (vs 259 teclas/nota tecleando todo), dentro de 60–90 s con holgura. Borradores, episodios, migrados, restricciones, bilateral y cambio de paciente: sin regresión.

## Cambios que requieren AUTORIZACIÓN (no aplicados — por diseño)

Presentados para que Carlos + ChatGPT decidan; **no** se tocaron porque cambian validación/esquema:

1. **Eximir el EVA obligatorio** cuando el paciente no puede auto-reportar (neuro/geri/pedia). Hoy la app lo sigue exigiendo; P4 solo muestra la nota de escala observacional. Opción propuesta: aceptar "EVA no aplicable (escala observacional)" como cierre válido en esas lentes.
2. **Persistir la especialidad por paciente** (hoy la lente es session-local). Requiere un campo nuevo en el expediente + su regla en Firestore desplegada ANTES de escribirlo.
3. (Opcional) **Persistir la fuerza estructurada** (`valoracion.fuerzaEval`) para comparativas más ricas en P6; hoy P6 usa EVA + biomecánica verificada. Requiere whitelistear el campo en reglas + Sheet.

## Cómo probarlo

`SOAP_replica_Etapa2.zip` → abrir `index.html` en el celular (datos ficticios, sin nube). Ver `_LEEME.txt` dentro del zip.

## Límite honesto

La ruta IA de P1 (`generarSoapIA`) y el guardado end-to-end de **migrados** usan red/Firestore reales → se validan en producción; en la réplica se prueba el extractor local, el panel por campo, y todo el resto de punta a punta. **No fusionar ni desplegar hasta visto bueno de Carlos + ChatGPT.**
