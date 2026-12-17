#!/bin/bash
# Copia dist/<App> Actual.app a /Applications (la anterior, si la hay, va a la Papelera) y la registra.
# Uso: bash tools/install-app.sh "<App> Actual.app"
set -euo pipefail
W="$(cd "$(dirname "$0")/.." && pwd)"; N="$1"; SRC="$W/dist/$N"; DST="/Applications/$N"
[ -d "$SRC" ] || { echo "Falta $SRC: ejecuta antes build.sh"; exit 1; }
pkill -f "$DST/Contents/" 2>/dev/null || true
if [ -d "$DST" ]; then B="$HOME/.Trash/${N%.app} $(date +%Y%m%d-%H%M%S).app"; mv "$DST" "$B"; echo "Versión anterior movida a $B"; fi
ditto "$SRC" "$DST"
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$DST"
echo "Instalado: $DST"
