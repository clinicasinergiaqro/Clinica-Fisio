# REV04_04 — Piloto FUNCIONAL NAVEGABLE (iPhone/iPad)

**Artifact PRIVADO (datos ficticios, nada se sube):**
## https://claude.ai/artifact/8mMa843GqojhoiCvYbjQ7k

Es el `index.html` REAL del candidato (REV04) con stub de Firebase (Storage/Auth/Firestore), `saveDB` en
memoria y un **MP4 real (data:) que se reproduce**. No es captura estática: se navega de verdad.

## Cómo usarlo (banner inferior «🧪 PILOTO REV04»)
1. **▶️ Iniciar** — abre Ejercicios de un paciente de prueba.
2. **🎥 Grabar (MP4 real)** — alimenta un video real; el dosificador abre al instante.
3. Dosificar mientras "sube" (atajos series/frecuencia, 🏠 casa / 🏥 hoy, copia ⇄).
4. **💾 «Guardar y grabar siguiente»** (botón del dosificador) — guarda la intención y abre otra captura
   SIN esperar a Storage (R04-02).
5. Repetir 2–4.
6. **✅ «Finalizar y enviar»** — materializa lo subido.
7. **👀 Ver rutina** — lista del paciente (solo lo de casa con dosis).
8. **▶️** en una tarjeta → el VIDEO REAL se reproduce.
9. Lo marcado "Solo clínica" o la dosis "hoy" NO salen al paciente.

## Límites honestos
- La subida es SIMULADA (stub) y `saveDB` es en memoria → sirve para ver el FLUJO y la UX, NO para medir
  velocidad real ni persistencia en la nube (eso es el entorno de pruebas + dispositivo físico).
- Regenerable: `demos/flujo-ejercicios` → scratchpad `piloto/build_piloto.py` (toma el index.html real,
  quita gstatic/reskin/CDN, inyecta stub + MP4 real + lanzador). OJO: `currentPatient` es binding LÉXICO
  → el lanzador lo setea con asignación PELADA (sin `window.`).
