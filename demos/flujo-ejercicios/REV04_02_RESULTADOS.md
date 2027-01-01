# REV04 — Resultados de ejecución (todas las suites, reproducibles)

Contra el `index.html` REAL del candidato (réplica aislada: stub de Firebase Storage/Auth/Firestore +
saveDB en memoria). Correr desde la raíz del repo salvo donde se indica.

## Comprobaciones de ChatGPT
- REV04_CHATGPT_FLUJO_REAL.cjs → **PASS 7/7** (R04-01..07)
- REV03_CHATGPT_REGRESIONES.cjs → **PASS 9/9**
- REV02_CHATGPT_REGRESIONES.cjs → **PASS 8/8**
- rev03_whatsapp.cjs → **PASS 5/5** (WA1-WA5)

## Suites de regresión (navegador, stub)  — correr desde demos/flujo-ejercicios/harness
- rev02_aislamiento.cjs → 10 ✓ · 0 ✗
- recorrido.cjs → 37 ✓ · 0 ✗
- recorrido_dosis.cjs → 51 ✓ · 0 ✗
- rev01_p0.cjs → PASS 16 / FAIL 0
- rev01_acept.cjs → PASS 18 / FAIL 0
- rev02_express.cjs → 25 ✓ · 0 ✗
- rev03_jornada.cjs → 14 ✓ · 0 ✗

## Spec + guardas + backend + sintaxis
- demos/flujo-ejercicios/pruebas/flujo.spec.cjs → 64/64 checks OK
- demos/flujo-ejercicios/pruebas/guard.test.cjs → 6/6 OK
- demos/flujo-ejercicios/backend/fixtures_publicacion.test.cjs → 21 ✓ · 0 ✗ (9 casos que el parche corrige)
- pruebas/guard-sin-replica.test.js → OK (0 mecanismos de réplica; Master V2 clínico 4/4)
- vm.Script (11 bloques inline de index.html) → 11 · errores 0
- node --check sw.js → OK   (sw.js y window.APP_VERSION SIN cambio — sin bump)

## Benchmark — REV04_03_BENCH.csv (rev04_bench.cjs)
T4-FULL «Guardar y grabar siguiente» (journal durable + siguiente captura lista, subida AÚN en curso):
1 clip = 107 ms · 4 clips = 33 ms · 10 clips = 104 ms · journaleado 3/3 · 10 materializados. NAVEGADOR.
T5/T6/pared por concurrencia = SIMULADO (ms del stub, no velocidad real).

## Piloto navegable
Artifact PRIVADO: https://claude.ai/artifact/8mMa843GqojhoiCvYbjQ7k — smoke por clics reales 8/8, 0 pageerrors,
MP4 real se reproduce (ver REV04_04_PILOTO.md).
