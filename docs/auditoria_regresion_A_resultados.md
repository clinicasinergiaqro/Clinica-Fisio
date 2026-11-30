# Auditoría de regresión (Parte A) — resultados

**Fecha:** 2026-11-30 · **Rama:** `claude/auditoria-regresion-ejercicios` (sin desplegar) · **Sin tocar producción ni expedientes reales.**

## Alcance y método
- **Línea base (ANTES):** `5fd4787` (v1-2026-11-27a), el último commit antes del reskin estético V2 **y** del cierre funcional del SOAP.
- **Actual (DESPUÉS):** `0149ab7` (v1-2026-11-30a), ya en producción.
- **Superficie de cambio medida:** `index.html` +2036/−272, 4 archivos nuevos del reskin V2 (`sinergia_v2.*`, `sinergia_fidelidad.*`), y cambios menores en `sw.js`, `medidor-biomecanico.js`, `config/firestore.rules`.
- **Mapa guiado por diff:** el cambio se concentra en el **núcleo SOAP** (`guardarSOAP` 13 hunks, `renderSOAPForm` 12), sync/colas (`drenarColaSoap*`, `FST_buildSesionPayload`, `FST_guardarSesionFirestore`, `FST_fetchSesiones`), banner de pendientes, y 3 helpers que tocan ejercicios (`_agregarModalidad`, `_refRutinaEjHTML`, `_ejSesSeleccionado`).
- **No fue solo sintaxis:** se usó la app en un **entorno aislado** (réplica del `index.html` REAL con Firebase/red falsos + datos ficticios), conduciéndola con Playwright como **supervisor (admin)** y **fisioterapeuta**, midiendo errores JS reales (filtrando el ruido benigno del stub: `firebasejs`/`ERR_FAILED`/`app.firestore is not a function`).

## Cobertura (áreas de la lista de Carlos)
| Área | Resultado | Errores JS |
|---|---|---|
| Agenda y asignaciones | Renderiza (15 tarjetas) | 0 |
| Directorio y filtros | Filtro "Juan" → 1 resultado | 0 |
| Pacientes activos | Expediente abre y setea `currentPatient` | 0 |
| Pacientes migrados | Ver nota † | — |
| Expediente (7 pestañas: historia/valoración/biomecánica/ejercicios/protocolo/estudios) | Todas renderizan | 0 |
| Valoraciones | Renderiza | 0 |
| Motivos de consulta | "Motivo nuevo" activa episodio + campos | 0 |
| SOAP nuevo (activo) | Guarda nota con S/O/A/P + EVA + 5 campos nuevos | 0 |
| SOAP edición histórica/activa | Actualiza SIN duplicar ("✅ Nota SOAP actualizada") | 0 |
| Dictado e IA | Panel de propuestas se llena; **NO auto-escribe** campos | 0 |
| Borradores | Guarda y **restaura** tras navegar fuera y volver | 0 |
| Fuerza estructurada | `fuerzaEval` persiste con el picker (Sinergia 0–10) | 0 |
| Evaluación del dolor | EVA auto-reporte (número) y **observacional** (evaI/evaF null, evaObs capturado) | 0 |
| Biomecánica | Pestaña renderiza (goniómetro/medir) | 0 |
| Ejercicios y videos | Pantalla de ejercicios + dosificador múltiple abren | 0 |
| Dermatofuncional | Expediente derma + tarjeta dermato renderizan | 0 |
| Consentimientos | Historia menciona consentimiento; `tieneConsentimientoFirmado` ejecuta | 0 |
| Alertas y pendientes | `_computarBannerPendientes`/`_renderBannerPendientes` no lanzan | 0 |
| Permisos | Rol **fisio** → nav Supervisión oculto, botones de supervisor fuera de la agenda | 0 |
| Modo claro / oscuro | `toggleModoOscuro` on/off | 0 |

**Errores JS reales en todo el barrido: 0.**

† **Migrados en la réplica:** los `mig_pac_` NO viven en `patientsDB` (viven en el índice FST), y el stub de la réplica no tiene índice FST → no se pueden **abrir** en la réplica. La **persistencia SOAP de migrados ya quedó probada** en el cierre con **Firebase Emulator (23/23)** y la prueba de drenado del fantasma (**28/28**), activo = migrado. La vista pública del paciente (rutina domiciliaria) se audita en la fase de ejercicios (Parte E), donde el foco es que ningún video clínico privado se filtre al enlace.

## Clasificación de hallazgos
### Regresiones nuevas (introducidas por reskin V2 + cierre SOAP)
**Ninguna.** Todas las funciones anteriores siguen funcionando igual; las que cambiamos a propósito (SOAP mobile-first, 5 campos nuevos, fuerza estructurada, EVA por capacidad, modo oscuro) se comportan como se diseñó, sin romper lo adyacente.

### Defectos preexistentes
**Ninguno confirmado como bug de producción.** Durante el driving apareció un crash al editar una nota cuyo campo `modalidades` era **string** (`(notaAnterior.modalidades||[]).join` revienta). Se verificó:
- Esa línea es **idéntica en la línea base** (`5fd4787`), o sea no es una regresión nuestra.
- Los **normalizadores de lectura** de notas (`index.html` L431 y L998) coercionan `modalidades` a array (`Array.isArray(d.modalidades)?d.modalidades:[]`). Toda nota cargada por la vía real (Sheet JSON → `sg()`, FST → `fromFS`) queda con array → el `.join` **nunca revienta en producción**.
- El crash era un **artefacto de la réplica**: el seed de datos ficticios inyectaba notas con `modalidades` string, saltándose el normalizador. Se corrigió el seed (ahora usa arrays, como la vía real) y la edición pasó limpia.
- **Opción opcional de endurecimiento (bajo valor):** blindar el `.join` con `Array.isArray(...)` en L18014/L17865 como cinturón-y-tirantes. No es necesario (el normalizador ya protege) y es idéntico al baseline → **no se aplica** salvo que se pida.

### Oportunidades de mejora
Las de la lista de Carlos para la fase de ejercicios/dosificación (Partes B–F): confirmación expresa al reutilizar dosis, no auto-incorporar a rutina domiciliaria sin dosis, proteger contexto SOAP durante subida asíncrona, no perder cambios al cerrar el dosificador, botones claros de grabación/subida, dosificación rápida desde el SOAP, y la distinción privado/público de la biblioteca. Se abordan en las fases siguientes.

## Conclusión
El reskin estético V2 y el cierre funcional del SOAP **no introdujeron regresiones** detectables conduciendo la app como admin y fisioterapeuta en las 18+ áreas. **No hay regresiones que corregir en la Parte A.** Se procede a las Partes B–F (ejercicios, grabación/subida, dosificación, biblioteca/rutina) en la misma rama, sin desplegar, para revisión.

### Artefactos (efímeros, re-generables)
- Réplica: `scratchpad/audit/replica/` (de `redesign/harness/build_replica.py`).
- Drivers de auditoría: `scratchpad/audit/run/{boot,soap_introspect,soap_behav,area_smoke,area2}.mjs`.
- Ajuste durable del harness: `redesign/harness/demo_seed.js` (modalidades del seed ahora array, como la vía real).
