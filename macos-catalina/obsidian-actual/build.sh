#!/bin/bash
# Obsidian actual (pide macOS 12) para macOS 10.15 Catalina con dylibs puente.
# Uso: bash build.sh [Obsidian.dmg]   -> dist/Obsidian Actual.app
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
DMG="${1:-}"
if [ -z "$DMG" ]; then
  URL=$(curl -fsS https://api.github.com/repos/obsidianmd/obsidian-releases/releases/latest | python3 -c 'import json,sys;d=json.load(sys.stdin);print([a["browser_download_url"] for a in d["assets"] if a["name"].endswith(".dmg")][0])')
  DMG="$W/dl/$(basename "$URL")"; [ -f "$DMG" ] || { mkdir -p dl; echo "Descargando $URL"; curl -fL -o "$DMG" "$URL"; }
fi
M="$(mktemp -d)"; hdiutil attach -nobrowse -readonly -mountpoint "$M" "$DMG" >/dev/null
trap 'hdiutil detach "$M" >/dev/null 2>&1 || true' EXIT
echo "Comprobando la firma de Dynalist Inc. (Obsidian, 6JSW4SJWN9)"
codesign --verify "$M/Obsidian.app" || { echo "Firma no válida"; exit 1; }
case "$(codesign -dvv "$M/Obsidian.app" 2>&1)" in *TeamIdentifier=6JSW4SJWN9*) ;; *) echo "No es de Obsidian"; exit 1;; esac
# la vista previa de QuickLook (Swift, libswiftos de macOS 11) no es imprescindible
PORT_REMOVE="Contents/PlugIns/ObsidianQuickLook.appex" bash tools/port.sh "$M/Obsidian.app" "$W/dist/Obsidian Actual.app" md.obsidian.actual "Obsidian Actual"
echo "Listo: $W/dist/Obsidian Actual.app"
