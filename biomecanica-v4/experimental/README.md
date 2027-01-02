# EXPERIMENTAL — Marcadores físicos (ORDEN 76, Bloque 9)

⚠️ **EXPERIMENTAL Y DESACTIVADO POR DEFECTO.** `SINERGIA_MARKERS.ENABLED === false`.

- **No está cableado** al medidor (`medidor-biomecanico.js`), ni a la app V4, ni a ningún guardado clínico.
  Ningún archivo del producto carga `marcadores.js`; es un módulo aislado, require-able y cargable en navegador.
- **No se le atribuye mayor precisión** que al modo automático (Pose/Hands) ni al manual. Validar su
  exactitud contra goniómetro físico es requisito previo a cualquier uso clínico (ver
  `08_PROTOCOLO_VALIDACION_FISICA`). Hasta entonces es una prueba de concepto.
- **Análisis local**, sin red, sin dependencias, sin datos de paciente.

## Qué hace
- `detectColorMarker(imageData, spec, minAreaFrac)` — umbral HSV (tono/saturación/valor) + centroide + área
  + bounding box + compacidad. Robusto a iluminación (tono estable) y escala (área relativa). Devuelve
  `found:false` con razón `MARKER_LOST` si el área cae bajo el mínimo (oclusión / escala / iluminación).
- `anguloDesdeMarcadores(imageData, {A,V,C}, opts)` — ángulo interior (atan2, misma geometría clínica) de 3
  marcadores. Honesto: si falta o es ambiguo cualquiera → `ok:false` (`MARKER_LOST` / `DEGENERATE`), nunca
  un número inventado.
- `crearTracker({A,V,C})` — seguimiento temporal: conserva el último centroide y marca `perdido`/`recuperado`.
- `detectAruco(imageData, detector, opts)` — contrato pluggable para ArUco (js-aruco2 / OpenCV.js). La pose
  métrica 6-DoF exige **calibración de cámara (matriz + distorsión) + tamaño real del marcador (mm)**; sin
  ellos devuelve `CALIBRATION_REQUIRED` y sólo expone esquinas/ID.

## Cómo comparar vs automático/manual
La geometría es idéntica (ángulo interior de 3 puntos). Un estudio físico debe medir, sobre las MISMAS
tomas, el ángulo por (a) marcadores, (b) detección automática Pose/Hands, (c) colocación manual del fisio,
todos contra goniómetro de referencia, y reportar MAE/RMSE/sesgo/Bland-Altman/ICC y tasa de no-medibles.

## Pruebas
`node pruebas/rev-o76-marcadores.test.cjs` — 9 casos puros (sin DOM/red): centroides, ángulo ~90°,
oclusión, confusión/degenerado, robustez a iluminación y escala, tracker temporal, contrato ArUco.
