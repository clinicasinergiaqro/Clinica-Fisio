# REV04 — Checklist de validación FÍSICA (lo que el sandbox NO puede probar)

Todo lo de abajo está fuera del alcance del sandbox (sin red real, sin Storage/Gupshup reales, sin
cámara nativa, sin iPhone/iPad/Android; Chromium headless; subida emulada por stub). Lo valida
Carlos/ChatGPT en dispositivo real (o en un entorno de pruebas con acceso restringido, NUNCA producción
ni pacientes reales). **PR #768 sigue BORRADOR: sin merge, sin deploy, sin bump, sin WIF, sin pacientes reales.**

## PILOTO navegable (para el teléfono)
- Artifact PRIVADO (datos ficticios, nada se sube): **https://claude.ai/artifact/8mMa843GqojhoiCvYbjQ7k**
- Arranca en el banner inferior «🧪 PILOTO REV04». Botones: **▶️ Iniciar · 🎥 Grabar (MP4 real) · 👀 Ver rutina · ❔ 9 pasos**.
- [ ] Recorrer los 9 pasos en iPhone y iPad (ver «❔ 9 pasos»): grabar → dosificar mientras "sube" →
      «Guardar y grabar siguiente» → repetir → «Finalizar y enviar» → Ver rutina → el **MP4 real se reproduce**.
- [ ] Confirmar que "Solo clínica" y la dosis "hoy" NO aparecen en la rutina del paciente.
- NOTA: en el piloto la subida es SIMULADA (stub) y `saveDB` es en memoria; sirve para ver el FLUJO y la UX,
      no para medir velocidad real ni persistencia en la nube.

## A. R04-02 «Guardar y grabar siguiente» con un solo video subiendo (el objetivo clínico)
- [ ] Grabar 1 video, dosificar, tocar «Guardar y grabar siguiente» ANTES de que termine de subir →
      abre la siguiente captura de inmediato (NO aparece «aún no termina de subir»).
- [ ] Repetir con varios; al final «Finalizar y enviar» materializa lo ya subido; los pendientes quedan recuperables.
- [ ] Medir T1 (tocar grabar→cámara), T3 (tiempo humano de dosificar), T7 (aceptación/entrega WhatsApp).

## B. R04-03 Dueño fijado al INICIAR la captura
- [ ] Abrir la cámara/galería en el paciente A, y ANTES de aceptar el archivo cambiar a paciente B →
      el clip queda bajo A (no se reatribuye a B). Verificar en el expediente de A.

## C. R04-04 Revalidación antes de enviar por WhatsApp
- [ ] Empezar a preparar el envío y, durante la preparación, cambiar la rutina (token/revisión) →
      NO se envía como verificado; copia el mensaje y avisa «revísala y vuelve a enviar».

## D. R04-05 / R04-06 Cancelar terminal + recuperación idempotente (iOS en especial)
- [ ] Cancelar una fila en vuelo → la tarea de Storage se aborta de verdad; NO reintenta; NO revive al
      cerrar la app ni al recuperar. «Reintentar» es una acción separada y explícita.
- [ ] Cerrar la app / bloquear el iPhone ANTES de terminar subidas → reabrir → banner «N videos a medio
      guardar · Recuperar» → vuelven con nombre/dosis; recuperar DOS veces no duplica ni re-sube.
- [ ] Forzar desalojo de almacenamiento de iOS (ITP 7+ días) → confirmar el comportamiento del journal.
- [ ] HONESTO: si iOS ELIMINA físicamente el storage antes de subir, no se puede recuperar lo borrado por
      el SO; el journal durable + el aviso lo vuelven detectable/recuperable, no imposible.

## E. R04-01 Almacenamiento lleno (no pérdida silenciosa)
- [ ] Con almacenamiento lleno (no se puede respaldar el journal) → el video NO se sube ni se materializa
      y sale un aviso claro («no se pudo respaldar … NO se subió»); la fila queda para reintentar al liberar espacio.

## F. R04-07 Dosis pendiente por campo (servidor)
- [ ] Un ejercicio de casa con `series:"Pendiente"` o `repeticiones:"—"` y sin dosis real NO debe llegar al
      paciente por el enlace `rutina.html` (requiere aplicar el parche `REV04_07_BACKEND_PROPUESTO.md`, con
      autorización de Carlos; sin deploy desde Claude).

## G. Velocidad real (NO medible en sandbox)
- [ ] Medir subida real (T5) con MP4/MOV/HEVC, WiFi y datos; concurrencia 1/2/3; red lenta/intermitente
      (watchdog 25 s, % avanza, no se cuelga en 0%). Requiere backend de pruebas + dispositivo físico
      (ver `ENTORNO_MEDICION_REAL.md`). Los ms del benchmark `REV04_03_BENCH.csv` marcados SIMULADO NO son reales.

## Invariantes (no cambian)
- Activo = migrado. iOS + Android. No base64 de video en el documento del paciente (binario a Storage).
- No se tocó saveDB ni la ruta de guardado del expediente; solo la capa de captura/dosificación de ejercicios.
- No se tocó Biomecánica/Medidor, Valoración, Exploración, HSR/Protocolos, SOAP general, Expedientes ni Agenda.
