# REV02 — Checklist de validación FÍSICA (lo que el sandbox NO puede probar)

Todo lo de abajo está **fuera** del alcance del sandbox (sin red real, sin Storage real, sin cámara, sin
iPhone/Android, Chromium headless, subida emulada por stub). Lo prueba Carlos/ChatGPT en dispositivo real
(o en un entorno de pruebas con acceso restringido — ver `ENTORNO_MEDICION_REAL.md`). **NADA de esto se
hace sobre pacientes reales ni producción.** PR #768 queda BORRADOR: sin merge, sin deploy, sin bump.

## A. Modo Clínico Express en dispositivo
- [ ] Grabar un clip con la cámara → abre el preview local al instante (sin esperar a que suba).
- [ ] Dosificar con los chips MIENTRAS la barra muestra el % real de subida de ese clip.
- [ ] "Grabar / subir otro" sin esperar: se agrega la fila nueva y la previa conserva nombre/dosis.
- [ ] Subir varios de galería (multiple) → una fila por archivo, todas con su estado.
- [ ] "Finalizar y enviar" → materializa los listos y abre el envío por WhatsApp.
- [ ] El resumen "✅ listos · ☁️ subiendo · ⏳ en cola · ⚠️ error" refleja la realidad durante la sesión.

## B. Staging durable y recuperación (iOS especialmente)
- [ ] A media sesión Express, cerrar la app (o bloquear el iPhone) ANTES de que terminen las subidas.
- [ ] Reabrir el expediente → aparece el banner "N videos a medio guardar — Recuperar".
- [ ] "Recuperar" → vuelven las filas con el nombre/dosis tecleados y el media ya subido no se re-sube.
- [ ] Forzar desalojo de almacenamiento de iOS (7+ días / ITP) y confirmar el comportamiento del journal.
- [ ] Android (Chrome): mismo recorrido de recuperación.

## C. Cola de subida con red real
- [ ] Red lenta/intermitente: las subidas reintentan (watchdog 25s) y el % avanza sin colgarse en 0%.
- [ ] Cancelar una fila en vuelo → la subida se detiene de verdad (Storage) y la fila no se materializa.
- [ ] Reintentar una fila en error → sube y queda ✅.
- [ ] Concurrencia: varias subidas a la vez respetan el límite y no saturan la señal del consultorio.

## D. Aislamiento entre pacientes (transferencias traslapadas)
- [ ] Iniciar subidas del paciente A, cambiar a B mientras A sube, grabar/guardar en B.
- [ ] Verificar que lo de A NO aparece en B y viceversa.
- [ ] Volver a A → recuperar sus videos (con su media) y materializarlos en A.

## E. Publicación al paciente (link/rutina)
- [ ] Un ejercicio de casa SIN dosis NO aparece en el link del paciente (queda borrador).
- [ ] Al completar la dosis, aparece en el link.
- [ ] Un ejercicio "solo clínica" / privado NUNCA aparece en el link.
- [ ] (Si Carlos aplica el parche de backend) un ejercicio LEGADO de casa sin dosis deja de fugarse.

## F. WhatsApp / envío (SIN números/Gupshup reales en pruebas)
- [ ] El botón indica "(N por completar)" cuando hay casa sin dosis + aviso ámbar.
- [ ] El selector de envío no prepara un envío parcial sin decisión explícita.
- [ ] El enlace enviado verifica contenido contra el servidor antes de marcar "rutina verificada".

## G. Medición de tiempos REAL (opcional, no bloqueante)
- [ ] Con el entorno de `ENTORNO_MEDICION_REAL.md` (backend de pruebas restringido + dispositivo), medir
      tiempo real de: aceptar clip → staging → siguiente; y pared de subida por concurrencia. Los ms del
      benchmark actual (`REV02_BENCH.md`) son SIMULADOS (stub) y NO sustituyen esta medición.

> Nota honesta: el límite físico de iOS (desalojo de localStorage **e** IndexedDB, suspensión del PWA)
> no se puede eliminar por código; el staging durable + recuperación lo vuelven RECUPERABLE/DETECTABLE,
> no imposible. Eso se confirma solo en dispositivo real.
