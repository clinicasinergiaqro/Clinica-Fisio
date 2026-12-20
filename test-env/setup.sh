#!/usr/bin/env bash
# Prepara el entorno de pruebas: firebase-tools 13.x (compatible con Java 11-21) + vendored SDK/PDF.
# Requisitos: node >=18, java >=11 (emuladores), npm con acceso al registry.
set -e
cd "$(dirname "$0")"

echo "== firebase-tools 13.29.1 (igual que el CI del repo; evita el requisito de JDK 25 de v16) =="
npm i -g firebase-tools@13.29.1

echo "== vendored: SDK Firebase compat + jspdf + html2canvas (desde npm, sin CDN) =="
rm -rf .vendor-src && mkdir -p .vendor-src && cd .vendor-src
npm pack firebase@10.12.2 jspdf@2.5.1 html2canvas@1.4.1 >/dev/null 2>&1
for t in *.tgz; do tar -xzf "$t"; done   # firebase deja package/firebase-*-compat.js; jspdf/html2canvas dejan package/dist/*
cd ..
echo "== descargar emuladores (Firestore+Storage) una vez =="
firebase setup:emulators:firestore >/dev/null 2>&1 || true
firebase setup:emulators:storage   >/dev/null 2>&1 || true

# En CI (GitHub Actions) instalar el navegador de Playwright. En el sandbox ya viene preinstalado
# (y el CDN está bloqueado), así que solo en CI.
if [ -n "$CI" ]; then
  echo "== CI: Playwright chromium + poppler/tesseract (verificación visual del PDF) =="
  npm i -g playwright@1.47.2 >/dev/null 2>&1 || npm i -g playwright >/dev/null 2>&1 || true
  npx --yes playwright install --with-deps chromium || true
  sudo apt-get update -q >/dev/null 2>&1 || true
  sudo apt-get install -y -q poppler-utils tesseract-ocr tesseract-ocr-spa >/dev/null 2>&1 || true
fi
echo "OK. Ahora: ./run.sh"
