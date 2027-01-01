# REV04 · Parche de backend PROPUESTO — normalización por-campo del marcador de dosis (R04-07)

> **ESTADO: PROPUESTO, AISLADO, NO DESPLEGADO. Requiere autorización EXPRESA de Carlos.**
> No cambia contrato ni reglas de Firestore. No se puede desplegar desde Claude (el `Codigo.gs` que sirve
> producción vive en el editor de Apps Script de Carlos). Se entrega como texto + prueba de fixtures;
> Carlos decide si lo pega y hace Deploy → New version. **Sin migraciones masivas, sin bump, sin WIF.**

## Qué cambia respecto a REV03
REV03 ya propuso excluir del enlace del paciente los ejercicios de casa **sin dosis / con placeholder en
el campo `dosis`**. REV04 cierra el hueco que faltaba: el marcador ("Por definir" / "—" / "pendiente" /
"Por confirmar" / "S/D"…) también puede estar en un **campo estructurado** (`series`, `repeticiones`,
`tiempo`, `frecuencia`, `duracion`) con `dosis` vacía. El `_ejDosisPendienteSrv_` de REV03 hacía
`.filter(Boolean)` sobre esos componentes → `series:"Pendiente"` contaba como componente "real" → el
ejercicio se publicaba con una dosis que es un marcador, no una indicación. El cliente ya lo corrige
(`_ejDosisPendiente`, R04-07); este parche deja el servidor EXACTAMENTE igual → cliente y servidor coinciden.

## El parche (idéntico en los DOS sitios de `config/Codigo.gs getEjerciciosPublicos`)
1) Reemplazar la helper `_ejDosisPendienteSrv_` (la de REV03) por la versión por-campo (espejo EXACTO del
   cliente `_ejDosisPendiente`):
```js
function _ejDosisPendienteSrv_(ej) {
  if (!ej) return false;
  // Normaliza el marcador en TODOS los campos (no solo el principal). Conserva prescripciones antiguas
  // válidas por texto O por componentes reales (series/repeticiones/tiempo/frecuencia/duracion).
  var _ph = function (v) {
    var x = String(v == null ? '' : v).trim().toLowerCase();
    return (x === '' || x === 'por definir' || x === 'pendiente' || x === '[pendiente]' ||
            x === 'por confirmar' || x === '—' || x === '-' || x === 'n/a' || x === 'na' || x === 's/d');
  };
  var dReal = !_ph(ej.dosis);
  var comp = [ej.series, ej.repeticiones, ej.tiempo, ej.frecuencia, ej.duracion]
               .filter(function (x) { return !_ph(x); }).join(' ').trim();
  if (!dReal && !comp) return true;   // ni dosis real ni componentes reales → pendiente
  return false;
}
```
2) Los DOS `.filter(...)` de `getEjerciciosPublicos` NO cambian respecto a REV03 — siguen con la misma
   condición (ruta Sheet/activos ~L184 y ruta Firestore/migrados ~L278):
```js
.filter(ej => ej && (ej.estado || 'activo') === 'activo' && ej.privado !== true && ej.paraCasa !== false
              && !_ejDosisPendienteSrv_(ej))
```
La proyección de `media` (incluye `type`, `url`, `data` segura) NO cambia → el video se sigue
reconociendo/reproduciendo en `rutina.html`.

## Propiedades (invariantes, iguales a REV03)
- **Aditivo y conservador**: solo puede QUITAR de la publicación un casa-con-dosis-marcador; nunca agrega
  ni cambia datos; no borra nada del expediente (el ejercicio sigue, solo no se envía hasta completar dosis).
- **Idempotente**. **Sin cambio de contrato/reglas**. **Activo = migrado** (los dos sitios).
- **Conserva las rutinas válidas**: dosis antiguas válidas por texto O por componentes reales
  (p. ej. `series:"3" repeticiones:"15"`, o `series:"3"` con `tiempo:"pendiente"`) siguen publicándose.

## Prueba (reproducible, sin producción)
`node demos/flujo-ejercicios/backend/fixtures_publicacion.test.cjs` → **21 ✓ · 0 ✗** (9 casos que el
parche corrige). Incluye los casos R04-07 nuevos:
- `series:"Pendiente"` sin dosis → NO publica (antes publicaba).
- `repeticiones:"—"` sin dosis → NO publica (antes publicaba).
- `dosis:"Por confirmar"` / `dosis:"S/D"` → NO publica (antes publicaba).
- mixto `series:"3"` + `tiempo:"pendiente"` → SÍ publica (tiene componente real).

## Cómo aplicarlo (cuando Carlos lo autorice)
1. En Apps Script, reemplazar la función `_ejDosisPendienteSrv_` por la de arriba (si ya está la de REV03;
   si no, agregarla cerca del tope + las dos condiciones de `.filter`).
2. Deploy → New version. Verificar el enlace de un paciente de prueba cuyo ejercicio tenga un componente
   con placeholder: deja de aparecer hasta completar la dosis.
