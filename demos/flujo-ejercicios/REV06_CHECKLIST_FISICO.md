# REV06 — Checklist de validación FÍSICA (Carlos / fisios)

> Lo que NO se puede probar en el sandbox: cámara nativa, MediaPipe, red real (WiFi vs datos), subida real a
> Firebase Storage end-to-end, envío real por WhatsApp (evidencia del proveedor) y dispositivos físicos.
> Usar SIEMPRE paciente de prueba / videos ficticios. No desplegar nada hasta el visto bueno.

## iPhone y iPad (PWA instalada)
1. **Captura + atajos por fila**: grabar 1 ejercicio → en la tarjeta abrir «💊 Atajos de dosis (casa)» → tocar un favorito (p.ej. 3×12) y una frecuencia → confirmar que la dosis de CASA de ESA fila se arma sola, sin escribir.
2. **Tanda 1/3/5/10/15**: grabar/subir varios → el dosificador abre al instante, cada fila muestra su estado (☁️ % real / ✅), y se puede dosificar MIENTRAS suben (no hay que esperar a que terminen).
3. **Dos dosis**: poner una dosis de CASA y otra de HOY en una fila → confirmar que son independientes (⇄ copia casa→hoy sólo si se toca).
4. **Grupal + excepción**: «Aplicar a TODOS» una dosis → luego cambiar una sola fila (excepción) → guardar → en el expediente cada ejercicio conserva lo suyo.
5. **Solo clínica**: marcar 🔒 Solo clínica en un ejercicio → confirmar que NO aparece en la rutina del paciente (sí el resto).
6. **Guardar y grabar siguiente**: tras dosificar, tocar «Guardar y grabar siguiente» → NO debe avanzar si el equipo no pudo respaldar (almacenamiento lleno); en condiciones normales abre la siguiente captura sin perder lo dosificado.
7. **Sin verde prematuro**: al «Finalizar/Guardar», confirmar que primero sale un estado neutro («respaldado… sincronizando…») y el ✅ verde sólo cuando de verdad subió.
8. **Corte de conexión (offline)**: poner el equipo en modo avión → grabar un ejercicio → confirmar estado **📴 pendiente de conexión** (no se pierde) → volver a conectar → confirmar que se sube solo.
9. **Pausar / Reanudar / Descartar**: en una subida en curso, tocar **⏸ pausar** (debe quedar «⏸ pausado», reanudable con ▶) · tocar **🗑️ descartar** (debe pedir confirmación y, al aceptar, borrar esa captura).
10. **Cambio de paciente a media subida**: grabar en paciente A, cambiar a paciente B antes de que termine → confirmar que NO aparecen las filas de A sobre B, y que al volver a A su ejercicio está.
11. **Reproducir desde la rutina del paciente**: abrir el link de rutina → confirmar que el video se ve/reproduce.
12. **WhatsApp**: enviar la rutina SÓLO al número de prueba → confirmar recepción real.
13. **Indicador global**: con el dosificador cerrado y una subida en 2º plano, confirmar el chip flotante «Ejercicios: …» (sólo del paciente activo).
14. **Cierre/recarga a media edición**: teclear una dosis, cerrar la app (o recargar) antes de guardar → reabrir → confirmar que el borrador/respaldo recupera lo tecleado.

## Android (Chrome)
Repetir 1–14. Ojo a la cuota de almacenamiento (si está llena, debe AVISAR y NO dar por guardado lo que no subió).

## Rendimiento real (pendiente físico)
Medir con cronómetro, en WiFi y en datos, por tanda de 5 y de 10: apertura de cámara, previsualización, respaldo local, siguiente captura, fin de transferencia, ACK clínico (✅) y envío por WhatsApp. El benchmark del sandbox es SIMULADO (relativo), no sustituye esta medición.
