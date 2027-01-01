# Validación física — Nuevo paciente Master V2 (entorno AISLADO de pruebas)

**Objetivo:** cerrar la etapa validando en **Firebase real + dispositivos físicos** lo único que no es
testeable en el sandbox: guardar → recargar, cross-device (2º equipo) sin duplicados, y descarga de PDF
en iPhone/iPad. Todo con el expediente **ficticio** `ZZ PRUEBA MASTER V2`.

> Esta validación corre **exclusivamente** en el entorno de pruebas aislado. **No toca producción**
> (Firestore/Storage/Sheets de `clinicasinergia-ec2cf` quedan intactos). El código del entorno es
> **byte-idéntico** al que ya está en producción (`v1-2026-12-20a`), así que lo que se vea aquí es lo
> que hay en la app real, pero sobre datos de prueba.

---

## 0) Datos del entorno

- **App de pruebas (link para iPhone/iPad):** https://sinergiapruebas-b3206.web.app
- **Proyecto Firebase de pruebas:** `sinergiapruebas-b3206` (aislado; sustituto `_pruebasSheets` para
  agenda/lista sin tocar Sheets de producción).
- **Usuario de pruebas:** `lftaranda@gmail.com` (la contraseña la configuró Carlos en Firebase Auth del
  proyecto de pruebas; **no va por chat**).
- **Código bajo prueba:** candidato `60dd564` == producción `80fb701` (`v1-2026-12-20a`), incluye el fix
  de lateralidad de zona secundaria.
- **Expediente de trabajo:** `ZZ PRUEBA MASTER V2` (ficticio — **sin datos de paciente real**).

**Antes de empezar (cada dispositivo):** abrir el link, iniciar sesión, y para validar la instalación como
PWA: en iPhone/iPad → Compartir → *Agregar a inicio*, y abrir desde ese ícono (no desde la pestaña de Safari).

---

## 1) Guardar → recargar (persistencia real)  — 1 dispositivo

1. Abrir/crear `ZZ PRUEBA MASTER V2` (si ya existe de pruebas previas, úsalo; si no, da de alta uno nuevo).
2. Captura clínica con **2 zonas con lateralidad distinta** (ej. **tobillo derecho** como principal +
   **hombro izquierdo** como zona secundaria), EVA, y el resto del alta.
3. **Guardar** → debe salir confirmación real de guardado (no "sin sincronizar").
4. **Recargar** la app (cerrar y reabrir desde el ícono de inicio).
5. Reabrir el expediente.

**PASA si:** todo lo capturado sigue ahí tras recargar; el indicador de sincronización queda en 0
pendientes; **no** aparece "1 sin sincronizar" clavado.

---

## 2) Lateralidad de zona secundaria (Historia / SOAP inicial / Reporte)  — 1 dispositivo

Con el expediente del paso 1 (tobillo der. + hombro izq.):

1. **Historia** → "Otras zonas" debe mostrar el lado: *"Hombro · Izquierdo"*.
2. **SOAP inicial (sesión 1)** → en O/hallazgos debe anteponer *"Zonas relacionadas: hombro izquierdo"*.
3. **Reporte** → el resumen de regiones debe incluir *"…tobillo/pie derecho · hombro izquierdo"*.

**PASA si:** el lado de la zona secundaria aparece **completo** en las 3 superficies.
**OJO:** si la zona secundaria **no** tiene lado, debe comportarse como antes (sin el sufijo) — eso también es correcto.

---

## 3) Cross-device sin duplicados (2º equipo)  — 2 dispositivos

1. En el **Equipo B** (otro iPhone/iPad), abrir el mismo link e iniciar sesión con el mismo usuario.
2. Abrir `ZZ PRUEBA MASTER V2` → debe verse **lo mismo** que guardó el Equipo A (incluida la lateralidad).
3. En el Equipo B, agregar **una sesión SOAP** y guardar.
4. En el **Equipo A**, recargar y abrir el expediente.

**PASA si:** el Equipo A ve la nueva sesión del Equipo B; **no hay sesiones duplicadas**; la valoración
inicial y la lateralidad siguen intactas en ambos.

### 3b) Edición concurrente (opcional, refuerzo — ya pasó en automatizado)
1. Equipo A cambia la **lateralidad de la zona secundaria**; Equipo B cambia el **EVA** (casi al mismo tiempo).
2. Ambos guardan; ambos recargan.

**PASA si:** **sobreviven los dos cambios** (lateralidad del A + EVA del B); nada se pisa.

---

## 4) Descarga de PDF en dispositivo físico  — iPhone y iPad

1. En el expediente `ZZ PRUEBA MASTER V2`, abrir **Reporte** y usar el **botón real de PDF/descarga**.
2. Abrir el PDF descargado en el dispositivo.

**PASA si:** el PDF se genera y abre; se ve el contenido clínico; **la lateralidad de la zona secundaria
aparece** en el reporte; no hay páginas en blanco ni imágenes rotas.

---

## 5) Borrador sobrante tras alta exitosa  — 1 dispositivo

1. Dar de alta un `ZZ PRUEBA MASTER V2 (2)` nuevo y **Guardar** con éxito.
2. Inmediatamente abrir **Nuevo paciente** otra vez.

**PASA si:** **no** se ofrece recuperar el borrador del alta recién guardada (se descartó solo).
3. Ahora escribe el inicio de un alta **distinta** y, sin guardar, sal y vuelve a **Nuevo paciente**.

**PASA si:** **sí** se ofrece recuperar ese borrador distinto.

---

## Qué reportar

Por cada paso (1–5): **PASA / FALLA**, con el dispositivo (iPhone/iPad, modelo/OS si es fácil) y una
captura si algo falla. Con eso cerramos la etapa.

## Si aparece un defecto REPRODUCIBLE

- Anotar pasos exactos + dispositivo + captura (es lo que permite reproducirlo aquí).
- El entorno es aislado → **no hay urgencia de producción** por un fallo visto aquí.
- Punto de reversión de producción si hiciera falta: **`v1-2026-12-19e` (`f531e9a`)**
  (`git revert` del squash-merge de #729 o re-deploy de ese commit; toca solo `index.html`+`sw.js`,
  **no** Firestore/Sheet/Storage → datos/borradores/expedientes intactos).
- Solo entonces se tocaría producción; de lo contrario, **ningún cambio más en producción**.

## Lo que ya quedó validado en automatizado (no hace falta repetir a mano)

Suite en CI contra el candidato (emulador Firebase + reglas reales), run verde:
`t_boot · t_integ (S1–S8) · t_integ2 · t_pdf (botón real) · t_draft (borrador) · t_concurrente (2 clientes)`
+ guard de aislamiento (0 endpoints de producción). Lo de arriba es **solo** lo que exige hardware real.
