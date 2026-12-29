# P-1 · Diseño (NO habilitado) del mapeo de identidad real e inmutable

**Estado: DISEÑO. Nada de esto se implementa, habilita ni conecta en REV.03.** El laboratorio
usa exclusivamente identidades sintéticas (`DEMO-01/02/03`, `DEMO-EP-01/02/03`, `derecha/izquierda`,
rutas piloto) y UIDs ficticios del Auth Emulator. Este documento describe cómo sería el salto a
identidad real y qué requiere autorización humana previa. No sustituye la ratificación clínica ni la
autorización de publicación, que permanecen separadas.

## 1. Clave de identidad inmutable (propuesta)

La línea de tiempo longitudinal debe anclarse a una clave **estable e inmutable** compuesta por 4
partes, igual que en el laboratorio (`[schema, caseId, episodeId, side, routeId]`), pero con fuentes
reales:

| Parte | Fuente real propuesta | Regla |
|---|---|---|
| **paciente** | `expediente.id` (`p…` activo · `mig_pac_…` migrado). | Id estable del documento, **nunca** el nombre, teléfono ni índice de lista. |
| **episodio** | **Id inmutable NUEVO a acuñar** por episodio clínico. | Ver §2. **Prohibido** el índice de `motivosAnteriores` (es mutable y reordenable). |
| **lateralidad** | `derecha` · `izquierda` · `bilateral` (normalizada). | Derivada del motivo/zona, congelada al abrir el episodio. |
| **ruta** | `routeId` del catálogo P-1 (6 pilotos). | Selección explícita del fisio; no se infiere de `planTto` ni del dx. |

**Prohibido como clave (orden REV.03):** índice de `motivosAnteriores`, nombre del paciente, URL,
token, `planTto`. Son mutables, reordenables, personales o derivados → romperían la continuidad o
filtrarían PHI.

## 2. El problema del `episodeId` inmutable (punto que requiere autorización)

Hoy la app **no** tiene un identificador estable de episodio: los motivos anteriores viven en un
**array `motivosAnteriores`** (acceso por índice, reordenable al archivar un motivo) y el motivo
actual vive suelto en `motivo`. Un índice de array **no** es inmutable.

**Propuesta (a autorizar):** al abrir/archivar un episodio, acuñar un `episodioId` opaco y estable
(p. ej. `ep_<uuid>`), guardado dentro del propio objeto de motivo, y migrar los episodios existentes
asignándoles uno **sin reordenar ni perder** historial. Esto es un cambio de modelo de datos del
expediente real → **requiere diseño de migración, pruebas de compatibilidad y autorización explícita
de Carlos.** No se auto-migra. No se toca en REV.03.

## 3. Autorización y permisos (server-side)

- **Fuente autorizada de usuarios/roles hoy (a verificar, no inventar):** `ROLES_POR_CORREO`
  (front, `index.html`), `isWriter()` de `config/firestore.rules`, `config/storage.rules`, y
  `ROLES_BACKEND` de `config/Codigo.gs`. El checklist de despliegue (`docs/CHECKLIST_DESPLIEGUE.md`)
  es el roster único. **Estos archivos deben verificarse con la fuente autorizada antes de cualquier
  habilitación; si alguno no está en el repo, no se inventa.**
- **Hueco real:** ese modelo concede escritura por **rol global** (cualquier `isWriter` escribe
  cualquier expediente); **no** hay ACL por-paciente/por-episodio como la del laboratorio
  (`roles[uid].cases`). Un P-1 real con separación por caso exigiría **reglas Firestore nuevas** y/o
  verificación server-side de pertenencia. Es un **punto que requiere autorización y diseño de
  seguridad**, no una activación.
- **NO** hardcodear los roles sintéticos (`FISIO-DEMO-01`, `p1-demo-*`) en producción. Son fixtures.
- El token se verifica **siempre en servidor** (`verifyIdToken(token, checkRevoked=true)`), nunca se
  confía en claims/actor enviados por el cliente (el laboratorio ya lo hace: el actor se deriva del
  UID server-side, el cliente no puede inyectarlo → probado con `422` al enviar `actor`).

## 4. Colección y reglas reales (propuesta, a autorizar)

- Colección **separada** de la clínica (p. ej. `p1Timelines/{idInmutable}` + subcolección
  `events/NNN` append-only), con `allow read,write: if false` directo y **todo** escrito por un
  servicio con Admin SDK que aplica la ACL ANTES del acceso (idéntico al laboratorio). **No** tocar
  `pacientes/`, `sesiones/`, Sheets ni Storage productivos.
- Mantiene integridad (replay del motor congelado, CAS, idempotencia, límite por diseño) y bloqueo de
  seguridad (alarma/conflicto enclavado, liberación explícita).

## 5. Puntos que requieren autorización futura (lista exacta)

1. Acuñar y migrar `episodioId` inmutable en el expediente real (cambio de modelo + migración).
2. Diseñar y desplegar **reglas/verificación server-side de ACL por paciente/episodio** (hoy no existe).
3. Confirmar la **fuente autorizada** de usuarios/roles y su política, verificada contra
   `firestore.rules` / `Codigo.gs` / `CHECKLIST_DESPLIEGUE.md` vigentes (no inventar).
4. Definir la **colección real** y su separación de los datos productivos, con copia/rollback.
5. Pruebas de **compatibilidad y migración** + físicas (iPhone/iPad/Safari) antes de cualquier uso.
6. **Ratificación clínica** de protocolos/dosis y **autorización de publicación**: independientes.

Hasta que todo lo anterior esté autorizado y probado, P-1 permanece como **laboratorio aislado**:
sin pacientes reales, sin backend productivo, sin credenciales reales, sin despliegue.
