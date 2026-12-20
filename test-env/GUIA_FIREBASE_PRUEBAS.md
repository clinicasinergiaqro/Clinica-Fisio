# Entorno de pruebas permanente — Opción B (proyecto Firebase de pruebas)

Hay **dos capas** del entorno de pruebas, independientes de producción. Las dos ya quedaron armadas:

1. **Emulador (local / CI) — YA FUNCIONA, no necesita tu cuenta.** Corre la app REAL contra Firebase
   Emulator Suite (Firestore + Auth + Storage) en localhost, con las **reglas reales de producción**.
   Cero nube → imposible tocar producción. Aquí ya corren 13/13 pruebas de integración.
2. **Proyecto Firebase de pruebas (nube) — esto es lo único que necesita TU cuenta Google.** Sirve para
   validar en **dispositivos reales**: sincronización cross-device real, Storage real y el PDF abierto en
   el Safari/Chrome del iPad. Pasos abajo.

Solo tienes que hacer la PARTE A (tu cuenta). Yo hago todo lo demás (build, deploy del build de pruebas,
correr las validaciones). **Nada de esto toca producción.**

---

## PARTE A — lo que requiere tu cuenta Google (una sola vez)

### A1. Crear el proyecto de pruebas
1. Entra a https://console.firebase.google.com → **Agregar proyecto** → nómbralo **`sinergia-pruebas`**
   (o el nombre que quieras). NO le pongas Analytics.
2. Es un proyecto SEPARADO de `clinicasinergia-ec2cf` (producción). Su base de datos, su Storage y su
   autenticación son completamente distintos → físicamente no se cruzan con los de producción.

### A2. Habilitar servicios (dentro del proyecto de pruebas)
- **Firestore Database** → Crear base de datos → modo producción → región la que quieras.
- **Authentication** → Comenzar → habilitar **Correo/contraseña** → pestaña Users → **Agregar usuario**:
  correo `pruebas@sinergiatest.com` (o el que prefieras) + una contraseña. Me pasas ese correo/clave
  (son de PRUEBA, no tu cuenta real) para que la app pueda iniciar sesión en el entorno.
- **Storage** (opcional en la 1ª ronda) → Comenzar. Si te pide plan Blaze, puedes omitirlo por ahora:
  el emulador ya cubre Storage; la nube de pruebas la usamos sobre todo para cross-device de notas.

### A3. Reglas (que el proyecto de pruebas aplique las MISMAS reglas que producción)
- En **Firestore → Reglas**, pega el contenido de `config/firestore.rules` del repo **y agrega tu correo
  de prueba** a la lista `isWriter()` (solo en el proyecto de pruebas), p. ej. añade
  `'pruebas@sinergiatest.com',` dentro del arreglo. Publicar.
- En **Storage → Reglas**, pega `config/storage.rules` (añade el mismo correo si tiene lista de escritores). Publicar.
- *(Si prefieres, yo te genero el archivo de reglas de pruebas ya con el correo agregado y tú solo lo pegas.)*

### A4. Config web (esto me lo pasas)
- Firebase → **⚙️ Configuración del proyecto** → "Tus apps" → **Agregar app → Web** (ícono `</>`),
  nómbrala "pruebas" → copia el objeto `firebaseConfig` (apiKey, authDomain, projectId, storageBucket,
  messagingSenderId, appId).
- **Esta config web NO es secreta** (es un identificador; la seguridad la dan las reglas). La puedes pegar
  aquí en el chat sin problema.

### A5. (Opcional) Hoja + Apps Script de PRUEBA para la parte de Sheets
- Solo si quieres validar también el guardado de pacientes ACTIVOS contra una hoja. Haz una **copia** de la
  Google Sheet de recepción (o una vacía), y un **deploy nuevo** del Apps Script apuntando a ESA hoja →
  me pasas su URL `/exec` de pruebas. Si lo omites, en el entorno de pruebas la parte de Sheets usa un
  stub local (no se pierde cobertura de Firestore/Storage, que es lo crítico).

### A6. Lo que me pasas al terminar
1. El objeto `firebaseConfig` del paso A4 (pégalo en el chat).
2. El correo + contraseña del usuario de prueba (A2).
3. (Opcional) la URL `/exec` de pruebas (A5).
4. Avísame si agregaste el correo de prueba a las reglas (A3) o quieres que te mande el archivo listo.

---

## PARTE B — lo que hago yo con eso (sin tocar producción)
1. Pongo tu `firebaseConfig` + exec de pruebas en `test-env/test-cloud.config.json`.
2. `TEST_TARGET=cloud python3 build_test.py` → genera el build de pruebas apuntado 100% al proyecto de
   pruebas. El **guard de aislamiento** verifica que el build NO contenga NINGÚN endpoint de producción.
3. Despliego ese build en el **Hosting del proyecto de pruebas** (o un canal de preview) → te paso un link.
4. Abres el link en iPhone/iPad/compu y corremos las validaciones en dispositivo real: sincronización
   cross-device, persistencia, duplicados, recuperación de borradores, expedientes antiguos, lateralidad y PDF.

## Reversión / seguridad
- Producción intacta durante todo esto. Punto de reversión del PR #729: **`v1-2026-12-19e` (`5d2e653`)**.
- El entorno de pruebas es **permanente**: para cada actualización futura se reusa el mismo proyecto de
  pruebas + el mismo build de pruebas, sin riesgo para producción.
