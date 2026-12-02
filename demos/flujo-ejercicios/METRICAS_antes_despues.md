# Flujo de ejercicios — métricas antes / después (10 videos)

**Tarea idéntica en ambos modos:** seleccionar 10 videos de un jalón, verlos, dosificar (6 comparten
una dosis aplicada a seleccionados, 4 con ajuste individual) y dejar la rutina lista para enviar.

> **SUBIDA SIMULADA.** La "subida" es un temporizador en memoria con la **misma** velocidad en los dos
> modos (`2600 ms/video`). Por eso lo medido **no** es velocidad de red: es el efecto de **poder**
> **dosificar mientras sube** (mejorado) frente a **esperar el lote** (actual). La velocidad real en
> **Firebase Storage** y en **iPhone/Android físico** queda **PENDIENTE** de un entorno autorizado de
> pruebas con videos ficticios — los temporizadores de la réplica no la demuestran.

| Métrica | Flujo ACTUAL | Flujo MEJORADO |
|---|---|---|
| ¿Se puede dosificar mientras sube? | **No** (el dosificador se abre al terminar el lote) | **Sí** (las tarjetas entran al instante) |
| Tiempo hasta poder empezar a dosificar | 2.1 s (tras el lote) | 92 ms (inmediato) |
| Espera BLOQUEADA sin poder avanzar | **1.9 s** | **0 ms** |
| Pulsaciones (clicks en controles) | 17 | 18 |
| Teclas escritas (dosis/nombres) | 67 | 67 |
| Cambios de pantalla | 2 | 2 |
| Desplazamientos (scroll) | 8 | 9 |
| Tiempo total (simulado) | 3.4 s | 2.2 s |
| Ejercicios disponibles para el paciente al final | 10 / 10 | 10 / 10 |

**Lectura honesta de los números**
- La subida y la dosificación **se solapan** en el mejorado, así que el **tiempo total no se suma**: lo
  que el flujo mejorado ahorra = la **espera bloqueada** (≈ la duración del lote, sea cual sea la red).
- El **tiempo total** absoluto depende de la **velocidad real de subida**, que aquí es simulada → tómese
  como ilustrativo; la medición real queda **pendiente** (ver recuadro).
- Pulsaciones/teclas/pantallas se miden con interacciones reales sobre la réplica (listeners de
  `click`/`keydown`), misma secuencia de tarea en ambos modos.

## Pendiente de medir EN VIVO (no es testeable headless)
- Velocidad real de subida de 10 videos (tamaño/duración/MB reales) en **Wi-Fi** y **datos móviles**,
  con compresión en servidor, en un **entorno autorizado** con videos ficticios/no identificables.
- Teclado físico, cámara (Grabar), memoria y reanudación en **iPhone/Android**.

_Generado por `demos/flujo-ejercicios/pruebas/metricas.cjs` — subida simulada, no Storage real._
