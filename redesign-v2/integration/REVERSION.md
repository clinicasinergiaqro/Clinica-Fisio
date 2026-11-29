# Procedimiento de reversión — Rediseño V2 (capa de presentación)

> El rediseño V2 + fidelidad es **100 % aditivo y de presentación**: CSS/JS que
> NO escriben a Firestore/Sheet/Storage, NO llaman `saveDB`, NO tocan colas de
> sync, datos, reglas ni estructura. Reversión trivial y total.

## Estado actual (rama `claude/redesign-ux-ui-v2`, 2026-11-29, `v1-2026-11-29a`)
La capa YA está **integrada sobre la app real** (preparada para despliegue, NO desplegada).
Lo que cambió respecto a `origin/main`:
- `index.html`: **4 líneas** antes de `</head>` (2 `<link>` + 2 `<script defer>`) + bump `APP_VERSION`.
- `sw.js`: bump `CACHE` + 4 recursos en el `SHELL`.
- `firebase.json`: 4 `ignore` nuevos (internos no se publican).
- Nuevos en raíz (servibles): `sinergia_v2.css`, `sinergia_v2.js`,
  `sinergia_fidelidad.css`, `sinergia_fidelidad.js`.

Fuentes internas (no servidas): `redesign-v2/integration/*.tpl`, `gen_css.py`,
`build_v2.py`, `*.mjs` (pruebas), `*.md` (gobernanza).

## Revertir ANTES de desplegar
Producción = `origin/main`, **intacta**. No hay nada que revertir en vivo.
Para descartar la rama entera: `git branch -D claude/redesign-ux-ui-v2`.

## Revertir DESPUÉS de desplegar (si se quiere quitar el diseño ya en vivo)
La capa es aditiva; quitar deja la app EXACTA a hoy. Pasos:
1. Borrar del `index.html` las 4 líneas entre los comentarios
   `<!-- SINERGIA V2 · RESKIN ... -->` y `<!-- SINERGIA FIDELIDAD ... -->`.
2. Borrar de raíz: `sinergia_v2.css`, `sinergia_v2.js`, `sinergia_fidelidad.css`,
   `sinergia_fidelidad.js`.
3. Quitar del `SHELL` de `sw.js` esas 4 entradas.
4. Bump de `CACHE` (sw.js) y `APP_VERSION` (index.html) a una versión nueva.
5. Redeploy. El auto-update sirve el `index.html` sin la capa → apariencia original.
No hay estado persistido por el reskin; no deja rastro en datos ni en la caché de pacientes.

## Verificación de que no se tocaron expedientes
- La capa es CSS/JS de presentación: 0 rutas de guardado tocadas.
- El diff de `index.html` vs `main` = **solo** las 4 inclusiones + el string de versión
  (verificado: 0 líneas `+` ajenas al reskin).
- Pruebas en réplica con **stub de Firebase sin red** y datos sintéticos: imposible escribir a
  una base real.
- Comprobación: `grep -nE "saveDB|firestore|claudeFsMerge|\.set\(|localStorage\.setItem" sinergia_v2.js sinergia_fidelidad.js` → sin escrituras clínicas.
