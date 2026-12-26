# test-env/ — Entorno de pruebas permanente (independiente de producción)

Valida **esta y todas las futuras actualizaciones** de la app SIN tocar producción
(Firestore / Storage / Sheets reales). Dos capas:

| Capa | Para qué | Nube | Corre en |
|------|----------|------|----------|
| **Emulador** (este dir) | Pruebas de integración automáticas con la app REAL + reglas reales | CERO (localhost) | sandbox / CI / tu máquina |
| **Proyecto Firebase de pruebas** (`GUIA_FIREBASE_PRUEBAS.md`) | Validación en dispositivos reales (cross-device, Storage, PDF en iPad) | proyecto SEPARADO de prod | tu cuenta |

## Cómo corre (capa emulador)
```
./setup.sh      # una vez: firebase-tools@13.29.1 + vendored SDK/PDF + emuladores
./run.sh        # build de pruebas + guard de aislamiento + 13 pruebas de integración
```
Requisitos: Node ≥18, Java ≥11 (los emuladores; probado con OpenJDK 21). Sin acceso a CDN:
el SDK de Firebase y jspdf/html2canvas se **vendorizan** desde npm (gstatic/cdnjs no hacen falta).

## Cómo garantiza el aislamiento (no puede escribir en producción)
- `build_test.py` reemplaza en una COPIA del `index.html` real: la config de Firebase (→ proyecto DEMO
  + `useEmulator`, o el proyecto de PRUEBAS en modo cloud), `APPS_SCRIPT_URL` (→ stub local o exec de
  pruebas), y neutraliza todo dominio de producción. No modifica el `index.html` real.
- `guard-aislamiento.test.js` FALLA si el build contiene cualquier endpoint de producción
  (`clinicasinergia-ec2cf`, el exec `AKfycbyM9yFDxmP…`, cualquier `/macros/`).
- El emulador corre con las **reglas reales** (`config/firestore.rules`): una escritura no autorizada
  recibe `permission-denied` (probado en S4). El proyecto demo (`demo-*`) hace que el SDK rechace
  cualquier intento de alcanzar servicios de nube reales.

## Qué cubren las pruebas (app REAL contra el emulador, reglas de prod)
- `t_boot.cjs` — arranque + escritura verificada en Firestore emulado.
- `t_integ.cjs` (S1–S6) — persistencia, reglas que rechazan lo prohibido, duplicados por `notaId`,
  cross-device, expediente antiguo (compat), **lateralidad de zona secundaria** (Historia + `_rcRegionLado`
  + `_valReporteClinico`).
- `t_integ2.cjs` (S7–S8) — recuperación de borrador SOAP, generación de PDF (jsPDF/html2canvas).
- `t_pdf.cjs` — **PDF con el BOTÓN REAL** (`RPT_imprimirReporte`): captura la descarga y verifica el
  archivo (`%PDF`, tamaño, páginas) con la lateralidad en el reporte capturado.

## Modo cloud (proyecto de pruebas de Carlos)
1. Copia `test-cloud.config.example.json` → `test-cloud.config.json` con la config del proyecto de pruebas.
2. `TEST_TARGET=cloud python3 -I build_test.py` → build apuntado al proyecto de pruebas (sin emulador).
3. Desplegar `dist/` al Hosting del proyecto de pruebas (o preview) y abrirlo en el dispositivo.

### CI (`.github/workflows/test-deploy-pruebas.yml`)
- **validar** + **integracion** corren SIEMPRE, sin credenciales: construyen el **candidato del PR**
  (`candidate.sha`), pasan el guard de aislamiento y corren las 13 pruebas + PDF.
- **deploy-pruebas** despliega al proyecto de pruebas SOLO con **Workload Identity Federation**
  configurado (repo Variables `WIF_PROVIDER_PRUEBAS` + `WIF_SERVICE_ACCOUNT_PRUEBAS`): autenticación
  **sin llaves** (OIDC → GCP), permisos mínimos del proyecto de pruebas. Sin WIF → deploy omitido (verde).
- El build lee el `index.html` EXACTO del SHA en `candidate.sha` (no el working tree) → prueba/despliega
  el candidato del PR #729.
Pasos de la cuenta Google en `GUIA_FIREBASE_PRUEBAS.md`.

## NO es producción
Nada aquí se sirve en Hosting (`test-env/**` está en el `ignore` de `firebase.json`). El PR #729
(fix de lateralidad) es independiente; punto de reversión `v1-2026-12-19e` (`5d2e653`).
