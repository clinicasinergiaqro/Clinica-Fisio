#!/usr/bin/env bash
# Genera un set REPRODUCIBLE de 10 videos ficticios para medir el flujo de
# ejercicios en una app/Storage de PRUEBAS (NO producción, NO PHI: son patrones
# sintéticos de ffmpeg con un contador en pantalla, sin pacientes reales).
#
# Uso:   bash gen.sh [directorio_salida]     (por defecto ./out)
# Requiere: ffmpeg (probado con 6.1).
#
# Deterministas: mismo ffmpeg + mismos parámetros => tamaños ~idénticos.
# El contenido (testsrc2) es fijo, así que el peso de cada clip es reproducible.
# Imitan el rango real de videos de ejercicio del celular (clips de 6–20 s,
# 720p/1080p vertical, ~0.5–3 MB con compresión de servidor; el ORIGINAL de
# celular pesa más —15–30 MB— pero aquí interesa un set estable y liviano).
set -euo pipefail
OUT="${1:-./out}"
mkdir -p "$OUT"

# nombre  duracion(s)  ancho  alto   crf
CLIPS=(
  "ej01_sentadilla          20  1080 1920  26"
  "ej02_zancada             18  1080 1920  26"
  "ej03_puente_gluteo       16  1080 1920  27"
  "ej04_plancha             12   720 1280  27"
  "ej05_abduccion_cadera    12   720 1280  27"
  "ej06_isometrico_cuadri   10   720 1280  28"
  "ej07_movilidad_tobillo    8   720 1280  28"
  "ej08_estiramiento_isq     8   720 1280  28"
  "ej09_propio_monopodal     6   720 1280  28"
  "ej10_marcha_talon         6   720 1280  28"
)

echo "nombre,duracion_s,ancho,alto,crf,bytes" > "$OUT/manifest.csv"
for row in "${CLIPS[@]}"; do
  read -r name dur w h crf <<< "$row"
  f="$OUT/$name.mp4"
  ffmpeg -y -hide_banner -loglevel error \
    -f lavfi -i "testsrc2=size=${w}x${h}:rate=30:duration=${dur}" \
    -f lavfi -i "sine=frequency=440:duration=${dur}" \
    -vf "drawtext=text='%{n}  ${name}':fontcolor=white:fontsize=48:x=40:y=80:box=1:boxcolor=0x113366AA" \
    -c:v libx264 -preset veryfast -crf "${crf}" -pix_fmt yuv420p \
    -c:a aac -b:a 64k -movflags +faststart \
    "$f"
  bytes=$(stat -c %s "$f")
  echo "${name},${dur},${w},${h},${crf},${bytes}" >> "$OUT/manifest.csv"
  printf '  %-26s %5s KB\n' "$name.mp4" "$((bytes/1024))"
done

total=$(awk -F, 'NR>1{s+=$6} END{print s}' "$OUT/manifest.csv")
echo "----"
echo "TOTAL: $((total/1024/1024)) MB  (10 clips)"
echo "manifest: $OUT/manifest.csv"
