# LEEME — Candidato integrado P-1 (REV.04)

**Solo laboratorio / emulador. Datos 100% sintéticos. No se despliega. No toca `index.html` del repo.**

## Requisitos
- Node 22, Python 3.13 + Playwright, Chromium en `/opt/pw-browsers/chromium` (`CHROMIUM_PATH`).
- `firebase-tools@15.40.0` + `firebase-admin` instalados en `demos/p1-persistencia/node_modules` (no versionado). JDK 21.
- Las suites y el servidor integrado se ejecutan con `NODE_PATH` apuntando a ese `node_modules`.

## 1) Emuladores
```
cd demos/p1-persistencia
env -u FIREBASE_CONFIG -u GOOGLE_APPLICATION_CREDENTIALS GCLOUD_PROJECT=demo-sinergia-p1 \
  node_modules/.bin/firebase emulators:start --project demo-sinergia-p1 \
  --config firebase.p1-demo.json --only auth,firestore
```
Auth `127.0.0.1:9199`, Firestore `127.0.0.1:8181`, reglas deny-all (`allow read,write: if false`; el Admin SDK las omite → el ACL vive en código, en identity-gate).

## 2) Env común para clientes del emulador
```
EMU="env -u FIREBASE_CONFIG -u GOOGLE_APPLICATION_CREDENTIALS \
  GCLOUD_PROJECT=demo-sinergia-p1 FIRESTORE_EMULATOR_HOST=127.0.0.1:8181 \
  FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9199 \
  NODE_PATH=$(pwd)/../p1-persistencia/node_modules"
```

## 3) Suites
```
# Contrato / UI / proxy (no requieren emulador)
cd demos/p1-integracion-segura && node test-identity-gate.js      # 47
cd demos/p1-persistencia && node test-ui-failclosed.js            # 23
cd demos/p1-persistencia && node test-proxy-boundary.js           # 8
# Integrado contra emulador (requiere emulador LIMPIO)
cd demos/p1-integracion-segura && $EMU node test-integrado-emulador.js   # 97
# Regresión REV.03
cd demos/p1-persistencia && $EMU node test-emulador-real.js        # 140
cd demos/p1-persistencia && $EMU node test-emulador-extra.js       # 49
cd demos/p1-persistencia && node test-servicio-p1.js               # 454
```
> La suite de 97 necesita un emulador **sin estado previo** (reinícialo antes si corriste el candidato/driver, que dejan episodios).

## 4) Candidato navegable (app real + vista persistente)
```
cd demos/p1-integracion-segura
$EMU node candidato-server.js        # http://127.0.0.1:8362
# Driver Chromium + capturas:
CHROMIUM_PATH=/opt/pw-browsers/chromium python3 -I test-candidato-integrado.py   # 22, 0 pageerrors
```
- `GET /` = app real (`index.html`) servida sin modificar el repo (Firebase se stubbea desde el navegador).
- `GET /seguimiento` = vista persistente integrada (emulador).
- Entrada en la app: Protocolo → **Abrir seguimiento (prueba)** (solo loopback + flag `p1demo=1`).

## 5) Réplica navegable autocontenida (Artifact)
```
cd demos/p1-integracion-segura && python3 -I build_artifact.py   # genera artifact/index.html (no versionado)
```
Corre el **motor real** (identity-gate + servicio-integrado + motor/seguimiento/registro congelados) con tienda **en memoria** (sha256 síncrono propio). Un solo HTML, sin red.

## Puertos
- 9199 Auth · 8181 Firestore · 8271 backend persistencia (REV.03) · 8272 backend integrado (REV.04) · 8361 lab-server (REV.03) · 8362 candidato-server (REV.04).
