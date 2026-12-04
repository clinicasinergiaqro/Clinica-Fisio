# Captura rápida por región — Valoración del alta (PROTOTIPO)

Prototipo interactivo para **revisar la lógica común** antes de integrarla al alta nueva.
NO es la app; `demos/**` está ignorado por Firebase Hosting (no se sirve a producción).

Abrir: `demos/valoracion-chips/chips_valoracion.html` (toca los chips; cambia la zona arriba).

## Lógica (6 ajustes pedidos por Carlos, 2026-12-04)
1. **Palpación ≠ dolor referido.** El "me duele aquí" va al Motivo de consulta. Aquí: sitio/estructura o músculo + lado + hallazgo (+ intensidad y "reproduce su dolor habitual").
2. **"Edema y otros signos"** (guarda en `valoracion.inflamacion`). Describe signo + región + lado; elegir una zona NO es diagnóstico. No autogenera "Moderada en supraespinoso con edema".
3. **Hallazgo muscular explícito.** Tocar el músculo lo selecciona; luego se elige Dolor / Aumento de tensión / Banda tensa / Espasmo / Otro. Nunca escribe "Contractura" solo.
4. **Resultado de prueba explícito.** Positivo / Negativo / No concluyente / No realizada + lado + respuesta observada. Colores neutros, sin ciclo automático.
5. **Ausencia y pendiente.** Cada apartado empieza en **Pendiente** (nada preseleccionado): Evaluado sin hallazgos / Con hallazgos / No evaluado (+ motivo).
6. **Edición manual conservada.** Los chips agregan sin borrar; el texto queda editable; cambiar de región conserva lo anterior; hay "Otro" y "+ Agregar hallazgo".

## Pendiente (después de cerrar la lógica)
- Catálogo por región: sólo HOMBRO revisado por Carlos. Faltan las otras 7 (provisionales aquí).
- Integrar al alta real (`index.html`, sección 📊 Valoración inicial) conservando Marcha/ROM/Fuerza(0–10)/Flexibilidad y `valoracion.{inflamacion,palpacion,pruebasEspeciales}` → cero backend.
