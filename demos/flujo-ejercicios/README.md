# Flujo de ejercicios — réplica de revisión

Prototipo autónomo del **flujo mejorado de ejercicios** de Sinergia (subir + dosificar durante la
consulta). Es para **revisar el diseño** antes de integrarlo a `index.html`. **No es producción** y
queda **excluido del Hosting** (`demos/**` está en el `ignore` de `firebase.json`).

Una sola pantalla: **ver el video → dosificar mientras sube → revisar la rutina → preparar el envío.**

## Archivos
- `flujo_ejercicios.html` — la réplica (HTML/CSS/JS autónomo, sin dependencias, datos/videos ficticios).
- `pruebas/flujo.spec.cjs` — pruebas reproducibles del flujo (Playwright, **subida SIMULADA**).
- `pruebas/guard.test.cjs` — prueba de lógica pura de la guardia de contexto (riesgo #3), sin navegador.

## Cómo correr las pruebas
```
node demos/flujo-ejercicios/pruebas/guard.test.cjs      # 6/6, lógica de la guardia #3
node demos/flujo-ejercicios/pruebas/flujo.spec.cjs      # 25/25, flujo con subida simulada
```
`flujo.spec.cjs` usa el Chromium preinstalado (`require('playwright')`) y maneja la réplica por los
hooks `window.__TEST` en modo determinista (`window.__TEST_MANUAL=true` ⇒ la subida no avanza sola;
la prueba decide cuándo completa o falla cada archivo).

## Qué demuestra (lo que pidió la revisión)
- **1 / 4 / 8 videos** entran al instante y se **dosifican mientras suben** (no se espera el lote).
- **Dos dosis independientes por ejercicio:** 🏠 *Para casa* (va al paciente) y 🏥 *Hoy en consulta*
  (no se envía). Cambiar una **no** modifica la otra. Copiar entre ambas es una **acción expresa**
  (botón ⇄). El **destino** (A casa / Biblioteca / Solo clínica) es un control aparte y **no**
  sustituye esa separación.
- **Fallo individual + reintento:** la dosis tecleada se **conserva** al fallar y al reintentar.
- **Recuperación de borrador:** conserva nombre y **las dos dosis**; un video real queda marcado para
  **re-seleccionar** (su blob no sobrevive al cierre, igual que en iOS) sin perder su dosis.
- **Vista del paciente:** solo ejercicios **a casa, activos y ya subidos**; los **pendientes** (subiendo)
  y **fallidos** se muestran aparte y **nunca** como disponibles. La dosis de HOY nunca se le envía.
- **Cambio de nota del mismo paciente** y **cambio de paciente:** una subida en vuelo queda atada a su
  **nota/paciente de origen**, no a la nueva (misma lógica del fix de la guardia #3 en `index.html`).

## Simulado vs. real (honesto)
- **Simulado aquí:** la “subida” es un temporizador/propiedad en memoria; no toca Firebase Storage.
  Los videos de muestra son un póster de canvas; los videos reales elegidos se quedan **solo** en el
  navegador (nunca salen del equipo).
- **Pendiente de validar EN VIVO (lo hace Carlos, no es testeable headless):** Storage real + compresión
  en servidor, y el comportamiento en **iPhone/Android físico** (teclado, cámara, memoria, datos móviles).

## Integración (después de aprobar)
El fix de la guardia de contexto #3 ya quedó en el **`index.html` real** de la rama
(`_soapOpenSeq` + atadura por apertura/nota en `_grabarEjSesion`). El resto del flujo (dosificador con
filas que llegan mientras suben, dos dosis, re-selección) se integra evolucionando
`_abrirDosisBloque`/`_subirVariosEjercicios` **cuando Carlos lo apruebe**. Rama independiente, sin
fusionar ni desplegar.
