#!/usr/bin/env bash
# Corre toda la batería de integración contra el Firebase Emulator Suite (localhost, cero nube).
# Prerrequisito: ./setup.sh (una vez). Uso: ./run.sh
set -e
cd "$(dirname "$0")"

echo "== reglas REALES de producción -> emulador (fuente única de verdad) =="
cp ../config/firestore.rules ./firestore.rules
cp ../config/storage.rules   ./storage.rules

echo "== build de pruebas (emulador) =="
TEST_TARGET=emulator python3 -I build_test.py

echo "== guard de aislamiento (0 endpoints de producción) =="
node guard-aislamiento.test.js

echo "== suite de catálogo clínico (cobertura + 45 casos + dist contiene el módulo) =="
node t_catalogo.cjs

echo "== suites de integración bajo el emulador (incluye PDF con el botón real) =="
firebase emulators:exec --project demo-sinergia-test --only firestore,auth,storage \
  "node t_boot.cjs && node t_integ.cjs && node t_integ2.cjs && node t_pdf.cjs && node t_draft.cjs && node t_concurrente.cjs"
