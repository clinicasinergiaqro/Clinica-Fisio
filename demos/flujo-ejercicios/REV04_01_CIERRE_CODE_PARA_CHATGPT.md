# REV04 — Cierre de Code para ChatGPT (flujo de ejercicios)

> **PR #768 sigue BORRADOR. SIN MERGE, SIN DEPLOY, SIN BUMP (sw.js/APP_VERSION intactos), SIN WIF, SIN
> producción, sin pacientes/teléfonos/Gupshup/Storage reales.** Solo la capa de captura/dosificación de
> ejercicios de `index.html`. No se tocó Biomecánica/Medidor, Valoración, Exploración, HSR/Protocolos,
> SOAP general, Expedientes ni Agenda. Activo = migrado. iOS + Android.

## 1. Las 7 comprobaciones de ChatGPT (REV04_CHATGPT_FLUJO_REAL.cjs) — 7/7 PASS
Reproducidas 7/7 FAIL contra el `index.html` real ANTES de tocar nada; luego corregidas sin relajar el arnés.
- **R04-01** — `_subirVariosEjercicios` AWAIT-ea el ACK del staging (journal IndexedDB) ANTES de despachar
  la subida. Si el journal falla (almacenamiento lleno / txn abortada) → la fila queda `error`, se AVISA
  («no se pudo respaldar … NO se subió») y NO se despacha la subida. Nunca se oculta el fallo.
- **R04-02** — «Guardar y grabar siguiente» REAL: en modo subida `_dbGuardarTodos` conserva la intención
  de las filas en el journal durable y ABRE la siguiente captura de inmediato, aun con un único video
  subiendo. Ya NO muere con «aún no termina de subir». La materialización ocurre en «Finalizar y enviar»
  (`_dbGuardarSubida`).
- **R04-03** — El dueño del clip se fija al INICIAR la captura (click del input/cámara, `_exCapturaPid`),
  no al volver el archivo. Cambiar de paciente entre el click y el aceptar NO reatribuye el clip.
- **R04-04** — Antes del POST de WhatsApp se re-valida token + firma de la rutina capturados al inicio; si
  cambiaron durante la preparación, NO se hace POST: se copia el mensaje y se avisa.
- **R04-05** — Cancelar es TERMINAL: `_exCanceladosSesion[nid]` + `r._cancelado`; el flush al salir y la
  recuperación EXCLUYEN lo cancelado → no revive.
- **R04-06** — Recuperar dos veces no encola dos subidas del mismo opId (dedup en `_exEncolar` + guard
  `_exEnVuelo`); reintentar explícito limpia la marca de cancelado.
- **R04-07** — `_ejDosisPendiente` normaliza el marcador (placeholder) en TODOS los campos
  (`series/repeticiones/tiempo/frecuencia/duracion`), no solo en `dosis`. `series:"Pendiente"` o
  `repeticiones:"—"` sin dosis real = pendiente (no publicable).

## 2. Endurecimiento de pruebas (lo que ChatGPT pidió)
- **Se quitó el `||true`** de `rev03_jornada.cjs` (era una falsa garantía y ni se aseveraba). Ahora B1
  (traslape A→B→A) ASEVERA el dueño REAL: cada expediente contiene solo sus videos, verificado por
  `media.name` (tag VA_/VB_) **y** por la ruta `clinica/sinergia/<pid>/…`.
- **B5 (almacenamiento lleno) actualizado al contrato R04-01**: con el journal no durable NO se materializa
  ni se sube nada (no se puede marcar `_sync` sobre algo que jamás se respaldó); se AVISA y la fila queda
  `error` con su Blob en memoria para reintentar. Es más honesto que el comportamiento viejo (que
  materializaba un ejercicio con respaldo roto).
- **Arneses REV01 adaptados a la arquitectura nueva sin relajar contratos**: la materialización en modo
  subida se invoca por `_dbGuardarSubida()` (lo que hace «Finalizar»), porque `_dbGuardarTodos()` en modo
  subida ahora es «guardar y grabar siguiente» (R04-02). Mismas garantías (10 materializados, 2 dosis,
  paraCasa, rutina 9/10, un solo saveDB), invocadas por la función correcta. La espera del staging pasó a
  ser determinista (R04-01 hace el gate journal→subida asíncrono).
- **MP4 real**: el piloto y las pruebas de reproducción usan un MP4 válido (ffmpeg, faststart), no bytes vacíos.

## 3. Regresión COMPLETA — todo verde
REV04 7/7 · REV03 9/9 · REV02 8/8 · WhatsApp 5/5 · backend fixtures 21/21 · aislamiento 10/10 ·
recorrido 37/37 · recorrido_dosis 51/51 · rev01_p0 16/16 · rev01_acept 18/18 · express 25/25 ·
jornada 14/14 · flujo.spec 64/64 · guard.test 6/6 · guard-sin-replica OK · vm.Script 11/0 · `node --check sw.js` OK.
(Detalle en `REV04_06_MATRIZ_REGRESION.csv`.)

## 4. Benchmark — T4 como INTERACCIÓN COMPLETA (`REV04_03_BENCH.csv`)
T4-FULL mide la ACCIÓN REAL de «Guardar y grabar siguiente» (`_dbGuardarTodos` en modo subida): desde el
click hasta que (a) la siguiente captura está lista y (b) TODAS las filas del lote quedaron JOURNALEADAS
durable en IndexedDB — con la subida AÚN en curso. Medido **33–107 ms** (1/4/10 clips), journaleado=sí,
subida en curso=sí → la interacción NO bloquea en la red y es durable. T5 (subida→URL), T6 (materializar
+saveDB) y la pared por concurrencia van etiquetados **SIMULADO** (ms del stub, no velocidad real).

## 5. Piloto navegable (iPhone/iPad) — Artifact PRIVADO
**https://claude.ai/artifact/8mMa843GqojhoiCvYbjQ7k** (datos ficticios, nada se sube). Banner inferior
«🧪 PILOTO REV04»: ▶️ Iniciar · 🎥 Grabar (MP4 real) · 👀 Ver rutina · ❔ 9 pasos. Es el `index.html` REAL
del candidato con stub de Firebase + `saveDB` en memoria + un MP4 real (data:) que SE REPRODUCE. Smoke
por clics reales: 8/8, 0 pageerrors, el MP4 real carga y la rutina excluye "solo clínica"/dosis "hoy".

## 6. Backend (propuesto, REV04_07) — AISLADO, sin deploy
`REV04_07_BACKEND_PROPUESTO.md`: el filtro de publicación `getEjerciciosPublicos` espeja la normalización
por-campo de R04-07 (un componente con placeholder no hace publicable un ejercicio de casa sin dosis real).
Fixtures `fixtures_publicacion.test.cjs` 21/21. Requiere autorización EXPRESA de Carlos para pegarse en
Apps Script + Deploy → New version (no se puede desplegar desde Claude).

## 7. Pendiente FÍSICO (no testeable en sandbox) — `REV04_05_CHECKLIST_FISICO.md`
Cámara nativa (T1), tiempo humano de dosificar (T3), entrega WhatsApp (T7), velocidad real de subida (T5)
con MP4/MOV/HEVC en WiFi y datos, desalojo real de iOS, y el recorrido de un fisio en iPhone/iPad. Requiere
backend de pruebas con acceso RESTRINGIDO + dispositivo físico (ver `ENTORNO_MEDICION_REAL.md`), NUNCA
producción ni pacientes reales.
