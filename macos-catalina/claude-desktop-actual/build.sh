#!/bin/bash
# Claude Desktop actual (pide macOS 13) para macOS 10.15 Catalina con dylibs puente.
# Queda como «Claude Actual», al lado del Claude de siempre, con su propia carpeta de datos.
# Uso: bash build.sh [Claude.zip]   -> dist/Claude Actual.app
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
ZIP="${1:-}"
if [ -z "$ZIP" ]; then
  mkdir -p dl; ZIP="$W/dl/Claude.zip"
  URL=$(curl -fsS https://formulae.brew.sh/api/cask/claude.json | python3 -c 'import json,sys;print(json.load(sys.stdin)["url"])')
  case "$URL" in https://downloads.claude.ai/releases/darwin/*.zip) ;; *) echo "URL inesperada: $URL"; exit 1;; esac
  echo "Descargando $URL"; curl -fL -o "$ZIP" "$URL"
fi
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
ditto -x -k "$ZIP" "$T"
echo "Comprobando la firma de Anthropic (Q6L2SF6YDW)"
codesign --verify --deep --strict "$T/Claude.app" || { echo "Firma no válida"; exit 1; }
case "$(codesign -dvv "$T/Claude.app" 2>&1)" in *TeamIdentifier=Q6L2SF6YDW*) ;; *) echo "No es de Anthropic"; exit 1;; esac
# claude-swift (uso del ordenador y extras nativos) y el simulador de iOS están hechos en Swift moderno,
# que no existe en 10.15: se quitan. La app ya sabe vivir sin ellos.
# Lanzador: sin detección de oclusión y con carpeta de datos propia, para no tocar la de tu Claude de siempre.
PORT_REMOVE="Contents/Helpers/Claude iOS Sim.app:Contents/Resources/app.asar.unpacked/node_modules/@ant/claude-swift/build/Release" \
PORT_LAUNCHER=1 PORT_FLAGS='--disable-features=MacWebContentsOcclusion "--user-data-dir=$HOME/Library/Application Support/Claude Actual"' \
  bash tools/port.sh "$T/Claude.app" "$W/dist/Claude Actual.app" com.anthropic.claudefordesktop.actual "Claude Actual"
echo "Listo: $W/dist/Claude Actual.app"
