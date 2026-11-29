# SOAP funcional — Etapa 1 · Resultados (para revisión Carlos + ChatGPT)

**Rama:** `claude/soap-funcional-auditoria` (no fusionada, sin desplegar, sin bump de versión).
**Estética:** se conserva la 29d en producción (no se tocó la capa visual).
**Invariantes:** CERO cambios a `saveDB`, permisos, sincronización, avisos, autoría, **estructura de datos ni reglas de validación**. Todo lo nuevo es UI/presentación que lee campos existentes y escribe a los MISMOS campos de texto del SOAP. Por eso no requiere decisión de datos/reglas (si Etapa 2 llega a necesitarla, se presenta el cambio antes).
**Dónde se probó:** réplica aislada (`index.html` real + stub Firebase + 7 pacientes ficticios por especialidad). Validación: `vm.Script` 9/0 por commit + pruebas Playwright de llenado real.

## Qué cambió (4 bloques)

1. **Conexión con la valoración y la sesión anterior (solo lectura).**
   - Tarjeta "🧭 Resumen clínico (continuidad)" al abrir el SOAP: dx médico/funcional, episodio, objetivos del plan inicial, restricciones del plan, **última sesión pertinente** (fecha + terapeuta + lo que trató + lo que midió + plan que dejó) y **valoración inicial**. Todo marcado como histórico (con su fecha/origen), nunca como "hoy"; "no disponible" si falta; no inventa.
   - Objetivos del plan junto al campo **Progreso**.
   - **ROM y fuerza inicial + última (con fecha)** junto a sus campos de captura. Se ve para comparar, sin pre-llenar el campo de hoy.

2. **Captura de fuerza 0–10 sin suposiciones.**
   - Empieza en **0** (antes 1). 0 = sin contracción (grado real) ≠ "no evaluado" (= dejar vacío).
   - Quitado el auto-"(sano)" al elegir 10. 10 = referencia (lado control o lo esperado); **no se asume que el otro lado esté sano**. Se conserva "Bilateral".
   - Región y **lado se eligen una vez** y se conservan para varios grupos musculares. Grupos ampliados donde es pertinente (glúteo menor, TFL, VMO).
   - Sigue escribiendo texto al campo (editable, compatible con notas viejas).

3. **Reutilización segura + protección de restricciones.**
   - "Copiar sesión anterior" ahora **reutiliza SOLO el plan** (modalidades/parámetros, indicaciones, restricciones vigentes, plan para próximas sesiones), tras confirmar y mostrando la fecha. **Nunca copia como "de hoy"** EVA, ROM, fuerza, hallazgos, respuesta, análisis ni ejercicios realizados. Fusiona sin borrar lo ya escrito; avisa si marcaste "motivo nuevo" (otro episodio).
   - Las **restricciones no se borran con un clic rápido**: una restricción real se agrega; "Sin restricciones vigentes" solo reemplaza con confirmación.
   - El "⧉ anterior" por-campo se conserva (manual, confirmado, útil para la rapidez).

4. **Clics rápidos reversibles + análisis clínico guiado.**
   - Chips de agregar = **toggle reversible** (tocar quita el token); nunca borran el texto manual; resaltan lo activo.
   - Trayectoria (Progreso) y Respuesta inmediata = **selección única reversible**; conservan el texto libre del fisio.
   - **Análisis guiado** (opcional, colapsado, sin fricción): micro-guía (qué mejoró / qué sigue limitado / cómo respondió / decisión + porqué) que **redacta usando SOLO lo escrito + el EVA ya capturado**. Separa la respuesta de hoy de la trayectoria, refleja el EVA tal cual (**no asume "favorable" por bajar el dolor**) y exige el porqué de la decisión.

## Medición (8 notas de seguimiento consecutivas, réplica)

| Escenario | Taps | Teclas | Tiempo modelado | Guardado |
|---|---|---|---|---|
| Rutina — clics inteligentes | 11 | 63 | ~30 s | ✓ |
| Rutina — todo tecleado (baseline) | 10 | 259 | ~79 s | ✓ |
| Compleja — fuerza 2 grupos + ROM + guía | 27 | 115 | ~53 s | ✓ |
| **8 notas seguidas (rutina)** | 88 | 504 | **~30 s/nota** | **8/8** |

- **Reducción de pulsaciones en rutina: −76 %** (63 vs 259 teclas) → "documentar mejor escribiendo menos".
- Meta de seguimiento 60–90 s: se cumple con holgura (≈30 s modelado; aun con 20 s de lectura/pensar por nota, ≈42 s).
- Borrador parcial **guardado y recuperado** correctamente.
- No se sacrifica calidad/seguridad/veracidad: el análisis sigue exigiendo razonamiento (no acepta una decisión suelta), las mediciones de hoy se capturan hoy (no se heredan), las restricciones y la caja de seguridad se conservan.

*Modelo de tiempo: tap 0.6 s + tecla 0.25 s + 8 s de lectura/pensamiento por nota. Los taps/teclas son el dato objetivo; el tiempo es una estimación.*

## Cómo probarlo
Abrir la réplica aislada (no toca producción ni expedientes reales) y llenar notas de los pacientes ficticios `sim_orto/postqx/deporte/neuro/geri/pedia/derma`. O revisar el diff de la rama (commits E1·1–E1·4).

## Pendiente (Etapa 2, no empezada)
Integración biomecánica (goniómetro → O·ROM con importación confirmada), unificación de dictado + IA en un "Asistente de nota", lentes por especialidad, dosimetría opcional, comparativas funcionales, limpieza de código legado al final (solo si se prueba innecesario). **No fusionar ni desplegar hasta el visto bueno de Carlos + ChatGPT.**
