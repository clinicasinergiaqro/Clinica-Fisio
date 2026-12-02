# Videos ficticios para medir el flujo de ejercicios (red real)

Set **reproducible** de 10 videos sintéticos para medir, en una **app/Storage de PRUEBAS**
(NO producción), cuánto tarda el recorrido real "selecciono 10 videos → suben → dosifico → rutina
lista" en **Wi-Fi** y **datos móviles**. No contienen PHI: son patrones de `ffmpeg` (`testsrc2`)
con un contador en pantalla, sin pacientes ni datos reales.

## Por qué no están los `.mp4` en el repo
El repo es **público** y los 10 clips pesan ~**37 MB**. Se regeneran **idénticos** con `gen.sh`
(mismo ffmpeg + mismos parámetros ⇒ mismos bytes), así que aquí vive solo el **generador** y el
**manifiesto** (`manifest.csv`, pesos medidos). Para el test en dispositivo, Carlos recibe el **zip**
con los 10 `.mp4` por `SendUserFile` (ffmpeg no corre en un teléfono).

## Regenerarlos
```
bash demos/flujo-ejercicios/videos_ficticios/gen.sh ./out
```
Deja los 10 `.mp4` + `manifest.csv` en `./out`. Requiere ffmpeg (probado con 6.1).

## El set (pesos medidos, server-compressed, faststart)
| # | nombre | dur | resolución | MB aprox |
|---|---|---|---|---|
| 1 | ej01_sentadilla | 20 s | 1080×1920 | 9.8 |
| 2 | ej02_zancada | 18 s | 1080×1920 | 8.7 |
| 3 | ej03_puente_gluteo | 16 s | 1080×1920 | 6.6 |
| 4 | ej04_plancha | 12 s | 720×1280 | 2.6 |
| 5 | ej05_abduccion_cadera | 12 s | 720×1280 | 2.6 |
| 6 | ej06_isometrico_cuadri | 10 s | 720×1280 | 1.9 |
| 7 | ej07_movilidad_tobillo | 8 s | 720×1280 | 1.5 |
| 8 | ej08_estiramiento_isq | 8 s | 720×1280 | 1.5 |
| 9 | ej09_propio_monopodal | 6 s | 720×1280 | 1.1 |
| 10 | ej10_marcha_talon | 6 s | 720×1280 | 1.1 |
| | **TOTAL** | | | **~37 MB** |

Los pesos exactos (bytes) están en `manifest.csv`.

## Nota sobre tamaño real
Estos son pesos **ya comprimidos** (como los deja el servidor). El **ORIGINAL de celular** de un
clip de ejercicio suele pesar **15–30 MB** (sin optimizar). Para medir el peor caso de red se puede
subir el CRF→bitrate en `gen.sh` (o grabar clips reales de prueba en el teléfono). Este set estable
sirve para comparar Wi-Fi vs datos con pesos conocidos y repetibles.

## Para qué NO sirven
No miden la app real por sí solos: hacen falta **además** una app/Storage de pruebas con acceso
**restringido** y un **dispositivo físico**. Ver `../ENTORNO_MEDICION_REAL.md`.
