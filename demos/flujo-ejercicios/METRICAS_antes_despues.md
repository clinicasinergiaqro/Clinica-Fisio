# Flujo de ejercicios — métricas (10 videos)

> **⚠️ QUÉ ES ESTA COMPARACIÓN (honesto).** Las dos columnas de abajo son **DOS MODOS DE LA MISMA**
> **réplica demo** (`demos/flujo-ejercicios/flujo_ejercicios.html`), NO el flujo de producción ni tiempo
> **humano real**. El modo **"ACTUAL (demo)"** imita el comportamiento de hoy (el dosificador se abre al
> terminar el lote); el **"MEJORADO (demo)"** es el flujo nuevo. La **subida es SIMULADA** (un
> temporizador en memoria, `2600 ms/video`, idéntico en ambos) → lo medido **no es velocidad de red**:
> es el efecto de **dosificar mientras sube** vs **esperar el lote**. La medición en la **app real con**
> **Storage de pruebas** queda **PENDIENTE** (ver el apartado final con lo exacto que falta).

**Tarea idéntica en ambos modos:** seleccionar 10 videos de un jalón, verlos, dosificar (6 comparten
una dosis aplicada a seleccionados, 4 con ajuste individual) y dejar la rutina lista para enviar.

| Métrica | Réplica demo · modo ACTUAL (simulado) | Réplica demo · modo MEJORADO (simulado) |
|---|---|---|
| ¿Se puede dosificar mientras sube? | **No** (el dosificador se abre al terminar el lote) | **Sí** (las tarjetas entran al instante) |
| Tiempo hasta poder empezar a dosificar | 2.1 s (tras el lote) | 97 ms (inmediato) |
| Espera BLOQUEADA sin poder avanzar | **1.9 s** | **0 ms** |
| Pulsaciones (clicks en controles) | 17 | 18 |
| Teclas escritas (dosis/nombres) | 67 | 67 |
| Cambios de pantalla | 2 | 2 |
| Desplazamientos (scroll) | 8 | 9 |
| Tiempo total (simulado) | 3.4 s | 2.0 s |
| Ejercicios disponibles para el paciente al final | 10 / 10 | 10 / 10 |

**Lectura honesta de los números**
- La subida y la dosificación **se solapan** en el mejorado, así que el **tiempo total no se suma**: lo
  que el flujo mejorado ahorra = la **espera bloqueada** (≈ la duración del lote, sea cual sea la red).
- El **tiempo total** absoluto depende de la **velocidad real de subida**, que aquí es simulada → tómese
  como ilustrativo; la medición real queda **pendiente** (ver el apartado final).
- Pulsaciones/teclas/pantallas se miden con interacciones reales sobre la réplica (listeners de
  `click`/`keydown`), misma secuencia de tarea en ambos modos.

## Punto 4 — dosificar a seleccionados SIN recorrer toda la lista (esfuerzo)
Misma tarea: seleccionar 6 de arriba y aplicarles una dosis compartida, por dos vías. Mide solo el
esfuerzo de **aplicar la dosis a los seleccionados** (se reinicia el contador tras seleccionar).

| Vía | Pulsaciones | Teclas | Desplazamientos (scroll) |
|---|---|---|---|
| Panel de abajo (hay que bajar por los 10 y volver) | 3 | 2 | **4** |
| Barra fija "Dosificar seleccionados" (desde arriba) | 3 | 13 | **0** |

→ La barra fija aplica la dosis **sin desplazarse** por la lista (scroll 0 vs 4); las pulsaciones son parecidas, el ahorro es **no tener que bajar y regresar**.

## 🔴 PENDIENTE — medición en una réplica de la APP REAL con Storage de pruebas
Esta tabla **no** representa aún el flujo de producción ni tiempo humano. Para medir de verdad hace falta,
y queda PENDIENTE porque **no está disponible en este entorno (sandbox)**:
- Un **proyecto/bucket de Firebase de PRUEBAS** (credenciales de un entorno autorizado, NO el bucket de
  producción) para medir subida/procesamiento reales; o un **dispositivo físico** (iPhone/Android) que
  suba contra ese Storage de pruebas.
- **Videos ficticios REPRODUCIBLES** documentados: tamaño total (MB), duración de cada uno, resolución.
- Entonces medir, con la misma tarea (6 comunes + 4 individuales): **subida/procesamiento**, **dosificación**,
  **espera bloqueada** y **tiempo total hasta tener los 10 ejercicios disponibles con la dosis correcta**,
  en **Wi-Fi** y en **datos móviles**, anotando **dispositivo** y **conexión**.
- Qué hace falta de parte de Carlos: (a) un proyecto Firebase de pruebas con su `storageBucket` + reglas
  abiertas de prueba, o (b) correrlo en un iPhone/Android físico. Con eso se arma la réplica aislada de la
  app real + un set de videos ficticios reproducibles y se publica la tabla real.

_Generado por `demos/flujo-ejercicios/pruebas/metricas.cjs` — subida simulada, no Storage real._
