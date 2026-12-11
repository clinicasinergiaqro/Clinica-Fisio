# Matriz de QA autenticado (emulador) — Lote 17

Entorno: http://127.0.0.1:5010 · demo-sinergia-qa · Auth/Firestore/Storage/Hosting emulados · datos sintéticos.
**E2E UI:** 14 PASS / 0 FAIL / 0 BLOCKED · jsErrors=0
**Intentos externos (todos ABORTADOS, 0 completados a producción):** cdnjs.cloudflare.com, cdn.jsdelivr.net, docs.opencv.org

## Reglas Firestore (SDK cliente directo)

| Caso | Resultado | Detalle |
|---|---|---|
| writer_read_paciente | PASS | exists=true |
| writer_update_clinico | PASS | update permitido |
| writer_update_campo_no_permitido_denegado | PASS | denegado como se espera |
| nonwriter_read_denegado | PASS | lectura denegada |
| nonwriter_write_denegado | PASS | escritura denegada |

## E2E de la app (navegador real, sesión emulada)

| Caso | Resultado | Detalle |
|---|---|---|
| A_login_negativo_sin_rol | PASS | err="Tu correo no tiene un rol asignado. Contacta al administrado" enAgenda=false |
| B_login_fisio_agenda | PASS | role="Terapeuta · QA FISIO1" |
| B_fisio_sin_supervision | PASS | nav-supervision display=none |
| C_login_supervisor_agenda | PASS | role="⭐ Supervisor" |
| C_supervisor_ve_supervision | PASS | nav-supervision display=flex |
| D_lector_abre_click | PASS | via=true |
| D_catalogo_5_bibliotecas | PASS | medidor:1, ortopedia:27, agentes:12, msk:3, derma:6 |
| D_ortopedia_27_areas | PASS | areas=27 |
| D_abre_17_candidatos | PASS | abiertos=17/17 |
| D_sello_candidato_en_app | (info) | NO presente en el lector del app (era artefacto del preview; marcar candidatos en-app sería cambio aparte) |
| D_residuales_seguridad_ok | PASS | residuales con texto nuevo=2/2 |
| D_contenido_clinico_visible | PASS | {"yapuede":true,"todavia":true,"bandera":true,"dosis":true} |
| D_modo_oscuro_y_catalogo | PASS |  |
| E_abre_expediente_migrado | PASS | via=fst vis=true nombre=true dx=true |
| NET_aislamiento_sin_prod | (info) | hosts externos ABORTADOS: cdnjs.cloudflare.com, cdn.jsdelivr.net, docs.opencv.org |
| NET_cero_requests_completados_a_prod | PASS | todos los externos fueron ABORTADOS por el guard (0 completados). Intentos: cdnjs.cloudflare.com, cdn.jsdelivr.net, docs.opencv.org |
