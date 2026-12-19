#!/bin/bash
# Instala dist/Discord.app en /Applications y desactiva la actualización del host de Discord
# (SKIP_HOST_UPDATE): la versión nueva llegaría sin adaptar y no abriría. Los módulos sí se actualizan:
# el lanzador los adapta en cada arranque.
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; SRC="$W/dist/Discord.app"; DST="/Applications/Discord.app"
[ -d "$SRC" ] || { echo "Falta $SRC: ejecuta antes build.sh"; exit 1; }
pkill -f "$DST/Contents/" 2>/dev/null || true
ID=$(/usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" "$SRC/Contents/Info.plist")
if [ -d "$DST" ] && [ "$(/usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" "$DST/Contents/Info.plist" 2>/dev/null)" != "$ID" ]; then
  echo "Ya hay otro «Discord.app» en Aplicaciones (seguramente el oficial). Muévelo a la Papelera o renómbralo y vuelve a ejecutar install.sh."; exit 1; fi
OLD="/Applications/Discord Actual.app"   # nombre que usaban versiones anteriores de esta guía
if [ -d "$OLD" ]; then mv "$OLD" "$HOME/.Trash/Discord Actual $(date +%Y%m%d-%H%M%S).app"; echo "La copia antigua «Discord Actual» va a la Papelera"; fi
if [ -d "$DST" ]; then B="$HOME/.Trash/Discord $(date +%Y%m%d-%H%M%S).app"; mv "$DST" "$B"; echo "Versión anterior movida a $B"; fi
ditto "$SRC" "$DST"
D="$HOME/Library/Application Support/discord"; mkdir -p "$D"
python3 - "$D/settings.json" <<'PY'
import json, os, sys
p = sys.argv[1]; d = {}
if os.path.exists(p):
    try: d = json.load(open(p))
    except Exception: d = {}
d['SKIP_HOST_UPDATE'] = True
json.dump(d, open(p, 'w'), indent=2)
PY
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$DST"
echo "Instalado: $DST"
