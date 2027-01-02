# REV06.2 — Benchmark comparativo (honesto)

> **Todo lo "ms" es SIMULADO en navegador (relativo), NO tiempo de red real.** La subida se emula con un stub
> por *chunks* (`window.__STUB.upload`); no mide Storage real, cámara, ni red. La medición física real queda
> PENDIENTE (ver `REV06.2_CHECKLIST_FISICO.md`).

## A) Concurrencia de subida (SIMULADA) — 6 videos, REV06_JORNADA §6
| Concurrencia | ms (simulado) | Nota |
|---|---|---|
| 1 | 505 | serie |
| 2 | 266 | **default de producción** (`window._exMaxConc=2`) |
| 3 | 186 | |

El paralelismo es efectivo (2 ≤ 1). Sin cambios vs REV06/REV06.1 (no toqué la cola de subida).

## B) Toques para capturar + dosificar 5 ejercicios
La interacción de dosificación **no cambió** vs REV06 / REV06.1 (mismos atajos individuales `_dbPonerVol`/
`_dbPonerFrec`, grupal `_dbAplicarA`, HSR, copia casa↔hoy). Por ejercicio: 1 captura + 1–2 toques de atajo de
dosis (o 1 grupal para los 5). REV06.2 **no añade toques**; lo que cambia es el **camino de entrada**:

| Ronda | Captura individual (grabar/foto/galería) | Pantallas hasta dosificar |
|---|---|---|
| REV05 / hasta REV06.1 | `handleEjMedia` (modal bloqueante por archivo) — materializa al instante, **bloquea** hasta Storage | form de 1 ejercicio por archivo |
| **REV06.2** | **Express** (no bloqueante): respalda, dosifica al instante, «grabar siguiente» sin esperar a Storage | 1 dosificador para todos |

→ En REV06.2 una jornada de 5 capturas individuales ya **no obliga a esperar la subida entre una y otra** ni
abre un modal por archivo: se graba/elige (uno o varios), se dosifica y se sigue. Menos espera percibida y
menos cambios de pantalla; los toques de *dosis* son los mismos.

## C) Qué es navegador vs transferencia simulada vs físico
- **Navegador (real, medido aquí):** render del dosificador, snapshot del DOM, journal IndexedDB (ACK),
  materialización a `currentPatient.ejercicios`, `saveDB` (stub en memoria). Todo < ~algunos ms.
- **Transferencia (SIMULADA):** los "ms" de la tabla A; stub por chunks, NO red real.
- **Físico (PENDIENTE, no medible aquí):** tiempo real de subida a Firebase Storage en WiFi vs datos,
  compresión/transcodificación en el dispositivo, cámara nativa, reproducción del video por el paciente.
  Se mide en el iPhone/iPad/Android de la clínica o en un entorno de pruebas con Storage restringido.
