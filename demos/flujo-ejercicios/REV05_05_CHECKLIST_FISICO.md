# REV05 — Checklist fisico BREVE (dispositivo del fisioterapeuta)

PR #768 BORRADOR. Sin merge, sin deploy de produccion, sin bump, sin WIF, sin pacientes reales.
Entorno de pruebas RESTRINGIDO (NUNCA produccion): cuenta/Storage de prueba, destinatario WhatsApp de prueba autorizado.

## Prueba del fisioterapeuta (4 ejercicios consecutivos) en iPhone / iPad / Android
1. Abrir expediente ficticio.
2. Grabar el 1er ejercicio (camara nativa).
3. Dosificarlo (casa / hoy, atajos).
4. "Guardar y grabar siguiente" MIENTRAS el anterior sigue subiendo (no debe bloquear).
5. Repetir hasta 4 ejercicios.
6. Cambiar temporalmente a otro paciente ficticio (verificar C03: no aparecen los del 1ro sobre el 2do).
7. Volver al 1er paciente y recuperar pendientes (verificar C04: terminan listos con su video, una sola subida).
8. Finalizar la rutina.
9. Verificar que los ejercicios prescritos se reproduzcan.
10. Verificar que "solo clinica" y la dosis "hoy" NO aparezcan al paciente.

## Medicion (separar obligatoriamente, marcar real vs simulado)
- Tiempo humano de dosificar (real).
- Apertura de camara nativa (real).
- Respaldo local / ACK de IndexedDB (real en dispositivo).
- Subida real a Storage de PRUEBAS (real; medir WiFi y datos, MP4/MOV/HEVC).
- Sincronizacion / recuperacion (real).
- Entrega WhatsApp de prueba (real).

## Bordes a confirmar en fisico
- Almacenamiento lleno -> avisa y NO sube (C01): el video queda para reintentar al liberar espacio.
- Desalojo de iOS (ITP) -> comportamiento del journal.
- Cancelar en vuelo -> terminal (no revive); Reintentar es accion aparte y re-confirma respaldo (C02).
- Cambio de paciente a mitad de subida -> aislamiento visual (C03) + recuperacion sincroniza (C04).
