# Entorno de pruebas permanente — proyecto Firebase `sinergiapruebas-b3206`

Dos capas, ambas permanentes:
1. **Emulador (local / CI) — YA FUNCIONA, sin tu cuenta.** App REAL (el candidato EXACTO del PR #729,
   fijado en `candidate.sha`) contra Firebase Emulator Suite con las **reglas reales de producción**.
   13/13 integración + PDF con el botón real (6/6, con verificación visual). Corre en cada push a esta rama.
2. **Proyecto Firebase de pruebas (nube) — solo esto necesita tu cuenta.** Para validar en **dispositivos reales**.

**Seguridad (como pediste):**
- **Ninguna contraseña por el chat.** La del usuario de prueba la pones TÚ y la escribes en el dispositivo.
- **Deploy por Workload Identity Federation (WIF): sin llaves almacenadas** (OIDC de GitHub → GCP),
  permisos mínimos exclusivos del proyecto de pruebas.
- La **config web de Firebase NO es secreta** → esa sí me la pegas en el chat.

El entorno **despliega exactamente el candidato del PR #729** (`candidate.sha = 60dd564`). Si #729 avanza,
actualizo ese archivo.

---

## PARTE A — tu cuenta Google (console). Yo hago el resto.

### A1. Crear el proyecto
- https://console.firebase.google.com → **Agregar proyecto** → nombre **`sinergiapruebas-b3206`** → sin Analytics.

### A2. Servicios
- **Firestore Database** → Crear → modo **producción**.
- **Authentication** → Comenzar → **Correo/contraseña** → **Users → Agregar usuario**:
  correo **`lftaranda@gmail.com`** (ya autorizado como escritor en las reglas y la app) + **una contraseña que
  tú pones y guardas** (NO me la mandes).
- **Hosting** → Comenzar.

### A3. Reglas → NADA que hacer
El workflow despliega `config/firestore.rules` al proyecto de pruebas automáticamente. (No necesitas pegarlas
en la consola; `lftaranda@gmail.com` ya está en `isWriter()`.)

### A4. Deploy seguro por WIF (copia-pega en **Cloud Shell**)
En la consola de Google Cloud del proyecto `sinergiapruebas-b3206`, abre **Cloud Shell** (ícono `>_` arriba a la
derecha) y pega este bloque COMPLETO:
```bash
PROJECT=sinergiapruebas-b3206
gcloud config set project $PROJECT
gcloud services enable iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com firebaserules.googleapis.com
gcloud iam service-accounts create gh-deploy-pruebas --display-name="GitHub deploy pruebas"
SA=gh-deploy-pruebas@$PROJECT.iam.gserviceaccount.com
gcloud projects add-iam-policy-binding $PROJECT --member="serviceAccount:$SA" --role="roles/firebasehosting.admin" >/dev/null
gcloud projects add-iam-policy-binding $PROJECT --member="serviceAccount:$SA" --role="roles/firebaserules.admin" >/dev/null
gcloud iam workload-identity-pools create gh-pool --location=global --display-name="GitHub Actions"
gcloud iam workload-identity-pools providers create-oidc gh-provider --location=global \
  --workload-identity-pool=gh-pool --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" \
  --attribute-condition="assertion.repository=='clinicasinergiaqro/Clinica-Fisio'"
PROJNUM=$(gcloud projects describe $PROJECT --format='value(projectNumber)')
gcloud iam service-accounts add-iam-policy-binding $SA --role="roles/iam.workloadIdentityUser" \
  --member="principalSet://iam.googleapis.com/projects/$PROJNUM/locations/global/workloadIdentityPools/gh-pool/attribute.repository/clinicasinergiaqro/Clinica-Fisio"
echo "---- COPIA ESTOS DOS VALORES ----"
echo "WIF_PROVIDER_PRUEBAS = projects/$PROJNUM/locations/global/workloadIdentityPools/gh-pool/providers/gh-provider"
echo "WIF_SERVICE_ACCOUNT_PRUEBAS = $SA"
```
Luego en GitHub → repo → **Settings → Secrets and variables → Actions → pestaña Variables** → **New
repository variable** (son identificadores, NO secretos), crea las dos que imprimió el comando:
- `WIF_PROVIDER_PRUEBAS`  = el valor `projects/.../providers/gh-provider`
- `WIF_SERVICE_ACCOUNT_PRUEBAS` = el correo `gh-deploy-pruebas@...`

*(Alternativa más simple pero menos segura: una clave JSON de cuenta de servicio como secreto de repo. Si
prefieres eso en vez de WIF, dime y ajusto el workflow.)*

### A5. Config web (me la pegas — no es secreta)
- Firebase → ⚙️ Configuración del proyecto → "Tus apps" → **Agregar app → Web** (`</>`) → copia el objeto
  `firebaseConfig` y pégamelo aquí.

### A6. Lo que me pasas
1. El `firebaseConfig` (A5).
2. Confirmación de: usuario `lftaranda@gmail.com` creado (A2) + las dos Variables WIF agregadas (A4).

---

## PARTE B — yo (automático, sin tocar producción)
1. Pongo tu `firebaseConfig` en `test-env/test-cloud.config.json` y hago push.
2. El workflow **`test-deploy-pruebas.yml`**:
   - **validar** + **integracion** (corren SIEMPRE, sin credenciales): build del candidato + guard de
     aislamiento + las 13 pruebas de integración + PDF.
   - **deploy-pruebas** (solo con WIF): build cloud del candidato + guard + deploy de Hosting y reglas a
     `sinergiapruebas-b3206`. Te paso la URL **`https://sinergiapruebas-b3206.web.app`**.

## PARTE C — validación en dispositivo (tú)
Abres la URL en iPhone/iPad → login con `lftaranda@gmail.com` + tu contraseña (en el dispositivo) → validamos:
sincronización cross-device, persistencia, duplicados, recuperación de borradores, expedientes antiguos,
**lateralidad** y **PDF**.

## Permanencia / aislamiento / reversión
- Permanente: cada actualización futura reusa el mismo proyecto y workflow (solo cambia `candidate.sha`).
- Aislamiento: proyecto distinto + identidad WIF con permisos mínimos + rama distinta de `main` + guard que
  falla ante cualquier endpoint de producción. **Nunca escribe en Firestore/Storage/Sheets de producción.**
- Producción intacta. Reversión del PR #729: **`v1-2026-12-19e` (`5d2e653`)**. Ambos PR sin merge hasta tu OK.
