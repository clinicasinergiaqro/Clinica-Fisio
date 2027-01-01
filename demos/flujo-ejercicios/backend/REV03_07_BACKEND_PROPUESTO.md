# REV03 · Parche de backend PROPUESTO — defensa en profundidad del filtro de publicación

> **ESTADO: PROPUESTO, AISLADO, NO DESPLEGADO. Requiere autorización EXPRESA de Carlos.**
> No cambia contrato ni reglas de Firestore. No se puede desplegar desde Claude (el `Codigo.gs` que
> sirve producción es el del editor de Apps Script de Carlos). Se entrega como texto + prueba de fixtures;
> Carlos decide si lo pega y hace Deploy → New version. **Sin migraciones masivas.**

## Objetivo (REV03 §5)
Cerrar el riesgo de que un ejercicio ANTIGUO, marcado `estado:'activo'` y `paraCasa:true` pero **sin
dosis real** (vacía o placeholder), llegue al paciente por el enlace directo `rutina.html`. La capa
cliente ya lo evita en ejercicios NUEVOS (nacen `borrador`); el parche cubre el legado en el servidor,
en los **dos** caminos: Sheet y Firestore.

## El parche (idéntico en los DOS sitios de `config/Codigo.gs getEjerciciosPublicos`)
1) Una helper pura cerca del tope (espeja `_ejDosisPendiente` del cliente → cliente y servidor coinciden):
```js
function _ejDosisPendienteSrv_(ej) {
  if (!ej) return false;
  var d = String(ej.dosis || '').trim().toLowerCase();
  var comp = [ej.series, ej.repeticiones, ej.tiempo, ej.frecuencia, ej.duracion].filter(Boolean).join(' ').trim();
  if (!d && !comp) return true;                                  // sin dosis ni componentes
  return (d === 'por definir' || d === 'pendiente' || d === '[pendiente]' || d === '—' || d === '-' || d === 'n/a' || d === 'na');
}
```
2) En los DOS `.filter(...)` de `getEjerciciosPublicos` (ruta Sheet ~L184 y ruta Firestore ~L278):
```js
.filter(ej => ej && (ej.estado || 'activo') === 'activo' && ej.privado !== true && ej.paraCasa !== false
              && !_ejDosisPendienteSrv_(ej))
```
La proyección de `media` (incluye `type`, `url`, `data` segura) NO cambia → el video se sigue
reconociendo/reproduciendo en `rutina.html`.

## Propiedades
- **Aditivo y conservador**: solo puede QUITAR de la publicación un casa-sin-dosis; nunca agrega ni
  cambia datos; no borra nada del expediente (el ejercicio sigue, solo no se envía hasta completar dosis).
- **Idempotente**. **Sin cambio de contrato/reglas**. **Activo = migrado** (los dos sitios).
- **Conserva las rutinas válidas**: dosis antiguas válidas por texto O por componentes (series/reps/
  tiempo/frecuencia/duración) siguen publicándose.

## Prueba (reproducible, sin producción)
`node demos/flujo-ejercicios/backend/fixtures_publicacion.test.cjs` → **17/17**. Cubre: casa con dosis
(texto y compuesta), borrador nuevo, casa-sin-dosis legada (activo), placeholders «Por definir»/«—»/
«pendiente»/«[pendiente]», solo-clínica, privado, no-activo, **dosis antigua válida por componentes**,
**marcador estructurado**, **proyección de video (media.type) preservada**. Invariantes verificados: el
parche NUNCA publica algo antes oculto (solo excluye); corrige los legados de casa-sin-dosis; lo válido
no cambia.

## Estrategia de REVERSIÓN
El parche son DOS líneas `&& !_ejDosisPendienteSrv_(ej)` + una helper. Revertir = quitar esas dos
condiciones (y opcionalmente la helper) y Deploy → New version. No deja estado persistente: es un filtro
de LECTURA; ningún dato se migró ni se borró, así que revertir restaura el comportamiento exacto anterior
al instante, sin tocar Sheet ni Firestore.

## Aplicación (cuando Carlos autorice)
1. Pegar `_ejDosisPendienteSrv_` una vez en el editor de Apps Script.
2. Añadir `&& !_ejDosisPendienteSrv_(ej)` en los DOS `.filter(...)`.
3. Deploy → New version.
4. Verificar con un paciente de prueba: un legado de casa sin dosis deja de aparecer en el link; los
   válidos siguen igual; el video se reproduce.
