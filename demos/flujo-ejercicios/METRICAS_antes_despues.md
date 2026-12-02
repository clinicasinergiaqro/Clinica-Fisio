# Flujo de ejercicios — métricas (10 videos)

> **⚠️ QUÉ ES ESTA COMPARACIÓN (honesto).** Las dos columnas de abajo son **DOS MODOS DE LA MISMA**
> **réplica demo** (`demos/flujo-ejercicios/flujo_ejercicios.html`), NO el flujo de producción ni tiempo
> **humano real**. El modo **"ACTUAL (demo)"** imita el comportamiento de hoy (el dosificador se abre al
> terminar el lote); el **"MEJORADO (demo)"** es el flujo nuevo. La **subida es SIMULADA** (un
> temporizador en memoria, `2600 ms/video`, idéntico en ambos) → lo medido **no es velocidad de red**:
> es el efecto de **dosificar mientras sube** vs **esperar el lote**. La medición en la **app real con**
> **Storage de pruebas** queda **PENDIENTE** (ver el apartado final con lo exacto que falta).

> **🤖 TODAS las cifras de interacción de abajo son AUTOMÁTICAS** — las produce Playwright manejando la
> réplica de forma **determinista** (listeners reales de `click`/`keydown`), con la **misma secuencia de
> tarea** en ambos modos. **NO son tiempo humano.** La **medición por una persona** (cronómetro, en un
> dispositivo real) es una entrega **aparte y pendiente** — ver "Medición por persona (pendiente)".

**Tarea idéntica en ambos modos:** seleccionar 10 videos de un jalón, verlos, dosificar (6 comparten
una dosis aplicada a seleccionados, 4 con ajuste individual) y dejar la rutina lista para enviar.

| Métrica | Réplica demo · modo ACTUAL (simulado) | Réplica demo · modo MEJORADO (simulado) |
|---|---|---|
| ¿Se puede dosificar mientras sube? | **No** (el dosificador se abre al terminar el lote) | **Sí** (las tarjetas entran al instante) |
| Tiempo hasta poder empezar a dosificar | 2.1 s (tras el lote) | 77 ms (inmediato) |
| Espera BLOQUEADA sin poder avanzar | **1.9 s** | **0 ms** |
| Pulsaciones (clicks en controles) | 17 | 18 |
| Teclas escritas (dosis/nombres) | 67 | 67 |
| Cambios de pantalla | 2 | 2 |
| Desplazamientos (scroll) | 8 | 9 |
| Tiempo total (simulado) | 3.4 s | 2.1 s |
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
| Panel de abajo (hay que bajar por los 10 y volver) | 3 | 13 | **3** |
| Barra fija "Dosificar seleccionados" (desde arriba) | 3 | 13 | **0** |

→ Ambas vías escriben **EXACTAMENTE la misma dosis** (`3x12 - diario`, mismas teclas: panel 13 = barra 13). Las **pulsaciones y teclas son idénticas**; la única diferencia es el **scroll** (barra fija 0 vs panel 3): el ahorro real es **no tener que bajar por los 10 y regresar**.

## Medición por persona (pendiente)
Las cifras de arriba son **automáticas** (Playwright). Lo que **una persona** siente —tiempo de reloj,
fluidez, equivocaciones, teclado del celular— **no** está medido aquí y es una entrega **aparte**: se hace
con un **cronómetro en un dispositivo físico** (iPhone y Android, Wi-Fi y datos) sobre la **app real** con
el **Storage de pruebas** del apartado siguiente. No se simula: lo corre Carlos o un fisio en su equipo.

## 🔴 PENDIENTE — medición en una réplica de la APP REAL con Storage de pruebas
Esta tabla **no** representa aún el flujo de producción ni tiempo humano. Para medir de verdad hace falta,
y queda PENDIENTE porque **no está disponible en este entorno (sandbox)**:
- Hacen falta **LAS DOS cosas, no una** (un celular **no** sustituye al backend de pruebas):
  1. Un **proyecto/bucket de Firebase de PRUEBAS** con **acceso RESTRINGIDO** (un usuario/token de prueba
     autorizado) — **NO** el bucket de producción y **NO** reglas abiertas. Mide subida/procesamiento reales.
  2. Un **dispositivo físico** (iPhone **y** Android) que suba contra ese Storage de pruebas, para
     comprobar **Wi-Fi** y **datos móviles** de verdad (teclado, cámara, memoria, reanudación).
- **Videos ficticios REPRODUCIBLES** documentados: ver `videos_ficticios/` (tamaño MB, duración, resolución
  de cada uno; generador `gen.sh` para re-crearlos idénticos).
- Entonces medir, con la misma tarea (6 comunes + 4 individuales): **subida/procesamiento**, **dosificación**,
  **espera bloqueada** y **tiempo total hasta tener los 10 ejercicios disponibles con la dosis correcta**,
  en **Wi-Fi** y en **datos móviles**, anotando **dispositivo** y **conexión**.
- El detalle de este entorno (qué entrega Carlos, con acceso restringido) está en
  `ENTORNO_MEDICION_REAL.md`.

_Generado por `demos/flujo-ejercicios/pruebas/metricas.cjs` — subida simulada, no Storage real._
