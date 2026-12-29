# P-1 · Laboratorio de persistencia y permisos (REV.03)

Laboratorio **aislado** sobre el emulador Firebase `demo-sinergia-p1` (Auth + Firestore locales).
Expedientes 100 % sintéticos. **No se despliega. No toca producción, backend, Sheets, Storage,
reglas productivas ni pacientes reales.** `demos/**` está ignorado por Firebase Hosting; el pipeline
de GitHub Pages no publica esta carpeta. El preview clínico REV.02 permanece intacto y aislado.

## Dependencias (lock dentro de esta carpeta, NO en la raíz del repo)
- `node` 22 · `JDK` 21 · emulador Firestore `v1.22.0` (caché).
- `firebase-admin@14.7.0`, `firebase-tools@15.40.0` — fijadas en `package.json` + `package-lock.json`.
- `firebase-tools@16` exige JDK 25; por eso se fija **15.40.0** (compatible con JDK 21 y con el
  emulador Firestore v1.22.0 ya en caché).
- `node_modules/` **no se commitea** (`.gitignore`); el lock sí, para reproducir versiones exactas.

Instalar (una vez): `npm ci` (o `npm install`) desde `demos/p1-persistencia/`.

## Arrancar el laboratorio (4 procesos loopback)
```
# 1) Emulador Auth+Firestore (proyecto demo, offline, sin credenciales)
./node_modules/.bin/firebase emulators:start --only auth,firestore \
  --project demo-sinergia-p1 --config firebase.p1-demo.json

# 2) Variables SOLO-emulador para los procesos node (en otra terminal):
export EVARS="GCLOUD_PROJECT=demo-sinergia-p1 FIRESTORE_EMULATOR_HOST=127.0.0.1:8181 FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9199"

# 3) Fixtures de usuarios + backend del servicio (:8271):
env -u FIREBASE_CONFIG -u GOOGLE_APPLICATION_CREDENTIALS $EVARS node lab-setup.js
env -u FIREBASE_CONFIG -u GOOGLE_APPLICATION_CREDENTIALS $EVARS node emulador-p1.js   # deja corriendo

# 4) Vista de laboratorio de MISMO ORIGEN (:8361, proxy servidor→servidor al backend):
node lab-server.js      # abrir http://127.0.0.1:8361/
```

## Pruebas
```
node test-servicio-p1.js                                   # 454 (doble en memoria + HTTP loopback)
env -u FIREBASE_CONFIG -u GOOGLE_APPLICATION_CREDENTIALS $EVARS node test-emulador-real.js   # 140 (emulador real)
env -u FIREBASE_CONFIG -u GOOGLE_APPLICATION_CREDENTIALS $EVARS node test-emulador-extra.js  # 49  (integridad/idempotencia/CAS/límite/aislamiento)
```

## Arquitectura (resumen)
- `servicio-p1.js` (paquete): ACL por UID, contexto/actor/fuente construidos en servidor, ledger
  append-only con replay del motor congelado, CAS, idempotencia estricta, límite 50 (solo lab),
  bloqueo enclavado + liberación explícita. Sin dosis ni texto clínico libre.
- `emulador-p1.js` (paquete): `assertLocal` (solo `demo-sinergia-p1` + puertos exactos), store
  transaccional Firestore (cabeza + eventos), HTTP estricto `:8271`, token Bearer verificado
  (`verifyIdToken` con `checkRevoked`), Firestore directo denegado por reglas aisladas.
- `firestore.p1-demo.rules`: `allow read,write: if false` (todo directo denegado; sólo Admin SDK).
- `lab-view.html` + `lab-server.js` (añadidos de laboratorio): vista de mismo origen conectada al
  seguimiento; tokens solo en memoria; textos «Guardando…», «Guardado en laboratorio», «No guardado.
  Reintentar o recargar», «Sin permiso»; nunca falso éxito. No pasa tokens ni PHI a ningún iframe.

Ver `MAPEO_IDENTIDAD_REAL.md` para el diseño (no habilitado) del salto a identidad real, y
`EVIDENCIA_REV03.md` para resultados exactos.
