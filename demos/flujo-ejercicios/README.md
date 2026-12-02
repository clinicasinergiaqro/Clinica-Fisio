# Flujo de ejercicios — réplica de revisión

Prototipo autónomo del **flujo mejorado de ejercicios** de Sinergia (subir + dosificar durante la
consulta). Es para **revisar el diseño** antes de integrarlo a `index.html`. **No es producción** y
queda **excluido del Hosting** (`demos/**` está en el `ignore` de `firebase.json`).

Una sola pantalla: **ver el video → dosificar mientras sube → revisar la rutina → preparar el envío.**

La pantalla pone los **videos arriba** (en el orden elegido) y el constructor **"Aplicar una dosis a
varios"** debajo, que se abre a demanda o cuando seleccionas ejercicios. Tarjetas **compactas**:
miniatura reproducible + nombre editable + dosis principal; lo demás (🏥 hoy, destino, estado) en un
expander. **Grabar** abre la cámara; **Galería** / **Seleccionar varios** abren la galería (ya no el
mismo selector). Estado **por paciente**: cambiar de paciente no arrastra los ejercicios del anterior.

## Archivos
- `flujo_ejercicios.html` — la réplica (HTML/CSS/JS autónomo, sin dependencias, datos/videos ficticios).
- `pruebas/flujo.spec.cjs` — pruebas reproducibles del flujo (Playwright, **subida SIMULADA**).
- `pruebas/guard.test.cjs` — prueba de lógica pura de la guardia de contexto (riesgo #3), sin navegador.
- `pruebas/metricas.cjs` — métricas **antes/después** (10 videos, modo actual vs mejorado) + capturas
  1/4/10 + grabación del recorrido. Subida **simulada** (ver abajo).
- `METRICAS_antes_despues.md` — tabla de resultados que genera `metricas.cjs`.

## Cómo correr las pruebas
```
node demos/flujo-ejercicios/pruebas/guard.test.cjs      # 6/6, lógica de la guardia #3
node demos/flujo-ejercicios/pruebas/flujo.spec.cjs      # 46/46, flujo con subida simulada
node demos/flujo-ejercicios/pruebas/metricas.cjs <dir>  # tabla antes/después + capturas + video
```
`flujo.spec.cjs` usa el Chromium preinstalado (`require('playwright')`) y maneja la réplica por los
hooks `window.__TEST` en modo determinista (`window.__TEST_MANUAL=true` ⇒ la subida no avanza sola;
la prueba decide cuándo completa o falla cada archivo). `metricas.cjs` usa interacciones **reales**
(clicks/typing) para contar pulsaciones y la espera bloqueada; escribe la tabla en el repo y las
capturas/video en `<dir>` (scratchpad por defecto).

## Qué demuestra (lo que pidió la revisión)
- **1 / 4 / 10 videos** entran al instante y se **dosifican mientras suben** (no se espera el lote).
- **Aplicar una dosis a varios** (seleccionados o todos) + **ajustes individuales** sin abrir/cerrar
  formularios; atajos editables; dosis estructurada que **recompone** el texto sin contradecirlo aunque
  lo hayas editado a mano (corrección #3).
- **Dos dosis independientes por ejercicio:** 🏠 *Para casa* (va al paciente) y 🏥 *Hoy en consulta*
  (no se envía). Cambiar una **no** modifica la otra. Copiar entre ambas es una **acción expresa**
  (botón ⇄). El **destino** (A casa / Biblioteca / Solo clínica) es un control aparte y **no** sustituye
  esa separación.
- **Fallo individual + reintento:** la dosis tecleada se **conserva** al fallar y al reintentar.
- **Recuperación de borrador:** conserva nombre y **las dos dosis**; un video real queda **PENDIENTE** y
  marcado para **re-seleccionar** (su blob no sobrevive al cierre, igual que en iOS); reintentar sin el
  archivo **no** lo declara disponible (corrección #2). La última edición se protege al **cerrar / pasar
  a 2.º plano** (no solo por el debounce de 600 ms); si el almacenamiento falla, lo dice honesto, sin
  confirmación falsa (corrección #4).
- **Vista del paciente:** solo ejercicios **a casa, activos y ya subidos y con dosis**. Un ejercicio a
  casa **sin dosis** queda **pendiente de completar** y fuera del envío; **pendientes** (subiendo),
  **fallidos** y **re-seleccionar** se muestran aparte y **nunca** como disponibles. Estados
  **activo / pausado / completado** (solo *activo* se envía). La dosis de HOY nunca se le manda
  (corrección #5).
- **Estado por paciente:** al cambiar de paciente, su vista **no arrastra** los ejercicios del anterior;
  los borradores son por paciente (corrección #1).
- **Cambio de nota del mismo paciente** y **cambio de paciente:** una subida en vuelo queda atada a su
  **nota/paciente de origen**, no a la nueva (misma lógica del fix de la guardia #3 en `index.html`).

## Simulado vs. real (honesto)
- **Simulado aquí:** la “subida” es un temporizador/propiedad en memoria; no toca Firebase Storage.
  Los videos de muestra son un póster de canvas; los videos reales elegidos se quedan **solo** en el
  navegador (nunca salen del equipo). En `METRICAS_antes_despues.md` los tiempos son con subida
  simulada a la **misma** velocidad en los dos modos → miden el **solapamiento** (dosificar mientras
  sube) vs el **bloqueo** (esperar el lote), **no** velocidad de red.
- **Pendiente de medir EN VIVO (lo hace Carlos, no es testeable headless):** velocidad real de subida de
  10 videos (tamaño/duración/MB reales) en **Wi-Fi** y **datos móviles** con compresión en servidor, en
  un entorno autorizado con videos ficticios; y el comportamiento en **iPhone/Android físico** (teclado,
  cámara, memoria, reanudación). Los temporizadores de la réplica no demuestran velocidad real.

## Integración (después de aprobar)
El fix de la guardia de contexto #3 ya quedó en el **`index.html` real** de la rama
(`_soapOpenSeq` + atadura por apertura/nota en `_grabarEjSesion`). El resto del flujo (dosificador con
filas que llegan mientras suben, dos dosis, re-selección) se integra evolucionando
`_abrirDosisBloque`/`_subirVariosEjercicios` **cuando Carlos lo apruebe**. Rama independiente, sin
fusionar ni desplegar.
