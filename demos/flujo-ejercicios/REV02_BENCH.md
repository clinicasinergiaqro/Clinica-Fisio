# REV02 — Benchmark del modo Express (SIMULADO)

> ⚠️ **TODO SIMULADO.** La subida la emula el stub (temporizador), los archivos son Blobs
> sintéticos y corre en Chromium headless en un contenedor Linux. **NO** son tiempos de red
> real, compresión real, ni iPhone/Android físicos, ni el tiempo humano de grabar/teclear.
> Los ms son del reloj del sandbox con el stub: sirven para comparar config entre sí y para
> demostrar PROPIEDADES DEL CÓDIGO, no como cifras de producción. La medición física real
> requiere backend de pruebas con acceso restringido + dispositivo (ver ENTORNO_MEDICION_REAL.md).

## 1) "Aceptar clip → staging → grabar siguiente" NO espera a Firebase

Con la subida deliberadamente lenta (stub stepMs=90·chunks=8), tiempo desde "aceptar" hasta:

| Clips | Modal listo (ms) | Staging durable (ms) | ¿subiendo aún al quedar en staging? | Fin de TODAS las subidas (ms) |
|---|---|---|---|---|
| 1 | 5 | 73 | sí | 736 |
| 3 | 4 | 28 | sí | 1466 |
| 6 | 6 | 46 | sí | 2189 |

**Lectura:** el modal y el staging durable están listos en una fracción del tiempo total de
subida, y al quedar en staging las subidas siguen en vuelo → el fisio puede dosificar y grabar
el siguiente SIN esperar a Firebase. (Propiedad del código; los ms son del stub.)

## 2) Cola de subida — barrido de concurrencia (6 archivos)

| Límite _exMaxConc | Concurrencia máx observada | Pared de subida 6 archivos (ms, SIMULADO) |
|---|---|---|
| 1 | 1 | 2202 |
| 2 | 2 | 1112 |
| 3 | 3 | 742 |

**Lectura:** la concurrencia observada nunca rebasa el límite y subir en paralelo reduce la
pared (hasta el límite). El valor de producción es `_exMaxConc=2`. (ms del stub, no de red real.)

_Generado por demos/flujo-ejercicios/harness/rev02_bench.cjs_