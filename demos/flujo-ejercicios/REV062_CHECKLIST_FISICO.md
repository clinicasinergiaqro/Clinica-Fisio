# REV06.2 — Checklist de validación física (EN VIVO, lo hace Carlos)

No testeable en el sandbox (no hay cámara, ni red/Storage reales, ni dispositivos). Usar la **réplica de
prueba** (artifact privado) o, mejor, un entorno de pruebas con Storage restringido — **nunca pacientes
reales**, nunca producción.

## Correcciones de cierre/reconexión (T01–T04)
- [ ] **T01** Capturar 2–3 ejercicios con el almacenamiento del equipo casi lleno → «Guardar pendientes y
  terminar»: debe AVISAR que no pudo respaldar y **dejar el dosificador abierto con las filas** (no cerrar,
  no decir «terminada»). Con espacio libre: concluye y conserva.
- [ ] **T02** Teclear una dosis y, **antes de 1 s**, tocar «Finalizar»/«Guardar pendientes y terminar»:
  la dosis tecleada debe quedar respaldada (no perderse por el debounce).
- [ ] **T03** Capturar **sin conexión** → activar el WiFi/datos → **reabrir el expediente**: las subidas
  deben **reanudar solas de inmediato** (sin tener que apagar/prender la red para forzar el evento `online`).
  Una fila **pausada** a propósito debe **seguir pausada** hasta «▶ Reanudar».
- [ ] **T04** Al terminar, el aviso debe distinguir **respaldo local** / **subida a la nube al reconectar** /
  **envío al paciente pendiente de confirmación**. **No** debe enviarse nada por WhatsApp automáticamente.

## Unificación de captura (experiencia clínica)
- [ ] **🎥 Grabar video / 📷 Tomar foto / 🖼️ Galería (uno o varios)** desde «Nuevo ejercicio» → abren el
  dosificador Express (no el modal bloqueante de antes).
- [ ] **Dosificar al instante** con atajos individuales y grupales; **«grabar siguiente» sin esperar** a que
  suba el anterior.
- [ ] **Acceso fijo** a grabar siguiente, finalizar y «guardar pendientes y terminar».
- [ ] **Dosificar 5 ejercicios** (fotos+videos mezclados) fluido.
- [ ] **Guardar pendientes y pasar al siguiente paciente** (incluso sin internet) → al volver al primer
  paciente, sus pendientes se recuperan y suben.
- [ ] **EDITAR un ejercicio ya guardado**: reemplazar su video/foto debe seguir funcionando EN SU LUGAR
  (comportamiento de edición sin cambios), sin abrir Express.

## Extremo a extremo (real)
- [ ] Subida real a Firebase Storage (WiFi y datos); el video **se reproduce** desde la vista del paciente.
- [ ] Cola durable sobrevive cerrar/reabrir la app y desalojo de almacenamiento de iOS.
- [ ] Sin pérdidas / sin duplicados / sin cruces entre pacientes en una jornada real.
- [ ] WhatsApp: el envío es **manual** y sale desde el número de la clínica (no automático).
- [ ] iPhone, iPad y Android.

> Si hay regresión crítica de guardado/pérdida/duplicación en vivo, **no** promocionar a producción; el
> candidato sigue en borrador (PR #770) y producción permanece en `v1-2027-01-01e`.
