# P-1 — Cierre clínico funcional (seguimiento por fase) · Informe de ejecución

**Fecha:** 29/12/2026 · **Rama:** `claude/p1-integracion-expediente` · **PR #762 (draft)** · **Base:** `8e16c89` (REV.04) · **PR #760 intacto.**
**Naturaleza:** laboratorio sintético aislado (emulador). **NO** es ratificación clínica ni autorización de publicación. Sin merge, deploy, bump ni pacientes reales.

---

## 1. Integridad y aislamiento verificados

- **HEAD base** = `8e16c89ea5e2f1963e18113159bf389f6bf392c0` ✔.
- **`SHA256SUMS.txt` del paquete** verificado (19 archivos, todos OK) antes de aplicar.
- **`identity-gate.js`** del paquete = blob git `9721abd2fcc46c8dd095f059aa92c6445ab22f12` (coincide ✔ → se aplicó sin reconciliar).
- **Núcleo congelado intacto** (diff vacío vs `8e16c89`): `catalogo-p1.json` `7dd76bb1…`, `motor-p1.js` `b5dc33ee…`, `seguimiento-p1.js` `b1dec71d…`, `registro-p1.js` `41374bb4…`.
- **`index.html`, `sw.js`, `protocolos.json`, exploración, Valoración V2, SOAP, HSR, PROTO_LIB, `planTto/_protoSel/saveDB`, ejercicios, medidor, agentes, expediente: sin tocar** (diff vacío).
- **Catálogo:** 6 rutas · 36 fases · 344 elementos conservados. **Fuerza Sinergia 0–10 intacta** (sin % / MRC / Daniels). Restricciones por abordaje/injerto/patrón/reparación conservadas; **GTPS compatible diferenciado** (ruta no ratificada).
- Sólo se **superpusieron archivos nuevos** de `demos/p1-integracion-segura/`; no se borró ni cambió ningún archivo histórico de REV.04.
- **Aislamiento:** la app real se sirve **sólo desde copia servida** (`candidato-contexto-server.js`), nunca producción; allowlist de archivos locales mínima (`gateway-cierre-p1.js`), `.git/config` inaccesible, CSP estricta, Host/Origin/Sec-Fetch-Site exigidos, endpoints Firebase de producción bloqueados en la copia servida. **No se siembra en reinicio** (semilla única explícita `P1_CONTEXT_SEED=1` + marcador). Kill-switch (`p1demo=1` loopback) **apagado por defecto** fuera de laboratorio.

---

## 2. Hallazgos de REV.04 reproducidos sobre la base (no son conformidad)

`reproducir-hallazgos-rev04.js` corre contra el **`servicio-integrado.js` SIN cambios** y confirma los tres defectos que el adaptador `demoContext` (respuestas clínicas favorables prefijadas) ocultaba al usar el motor real:

| Hallazgo | Observado |
|---|---|
| Registrar fase **sin contexto explícito** | `true` |
| Reevaluar **sin evidencia explícita** | `true` |
| Avanzar con un **actor distinto** al autor de la reevaluación | `true` |

PASS de este script = **se reprodujeron los defectos**, NO que la base sea conforme. El cierre los corrige en la capa de contexto explícito nueva (sin tocar REV.04).

---

## 3. Correcciones aplicadas (capa de contexto explícito)

1. **Contexto clínico explícito por ruta, cada registro.** `contexto-explicito-p1.js` exige el contexto COMPLETO por ruta (COMUNES + QUIRÚRGICO si aplica + EXTRA por ruta), cada campo con texto real; placeholders y el literal `simulación` se rechazan (`CONTEXT_REQUIRED/CONTEXT_INCOMPLETE`). Campos **inicialmente vacíos** (`Sin confirmar`), nunca prellenados en favorable.
2. **Reevaluación con evidencia documentada.** `normalizeRecord` exige evidencia significativa (`ASSESS_REQUIRED` si falta).
3. **Profesional responsable validado por el servidor.** `authority = {actor: ACL, approval: aprobación de fase firmada}`; el backend arma la autoridad desde el ACL confiable (`emulador-contexto-p1.js`), no desde el cliente.
4. **Alarma/conflicto bloquea de inmediato.** `ctx-redFlags=si` / `ctx-conflicting=si` → `immediateHold`; archivar un episodio bloqueado se rechaza (`BLOCKED_ARCHIVE_REVIEW`); salir del bloqueo exige **nueva valoración explícita** (`revalorar_bloqueo`).
5. **Respuestas tardías canceladas.** La vista no reemplaza un estado de bloqueo con una respuesta tardía; el estado mostrado es el **confirmado por el servidor**.
6. **ACL + aislamiento entre expedientes.** Autorización **antes** de leer el ledger; grant por (uid, paciente, episodio); revocación/ borrado/ sin-grant/ lector/ supervisor-sin-grant/ ruta-no-ratificada → `ACCESS/NOT_AUTHORIZED`.
7. **Persistencia / concurrencia / idempotencia.** Firestore transaccional; idempotencia por `eventId`; `expectedRevision` → `CONFLICT` (CAS); replay íntegro; reinicio **sin reseed** conserva revocaciones.
8. **Modo oscuro + responsive.** `@media(prefers-color-scheme:dark)` real en `integrado-contexto-view.html`; sin scroll horizontal a 390/834/1280.
9. **Sin avance/alta/dosis automáticos.** El avance exige que la **entrada previa sea una reevaluación del MISMO actor** con el mismo contexto/aprobación (`STALE_ASSESS` si no). No se muestran prescripciones/dosis no ratificadas.
10. **Recuperación por acción explícita.** Los datos de una consulta previa se recuperan sólo con "Copiar contexto previo" y exigen reconfirmar condiciones actuales; no se prellenan negativos de seguridad.

---

## 4. Resultados (distinguir REAL vs SIMULADO)

### 4.1 Verificación del cierre — NUEVO (470 comprobaciones + 3 reproducciones + métricas)

| Suite | Comprobaciones | Transporte | Tipo |
|---|---|---|---|
| `test-contexto-p1.js` | **336** PASS | Node (motor real + dobles de transacción) | determinista, sin red |
| `test-fronteras-cierre-p1.js` | **29** PASS | Node (fronteras/allowlist/CSP) | determinista |
| `test-contexto-ui-vm.js` | **30** PASS | DOM VM | determinista |
| `test-contexto-ui.py` | **20** PASS | **Chromium real** + servicio en memoria | navegador real |
| `test-contexto-emulador.js` §3 | **34** PASS | **Auth+Firestore Emulator REAL** | emulador real |
| `test-cierre-ui-emulador.py` §5 | **21** PASS | **Chromium real + servidor del candidato + emulador** | navegador+servidor+emulador reales |
| `reproducir-hallazgos-rev04.js` | 3 defectos reproducidos | Node | simulación (hallazgos) |
| `medir-escala-p1.js` | métricas | Node (en memoria) | medición |

**§3 (emulador real) cubre:** ACL antes de leer ledger · revocación (staff disabled → `ACCESS` futuro, historial intacto) · paciente borrado · sin grant · lector (lee, no escribe) · supervisor sin grant · ruta no ratificada (`NOT_AUTHORIZED`) · identidad por episodio/lado/ruta · archivo sólo del episodio activo y **sin perder bloqueo** · sello del actor real · idempotencia · replay · CAS/concurrencia · reinicio sin reseed · ningún cliente accede directo (deny-all en reglas, Admin SDK en servidor). Lectura real (ida y vuelta Firestore) a 51 eventos = **187 ms**.

**§5 (navegador+servidor reales) cubre:** entrada desde Protocolo real (hook loopback+flag), campos vacíos, evidencia/criterios, bloqueo, registro con contexto explícito **persistido en el emulador**, fase registrada visible, tema **claro y oscuro**, 390/834/1280 sin overflow, CSP estricta, **Host/Origin/Sec-Fetch-Site cross-site → 403**, **`.git/config` → 404**, traversal bloqueado, allowlist (`CLAUDE.md` → 404), **0 errores JS**, **6 capturas** (`caps_cierre/`). Las 6 rutas y "ruta no autorizada" están cableadas en el selector y verificadas en node/emulador (NOT_AUTHORIZED para GTPS).

### 4.2 Escala (medido en memoria; aísla el CPU del motor congelado)

- **Lectura/apertura = O(n)**, **2.025 ms/evento** (medido lineal en 10/25/50/75 eventos, R²≈1).
  Proyección lineal: **51 → ~103 ms · 250 → ~506 ms · 1000 → ~2025 ms**. 250 y 1000 **proyectados**, no medidos a término.
- **Escritura = O(n) por evento** → **crecer a N es O(n²)**; crecer a 1000 por la vía de append ≈ varios minutos → **NO ejecutado a término (SIGTERM)**. Es el límite de escala **documentado**, no inventado.
- **Paginación de salida (`after/limit`) = VISUAL**: `readView`/`readLedger` reproduce SIEMPRE el ledger completo (`evs.orderBy(__name__)` sin límite) y luego corta la página. `lectura_apertura ≈ lectura_última_página` lo confirma. **No es paginación real.**
- **Memoria:** rss ≈ 95 MB, heap ≈ 21 MB (75 eventos, 1 ruta).
- **Propuesta segura (no ejecutada, sin truncar historial):** checkpoint/snapshot versionado y verificable para historiales muy largos. Para P-1 (seguimiento de fases, pocas decenas de eventos por episodio) el coste actual es aceptable; el límite O(n²) aplica sólo a historiales muy largos.

### 4.3 Regresiones (capas sin cambio, re-ejecutadas, 1141 PASS)

| Suite | Checks | Emulador |
|---|---|---|
| `test-identity-gate.js` | 47 | no |
| `test-servicio-p1.js` (REV.03) | 454 | no |
| `test-ui-failclosed.js` | 23 | no |
| `test-proxy-boundary.js` | 8 | no |
| `test-registro-p1.js` | 274 | no |
| `test-registro-ui-seguridad.js` | 27 | no |
| `test-hook-p1.js` | 22 | no |
| `test-emulador-real.js` (REV.03) | 140 | **sí** |
| `test-emulador-extra.js` (REV.03) | 49 | **sí** |
| `test-integrado-emulador.js` (REV.04) | 97 | **sí** |

**0 regresiones del núcleo.** Ninguna aserción previa fue modificada.

### 4.4 Aclaración de conteo (963 vs 1163 — sin inflar)

Los conteos divergen según se cuenten o no los **solapamientos** entre transportes. Los invariantes de contexto explícito se verifican **a través de varios transportes** (node puro, DOM VM, Chromium en memoria, emulador real, servidor+navegador reales): **sumar los archivos de resultado por separado sobre-cuenta la misma garantía**. Lectura honesta:

- **Garantía conductual autoritativa de la capa de contexto explícito = `test-contexto-p1.js` (336).** Las suites `ui-vm` (30), `contexto-ui.py` (20), `§3 emulador` (34) y `§5 servidor` (21) **re-verifican subconjuntos** de esos mismos invariantes por otros transportes (persistencia, DOM, ACL real, navegador real).
- **Verificación NUEVA del cierre = 470** (336+29+30+20+34+21) + 3 reproducciones de defecto + métricas de escala.
- **Regresión re-ejecutada = 1141** (confirma que las capas previas no cambiaron).
- **Suma bruta de todo lo ejecutado ≈ 1611**; **no** es un conteo de garantías distintas por el solapamiento descrito. No se reporta como "1611 pruebas únicas".

---

## 5. Criterios de aceptación (§6) — cumplidos

- **0** registros/avances con contexto o evidencia ausentes o autorización inválida (CONTEXT_REQUIRED/INCOMPLETE, ASSESS_REQUIRED, ACCESS/NOT_AUTHORIZED).
- **0** falsos positivos de guardado (estado = confirmado por el servidor; respuestas tardías canceladas).
- **0** cruces de identidad (ACL por uid+paciente+episodio; identidad por episodio/lado/ruta).
- **0** bypass de bloqueo (archivo bloqueado rechazado; salida sólo por revaloración explícita).
- **0** autoavances/altas; ningún avance por actor distinto o reevaluación obsoleta (`STALE_ASSESS`).
- **0** regresiones del núcleo; **cero técnicas/dosis nuevas**.
- 6 rutas / 36 fases / 344 elementos y **fuerza Sinergia 0–10** conservadas.
- **Confirmación independiente de aprobación clínica:** NO otorgada aquí (es laboratorio técnico).

---

## 6. Honestidad (lo NO ejecutado)

- **Safari/WebKit:** NO instalado en este entorno → **NO ejecutado**. Pendiente.
- **Dispositivos físicos** (iOS/Android/escritorio real): **NO ejecutados**. Pendiente.
- **ACL/persistencia de PRODUCCIÓN**: NO probados (sólo emulador; sin credenciales ni proyecto productivo). Pendiente de aceptación explícita.
- **Ratificación clínica humana** de fases/criterios/precauciones por ruta: **pendiente** (independiente de la conformidad técnica).
- Escala **1000 por append**: NO corrida a término (O(n²)); medición de lectura proyectada linealmente desde puntos reales.

---

## 7. Activación futura (plan, kill-switch apagado) y reversión

**No confundir** cierre técnico · ratificación clínica · autorización de publicación. **No ejecutar despliegue ahora.**

- **Para seguimiento exclusivamente de FASE** no hace falta ratificar las 344 dosis: ratificar **fases, criterios y precauciones de cada ruta que se habilite** + confirmar **política de permisos/identidad real inmutable**. Los **311 candidatos de dosis** se revisan aparte; los **33 excluidos** siguen **sin prescripción**.
- **Kill-switch** `p1demo` **apagado por defecto**; sólo lectura; rollback disponible; **historial íntegro preservado** (append-only, sin truncado).
- **Hasta aprobación humana:** no habilitar operación clínica ni persistencia real.

**Reversión:** revertir **sólo** el commit de este cierre (`git revert <commit>`); detener los servidores de laboratorio (emulador 8181/9199, backend 8273, servidor 8363). REV.04 y PR #760 quedan intactos. No toca datos (todo es sintético/emulador).

---

## 8. Prioridad siguiente (recomendación)

**Volver al contenido de los protocolos de rehabilitación MASTER SENIOR** (fases/criterios/precauciones por ruta, ratificación clínica), **no** seguir añadiendo infraestructura sin necesidad. La infraestructura de seguimiento por fase queda **congelada** tras este cierre.
