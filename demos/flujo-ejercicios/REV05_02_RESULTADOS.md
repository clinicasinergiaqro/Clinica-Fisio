# REV05 — Resultados de ejecución (reproducibles)

Contra el index.html REAL del candidato (réplica aislada: stub de Firebase + saveDB en memoria).

## Continuidad (REV05_CIERRE_CONTINUIDAD.cjs index.html)
- C01 IDB indisponible no se acepta como durable -> PASS
- C02 Reintentar un fallo de journal no despacha sin ACK real -> PASS
- C03 Captura de A con B activo no abre editor de A sobre B -> PASS
- C04 Recuperacion en vuelo se conecta a la tarea original y recibe su resultado -> PASS
- RESULTADO PASS=4 FAIL=0

## 50/50 anteriores (sin tocar)
- REV04_CHATGPT_FLUJO_REAL.cjs -> PASS 7/7
- REV03_CHATGPT_REGRESIONES.cjs -> PASS 9/9
- REV02_CHATGPT_REGRESIONES.cjs -> PASS 8/8
- rev03_whatsapp.cjs -> PASS 5/5
- backend/fixtures_publicacion.test.cjs -> 21 OK / 0

## Suites de regresion (navegador, stub)
- rev02_aislamiento.cjs -> 10 / 0
- recorrido.cjs -> 37 / 0
- recorrido_dosis.cjs -> 51 / 0
- rev01_p0.cjs -> PASS 16 / FAIL 0
- rev01_acept.cjs -> PASS 18 / FAIL 0
- rev02_express.cjs -> 25 / 0
- rev03_jornada.cjs -> 14 / 0

## Spec + guardas + sintaxis
- pruebas/flujo.spec.cjs -> 64/64
- pruebas/guard.test.cjs -> 6/6
- pruebas/guard-sin-replica.test.js -> OK
- vm.Script (11 bloques inline) -> 11 / errores 0
- node --check sw.js -> OK (sw.js y window.APP_VERSION SIN cambio, sin bump)

## Piloto navegable
Artifact privado: https://claude.ai/artifact/8mMa843GqojhoiCvYbjQ7k ; smoke por clics reales 8/8, 0 pageerrors, MP4 real se reproduce. Tambien se entrega un HTML autocontenido (piloto.html) que abre sin iniciar sesion en Claude.
