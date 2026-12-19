#!/bin/bash
# Notion actual (pide macOS 13) para macOS 10.15 Catalina con dylibs puente.
# Uso: bash build.sh [Notion.dmg]   -> dist/Notion.app
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
DMG="${1:-}"
if [ -z "$DMG" ]; then
  mkdir -p dl; DMG="$W/dl/Notion.dmg"
  echo "Descargando el Notion más reciente"
  curl -fL -o "$DMG" "https://www.notion.so/desktop/mac-universal/download"
fi
M="$(mktemp -d)"; hdiutil attach -nobrowse -readonly -mountpoint "$M" "$DMG" >/dev/null
trap 'hdiutil detach "$M" >/dev/null 2>&1 || true' EXIT
echo "Comprobando la firma de Notion Labs (LBQJ96FQ8D)"
codesign --verify --deep --strict "$M/Notion.app" || { echo "Firma no válida"; exit 1; }
case "$(codesign -dvv "$M/Notion.app" 2>&1)" in *TeamIdentifier=LBQJ96FQ8D*) ;; *) echo "No es de Notion"; exit 1;; esac
# en Catalina la ventana se cree tapada (oclusión) y la página no se dibuja: se desactiva esa detección.
# El puente añade el argumento desde dentro (sin lanzador), así el enlace notion:// de vuelta del navegador
# al iniciar sesión llega a la app abierta.
PORT_FLAGS="--disable-features=MacWebContentsOcclusion" bash tools/port.sh "$M/Notion.app" "$W/dist/Notion.app" notion.id.actual "Notion"
echo "Listo: $W/dist/Notion.app"
