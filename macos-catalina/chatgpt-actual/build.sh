#!/bin/bash
# ChatGPT actual (app de escritorio, pide macOS 13) para macOS 10.15 Catalina con dylibs puente.
# Uso: bash build.sh [ChatGPT-darwin-x64.zip]   -> dist/ChatGPT Actual.app
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
ZIP="${1:-}"
if [ -z "$ZIP" ]; then
  mkdir -p dl; ZIP="$W/dl/ChatGPT-x64.zip"
  URL=$(curl -fsS https://formulae.brew.sh/api/cask/chatgpt.json | python3 -c 'import json,sys;print(json.load(sys.stdin)["variations"]["ventura"]["url"])')
  case "$URL" in https://persistent.oaistatic.com/*-x64-*.zip) ;; *) echo "URL inesperada: $URL"; exit 1;; esac
  echo "Descargando $URL"; curl -fL -o "$ZIP" "$URL"
fi
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
ditto -x -k "$ZIP" "$T"
echo "Comprobando la firma de OpenAI (2DC432GLL2)"
codesign --verify --deep --strict "$T/ChatGPT.app" || { echo "Firma no válida"; exit 1; }
case "$(codesign -dvv "$T/ChatGPT.app" 2>&1)" in *TeamIdentifier=2DC432GLL2*) ;; *) echo "No es de OpenAI"; exit 1;; esac
# El sandbox de la GPU usa dos operaciones que el kernel de 10.15 no conoce: se cambian por la de 10.15
FW="$(find "$T/ChatGPT.app/Contents/Frameworks/Codex Framework.framework/Versions" -maxdepth 2 -type f -name "Codex Framework" | head -1)"
python3 tools/patchstr.py "$FW" "raw:iokit-open-service=>iokit-open" "raw:iokit-open-user-client=>iokit-open"
# Hyperdrive, Skydive y Spot (uso del ordenador) piden macOS 26 y SwiftUI: se quitan.
# Lo mismo el uso del ordenador (sky) y tres ayudantes en Swift moderno (Swift 5.5+ no existe en 10.15).
# El icono animado del Dock tampoco carga en 10.15.
PORT_REMOVE="Contents/Resources/Hyperdrive.app:Contents/Resources/Skydive.app:Contents/Resources/Spot.app:Contents/PlugIns/CodexDockTilePlugin.docktileplugin:Contents/Resources/native/sky.node:Contents/Resources/native/launch-services-helper:Contents/Resources/native/bare-modifier-monitor:Contents/Resources/native/system-audio-spectrum:Contents/Resources/cua_node/lib/node_modules/@oai/sky/Codex Computer Use.app" \
PORT_FLAGS="--disable-features=MacWebContentsOcclusion" \
  bash tools/port.sh "$T/ChatGPT.app" "$W/dist/ChatGPT Actual.app" com.openai.codex.actual "ChatGPT Actual"
echo "Listo: $W/dist/ChatGPT Actual.app"
