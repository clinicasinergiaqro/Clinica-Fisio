# Preview REV01 — Medidor biomecánico (entorno de prueba AISLADO)

Entorno navegable para la revisión independiente (ChatGPT + Carlos) del candidato REV01.
**NO toca Firebase/Sheets de producción. NO contiene datos de pacientes reales** (3 expedientes
100% ficticios: A activo · B migrado · C para pruebas de cambio de paciente). Este directorio
está EXCLUIDO del Hosting (`firebase.json` → ignore).

## Cómo correrlo
- **URL navegable**: artifact publicado (link en la entrega) — abre y usa.
- **Local reproducible**: servir el REPO completo (`python3 -m http.server 8788` desde la raíz)
  y abrir `http://localhost:8788/preview-rev01/index.html`. El server debe resolver
  `preview-rev01/medidor-biomecanico.js` → raíz del repo (o copiar el módulo junto al index).

## Qué es REAL y qué es SIMULADO
- REAL: la interfaz y el motor del módulo (candidato de la rama o versión actual de main con
  `?ver=actual`), la herramienta V4 (manual) con su iframe+nonce, el comparador, el PDF (jsPDF local),
  la lógica de estados de evidencia/reintento, el ROM granular.
- SIMULADO (rotulado): saveDB (memoria de la pestaña), Storage (URLs blob: locales, con toggle de
  fallo/lentitud), IndexedDB (mapa en memoria), sync a Firestore, y la DETECCIÓN corporal
  (esqueleto sintético con el ángulo elegido — los CDN de MediaPipe no cargan en el entorno aislado).
  La detección REAL, la cámara en vivo y el comportamiento en iPhone/Android físicos se validan
  en dispositivo (pendiente expreso, ver 06_EVIDENCIA_PRUEBAS).

## Recorridos sugeridos
1. P0.02: al abrir, la evidencia pendiente sembrada se sube sola (bitácora). Luego activa
   "⛔ Storage falla", mide y guarda → queda ⏳ pendiente preservada; desactiva el toggle y toca
   "☁️ Subir ahora" → sincronizada.
2. P0.01: abre el goniómetro con A, cambia a C con el instrumento abierto e intenta capturar/guardar
   → bloqueado con aviso, cero escrituras cruzadas; vuelve a A y guarda el MISMO borrador.
3. P1.06: guarda goniometrías repetidas del mismo movimiento → en "valoracion.rom" solo se
   reemplaza SU línea [key:lado]; el texto manual, la línea V4 y el resumen antiguo se conservan.
4. P0.04: ⚖️ Comparador → sesión legada vs nueva → "Comparabilidad no determinada" (Δ descriptivo).
5. P0.03: "Revisión anatómica V4" → iframe con nonce; captura manual exige plano confirmado.
6. ⇄ Cambiar versión → compara con la VERSIÓN ACTUAL de producción (sin V4, sin estados).
