# SINERGIA — Actualización estética DEFINITIVA (preparada, sin desplegar)

> Rama `claude/redesign-ux-ui-v2` · PR #603 en **borrador**.
> **NO fusionada · NO desplegada.** Lista para revisión de ChatGPT + tu autorización.
> Fecha de preparación: 2026-11-29 · Versión: `v1-2026-11-29a`.

## 0) Resumen
La capa visual V2 + fidelidad (ChatGPT) quedó **integrada sobre la app REAL** (ya no sobre una
réplica). Es **100 % presentación**: la app real solo gana 4 inclusiones de CSS/JS y un bump de
versión. Cero cambios a datos, guardado, autenticación, sincronización, permisos, SOAP, motivos,
valoraciones, biomecánica, dermato, estudios, protocolos, ejercicios o reportes.

Se corrigió además el **scrollspy S/O/A/P** (la letra activa ahora sigue el apartado visible) y
el **modo oscuro** del SOAP (tarjetas que quedaban blancas con texto claro).

## 1) Respaldo / commit exacto previo (punto de retorno)
- **Producción actual (live) = `origin/main` @ `5fd4787`** (`v1-2026-11-27a`, incluye el fix #604).
  Ese es el estado al que se vuelve si hay que revertir.
- La rama ya **incorporó `main` (#604)** por merge limpio (sin conflictos); no se perdió ninguna
  corrección de producción.

## 2) Diff EXACTO que llegaría a producción (vs `origin/main`)
Solo 3 archivos modificados + 4 archivos nuevos. **16 líneas** en los 3 modificados.

- **`index.html`** — +6 líneas (4 inclusiones `<link>/<script>` de la capa, con comentarios) y el
  bump `APP_VERSION` `v1-2026-11-27a` → `v1-2026-11-29a`. **No se tocó ninguna otra línea**
  (verificado: 0 líneas `+` ajenas al reskin).
- **`sw.js`** — bump `CACHE` a `v1-2026-11-29a` + 4 entradas al `SHELL`
  (`sinergia_v2.css/js`, `sinergia_fidelidad.css/js`) para precache/offline.
- **`firebase.json`** — 4 `ignore` nuevos (`redesign/**`, `redesign-v2/**`, `scratchpad/**`,
  `SINERGIA_Contrato_Clinico_Compartido.md`) para que lo interno **NO se publique**.
- **Nuevos en raíz (se publican):** `sinergia_v2.css`, `sinergia_v2.js`,
  `sinergia_fidelidad.css`, `sinergia_fidelidad.js`.

El diff literal de los 3 archivos está en `scratchpad/diff_prod.txt` (efímero; regenerable con
`git diff origin/main -- index.html sw.js firebase.json`).

### Qué se PUBLICA (hosting) vs qué NO
- **Publica (raíz, servible):** index.html, sw.js, rutina.html, manifest.webmanifest,
  protocolos.json, medidor-biomecanico.js, **sinergia_v2.css/js, sinergia_fidelidad.css/js**.
- **NO publica (ignorado):** `redesign/**`, `redesign-v2/**` (prototipos, stubs, datos ficticios,
  docs internos), `scratchpad/**`, `config/**`, `docs/**`, `CLAUDE.md`, contrato interno, etc.

## 3) Manifest / iconos / service worker / caché
- `manifest.webmanifest` y el `apple-touch-icon`: **SIN cambios** → el icono de instalación sigue
  siendo el logo oficial de Sinergia y el color de marca `#1B3A6B`.
- `sw.js`: bump de `CACHE` + los 4 recursos en el `SHELL` → al desplegar, el auto-update detecta
  la versión nueva y **re-precachea** la capa; los dispositivos reciben el diseño **sin perder
  datos ni borradores** (el mecanismo de guardado/respaldo local/IndexedDB no se tocó).

## 4) Resultados de pruebas (entorno aislado, réplica con Firebase stub, datos ficticios)
Construida con `redesign/harness/build_replica.py` **desde el `index.html` real ya integrado**.
- **Regresión funcional (`verify_final.mjs`): TODO OK ✓ · 0 errores de página.**
  Arranca a Agenda; Biblioteca de Protocolos carga; Biomecánica abre con herramientas; Dermato
  (alta + SOAP) con estética nueva; Estudios/Ejercicios/Reporte abren; Seguridad clínica visible
  (expediente + SOAP); botón Guardar del SOAP alcanzable.
- **Scrollspy (`scrollspy_test.mjs`): SCROLLSPY OK ✓.** Al desplazar a O/A/P/S la letra activa
  sigue el apartado visible; el tap sigue navegando.
- **Checks visuales (capturas 390px):** barra S/O/A/P sticky con letra activa correcta;
  encabezados no tapan campos; chip de versión discreto (no estorba); FAB no obstruye (se oculta
  con sesión activa y el acceso "Nueva sesión" reenvía al botón real); aviso "Todo sincronizado"
  visible; **modo oscuro corregido** (tarjetas oscuras, etiquetas legibles); **modo claro intacto**.
- Sintaxis: `node --check sw.js` y `sinergia_v2.js` OK; `firebase.json` JSON válido.

## 5) Confirmación: NO se modifican expedientes ni estructura de datos
El diff de `index.html` vs `main` contiene **solo** las 4 inclusiones de presentación y el string
de versión. No hay cambios en funciones, esquemas, reglas de guardado ni campos. Se conservan
íntegros: autenticación, guardado, sincronización, expedientes, borradores, Google Calendar,
avisos, sugerencias de anamnesis, pendientes por terapeuta, pacientes sin asignación, atención
compartida, pacientes migrados, biomecánica, dermatofuncional, estudios, protocolos, ejercicios,
reportes y permisos.

## 6) Procedimiento de REVERSIÓN (dos niveles)
- **Antes de desplegar:** no hacer nada (producción = `main`, intacta).
- **Si ya se desplegó y se quiere quitar el diseño:** la capa es **aditiva**. Revertir =
  (a) borrar las 4 líneas `<link>/<script>` del `index.html`, (b) borrar los 4 archivos de raíz,
  (c) quitar las 4 entradas del `SHELL` de `sw.js`, (d) bump de `CACHE`+`APP_VERSION` a una versión
  nueva, (e) redeploy. La app queda EXACTA a como está hoy. (Detalle en
  `redesign-v2/integration/REVERSION.md`.) Nada de esto toca datos.

## 7) Qué falta (requiere tu decisión expresa — NO se hará solo)
1. **Revisión de ChatGPT** del diff de producción (sección 2).
2. **Tu autorización expresa de despliegue.** Al autorizar: marcar PR #603 como "listo",
   revisar que solo lleguen a producción los archivos de la sección 2, fusionar a `main` → el CI
   despliega a Firebase Hosting (bump de caché incluido) → los equipos reciben la actualización.
3. **Segunda etapa (aparte, otro día):** mejora FUNCIONAL del SOAP (clics rápidos, fuerza 0–10,
   movilidad/biomecánica, hallazgos, razonamiento, tratamientos, objetivos, continuidad, SOAP
   dermato, tiempo de documentación). **No se mezcla con esta actualización estética.**
