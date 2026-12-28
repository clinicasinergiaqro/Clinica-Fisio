# Exploración clínica — Informe QA REV.06 (cierre del módulo educativo)

**Fecha:** 27–28/12/2026 · **Base:** PR #747 (borrador), commit `0a7b91d` · **Estado:** candidato, **sin autorización de publicación**.
Esta validación por ChatGPT/Code es **asistida, no revisión profesional humana**. Ninguna ficha queda ratificada sin aprobación documentada de Carlos y del responsable clínico competente.

## 1. Qué entró en REV.06 (delta, no reconstrucción)
Se aplicó el paquete clínico REV.06 (reauditoría de las 147 fichas por ChatGPT) sobre el PR #747, reconciliando por ID contra el HEAD (`0a7b91d`). No se reconstruyó lo que ya funcionaba (visor, resolución región-estricta, aislamiento, navegación, componentes, SW).

- **Catálogo (fuente única de revisión):** 147 fichas, mapa de 107 opciones y los IDs **intactos**. 48 fichas con cambio de texto/fuentes; añadidos `estado_aprobacion` y `modo_consulta` en todas. Se conservaron los componentes del conjunto SI y los relacionados añadidos en REV.05.
- **Único cambio funcional nuevo (bloqueante de publicación, orden §3):** el render del visor ahora depende de **estado de aprobación + modo de consulta**, con **fallo cerrado**. En REV.05 la clasificación de las 5 restringidas estaba solo en el CSV; ahora está en los datos y gobierna lo que se muestra.
- **Proyección pública separada (no solo CSS):** el repositorio y el SW **ya no sirven el catálogo completo de revisión**. Sirven una **proyección** generada por script reproducible que, de las fichas **no aprobadas**, **omite** técnica, lectura operativa, criterios de positividad, ejemplo de prueba realizada, seguimiento, apoyos visuales, ejemplos y fuentes. Conserva identificación (ID, región, nombre, tipo, alias), “qué valora”, seguridad protectora y estado/modo para resolver enlaces y mostrar el aviso de indisponibilidad. Nunca exporta notas de auditoría ni estados internos.

### Archivos
- `exploracion_clinica.json` (repo, **servido**) = **PROYECCIÓN pública** (100 KB, compacta). Con 0 fichas aprobadas hoy → **0 contenido operativo** (estado de producción fail-closed).
- `docs/gen_exploracion_publico.py` = script reproducible que deriva la proyección desde la **fuente privada** (que vive en Drive, **no** en el repo).
- `exploracion.html` = visor con render por estado/modo + fallo cerrado + endurecimiento postMessage (origen esperado del padre `po`, validación de estructura del catálogo, enlaces solo HTTPS).
- `index.html` = handler del lector: pasa `po=<origen>` al iframe (validación de origen); iframe `sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"` (sin `allow-same-origin`).
- `docs/exploracion_matriz_aprobacion_clinica.csv` = matriz REV.06 (147 filas, 142 pendientes + 5 restringidas, **0 ratificaciones**).
- `sw.js` = **sin cambios** (sin bump; versión/encabezado solo al autorizar release).

> **Privado, nunca al repo:** la **fuente única** completa de revisión y el `03_Diff_clinico_PRIVADO.csv` (texto original retirado de restringidas) viven **solo en Drive**.

## 2. Render por estado y modo (lo que ve el equipo)
| modo_consulta | nº | Producción (no aprobada) | Revisión privada (candidata) |
|---|---|---|---|
| restringida (5) | HOM-23, LUM-12, MED-04, MED-05, MED-06 | Identificación + “⛔ No realizar a partir de esta ficha” + seguridad + consulta responsable. **Sin** técnica/criterios/ejemplo/imágenes. | **Igual** (bloqueo duro: ni en revisión se muestra técnica). |
| referencia_no_ejecutar (5) | HOM-26, HOM-30, ROD-10, CER-06, DOR-02 | “📄 Ficha de referencia, no de rutina” + seguridad. Sin técnica operativa ni imágenes. | Igual. |
| historia_no_provocar (1) | CER-07 (Valsalva) | “🗣️ Solo interrogatorio” + seguridad. No inducir la maniobra. | Igual. |
| especializada (22) | — | Aviso de competencia/elegibilidad + seguridad + “qué valora” + **⏳ pendiente**. Sin técnica. | Aviso de competencia + **técnica visible** con aviso persistente “Pendiente de aprobación clínica”. |
| seguridad (14) | — | Seguridad y **acción de derivación delante** + “un hallazgo ausente no descarta” + **⏳ pendiente**. Nunca convierte negativo/regla de imagen en permiso de carga. | Igual + técnica del tamiz visible con aviso de pendiente. |
| consulta_educativa (100) | — | Seguridad + “qué valora” + “un resultado aislado no establece lesión” + **⏳ pendiente**. Sin técnica. | Técnica visible con aviso persistente de pendiente. |
| estado/modo desconocido o ausente | — | **Fallo cerrado:** “Consulta no disponible”, sin técnica, sin falso negativo, sin tocar expediente. | Igual. |

Perímetros, godete y cicatriz se muestran como **mediciones/observaciones** (no en el grupo de pruebas). Puente es observación funcional (restringida). **No se cambian las opciones de Valoración.**

## 3. Resumen por región (para ratificación de Carlos)
| Región | Total | Educativa | Especializada | Seguridad | Referencia | Historia | Restringida |
|---|---|---|---|---|---|---|---|
| ATM / cabeza | 3 | 3 | 0 | 0 | 0 | 0 | 0 |
| Cadera | 12 | 12 | 0 | 0 | 0 | 0 | 0 |
| Cervical | 9 | 5 | 0 | 2 | 1 | 1 | 0 |
| Codo / antebrazo | 9 | 6 | 3 | 0 | 0 | 0 | 0 |
| Dorsal / tórax | 4 | 3 | 0 | 0 | 1 | 0 | 0 |
| Hombro | 32 | 20 | 7 | 2 | 2 | 0 | 1 |
| Lumbar / pelvis | 19 | 12 | 4 | 2 | 0 | 0 | 1 |
| Mano / muñeca | 10 | 8 | 2 | 0 | 0 | 0 | 0 |
| Medición / tamiz general | 16 | 7 | 0 | 6 | 0 | 0 | 3 |
| Rodilla | 19 | 13 | 4 | 1 | 1 | 0 | 0 |
| Tobillo / pie | 14 | 11 | 2 | 1 | 0 | 0 | 0 |
| **TOTAL** | **147** | **100** | **22** | **14** | **5** | **1** | **5** |

Ratificación sugerida **por región y por modo** (no 147 decisiones aisladas): Carlos puede aprobar un subconjunto; los pendientes quedan bloqueados de forma verificable. Al aprobar una ficha, se marca `estado_aprobacion: aprobada` en la **fuente privada**, se **regenera** la proyección (ese contenido operativo ya viaja) y recién entonces se publica.

## 4. Pruebas de integración (136/136 PASS)
Ejecutadas en navegador real (Chromium) con la app/visor reales, servidor local y **0 tráfico a producción** (externos stubbeados/abortados). No se ejecutó WebKit/Safari físico (ver §5).

| Suite | Resultado | Cubre |
|---|---|---|
| t1_data (determinista) | **53/53** | 147/107 intactos, 0 colgadas (mapa+componentes+relacionados), IDs fuente==proyección, mapa==fuente sin `decision`, distribución 142+5 / 100·22·5·5·14·1, resolución región-estricta 107/107, **0 cruces de región** en barrido nombre×zona, 29/29 legado con correspondencia en su región, **0 fuga operativa** y 0 campos internos en la proyección, gating fail-closed, aprobación sintética no persistida, multi-ficha(7)/componentes. |
| t2_render (visor real) | **28/28** | Producción: ninguna ficha muestra “Cómo se realiza”; marcadores por modo correctos. Revisión (`rev=1`): candidatas con técnica + aviso persistente; restringida/referencia/historia siguen bloqueadas. Aprobación sintética → operativo sin mutar el archivo. Fallo cerrado → “consulta no disponible”. 0 errores JS. |
| t3_app (regresión) | **20/20** | App arranca, `_VCAP` presente, 0 errores JS propios. Lector: `<dialog><iframe>` aislado (`sandbox` sin `allow-same-origin`, `contentDocument===null`, `src` con `emb=1` **y** `po=`). `_VCAP.prb.build` y `_VCAP_EST` idénticos antes/después; `_vcapPrbAdd` sigue agregando; `_altaVcapSnap`, `renderSOAPForm`, `showBiblioteca`+botón, funciones de expediente intactas. Lector abre con/sin usuario (role-independiente). 0 tráfico externo. |
| t4_sw (service worker) | **7/7** | Navegación sirve el VISOR, no index.html; index.html sigue sirviendo la app; offline desde caché; cache-miss+offline → **503 JSON** (MIME application/json, nunca HTML) y **503 HTML** definido (nunca undefined); online → 200 JSON. |
| t5_widths (responsive) | **28/28** | 7 anchos (320–1280) × claro/oscuro: 0 desbordes horizontales, 0 errores. + capturas de evidencia (producción pendiente, restringida, seguridad, revisión con técnica). |

Capturas: producción “Neer” (sin técnica, aviso pendiente), “Perímetros” restringida (⛔, agrupada como medición), “Tamiz neurovascular” seguridad (derivación delante), revisión “Neer” (técnica + aviso persistente).

## 5. No ejecutable aquí (reportado, sin inventar PASS)
- **iOS/Safari/WebKit físico** y **propagación real del SW** en dispositivo: no ejecutables en el entorno; verificación manual pendiente **antes de dar por cerrada la validación viva**.
- **Lectura íntegra de cada fuente**: las referencias nuevas son contexto (extractos/recomendaciones/resumen), **no** acreditan técnica exacta ni rendimiento diagnóstico. No se levantó ninguna restricción.
- **46 pares sensibilidad/especificidad** siguen **en cuarentena fuera del lector**.

## 6. Puerta de salida (orden §6)
**No merge, no deploy, no bump ahora.** Pendiente: ratificación clínica por región de Carlos. Al autorizar un subconjunto: marcar aprobadas en la fuente privada → regenerar proyección → bump sincronizado `APP_VERSION`+SW → política de caché → CI → deploy → **reversión verificable** al commit previo (los servibles `exploracion_clinica.json`/`exploracion.html`/`sw.js`/`index.html` vuelven al estado anterior sin tocar datos; el lector no escribe en expedientes).

**Reversión del propio módulo:** como ninguna ficha está aprobada, la proyección pública no contiene instrucción operativa; retirar el módulo = revertir estos servibles. No toca HSR, agentes físicos, PROTO_LIB, protocolos.json, SOAP, valoración, expediente, builder, backend, permisos/reglas ni datos.

## 7. Cierre REV.06 — endurecimiento de salida (§2 de la orden de ChatGPT) y ratificación por bloques (§3)
**§2.1 — especializada nunca operativa en público.** El visor `opAllowed` no consulta rol real; un aviso no es control de acceso y un JSON público no se vuelve privado por ocultarlo. Las 22 especializadas quedan **solo en revisión privada competente**, incluso si se ratifican, hasta que exista acceso autenticado real (alcance separado, NO este PR). Implementado en dos capas: (a) la **proyección** usa una LISTA POSITIVA `PUBLIC_OPERATIVE_MODES = {consulta_educativa, seguridad}` → ni aprobada+especializada exporta técnica; (b) el **visor** `opAllowed` devuelve operativo para especializada solo en revisión (`REV`), nunca en producción. Las 100 educativas no se bloquean.
**§2.2 — fallo cerrado ante estado/modo inválido, sin depender de `assert`.** Generador: `project_ficha` exporta operativo solo con la lista positiva (aprobada Y modo público permitido), probado bajo `python3 -O` (asserts suprimidos) con fichas sintéticas aprobada+especializada / aprobada+modo-desconocido / estado-desconocido → **0 técnica exportada**; educativa aprobada sí. Visor: `EST_OK`/`MODO_OK` pasaron de objeto a **`Set` + `.has()`** → claves heredadas (`constructor`, `toString`, `__proto__`) ya no pasan la validación (fallo cerrado).
**§2.3 — revisión privada no es autorización.** `rev=1` solo revela contenido si el catálogo lo tiene; la **fuente completa vive únicamente en almacenamiento privado** (Drive), no en el repo ni en el SW de producción. No se reescribió el historial de Git y no se afirma que se haya limpiado; aprobaciones sintéticas solo en QA.
**Pruebas (todas verdes):** datos 57/57 (incluye especializada sintética no-pública, claves heredadas cerradas, generador `-O`), render en visor 28/28, regresión app 20/20, SW 7/7, 7 anchos×claro/oscuro 28/28, más la prueba del generador `-O`. 0 tráfico a producción. La proyección pública regenerada es idéntica (0 fichas aprobadas → 0 contenido operativo).
**§3 — ratificación por bloques (instrumento, no aprobación).** Validada la tabla de bloques de ChatGPT contra el catálogo real: **147/147 IDs mapeados, A=77 educativas apendiculares, B=14 seguridad, C=23 educativas axiales/ATM, D=22 especializadas, E=11 (5 restringidas + 5 referencias + 1 historia); el modo de cada ID coincide con el catálogo; 0 errores.** Hoja de ratificación en `docs/exploracion_ratificacion_bloques.csv` (una fila por ID con su bloque + columnas RATIFICA / Revisor / Fecha / Version_fuente / Notas_excepcion). Reglas: ninguna aprobación inferida; revisar primero B (seguridad) y las fichas de alto riesgo; las 5 restringidas no se levantan por aprobar su región; D no se publica sin acceso real por competencia; E nunca enseña técnica; 46 pares sensibilidad/especificidad siguen en cuarentena. **Sin merge/deploy/bump; a la espera de la ratificación documentada de Carlos.**
