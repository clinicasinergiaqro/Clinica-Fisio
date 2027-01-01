# REV03 — Checklist de validación FÍSICA (lo que el sandbox NO puede probar)

Todo lo de abajo está fuera del alcance del sandbox (sin red real, sin Storage/Gupshup reales, sin
cámara nativa, sin iPhone/iPad/Android; Chromium headless; subida emulada por stub). Lo valida
Carlos/ChatGPT en dispositivo real (o en un entorno de pruebas con acceso restringido, NUNCA producción
ni pacientes reales). **PR #768 sigue BORRADOR: sin merge, sin deploy, sin bump.**

## A. Modo Express consecutivo (el objetivo clínico)
- [ ] Ejercicios → «🎬 Modo Clínico Express» → cámara nativa → grabar → aceptar → preview inmediato.
- [ ] Dosificar con chips MIENTRAS sube (barra con % real); «Grabar/subir otro» sin esperar a Firebase.
- [ ] «Guardar y grabar siguiente» repetido sin fricción; «Finalizar y enviar» al terminar.
- [ ] Subir de galería individual y múltiple siguen funcionando.
- [ ] Medir T1 (tocar grabar→cámara), T3 (tiempo humano de dosificar), T7 (aceptación/entrega WhatsApp).

## B. Staging durable y recuperación (iOS en especial)
- [ ] Cerrar la app / bloquear el iPhone ANTES de que terminen las subidas → reabrir → banner «N videos a
      medio guardar · Recuperar» → vuelven con nombre/dosis y el media ya subido (no re-sube).
- [ ] Forzar desalojo de almacenamiento de iOS (ITP 7+ días) → confirmar el comportamiento del journal.
- [ ] Confirmar que el ejercicio NO desaparece del expediente hasta que se confirma persistencia durable
      (estados: local / pendiente de sincronización / sincronizado / error recuperable).
- [ ] HONESTO: si iOS ELIMINA físicamente el storage, no se puede recuperar lo borrado por el SO; el
      staging durable + respaldo del servidor lo vuelven recuperable/detectable, no imposible.

## C. Cola de subida con red real
- [ ] Red lenta/intermitente: reintenta (watchdog 25s), el % avanza, no se cuelga en 0%.
- [ ] Cancelar una fila en vuelo → la tarea de Storage se aborta de verdad, NO reintenta, NO se recupera
      sola; «Reintentar» y «Eliminar» son acciones separadas y explícitas.
- [ ] Concurrencia 1/2/3 respeta el límite; medir T5 (subida→URL) real con MP4/MOV/HEVC, WiFi y datos.

## D. Aislamiento entre pacientes (consecutivos)
- [ ] Iniciar subidas de A, cambiar a B a mitad (modal/cámara/cola activos), grabar/guardar en B.
- [ ] Verificar que nada de A aparece en B y viceversa; volver a A y recuperar lo suyo.
- [ ] Doble pulsación de guardar / envío → sin duplicados.

## E. Publicación al paciente (link/rutina)
- [ ] Casa sin dosis NO aparece en el link; al completar la dosis, aparece.
- [ ] «Solo clínica» / privado NUNCA aparece.
- [ ] Cada video de la rutina se REPRODUCE (media.type correcto) desde la vista del paciente.
- [ ] (Si Carlos autoriza el parche de backend) un legado de casa sin dosis deja de fugarse por el link.

## F. WhatsApp / envío (SIN números/Gupshup reales en pruebas)
- [ ] Verificar paciente + contacto + dosis + destino antes de enviar.
- [ ] No preparar envío parcial sin confirmación explícita; no duplicar; abortar si cambió el paciente
      durante la preparación; no anunciar «enviado» si solo se generó el enlace; diferenciar aceptación
      vs entrega cuando sea observable.

## G. Medición de tiempos REAL
- [ ] T1–T7 con el entorno de `ENTORNO_MEDICION_REAL.md` (backend de pruebas restringido + dispositivo),
      1/4/10 videos, concurrencia 1/2/3, MP4/MOV/HEVC, WiFi/datos, suspensión/recuperación, iPhone/iPad/
      Android. Los ms de `REV03_03_BENCH.csv` etiquetados SIMULADO son del stub, NO de red real.
