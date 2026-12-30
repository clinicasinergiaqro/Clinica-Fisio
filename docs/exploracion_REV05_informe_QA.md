# Lector de Exploración Clínica — Informe QA REV.05

**Rama:** `claude/exploracion-clinica-lector` · **PR:** #747 (sin merge/deploy) · **Fecha:** 2026-12-27
**Alcance:** correcciones de la *Orden de reauditoría final REV.05* (auditoría independiente de ChatGPT). Capa educativa, 100 % aislada. **No se desplegó ni se fusionó a main.**

> La validación por IA **no sustituye** la aprobación clínica del responsable. Las 147 fichas siguen como **candidatas** (estado `candidato_revision_humana`); ver la matriz de aprobación clínica.

---

## 1. Qué se corrigió (los 8 puntos de la orden)

| # | Punto de la orden | Estado | Resumen |
|---|---|---|---|
| 1 | Aislamiento real del visor | ✅ Hecho | `<iframe sandbox="allow-scripts">` **sin** `allow-same-origin` → **origen nulo**. El visor no accede a DOM/`_VCAP`/Firebase/storage/expediente del padre. Catálogo (fuente única) y consulta viajan **solo por `postMessage`**. |
| 2 | Resolución clínica exacta | ✅ Hecho | Se **eliminó** el fallback que ignoraba la zona. `resolveApp` resuelve **solo dentro de la misma zona** (zona+grupo+nombre → zona+nombre → zona+normalizado → zona+alias). Si no existe en esa región → aviso + navegación manual de **esa** región. **Nunca** cruza. |
| 3 | Service Worker y actualización | ✅ Preparado (sin bump) | `sw.js`: passthrough cache-first para `exploracion.html`/`exploracion_clinica.json` + ambos al SHELL. El fallback de navegación **ya no** devuelve `index.html` dentro del iframe. **Bump de `APP_VERSION`/`sw.js` y encabezados de caché: pendientes, solo al autorizar publicación.** |
| 4 | Navegación Master Senior | ✅ Hecho | Acceso desde Valoración («Cómo se realiza») y desde Protocolos (independiente); búsqueda por nombre + sinónimos; filtro por región; **separación por naturaleza** (Pruebas / Mediciones y observaciones / Tamices y seguridad / Antecedentes); navegación entre pruebas relacionadas de la misma región; selector explícito cuando una opción agrupa varias maniobras; **advertencia de seguridad antes de la maniobra**; botón de cierre siempre accesible. Sin fotos decorativas; no se exigen imágenes nuevas. |
| 5 | Revisión clínica y bibliográfica | ✅ Hecho (parcial, honesto) | Las **17 fichas vinculadas a la app sin fuente** ahora tienen **referencias públicas verificadas** (PMC/StatPearls/Physiopedia/PubMed). **Matriz de aprobación clínica por ID (147, todas `pendiente`)** entregada. No se inventaron citas, sensibilidad, especificidad ni % . Variantes no verificadas quedan **no ejecutables**; cifras diagnósticas históricas, fuera del lector. |
| 6 | Auditoría integral de regresión | ✅ Hecho | Ver §3. |
| 7 | Candados absolutos | ✅ Respetados | Diff = solo `exploracion.html`, `index.html` (bloque del lector), `sw.js`, `exploracion_clinica.json` (contenido) + `docs/` (matriz + este informe). **No** se tocó HSR, biblioteca de agentes físicos, PROTO_LIB, `seguridadClinica`, backend, reglas de Firebase ni expedientes. |
| 8 | Entrega consolidada | ✅ Hecho | PR #747 actualizado (sin merge), diff acotado, catálogo final, matriz, este informe, preview navegable y plan de reversión. |

---

## 2. Archivos modificados (diff acotado)

```
exploracion.html         | visor reescrito (resolución, aislamiento, navegación)
index.html               | SOLO el bloque "Lector de EXPLORACIÓN CLÍNICA" (+ 2 botones ya existentes)
sw.js                    | passthrough + SHELL (SIN bump)
exploracion_clinica.json | +30 URLs en fuentes_nuevas_contexto de 17 fichas (contenido)
docs/exploracion_matriz_aprobacion_clinica.csv   | NUEVO (matriz 147, todas pendiente)
docs/exploracion_REV05_informe_QA.md             | NUEVO (este informe)
```
`docs/**` está fuera del Hosting (`firebase.json`), así que viaja con el PR sin servirse.
El bloque de `index.html` cambiado está confinado a las líneas del handler del lector; **no toca** `_vcapPrbAdd`, `_VCAP_EST`, `saveDB`, `guardarSOAP`, `renderSOAPForm`, `seguridadClinica` ni `PROTO_LIB`.

---

## 3. Auditoría integral de regresión — resultados

### 3.1 Resolución clínica (determinista, Node)
- **107/107** opciones de la app resuelven **dentro de su propia región**.
- **0 cruces** de región probando **cada nombre × cada zona** (garantía estructural: todo predicado de `resolveApp` exige `e.zona===qz`).
- Colisiones de nombre idéntico verificadas: **Varo forzado** (codo↔rodilla = fichas distintas, cada una en su región), **FABER (Patrick)**, **Thomas**, **Trendelenburg**, **Grind CMC** (misma maniobra → **una sola ficha compartida** por diseño; no es error). Pedir una prueba en una región donde no existe → **aviso**, nunca otra región.
- **147/147** fichas presentes, **0 referencias colgadas**, 0 fichas sin campos mínimos.
- **29/29** entradas del selector legado (`PRUEBAS_POR_REGION`) tienen **correspondencia** en el catálogo (incluye «Puente» = `SIN-EXP-LUM-12`). *Correspondencia, no integración: el selector legado NO invoca el lector.*

### 3.2 Pruebas en navegador (Playwright, servidor local)
- **Resolución + aislamiento + embebido: 24/24**, 0 errores de página.
  - Aislamiento: desde el padre, `iframe.contentDocument === null` y `iframe.contentWindow.document` **lanza** (origen nulo). El catálogo llega por `postMessage`. `body.embedded` + botón de cierre presentes.
- **7 anchos × claro/oscuro = 14/14** escenarios, **0 scroll horizontal**, ficha renderiza, 0 errores. (360/390/430/768/834/1024/1440 px.)
- **Service Worker ACTIVO (no neutralizado): 4/4** — SW real registrado y controlando; `exploracion.html?emb=1` **sirve el visor, no `index.html`**; `index.html` sigue sirviendo la app; **offline** sirve el visor desde caché.
- Fuentes nuevas renderizan en la ficha (p.ej. Mill → Physiopedia), 0 errores.

### 3.3 Regresión de la app (fork independiente, `index.html` real + stub Firebase) — **16/16 PASS, 0 errores JS, 0 regresiones**
Sobre el `index.html` REAL (handler del lector = listener delegado; se inyectó y clicó un `[data-sin-exp]` → ejercita el bloque REV.05 exacto):
- **a** La app arranca, `window._VCAP` presente, 0 pageerrors propios.
- **b** El `<dialog><iframe>` abre y cierra; **`_VCAP.prb.build` y `_VCAP_EST` IDÉNTICOS antes/después** → el lector no muta la valoración.
- **c** iframe `sandbox="allow-scripts"` (sin allow-same-origin); `iframe.contentDocument===null`; `src="./exploracion.html?emb=1"` (consulta por postMessage).
- **d** Tras usar el lector, `_vcapPrbAdd()` sigue agregando a `_VCAP_EST` (captura de pruebas funcional).
- **e** Lateralidad / resultados / hallazgos intactos; `_altaVcapSnap()` (respaldo de chips) estable.
- **f** `renderSOAPForm` definido (el lector no lo toca).
- **g** `showBiblioteca()` renderiza Protocolos y el botón «📖 Exploración clínica» está presente ahí.
- **h** `renderExpediente`/`openExpediente`/`FST_abrirPacienteDesdeLista` definidos; expedientes OK.

**0 regresiones introducidas por REV.05**; el cambio está contenido en su IIFE y no toca `_VCAP`/`_VCAP_EST`/`_vcapPrbAdd`/SOAP/Protocolos/expedientes.

### 3.4 Pendiente de validación física (no ejecutable en el sandbox)
- Safari/WebKit real (iPhone/iPad) y Android físicos: el sandbox usa Chromium headless y no reproduce el notch ni WebKit. Debe validarlo Carlos/ChatGPT en dispositivo.
- Dispositivos reales de la clínica.

---

## 4. §5 — Fuentes verificadas añadidas (17 fichas)

Todas son URLs **públicas y reales** (resultados de búsqueda), añadidas a `fuentes_nuevas_contexto`. En el lector aparecen bajo «Referencias para cotejo (no equivalen a validación integral de la técnica)». En la matriz figuran como *fuente sugerida por Code, pendiente de ratificación clínica*.

| Ficha | Prueba | Fuente(s) |
|---|---|---|
| HOM-14 | Belly press | PubMed 14564261 · PMC7734364 |
| ROD-04 | Cajón posterior | StatPearls NBK430726 |
| ROD-05 | Valgo forzado | Physiopedia Valgus_Stress_Test · StatPearls NBK431095 |
| ROD-06 | Varo forzado | StatPearls NBK560847 |
| ROD-10 | Zohlen · Compresión rotuliana | Physiopedia Patellar_Grind_Test · PMC5095938 |
| ROD-16 | Barrido · Bulge/stroke | Physiopedia Sweep_test · Effusion_tests_of_the_Knee |
| ROD-17 | Peloteo rotuliano | Physiopedia Ballottement_test · StatPearls NBK532279 |
| TOP-03 | Inversión · Talar tilt | StatPearls NBK538215 · PMC7853358 |
| TOP-04 | Eversión forzada | PMC7853358 |
| LUM-01 | Tamiz neurológico por raíz *(seguridad)* | Physiopedia Lumbar_Radiculopathy_Assessment · PMC6858271 |
| LUM-04 | Bragard | Physiopedia Bragard's_Sign · StatPearls NBK545299 |
| LUM-06 | Centralización · McKenzie | Physiopedia Centralisation · PMC4893951 (CPG APTA) |
| LUM-08 | FAIR · glútea profunda | Physiopedia Piriformis_Test · PMC10966759 |
| COD-02 | Mill | Physiopedia Mill's_Test |
| COD-03 | Maudsley | Physiopedia Lateral_Epicondylitis · PMC6193783 |
| DOR-02 | Compresión costal | Physiopedia Costochondritis · StatPearls NBK532931 |
| DOR-04 | Rotación torácica sentada | Physiopedia Trunk_Range_of_Motion · PMC3418115 |

**Quedan 15 fichas complementarias sin fuente** (ninguna vinculada a la app) — listadas en la matriz como `pendiente` para decisión clínica.

---

## 5. Matriz de aprobación clínica

`docs/exploracion_matriz_aprobacion_clinica.csv` — 147 filas, columnas: ID · Región · Prueba · Tipo · Prioridad · Vinculada_app · Tiene_fuente_publica · Fuentes · **Estado_aprobacion (todas `pendiente`)** · Observaciones.
Estados posibles para que el responsable clínico los asigne: `pendiente` · `aprobada` · `corregida` · `restringida`. Las variantes marcadas «no ejecutar» / «no de rutina» ya salen anotadas como no ejecutables en el lector.

---

## 6. Candados y lo que NO se tocó
- **NO** HSR, biblioteca de agentes físicos, PROTO_LIB, `seguridadClinica`, backend (`Codigo.gs`), reglas de Firebase, expedientes, `saveDB`, SOAP.
- **NO** merge a main. **NO** deploy. **NO** bump de versión.
- Sin PHI, sin credenciales, sin enlaces privados de Drive en el repo (el visor filtra `drive.google`/`docs.google`).

---

## 7. Pendiente antes de producción (requiere autorización de Carlos + ratificación clínica)
1. **Ratificación clínica** de las 147 fichas (llenar la matriz).
2. Al autorizar deploy: **bump sincronizado** `sw.js` CACHE + `window.APP_VERSION`; encabezados de caché para `exploracion.html`/`exploracion_clinica.json` en `firebase.json`; rebase sobre el main vigente.
3. Validación **EN VIVO** en Safari/WebKit (iPhone/iPad) y Android reales.

## 7-bis. Cierre técnico (2ª reauditoría de ChatGPT) — 5 pendientes resueltos
Tras revisar ChatGPT el PR #747 real, se reprodujeron y corrigieron:
1. **Service Worker — respuestas HTML y JSON separadas + error controlado.** El handler se reescribió `async`: cache-first; si falla y el recurso es **JSON** → `503 application/json` (NUNCA HTML); si es **HTML** → copia cacheada o `503 text/html`. **Ninguna rama resuelve `undefined`.** Cubre caché incompleta, actualización y primera instalación. *Prueba SW (cache-miss real con cache-buster): 3/3 — JSON ausente+offline→503 JSON (no HTML); HTML ausente+offline→503 HTML definido; online→200.*
2. **Referencias bibliográficas.** El iframe sigue en **origen nulo** (sin `allow-same-origin`); se añadió `allow-popups allow-popups-to-escape-sandbox` **solo** para que los enlaces de fuentes (`target=_blank rel=noopener`) abran en pestaña externa. No concede acceso a la app principal.
3. **Navegación clínica.** (a) Relación explícita nueva `componentes` en el **conjunto sacroilíaco** (`SIN-EXP-LUM-18` → Compresión/Distracción/Thigh thrust/Gaenslen/Sacral thrust) con selector «Maniobras del conjunto — elige una». (b) Al abrir una **ficha relacionada/componente** se **limpia el filtro de búsqueda** previo (`openRow`/`openFichaById`) para que nunca impida abrirla. (c) Las opciones que **agrupan varias técnicas** (7 opciones multi-ficha) exigen **selección explícita** antes de presentar una maniobra. *Prueba navegación: 6/6, 0 errores.*
4. **Evidencia.** 10 de las 15 complementarias recibieron **fuentes públicas verificadas pertinentes a la técnica**; las 5 restantes (Dynamic Labral Shear [no ejecutar], Puente, Perímetros, Godete/Fóvea, Cicatriz) quedan **`restringida`** en la matriz hasta comprobación clínica. Matriz final: **142 `pendiente` + 5 `restringida`** (0 fichas vinculadas a la app sin fuente). Nota de pertinencia donde aplica (p.ej. Uppercut = bíceps/SLAP, atribución a ratificar).
5. **Descripción del PR #747 corregida** (antes mostraba una ruta temporal por usar `gh api -f` en vez de `-F`; ahora lleva el informe real).

**Re-regresión tras el cierre:** node 7/7 · resolver región-estricta 20/20 (colisiones) · navegación 6/6 · SW separación 3/3 · 7 anchos×claro/oscuro 14/14 · (aislamiento embebido + SW-activo + regresión de la app 16/16 ya probados en REV.05 y no afectados por estos cambios). Candados #7 intactos.

## 8. Plan de reversión
El lector es **aditivo**. Revertir = quitar `exploracion.html`, `exploracion_clinica.json`, el bloque del lector en `index.html`, las entradas del SW y los 2 botones. Como nunca se despliega en esta entrega, el punto de reversión es simplemente **no fusionar el PR #747**. Si algún día se despliega, la reversión es `git revert` del merge (solo servibles; no toca datos).
