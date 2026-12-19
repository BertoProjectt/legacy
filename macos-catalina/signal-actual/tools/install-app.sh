#!/bin/bash
# Copia dist/<App>.app a /Applications (la anterior, si la hay, va a la Papelera) y la registra.
# Si en Aplicaciones ya hay otra app con ese nombre que no es esta (la oficial, por ejemplo), avisa y no la toca.
# La copia antigua con el nombre «<App> Actual.app» de versiones anteriores de esta guía también va a la Papelera.
# Uso: bash tools/install-app.sh "<App>.app"
set -euo pipefail
W="$(cd "$(dirname "$0")/.." && pwd)"; N="$1"; SRC="$W/dist/$N"; DST="/Applications/$N"
[ -d "$SRC" ] || { echo "Falta $SRC: ejecuta antes build.sh"; exit 1; }
bid() { /usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" "$1/Contents/Info.plist" 2>/dev/null || true; }
ID=$(bid "$SRC")
if [ -d "$DST" ] && [ "$(bid "$DST")" != "$ID" ]; then
  echo "Ya hay otra $N en Aplicaciones ($(bid "$DST")): no la toco. Muévela a la Papelera tú y vuelve a ejecutar." >&2; exit 1
fi
OLD="/Applications/${N%.app} Actual.app"
if [ -d "$OLD" ] && [ "$(bid "$OLD")" = "$ID" ]; then
  pkill -f "$OLD/Contents/" 2>/dev/null || true
  mv "$OLD" "$HOME/.Trash/${N%.app} Actual $(date +%Y%m%d-%H%M%S).app"; echo "La copia con el nombre antiguo va a la Papelera"
fi
pkill -f "$DST/Contents/" 2>/dev/null || true
if [ -d "$DST" ]; then B="$HOME/.Trash/${N%.app} $(date +%Y%m%d-%H%M%S).app"; mv "$DST" "$B"; echo "Versión anterior movida a $B"; fi
ditto "$SRC" "$DST"; touch "$DST"   # que macOS relea el Info.plist (si no, puede buscar el ejecutable viejo)
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$DST"
echo "Instalado: $DST"
