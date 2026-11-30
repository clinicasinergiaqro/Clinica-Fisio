# SOAP — Cierre de Etapa 2 · Resultados (D1–D10)

**Rama:** `claude/soap-funcional-auditoria` (NO fusionada, SIN desplegar, SIN bump de versión).
**Estética:** se conserva la 29d de producción.
**Invariantes:** CERO cambios a `saveDB`, permisos, sincronización, avisos, autoría, esquema persistente ni reglas de validación obligatorias, salvo la adaptación de EVA (D3) explícitamente autorizada. Todo lo demás es UI/presentación y campos que viajan en contenedores ya permitidos o locales en FS.
**Dónde se probó:** réplica aislada (`index.html` real + stub de Firebase + pacientes ficticios). `vm.Script` 9/0 y `node --check` del módulo en cada paso.

## Defectos y decisiones resueltos

- **D1 · Fuga de lateralidad en fuerza.** El picker guarda cada selección por `región|músculo|lado` (`window._fzPend`) al instante: cambiar de lado NO traslada el valor de der a izq. La referencia histórica solo se muestra si su lado coincide exactamente. Conserva las observaciones manuales al corregir un valor. Se reinicia al cambiar de paciente/borrador.
- **D2 · Fuerza estructurada aditiva.** Campo de nota `fuerzaEval[]` (grupo, lado, puntuación 0–10, referencia válida, fecha, escala Sinergia 0–10). Conserva el texto SOAP original; no convierte notas viejas por inferencia; no usa Daniels/dinamometría. Alimenta una serie de evolución por músculo+lado+escala.
- **D3 · EVA por capacidad de comunicación.** La validación obligatoria se adapta: auto-reporte (EVA 0–10, como siempre), escala observacional (PAINAD/FLACC… con su resultado, sin inventar ni convertir a EVA) o "no evaluable hoy" con motivo. `evaI`/`evaF` quedan `null` en los dos últimos modos (ausencia honesta). Distingue el 0 medido de la ausencia. Compat total con reportes/gráficas/notas viejas (sin `evaModo` = auto-reporte).
- **D4 · Especialidad por episodio.** La lente se guarda en la nota (`enfoqueEspecialidad`) y se sella en `planTto.enfoqueEspecialidad` al abrir un motivo nuevo; `_espInicial` la recuerda en la siguiente sesión del mismo episodio y es modificable.
- **D5 · Extractor del dictado endurecido.** Se quitó la inferencia `/5` del flujo Sinergia (el histórico `/5` no se toca ni se convierte). Negación/futuro/histórico no cuentan como tratamiento de hoy. Tecar/RF genérica → pendiente (no se asigna R sola). El ROM conserva movimiento, tipo (activa/pasiva), articulación y lado. Fuerza solo 0–10 en ambos órdenes de dictado. EVA ambigua no se auto-aplica y no se clampa en silencio. "Aplicar a vacíos" no pisa un EVA ya capturado. Las banderas respetan la negación ("no refiere fiebre" no es bandera).
- **D6 · Asistente unificado de verdad.** Una sola entrada (el bloque de dictado con «🧩 Organizar por campo» y «🧠 Acomodar con IA»). Se retiró la entrada y el panel viejo (`ia-prev-*`/`generarSoapConIA`/`usarSoapIA`, ahora inertes) y el salvavidas que auto-aplicaba el preview al guardar: nada se aplica solo. La respuesta de IA (async) queda atada a paciente+episodio+borrador: si cambia el contexto, se descarta. Revisión por campo + "aplicar a vacíos" (batch).
- **D7 · Biomecánica: hoy vs valoración histórica.** `guardarSesionGonio` ya NO escribe `valoracion.rom` automáticamente. La sesión siempre queda en 🦴 Biomecánica (con su fecha); pasar el resumen a la VALORACIÓN es una decisión explícita (reevaluación); el SOAP de hoy se alimenta con la importación 📐 (que verifica paciente/fecha). Conserva método + advertencias (cámara 2D, cribado, no validado vs goniómetro físico). Sin cambios de algoritmo.
- **D8 · Comparativas estrictas.** La evolución agrupa por articulación+lado+TIPO (ángulo puntual vs rango) + MÉTODO; nunca mezcla ángulo con rango ni métodos distintos. Una medida sin valor numérico no entra (sin procedencia → sin comparación). El EVA excluye las notas observacionales y marca las antiguas como posible valor por defecto. El panel ya no se llama "verificadas"; aclara el origen de cada medición.
- **D9 · Continuidad y restricciones.** `_soapDatosEpisodio` ya NO cae a los datos del episodio actual cuando se abre un motivo nuevo (vacío + banner "Motivo nuevo") ni cuando no encuentra el snapshot del episodio anterior ("no se guardó el detalle"; no rellena con la lesión equivocada). Las restricciones quedan separadas: seguridad del paciente (vigente, cross-episodio), médica del plan (por episodio) y adicional de la sesión. "Sin restricciones vigentes" avisa si existe una restricción médica activa del plan O de seguridad.
- **D10 · Contrato + persistencia.** Documentado en `docs/soap_cierre_etapa2_contrato.md`. Persistencia verificada en todos los consumidores (ver matriz).

## Validación (réplica aislada)

| Bloque | Resultado |
|---|---|
| D1 fuerza lateralidad | **16/16** |
| D2 fuerza estructurada | **14/14** |
| D3 EVA por capacidad | **13/13** |
| D4 especialidad por episodio | **6/6** |
| D5 extractor dictado (8 casos obligatorios + extras) | **17/17** |
| D6 asistente unificado | **8/8** |
| D7 biomecánica destino | **8/8** |
| D8 comparativas estrictas | **10/10** |
| D9 continuidad/restricciones | **10/10** |
| D10 persistencia en consumidores | **7/7** |
| Regresión Fase C (C8 parte 1 + 2) | **44/44** |
| **Total** | **153 verificaciones · 0 fallos · 0 errores JS** (+ `vm.Script` 9/0 + `node --check` módulo) |

### Casos de dictado obligatorios (todos verdes)
"No se aplicó ultrasonido" (no modalidad/tratamiento) · "Se suspendió onda de choque" (no modalidad) · "En la sesión anterior recibió tecarterapia" (histórico, no hoy) · "Se recomienda iniciar fortalecimiento la próxima sesión" (futuro → indicaciones) · "Fuerza 8/10 de cuádriceps derecho" (0–10, no /5) · "Flexión activa de rodilla derecha 120 grados" (conserva movimiento/lado/tipo) · "No fue posible medir fuerza" (sin valor) · "Paciente no refiere fiebre" (no bandera).

## Cómo probarlo
`SOAP_replica_CierreEtapa2.zip` → abrir `index.html` en el celular (datos ficticios, sin nube). Ver `_LEEME.txt` dentro del zip.

## Límite honesto
La ruta IA real (`generarSoapIA`) y el guardado end-to-end de **migrados** usan red/Firestore reales → se validan en producción. En la réplica se prueba el extractor local, el panel por campo, el guardado (en memoria + round-trip JSON = columna `soap` del Sheet), y todo el resto de punta a punta. Los campos nuevos de la nota sincronizan en **activos** (vía la columna `soap`); en **migrados** quedan locales hasta whitelistear el campo en reglas (decisión de despliegue). **No fusionar ni desplegar hasta visto bueno de Carlos + ChatGPT.**
