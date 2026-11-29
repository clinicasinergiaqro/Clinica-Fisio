# SINERGIA — Reporte final de la actualización estética (validación técnica)

> Rama `claude/redesign-ux-ui-v2` · PR #603 en **BORRADOR**. **No fusionada · No desplegada.**
> Para revisión de ChatGPT y tu autorización expresa. Fecha: 2026-11-29 · Versión `v1-2026-11-29a`.

## Commit candidato y ramas
- **`claude/deploy-estetica-29a` → commit `4271579` (PARA FUSIONAR al autorizar).** Un solo commit
  desde `main` que toca **exactamente los 7 archivos** acordados; sin prototipos ni docs internos.
- `claude/redesign-ux-ui-v2` (PR #603, borrador) = registro completo con el historial del rediseño.
  Los 7 archivos de producción son **byte-idénticos** en ambas ramas.
- Base de producción (retorno): `origin/main` **`5fd4787`** (`v1-2026-11-27a`, incluye fix #604), reconfirmada.

## Comprobaciones finales pre-despliegue (ChatGPT) — TODAS OK
1. **Actualización REAL 27a→29a (aislado) con datos sembrados: OK ✓.** Con el SW viejo de `main` (27a) se
   sembró borrador + IndexedDB + localStorage + cola de sincronización; tras actualizar a 29a: **todos
   intactos**, caché vieja borrada (solo shell), capa visual precacheada. (`swupd_test.mjs`, exit 0.)
2. **Recuperación de recurso visual que no se cachea en la instalación: CORREGIDO y OK ✓.** El handler de
   mismo origen de `sw.js` ahora **re-cachea** lo recuperado de red → una capa que no entró se **auto-sana**
   (disponible offline tras el primer fetch con red). Verificado borrando un recurso y reponiéndolo.
3. **Cambio de producción LIMPIO acotado a 7 archivos:** rama `claude/deploy-estetica-29a` (1 commit, 0 internos).
4. **`main` reconfirmado `5fd4787`** y procedimiento de reversión conservado (`REVERSION.md`).

## Resultado de pruebas (entorno aislado; cada suite falla con exit≠0 si algo falla)
- **12 suites del proyecto (`pruebas/*.test.js`): TODAS OK** — 135 asserts, 0 fallos (motor biomecánico intacto).
- **Sintaxis inline `index.html` (vm.Script): 9 bloques, 0 errores.** `node --check` sw.js + sinergia_v2.js OK.
- **Regresión visual `verify_final.mjs`: TODO OK ✓ (exit 0, 0 errores de página).** Login, Agenda, Biblioteca de
  Protocolos, Biomecánica (con herramientas), Dermato (alta+SOAP), Estudios/Ejercicios/Reporte, Seguridad clínica
  (expediente+SOAP), Guardar alcanzable.
- **`scrollspy_test.mjs`: OK ✓ (exit 0).** S→O→A→P y P→A→O→S por desplazamiento + navegación por tap.
- **`stress_scrollspy.mjs`: 17/17 OK ✓ (exit 0).** Reset entre sesiones (cambio de paciente, SOAP consecutivos,
  salir/volver) → NO conserva la letra anterior; `aria-current` único; un solo `.v2-soapnav` (sin duplicar); el lock
  del scroll suave no impide actualizar después; dermato; **no se pierde texto al navegar**; FAB original permanece
  en el DOM.
- **`sw_test.mjs` (service worker real, aislado): OK ✓ (exit 0).** Ver PWA abajo.

## Resultado de actualización PWA / Service Worker (aislado, con SW real)
- **Caché nueva `sinergia-shell-v1-2026-11-29a` creada**; **caché vieja `v1-2026-11-27a` eliminada** — `activate`
  solo borra cachés del SHELL (Cache API), **nunca IndexedDB, localStorage ni colas** → borradores y datos clínicos
  se conservan en la actualización.
- **Los 4 recursos visuales quedan en caché** (precache del SHELL con `fetch` `no-store`).
- **Instalación PARCIAL resiliente:** con los CDN externos bloqueados (red mala simulada), los recursos locales
  igual se cachean y la app queda utilizable; un recurso de reskin que no baje **no rompe** la app (la capa es
  aditiva; se re-cachea al primer uso con red).
- **La app abre SIN conexión** tras instalar.
- **Revalidación de capas:** se añadió `Cache-Control: no-cache, must-revalidate` para `sinergia_*.css|js` en
  `firebase.json` (como `index.html`/`sw.js`) → ninguna caché HTTP vieja sirve una capa desactualizada junto a un
  HTML nuevo. Las protecciones `esSeguroRecargar()` y `_recargarConShellLimpio()` del `index.html` **no se tocaron**.

## Archivos que Firebase publicará (producción)
Cambio acotado a **7 archivos**: `index.html`, `sw.js`, `firebase.json`, `sinergia_v2.css`, `sinergia_v2.js`,
`sinergia_fidelidad.css`, `sinergia_fidelidad.js`. Los 4 de raíz **coinciden byte a byte** con los de integración.
Además se publican los ya existentes (rutina.html, manifest.webmanifest, protocolos.json, medidor-biomecanico.js).
**NO se publica** nada interno: `redesign/**`, `redesign-v2/**` (prototipos, stubs, pacientes ficticios, docs,
pruebas), `scratchpad/**`, `config/**`, `docs/**`, `CLAUDE.md`, contrato interno — todos en `ignore` de `firebase.json`.
(Recomendado al fusionar: **squash merge**, para no llevar el historial de prototipos a `main`.)

## No se modifican expedientes ni estructura de datos
- `index.html` vs `main` = **solo** 4 inclusiones de presentación + bump de versión (0 líneas ajenas al reskin).
- La capa (sinergia_v2.js + sinergia_fidelidad.js): **0 `saveDB`/Firestore/`.set(`/`localStorage.setItem`/red** —
  verificado. Reutiliza nodos y reenvía clicks al control real; no recrea formularios ni toca valores.
- No se tocó: backend, Firestore, reglas, Sheets, Apps Script, ni los avisos personalizados (`renderAgenda`,
  `_sugVisiblePara`, `_computarBannerPendientes`, `_montarBannerPendientes`, `_fsPidsNotasActivo`, etc. intactos).
  El CSS de la capa **no oculta** ningún aviso/banner/sugerencia/seguridad (solo oculta el FAB en expediente con
  `visibility:hidden` dejándolo en el DOM, y la wordmark del login).

## Correcciones de esta ronda (solo defectos de presentación)
- **Scrollspy robusto:** nivel módulo, **un solo** par de listeners (sin duplicar), guarda cuando el SOAP no está
  activo, **`aria-current`** en el activo, reset de la letra al abrir una nota nueva (lleva la nota al inicio = S),
  re-scan tras el lock del scroll suave, refs resueltas en vivo (sin obsoletas).
- **De-emoji acotado:** `deEmojiEl` ahora **conserva** el símbolo si no hay icono equivalente en el mapa (protege
  indicadores de estado, signos de pruebas y etiquetas de acción). La quita de emoji solo sustituye cuando hay icono.
- **Modo oscuro** del SOAP y **chip de versión** discreto (ya en la ronda anterior).

## Procedimiento de reversión
Capa **aditiva**. Revertir (si ya desplegado) = borrar las 4 líneas del `index.html`, borrar los 4 archivos de raíz,
quitar las 4 entradas del `SHELL` de `sw.js`, bump de `CACHE`+`APP_VERSION`, redeploy. **No borra expedientes,
sesiones ni borradores; no altera el backend.** No revertir con algo que elimine correcciones ajenas llegadas a
`main`. Baseline de retorno: `origin/main` (reconfirmar el commit justo antes de fusionar). Detalle en
`redesign-v2/integration/REVERSION.md`.

## Limitaciones pendientes (honesto)
- **Backend real NO validado por stubs.** Las pruebas de escritura corren en una réplica con Firebase **falso** y
  datos ficticios. El guardado/sincronización reales **no cambian** (mismo código que hoy; `index.html` solo gana
  4 líneas de presentación), pero su validación end-to-end con la base real se hace **en el equipo tras desplegar**,
  como siempre.
- **Teclado:** la prueba comprueba que *Guardar* es **alcanzable por scroll**; **no** representa un teclado físico
  abierto en iOS/Android (a verificar en el dispositivo).
- **Actualización PWA desde una instalación previa real** (27a→29a con borradores vivos en un iPhone instalado):
  se validó el mecanismo del SW en aislado; la actualización en el dispositivo real se confirma tras autorizar.
- **Icono de instalación:** se conserva el logo oficial externo actual (sin cambios). Iconos locales 180/192/512 px
  = optimización posterior independiente.

## VEREDICTO
**APTO para desplegar la actualización ESTÉTICA**, con la condición de verificar en el iPhone, tras el despliegue:
teclado físico, actualización PWA desde la versión instalada y el guardado real end-to-end (que no cambian de código).
Base del veredicto: el diff prueba que la lógica clínica (guardado, sync, permisos, avisos, estructura) **no se
altera**; las 36 comprobaciones automáticas (12 suites + inline + 4 suites del reskin) pasan con exit 0.

**No fusionar ni ejecutar Firebase Hosting hasta tu autorización expresa.** Al autorizar: verificar el workflow de
despliegue, la versión realmente publicada y la actualización desde el celular. La mejora **funcional** del SOAP
(clics rápidos, fuerza, movilidad, análisis, tratamientos) se hará después, en una rama independiente.
