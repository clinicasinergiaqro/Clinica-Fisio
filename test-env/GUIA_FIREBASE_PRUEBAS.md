# Entorno de pruebas permanente — proyecto Firebase `sinergia-pruebas` (Opción B)

Guía paso a paso DESDE CERO. Dos capas, las dos permanentes:

1. **Emulador (local / CI) — YA FUNCIONA, sin tu cuenta.** App REAL contra Firebase Emulator Suite
   (Firestore + Auth + Storage, localhost) con las **reglas reales de producción**. 13/13 integración +
   PDF con el botón real (5/5). Cero nube → imposible tocar producción.
2. **Proyecto Firebase de pruebas (nube) — solo esto necesita tu cuenta Google.** Para validar en
   **dispositivos reales**. Pasos abajo.

**Principios de seguridad (como pediste):**
- **Ninguna contraseña por el chat.** La contraseña del usuario de prueba la pones TÚ y la escribes en el
  dispositivo al abrir el entorno; yo nunca la veo.
- **La autenticación del deploy va por un secreto de GitHub**, no por chat (igual que producción).
- La **config web de Firebase NO es secreta** (es un identificador público; la seguridad la dan las reglas),
  así que esa sí me la puedes pegar en el chat.

---

## PARTE A — lo que haces tú (tu cuenta Google). Yo hago el resto.

### A1. Crear el proyecto
1. https://console.firebase.google.com → **Agregar proyecto** → nombre **`sinergia-pruebas`** → sin Analytics.
   (Proyecto SEPARADO de `clinicasinergia-ec2cf` → base de datos, Storage y Auth totalmente distintos.)

### A2. Habilitar servicios (dentro de `sinergia-pruebas`)
- **Firestore Database** → Crear → modo **producción** → región la que quieras.
- **Authentication** → Comenzar → habilitar **Correo/contraseña** → pestaña **Users** → **Agregar usuario**:
  - Correo: **`lftaranda@gmail.com`** (ese correo YA está autorizado como escritor en las reglas y en la app,
    así que entra sin ningún cambio de código).
  - Contraseña: **la pones tú y la guardas** (es solo para este proyecto de pruebas; NO me la mandes).
- **Hosting** → Comenzar (para tener la URL del entorno).
- **Storage** → Comenzar (opcional; si pide plan Blaze y no quieres, se omite por ahora).

### A3. Reglas (que el proyecto de pruebas use las MISMAS reglas que producción)
- **Firestore → Reglas** → pega TAL CUAL el contenido de `config/firestore.rules` del repo → **Publicar**.
  (No hay que editar nada: `lftaranda@gmail.com` ya está en `isWriter()`.)
- **Storage → Reglas** → pega `config/storage.rules` → Publicar.
- *(Si prefieres, te paso los dos archivos listos para copiar.)*

### A4. Autenticación del deploy automático (segura, sin chat)
1. Firebase → **⚙️ Configuración del proyecto** → pestaña **Cuentas de servicio** → **Generar nueva clave
   privada** → se descarga un archivo **JSON**.
2. GitHub → repo `clinicasinergiaqro/Clinica-Fisio` → **Settings → Secrets and variables → Actions** →
   **New repository secret**:
   - Name: **`FIREBASE_SERVICE_ACCOUNT_PRUEBAS`**
   - Secret: **pega el contenido del JSON** → **Add secret**.
   - *(El JSON queda guardado en GitHub cifrado; nunca pasa por el chat.)*

### A5. Config web (esto SÍ me lo pegas en el chat — no es secreto)
- Firebase → ⚙️ Configuración del proyecto → "Tus apps" → **Agregar app → Web** (`</>`), nómbrala "pruebas" →
  copia el objeto `firebaseConfig` (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId) y
  pégamelo aquí.

### A6. (Opcional) Sheets de prueba
- Solo si quieres validar también el guardado de pacientes ACTIVOS contra una hoja: copia la Google Sheet de
  recepción (o una vacía) + un deploy nuevo del Apps Script apuntando a ESA hoja → me pasas su URL `/exec`.
  Si lo omites, la parte de Sheets usa un stub (no se pierde cobertura de Firestore/Storage).

### A7. Resumen de lo que me pasas
1. El `firebaseConfig` (A5) — pégalo en el chat.
2. Confirmación de que creaste el usuario `lftaranda@gmail.com` en Auth (A2) y de que agregaste el secreto
   `FIREBASE_SERVICE_ACCOUNT_PRUEBAS` (A4).
3. (Opcional) la URL `/exec` de pruebas (A6).

---

## PARTE B — lo que hago yo (automático, sin tocar producción)
1. Pongo tu `firebaseConfig` en `test-env/test-cloud.config.json` y lo commiteo a la rama de infra.
2. Al hacer push, el workflow **`test-deploy-pruebas.yml`** construye el build cloud (`TEST_TARGET=cloud`),
   pasa el **guard de aislamiento** (0 endpoints de producción) y despliega a **Hosting de `sinergia-pruebas`**
   usando tu secreto. Te paso la URL: **`https://sinergia-pruebas.web.app`**.

## PARTE C — validación en dispositivo (tú, con mi acompañamiento)
Abres `https://sinergia-pruebas.web.app` en iPhone/iPad/compu → pantalla de login → entras con
`lftaranda@gmail.com` + **la contraseña que tú pusiste** (en el dispositivo, nunca en el chat) → validamos en
dispositivo real: sincronización cross-device (2 equipos), persistencia, duplicados, recuperación de
borradores, expedientes antiguos, **lateralidad** y **PDF**.

## Permanencia y seguridad
- Es **permanente**: cada actualización futura reusa el mismo proyecto de pruebas y el mismo workflow.
- Aislamiento garantizado: proyecto distinto + secreto distinto + rama distinta de `main` + guard que falla si
  hubiera cualquier endpoint de producción. **Nunca escribe en Firestore/Storage/Sheets de producción.**
- Producción intacta. Punto de reversión del PR #729: **`v1-2026-12-19e` (`5d2e653`)**.
