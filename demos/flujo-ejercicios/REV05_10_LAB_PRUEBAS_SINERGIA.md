# Laboratorio de Pruebas Sinergia — estado y autorizaciones (reusable para todos los módulos)

> No tocar producción · no fusionar PR #768 · no modificar APP_VERSION · no activar gastos sin autorización.

## 1. Ya existe — SE REUTILIZA (no se crea otro proyecto)
Hay un laboratorio permanente ya construido (rama `claude/entorno-pruebas-emulador`, PR #733, sin merge):
- **Proyecto Firebase de PRUEBAS: `sinergiapruebas-b3206`** (separado de producción `clinicasinergia-ec2cf`).
  Su config web es pública (no secreta) y ya está en `test-env/test-cloud.config.json`.
- **Dos capas** (`test-env/README.md`, `test-env/GUIA_FIREBASE_PRUEBAS.md`):
  - **Emulador (local/CI)**: app REAL contra Firebase Emulator Suite con las **reglas reales**; cero nube.
    13 pruebas de integración + PDF con botón real. Corre sin credenciales.
  - **Nube de pruebas**: Hosting HTTPS + Auth + Storage + Firestore del proyecto `sinergiapruebas-b3206`,
    para validar en dispositivos reales (iPhone/iPad/Android).
- **Aislamiento probado**: `build_test.py` reescribe en una COPIA del `index.html` la config de Firebase y
  el Apps Script hacia PRUEBAS y neutraliza todo dominio de producción; `guard-aislamiento.test.js` FALLA
  si aparece cualquier endpoint de producción. **No modifica el index.html candidato.**
- **Deploy seguro por Workload Identity Federation (WIF)**: sin llaves almacenadas (OIDC GitHub→GCP),
  permisos mínimos del proyecto de pruebas; si no hay WIF, el deploy se OMITE (verde), nada se publica.
- Sirve para **todos los módulos** (Ejercicios, Biomecánica, Valoración, SOAP…): solo cambia el
  `candidate.sha`. (Sobre canales preview: NO se asume que un preview sea privado por ser de pruebas; el
  acceso se restringe por Auth del proyecto de pruebas, y el guard garantiza que no toca producción.)

## 2. Piloto Ejercicios REV05 incorporado al lab (sin tocar el código candidato) — PROBADO HOY
Build del candidato REV05 (commit `3a53053`, index.html = `b7fd869`) en modo nube apuntado a
`sinergiapruebas-b3206`:
```
CANDIDATE_SHA=3a53053 TEST_TARGET=cloud python3 -I test-env/build_test.py   → BUILD OK, "0 endpoints de producción"
node test-env/guard-aislamiento.test.js                                      → GUARD AISLAMIENTO: PASA
   projectId del build : sinergiapruebas-b3206
   APPS_SCRIPT_URL      : https://sinergiapruebas-b3206.web.app/exec-pruebas-inactivo  (ruta inactiva)
   dist-site servibles  : index.html + 7 hermanos limpios (0 endpoints de producción)
```
Es decir: el piloto REV05 queda listo para servirse desde el Hosting de pruebas, con subidas reales a la
Storage de PRUEBAS y login restringido — en cuanto se habilite el deploy (abajo). Backend de pruebas:
el build inyecta un sustituto `_pruebasSheets` (ruta Sheet) + `firestore.pruebas.rules` (reglas reales)
→ cubre las DOS rutas (Sheet y Firestore) sin tocar el Apps Script de producción.

## 3. Lo que ya hice (mis permisos)
- Confirmé el lab existente y lo reutilizo (no creo proyecto nuevo).
- Construí el piloto Ejercicios REV05 en modo nube y PROBÉ el aislamiento (0 endpoints de producción).
- Dejé el artefacto servible (`dist-site`) reproducible con el comando de arriba.

## 4. Autorizaciones imprescindibles — UNA POR UNA (NUNCA contraseñas/llaves/tokens por chat o Drive)

### AUTORIZACIÓN 1 (la única para pedir AHORA) — habilitar el deploy al Hosting de pruebas por WIF
Sin esto no hay URL que abrir en el iPhone. En la consola de Google Cloud del proyecto
`sinergiapruebas-b3206` → **Cloud Shell** (ícono `>_`), pega el bloque COMPLETO de
`GUIA_FIREBASE_PRUEBAS.md` §A4 (crea la cuenta de servicio de deploy + el pool WIF y te imprime 2 valores).
Luego en **GitHub → Settings → Secrets and variables → Actions → pestaña _Variables_** crea las 2
(son identificadores, NO secretos):
- `WIF_PROVIDER_PRUEBAS` = el `projects/.../providers/gh-provider` que imprimió el comando.
- `WIF_SERVICE_ACCOUNT_PRUEBAS` = el correo `gh-deploy-pruebas@...`.
Enlace directo de Variables: https://github.com/clinicasinergiaqro/Clinica-Fisio/settings/variables/actions
Requisito previo (si el proyecto aún no existe o no tiene el usuario de prueba): `GUIA_FIREBASE_PRUEBAS.md`
§A1 (crear proyecto) + §A2 (Authentication Correo/contraseña → usuario `lftaranda@gmail.com` con una
contraseña que TÚ pones y NO me mandas) + §A2 (Hosting «Comenzar»). Implicación: sin costo; plan Spark basta
para Hosting + Auth + Firestore.
→ Cuando confirmes WIF + usuario, yo repunto `candidate.sha` al REV05 de Ejercicios y el workflow despliega
  **https://sinergiapruebas-b3206.web.app** (te paso la URL). Abres, inicias sesión y ya corre la app real.

### AUTORIZACIÓN 2 (después, solo si quieres SUBIDAS REALES de video) — Firebase Storage
Para grabar y SUBIR videos de verdad al bucket de pruebas, hay que habilitar **Cloud Storage for Firebase**
en `sinergiapruebas-b3206`. **Implicación de costo:** Firebase Storage normalmente exige el **plan Blaze**
(pago por uso). Para un piloto con pocos videos de prueba el costo es prácticamente nulo y Blaze deja
**fijar un presupuesto/alerta** (p. ej. $1 USD) para cortar gasto. NO la activo yo: cuando lleguemos a este
paso te explico el detalle y tú decides. Mientras tanto, con Spark se puede validar TODO el flujo salvo la
transferencia física del archivo (la subida quedaría simulada).

### AUTORIZACIÓN 3 (solo para el paso WhatsApp) — número destinatario de PRUEBA autorizado
Un número de prueba que tú autorices expresamente. No se usa Gupshup/WhatsApp de producción.

## 5. Validación en dispositivo (tú, tras AUTORIZACIÓN 1; uploads reales tras AUTORIZACIÓN 2)
Abrir la URL en iPhone → login `lftaranda@gmail.com` → grabar 4 ejercicios consecutivos, dosificar,
«Guardar y grabar siguiente» mientras suben, cambiar de paciente y volver, recuperar pendientes, finalizar,
ver la rutina como el paciente, y WhatsApp solo al número de prueba. Medir tiempos reales (WiFi vs datos)
con `REV05_09_RENDIMIENTO_PLANTILLA.csv`. Separar siempre resultados reales de simulados.

## 6. Garantías
Ningún request llega a Firebase/Apps Script/WhatsApp/Gupshup de producción (guard + build). Solo pacientes
ficticios y archivos de prueba. Acceso restringido por Auth del proyecto de pruebas. Producción intacta,
PR #768 en borrador, APP_VERSION sin cambio, sin gastos sin tu autorización.
