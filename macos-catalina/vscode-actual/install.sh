#!/bin/bash
# Instala dist/Visual Studio Code.app en /Applications y deja sus ajustes (sin autoactualización,
# Claude Code nativo a través de las dylibs puente). Sus datos van aparte ("Code Actual", ~/.vscode-actual).
# Si ya hay otro "Visual Studio Code.app" (el oficial), avisa y no lo toca.
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; SRC="$W/dist/Visual Studio Code.app"; DST="/Applications/Visual Studio Code.app"
[ -d "$SRC" ] || { echo "Falta $SRC: ejecuta antes build.sh"; exit 1; }
if [ -d "$DST" ] && [ "$(/usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" "$DST/Contents/Info.plist" 2>/dev/null)" != "com.microsoft.VSCodeActual" ]; then
  echo "Ya hay otro Visual Studio Code en Aplicaciones (el oficial): no lo toco. Muévelo a la Papelera tú y vuelve a ejecutar." >&2; exit 1
fi
# la versión anterior con el nombre antiguo, si existe
[ -d "/Applications/VS Code Actual.app" ] && mv "/Applications/VS Code Actual.app" "$HOME/.Trash/VS Code Actual $(date +%Y%m%d-%H%M%S).app"
pkill -f "$DST/Contents/MacOS/Code" 2>/dev/null || true
if [ -d "$DST" ]; then B="$HOME/.Trash/Visual Studio Code $(date +%Y%m%d-%H%M%S).app"; mv "$DST" "$B"; echo "Versión anterior movida a $B"; fi
ditto "$SRC" "$DST"
U="$HOME/Library/Application Support/Code Actual/User"; mkdir -p "$U"
python3 - "$U/settings.json" "$DST/Contents/Frameworks/CatalinaCompat/compat-exec.sh" <<'PY'
import json, sys, os, re
p, wrap = sys.argv[1], sys.argv[2]
d = {}
if os.path.exists(p):
    try: d = json.loads(re.sub(r'^\s*//.*$', '', open(p).read(), flags=re.M) or '{}')
    except Exception: print('settings.json con comentarios: no lo toco'); sys.exit(0)
d['update.mode'] = 'none'
d['extensions.autoUpdate'] = d.get('extensions.autoUpdate', True)
d['claudeCode.claudeProcessWrapper'] = wrap
json.dump(d, open(p, 'w'), indent=4)
PY
# CLI opcional: code-actual
mkdir -p "$HOME/.local/bin"; ln -sf "$DST/Contents/Resources/app/bin/code" "$HOME/.local/bin/code-actual"
echo "Instalado: $DST"
