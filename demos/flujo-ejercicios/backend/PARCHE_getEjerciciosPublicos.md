# PARCHE AISLADO DE BACKEND — defensa en profundidad del filtro de publicación (REV02 §G)

> **ESTADO: PROPUESTO, NO DESPLEGADO. Requiere autorización de Carlos para aplicarlo al `Codigo.gs` EN VIVO.**
> No es un cambio de contrato ni de reglas. No toca Firestore rules. No se puede desplegar desde Claude
> (el `Codigo.gs` que sirve producción es el del editor de Apps Script de Carlos; el repo va atrasado).
> Este parche se entrega como texto + prueba de fixtures; Carlos decide si lo pega y hace Deploy → New version.

## Qué resuelve (por qué, con evidencia)

La capa CLIENTE ya garantiza que una "casa sin dosis" nazca como **borrador** (`estado:'borrador'`,
`pendienteDosis:true`) → el filtro de publicación (`estado==='activo'`) ya la excluye. **Pero** un
ejercicio **LEGADO** subido ANTES del fix P0-02 puede estar en Sheet/Firestore como
`{estado:'activo', paraCasa:true, dosis:'' | 'Por definir'}` → el servidor `getEjerciciosPublicos`
**hoy lo publicaría** (su filtro no mira la dosis). Esto es exactamente la clase de fuga que el
encargo pide cerrar también del lado del servidor, como **cinturón y tirantes**.

El filtro actual (DOS sitios idénticos en `config/Codigo.gs`: ~L184 ruta Sheet/activos y ~L278 ruta
Firestore/migrados) es:

```js
.filter(ej => ej && (ej.estado || 'activo') === 'activo' && ej.privado !== true && ej.paraCasa !== false)
```

## El parche (idéntico en los DOS sitios)

1) Agregar UNA helper pura cerca del tope de `Code.gs` (p. ej. junto a las demás utilidades). Espeja
   `_ejDosisPendiente` del cliente (misma lista de placeholders), de modo que cliente y servidor
   coincidan:

```js
// [REV02] Defensa en profundidad: una tarea de CASA sin dosis real (vacía o placeholder) NO es
// publicable al paciente, aunque un registro LEGADO haya quedado estado:'activo'. Espeja
// _ejDosisPendiente del cliente. Solo aplica a paraCasa (una "solo clínica" nunca se publica igual).
function _ejDosisPendienteSrv_(ej) {
  if (!ej) return false;
  var d = String(ej.dosis || '').trim().toLowerCase();
  var comp = [ej.series, ej.repeticiones, ej.tiempo, ej.frecuencia, ej.duracion].filter(Boolean).join(' ').trim();
  if (!d && !comp) return true;
  return (d === 'por definir' || d === 'pendiente' || d === '[pendiente]' || d === '—' || d === '-' || d === 'n/a' || d === 'na');
}
```

2) En los DOS `.filter(...)` de `getEjerciciosPublicos`, añadir la condición de dosis:

```js
.filter(ej => ej && (ej.estado || 'activo') === 'activo' && ej.privado !== true && ej.paraCasa !== false
              && !_ejDosisPendienteSrv_(ej))
```

## Por qué es seguro

- **Aditivo y conservador**: solo puede QUITAR de la publicación un ejercicio de casa sin dosis real;
  nunca agrega ni cambia datos. No borra nada del Sheet/Firestore (el ejercicio sigue en el expediente,
  simplemente no se envía hasta que el fisio complete la dosis — igual que el borrador del cliente).
- **Idempotente**: aplicar dos veces no cambia el resultado.
- **Sin cambio de contrato/reglas**: `getEjerciciosPublicos` mantiene su forma de respuesta
  (`{ok, nombre, ejercicios:[...]}`). No toca `firestore.rules` ni `storage.rules`.
- **Activo = migrado**: se aplica a los DOS sitios (Sheet y Firestore) para que no haya asimetría.
- **Alineado con el cliente**: `_ejEnRutina`/`_ejServerPub`/`_ejDosisPendiente` del front ya usan esta
  misma lógica; el parche cierra el hueco del LEGADO en el servidor.

## Prueba

`node demos/flujo-ejercicios/backend/fixtures_publicacion.test.cjs` — fixtures que comparan el filtro
ANTES (actual) vs DESPUÉS (con el parche): demuestra que el parche excluye la casa-sin-dosis/placeholder
legada y conserva idéntico todo lo demás (casa con dosis, solo-clínica, privado, no-activo).

## Cómo aplicarlo (cuando Carlos autorice)

1. En el editor de Apps Script, pegar la helper `_ejDosisPendienteSrv_` una sola vez.
2. Añadir `&& !_ejDosisPendienteSrv_(ej)` en los DOS `.filter(...)` de `getEjerciciosPublicos`.
3. Deploy → New version.
4. (Opcional) verificar con un paciente de prueba que un ejercicio legado de casa sin dosis deja de
   aparecer en el link, y que los válidos siguen igual.
