# P-1 Rehabilitación — integración y verificación (Code) · 2026-12-28

Precandidato funcional de ChatGPT integrado y verificado como **módulo aislado**. No es
prescripción, ratificación clínica ni actualización de producción. **Sin merge, deploy, bump,
escritura a producción ni auto-ratificación.** La ratificación clínica por ruta/dosis y la
autorización de publicación permanecen separadas.

## 0. Base e integridad del paquete (verificado)
- Rama draft: `claude/p1-puente-rehab-piloto` sobre main vigente (incluye el REV.06 `3a10586`).
- ZIP recibido SHA256 = `0721e6ce75ed769b01ab653274dc0121e2ab5d660f54c57e66279b2363c4f13f` (439 564 B) — **coincide**.
- `SHA256SUMS.txt` interno: **15/15 archivos OK** (`sha256sum -c`).
- Catálogo `catalogo-p1.json` SHA256 = `7dd76bb18a1f30c0dac4b381596547771b860f3cc410ef9ebde458df37767520` — **coincide**.
- Fuentes baseline en `origin/main` = blobs exactos esperados: `docs/biblioteca_rehab_ortopedia.md`
  git-blob `1336475b8b4f162c501d90a468110de33580ac58`; `protocolos.json` git-blob
  `25d5ebc43b05c7158275822f0a6c49ab553a9359`. **Sin deriva de fuente** → extracción compatible.

## 1. Procedencia literal (verificación independiente)
Comprobado byte a byte contra la biblioteca baseline:
- **344/344** filas: `sha256(source.text) == source.sha256`.
- **344/344** filas: `source.text == biblioteca[lineStart:lineEnd]` (extracto literal exacto).
- Conteos: **344 filas = 311 candidatos** (`ejercicio_candidato`) **+ 26 sin dosis estructurada +
  7 referencias no-transferibles** (= 33 excluidas). 6 rutas / 36 fases.
- Cero invención: todo texto y toda dosis provienen literalmente de la biblioteca versionada.

## 2. Regeneración determinista
- `python build_catalog.py <ortopedia.md> <protocolos.json>` en directorio aislado → catálogo
  **byte-idéntico** (`7dd76bb1…767520`), `catalogo-p1.js` idéntico (`2ed39dcf…`). Serialización
  determinista (`ensure_ascii=False, separators=(",",":")`), sin timestamps/paths/versión embebida.
- El generador **falla cerrado** si los git-blobs de las fuentes no coinciden.

## 3. Pruebas de motor/datos (node) — reproducidas
- `node test-p1.js <baseline md> <baseline json>` → **4876 aserciones, 6 rutas, 36 fases, 311
  elegibles, 33 excluidas, 512 negativas** · exit 0.
- `node test-integridad.js` → **4 checks**, sha256 catálogo coincide, `original:true`,
  `changed:false`, `missingCrypto:false`, `deepFrozen:true` · exit 0.
- `node test-dom-sintetico.js` → **56 checks**, 6 flujos de ruta · exit 0.

## 4. Auditoría clínica asistida (fila a fila) — **delta de correcciones = 0**
Revisión única y exhaustiva de los 311 candidatos y las 33 exclusiones. No se requirieron
correcciones; **no se inventaron dosis ni se adjudicó autorización humana**.
- **Clasificación correcta**: 0 candidatos con término de modalidad/agente/educación; las 7
  referencias excluidas son agentes/modalidades/educación (crioterapia+compresión, NMES,
  movilización patelar, reeducación de marcha, higiene postural); las 26 "sin dosis" carecen
  realmente de cifra en la fuente (p. ej. «Puente — puente corto bilateral si tolera»,
  «dosificación individualizada»). La precedencia modalidad→referencia es correcta (crioterapia
  tiene tiempo pero es agente, no ejercicio prescribible).
- **Reglas por ruta (en los datos)**: menisco **RUTA A** (meniscectomía, 4 fases) y **RUTA B**
  (reparación, 6 fases) 100 % separadas, sin mezcla; **TKA** excluye UKA/revisión de las filas
  seleccionables (0 fugas; UKA solo en referencia); el motor exige **THA → abordaje + precauciones**,
  **LCA → injerto + patrón meniscal**, **menisco → patrón/menisco/localización**, **GTPS → categoría
  «compatible»** (el desgarro/tendón reparado queda solo como referencia, sin extrapolación).
- **Fuerza Sinergia 0–10**: preservada con la regla anti-conversión de la propia biblioteca
  («estimación clínica, no Daniels/MRC, no convertir»). 0 conversiones a MRC/%/1RM en dosis.
- **Criterios/seguridad por fase**: `prior`, `restrictions` (Todavía no), `advance` (Criterios para
  avanzar) presentes y no vacíos en las 36 fases; cada ruta conserva «Semáforo del dolor»,
  «🚩 Banderas rojas» y «Fuentes».
- **Motor (lógica de seguridad)**: integridad SHA-256 en runtime (fail-closed si no hay WebCrypto),
  deep-freeze, sin red/persistencia; exige ruta+fase+lateralidad explícitas (nunca fase por fecha);
  rechaza «desconocido = ninguno»; bloquea si hay/ no se evaluaron señales de alarma; `addItem` solo
  acepta `ejercicio_candidato` (bloquea modalidades/sin-dosis); ajuste manual exige número+unidad+
  motivo; **cualquier cambio invalida la revisión simulada** (fingerprint); guardar/prescribir/
  enviar/PDF/rutina **deshabilitados incluso por invocación directa** (`disabledAction`).

## 5. Pruebas de navegador reales (Chromium) — la pieza pendiente de ChatGPT
Chromium real en `/opt/pw-browsers/chromium` (el de ChatGPT estaba roto).
- `test-ui.py` (original, tal cual) → **6 rutas, 3 viewports, 61 checks, 0 red externa, 0 errores JS**.
- `test-ui-extendido.py` (ampliación, **entorno servido http://127.0.0.1 = contexto seguro real**):
  **32/32 checks, 0 fail, 0 pageerror, 0 red externa**. Cubre: WebCrypto+integridad en contexto
  seguro servido; boot OK; trampa de foco en modal (foco inicial, Shift+Tab atrapado, Escape cierra,
  foco vuelve al disparador); `:focus-visible`; acciones reales deshabilitadas (DOM + motor);
  **sin persistencia** (localStorage/sessionStorage/cookies vacíos tras el flujo); **CSP
  `connect-src 'none'` bloquea fetch** (2 violaciones de consola = la prueba del aislamiento);
  **contraste WCAG claro + oscuro** (≥4.5 texto, ≥3 secundario); responsive **390/834/1280 sin
  overflow horizontal**. Capturas 390/834/1280 claro + 390 oscuro.

## 6. Regresión de producción (0 regresión por construcción)
- `git diff --name-only origin/main` = **vacío**. El candidato es carpeta nueva `demos/p1-piloto/`,
  **ignorada por Firebase Hosting** (`demos/**` en el ignore) → nada servido cambia.
- Byte-identidad confirmada vs `origin/main`: `index.html`, `sw.js`, `protocolos.json`,
  `exploracion.html`, `exploracion_clinica.json`, `rutina.html` — **git-blob idéntico**.
- Legacy intacto (byte-idéntico): PROTO_LIB, `_protoSel`, `_protoSugerir`, `planTto`, `saveDB`,
  `showProtocolo`. 7 rutas legacy, guardados, escalas de fuerza y backend/reglas **sin tocar**.
- REV.06: `exploracion_clinica.json` sin cambios (SHA256 `c5852d7b…`), 142 pendiente + 5 restringida,
  **0 aprobada → 0 técnicas públicas** (fail-closed). Re-ejecutado contra la rama: `t3_app` 20/20,
  `t4_sw` 7/7 (0 errores JS). Los demás REV.06 (t1/t2/t5/seg28) validan el candidato **privado**
  REV.06, que P-1 no toca.

## 7. Vista navegable privada
- Artifact owner-only: `https://claude.ai/artifact/4ByZedKunqPme2URsk8ByT` (preview portátil
  autocontenida, mismo motor/catálogo verificados; boot OK, 6 rutas, 0 errores).

## 8. Aislamiento y persistencia futura (no implementada ahora)
- El prototipo **no persiste, no guarda, no exporta, no envía, no conecta a paciente/saveDB/
  Firestore/Sheets/Storage/PDF/rutina**. Para una futura persistencia aislada haría falta (fuera de
  este alcance): snapshot versionado por caso (JSON append-only con huella), namespace de almacenamiento
  propio, y un esquema de permisos por rol — todo detrás de ratificación clínica y autorización expresa.

## 9. Pendientes reales (no simulables aquí)
- **Ratificación clínica humana por ruta/dosis** (separada; no auto-ratificada).
- Safari/WebKit y iPhone/iPad **físicos**: no disponibles en este entorno (declarado).
- Integración en la app real y persistencia: **fuera de alcance** hasta autorización de publicación.

## 10. Criterios de aceptación / reversión
- **Aceptación**: sin bugs críticos; 6 rutas/36 fases; matriz 32 áreas (5 piloto/2 transversal/
  9 solape legacy/16 consulta) con procedencia; bloqueos negativos y revisión mock invalidada al
  editar; fuentes verificadas; cifras de filas **sin cambios** (no hubo delta clínico que lo
  justificara).
- **Reversión**: revert del commit de la rama / retirar el preview owner-only. Main y datos **no
  tocados**, sin migración. El candidato vive solo bajo `demos/p1-piloto/` (Hosting-ignored).

## Manifiesto de archivos
Original ChatGPT (validado por `SHA256SUMS.txt`, 15): `build_catalog.py`, `catalogo-p1.json`,
`catalogo-p1.js`, `motor-p1.js`, `app-p1.js`, `preview-p1.html`, `test-p1.js`, `test-integridad.js`,
`test-dom-sintetico.js`, `test-ui.py`, `resultado-motor.json`, `resultado-integridad.json`,
`resultado-dom.json`, `LEEME_CODE.md`, `ORDEN_P1_ORIGINAL.md`.
Incluidos del ZIP: `preview-portatil.html` (ChatGPT, preview autocontenida).
Añadidos por Code: `test-ui-extendido.py` (ampliación de navegador), `EVIDENCIA_CODE.md` (este informe).
