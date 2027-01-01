# REV05 — Piloto físico: accesos, autorizaciones y plan de validación

> PR #768 BORRADOR. SIN MERGE, SIN DEPLOY DE PRODUCCIÓN, SIN BUMP, SIN WIF, SIN DATOS REALES DE PACIENTES.
> No se cambia código salvo que la validación física detecte un defecto concreto.

## 1. Cómo abrir el piloto (dos vías)

**A) Artifact navegable (corre con un toque, pide iniciar sesión en Claude):**
https://claude.ai/artifact/8mMa843GqojhoiCvYbjQ7k
— Es la vía más simple para iPhone/iPad: se abre y corre. Requiere la sesión de Claude de Carlos.

**B) HTML autocontenido (sin iniciar sesión), en Drive:**
https://drive.google.com/file/d/1ZCYcTFpqiVfjtcF-lmBrKpUJRwTIpdcA/view
— OJO: Google Drive NO ejecuta el HTML; lo muestra/descarga. Para que CORRA con un toque en el iPhone
hay que SERVIRLO por HTTPS (ver §2). Descargado y abierto en Safari (archivo local) suele funcionar para
el flujo y la cámara nativa, pero el iOS a veces no abre un .html descargado directamente.

Qué prueba el piloto (ambas vías): el FLUJO real (grabar→dosificar casa/hoy→«Guardar y grabar siguiente»→
finalizar→ver rutina), el aislamiento por paciente (C03), la recuperación (C04) y que «solo clínica»/dosis
«hoy» NO aparecen al paciente. La **cámara nativa** se dispara en el paso «Guardar y grabar siguiente»
(abre el selector de cámara del teléfono). **La SUBIDA es SIMULADA** (stub) y nada sale del dispositivo.

## 2. Entorno de pruebas REAL (cámara nativa + subidas reales) — qué necesita autorizar Carlos

El sandbox NO puede provisionar esto (no hay host HTTPS propio, ni proyecto de Firebase de pruebas, ni WIF,
y NO se toca producción). Para una prueba con SUBIDA REAL a almacenamiento de PRUEBAS, Carlos debe proveer,
todo de PRUEBA y NUNCA de producción:

1. **Host HTTPS estático privado** para servir un solo archivo HTML. Opciones: un **canal de PREVIEW de
   Firebase Hosting** (no el canal `live` de producción), GitHub Pages en un repo/branch aparte, o cualquier
   estático HTTPS. (getUserMedia/las subidas exigen HTTPS; un canal preview caduca solo → ideal para piloto.)
2. **Proyecto Firebase de PRUEBAS** (distinto del de producción) con su config web: `apiKey`, `authDomain`,
   `projectId`, `storageBucket`, `appId`.
3. **Storage bucket de PRUEBAS** + reglas que permitan ESCRIBIR sólo en una ruta de prueba (p. ej.
   `clinica/sinergia_test/...`) con auth de prueba.
4. **Auth de PRUEBA**: anónima habilitada, o un usuario de prueba dedicado.
5. (Opcional, para el paso WhatsApp) **número destinatario de PRUEBA autorizado**.

Con esos 5 datos, el piloto se reconstruye en una variante «real de pruebas» (se cambia SOLO el stub por esa
config de pruebas; el resto del `index.html` es el candidato REV05 sin tocar). Mientras no existan, el piloto
queda en modo SIMULADO (no se puede medir subida/sincronización reales).

## 3. Validación clínica (la hace Carlos desde su iPhone; luego iPad y Android)
Recorrido de 4 ejercicios consecutivos:
1. Abrir paciente ficticio. 2. Grabar el 1.º (cámara nativa). 3. Dosificarlo (casa/hoy). 4. «Guardar y grabar
siguiente» MIENTRAS suben los anteriores. 5. Repetir hasta 4. 6. Cambiar a otro paciente ficticio y regresar.
7. Recuperar pendientes. 8. Finalizar rutina. 9. Verificar la reproducción desde la vista del paciente y que
«solo clínica»/dosis «hoy» NO aparezcan. 10. WhatsApp sólo a destinatario de PRUEBA autorizado.
Checklist completo: `REV05_05_CHECKLIST_FISICO.md`.

## 4. Rendimiento (tiempos FÍSICOS reales; NO usar simulados como reales)
Medir y anotar por separado (plantilla `REV05_09_RENDIMIENTO_PLANTILLA.csv`), comparando **WiFi vs datos**:
apertura de cámara · tiempo humano de dosificar · respaldo local (ACK IndexedDB) · «siguiente captura» lista ·
subida real por video · sincronización/recuperación · entrega WhatsApp. En iPhone, iPad y Android.
Los ms del stub (benchmark REV04_03) están rotulados SIMULADO y NO cuentan como físicos.

## 5. Backend (parche propuesto) — validar AISLADO, sin tocar producción
`REV04_07_BACKEND_PROPUESTO.md` / `REV05`. Validar en un proyecto/emulador de PRUEBAS las DOS rutas de
`getEjerciciosPublicos` (Sheet y Firestore): compatibilidad (no rompe ejercicios válidos antiguos),
proyección de `media` (el video se sigue reconociendo/reproduciendo) y REVERSIÓN (quitar el parche restaura
el comportamiento anterior). Prueba lógica ya pasada: `fixtures_publicacion.test.cjs` 21/21. NO modificar el
Apps Script de producción sin autorización EXPRESA de Carlos.

## Autorizaciones imprescindibles (resumen)
- Para correr el piloto con un toque SIN login: un host HTTPS de pruebas (§2.1) — o usar el Artifact (login).
- Para SUBIDA/sincronización reales: §2.1–2.4 (host HTTPS + Firebase de PRUEBAS + Storage de prueba + auth de
  prueba). 
- Para el paso WhatsApp: §2.5 (número de prueba).
- Para validar el backend en vivo de pruebas: acceso a un Sheet/Firestore de PRUEBAS (emulador basta).
Ninguna de estas toca producción, WIF ni datos reales de pacientes.
