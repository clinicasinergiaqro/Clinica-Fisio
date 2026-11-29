# SOAP funcional — Fase C · Correcciones de ChatGPT (cierre Etapa 1)

**Rama:** `claude/soap-funcional-auditoria` (NO fusionada, SIN desplegar, SIN bump de versión).
**Estética:** se conserva la 29d de producción (capa visual intacta).
**Invariantes:** CERO cambios a `saveDB`, permisos, sincronización, avisos, autoría ni al esquema persistente de la nota. Todo es UI/presentación que lee campos existentes y escribe a los MISMOS campos de texto del SOAP. El único campo que viaja en la nota desde Etapa 1 (`modalidad`, lente) ya existía; aquí no se agregó ninguno.
**Dónde se probó:** réplica aislada (`index.html` real + stub de Firebase + 15 pacientes ficticios, con casos límite dedicados). `vm.Script` 9/0 + **44 verificaciones Playwright (44/44), 0 errores JS**.

## Los 8 puntos — qué se corrigió

**1. Referencias históricas (resolver unificado).** Nuevo `_soapNotaAnterior(p, ctx)` que reemplaza a `_soapUltimaNotaPertinente` y a `_notaAnteriorParaTraer`. Resuelve por: mismo paciente, **misma lente** (trauma/derma) **sin fallback silencioso** a la otra (legacy sin modalidad se excluye, no cruza lesión), **mismo episodio** (`motivoIndex`), y **fecha estrictamente anterior** a la de consulta (empate de fecha → menor `num`), excluyendo la nota que se edita. Las referencias del resumen/ROM/fuerza se **recalculan al cambiar de episodio o de fecha** (`_soapRefrescarRefs` enganchado a `seleccionarMotivoSesion`, al switch "motivo nuevo" y al `onchange` de la fecha). Se dejó de etiquetar `valoracion.rom/fuerza` como "inicial": ahora dice **"Valoración del expediente (última disponible)"** y la referencia de la nota previa dice **"Sesión anterior (fecha) — no es la medición de hoy"**. En "motivo nuevo" no se ofrece nota anterior (primera del episodio).

**2. Reutilización del tratamiento = sugerencias seleccionables.** `copiarSesionAnterior` ya no vuelca modalidades a `tempMods`. Abre un panel donde las **modalidades aparecen desmarcadas** y el fisio marca **expresamente** las aplicadas hoy; solo esas entran. Indicaciones de casa, restricciones y plan próximo son plan-level y se arrastran como borrador editable (separados de la intervención). Nunca borra lo ya escrito. El resolver ya acota a la misma lente/episodio anterior a la fecha; tolera `modalidades` como array (notas nuevas) o string (notas legacy/migradas).

**3. "⧉ anterior" por campo.** En campos de **medición** (ROM, fuerza, hallazgos) ya no se vuelca como dato de hoy: pide **confirmar que hoy se midió lo mismo** mostrando la fecha de origen; solo entonces se registra, y **nunca borra** el texto manual (se agrega con separador). En contexto/plan se arrastra como borrador con la fecha.

**4. Restricciones médicas heredadas.** Arriba del campo de restricciones de la sesión se muestra, **solo lectura**, la restricción médica del plan (`planTto.contraindicaciones`) con la nota de que **sigue vigente aunque no se escriba aquí y se cambia en el expediente, no en la nota**. El chip "Sin restricciones vigentes" sigue pidiendo confirmación y **no toca** la restricción del plan.

**5. Respuesta al tratamiento objetiva.** `_respuestaDesdeEva` ya no dice "Favorable": describe el cambio medido — "EVA 6→3, disminución del dolor referido tras la sesión" / "sin cambio" / "aumento". El juicio clínico global queda para el Análisis del fisio. (Mismo arreglo en el texto automático de "descarga".)

**6. Fuerza 0–10 en tabla compacta.** Se elige **región + lado una sola vez**; aparece la tabla de músculos pertinentes, cada uno con su valor (0–10 / **No evaluado** / **—** sin registro, los tres distintos) y, si existe, su **referencia de la sesión anterior** ("ant: N"). Un botón compila todos a texto editable en `f-ofuerza`. Sin "(sano)" automático (10 = referencia). Gastrocnemio, sóleo y tibial posterior **separados**. Conserva la captura manual.

**7. Análisis más rápido sin cajas nuevas.** Se eliminaron los 5 inputs auxiliares; ahora son **clics reversibles** (Mejoría / Sigue limitado / Decisión) que escriben directo en el **mismo campo de Análisis** —que ya se guarda en el borrador— y el fisio completa el porqué. La respuesta inmediata no se duplica (vive en A·Respuesta).

**8. Validación (ver abajo).**

## Validación — 8 notas consecutivas + casos límite (réplica)

| Métrica (8 notas de seguimiento seguidas) | Resultado |
|---|---|
| Notas guardadas | **8/8**, texto final correcto 8/8 (dolor, EVA 5→3, modalidad, análisis, progreso) |
| Taps | 72 total (~9 por nota) |
| Teclas | 366 total (~46 por nota) vs baseline 259/nota — **se escribe mucho menos** |
| Tiempo modelado (tap 0.6 s + tecla 0.25 s + 8 s lectura) | ≈ 25 s/nota → dentro de 60–90 s con holgura |

Casos límite verificados (todos ✓):
- **Episodio distinto:** paciente con episodio 0 cerrado + episodio 1 activo → la referencia es del episodio 1 (12/11), nunca la del episodio 0 (10/07).
- **Nota POSTERIOR a la fecha editada:** editando la del 09/11 (3 notas: 02, 09, 16) → referencia = 02/11; **nunca** la del 16/11.
- **Modalidad sin fallback:** lente trauma con solo nota derma → sin referencia; legacy sin modalidad en paciente dual → excluida.
- **Restricción médica:** visible read-only; el clic rápido no la borra del plan.
- **Fuerza bilateral + 0 vs No evaluado vs sin registro:** se distinguen y compilan bien; "—" no entra.
- **Borrador:** texto parcial y el análisis por chips se recuperan al reabrir.
- **Cambio de paciente:** el form de B no arrastra texto de A; el resumen es el de B.
- **Activo = migrado:** el resolver, resumen y basal funcionan idénticos sobre un objeto `mig_pac_` (paridad a nivel de código).

**Límite honesto:** la apertura/guardado end-to-end de un paciente **migrado** no se puede ejercer en la réplica porque Firestore está simulado; la ruta FS de migrados se valida en producción (como el resto de notas live). Todo lo demás se probó de punta a punta en la réplica.

## Cómo probarlo
`SOAP_replica_FaseC.zip` → abrir `index.html` en el celular (datos ficticios, sin nube). Pacientes útiles: "Episodios Demo", "Futuro Demo", "Restriccion Demo", "Juan Pérez Demo".

## Pendiente (Etapa 2, tras aprobación)
Integración de goniómetro → O·ROM con importación confirmada, unificación dictado + IA en un "Asistente de nota", adaptación por especialidades, dosimetría opcional. **No fusionar ni desplegar hasta visto bueno de Carlos + ChatGPT.**
