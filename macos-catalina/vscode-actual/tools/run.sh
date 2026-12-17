#!/bin/bash
# Arranca dist/VS Code Actual.app con datos de prueba (carpeta temporal) y muestra el log
set -u
W="$(cd "$(dirname "$0")/.." && pwd)"; S="${TMPDIR:-/tmp}/vscode-actual-test"; mkdir -p "$S"
pkill -9 -f "VS Code Actual.app" 2>/dev/null; sleep 2
CATALINA_COMPAT_LOG=1 "$W/dist/VS Code Actual.app/Contents/MacOS/Code" --user-data-dir "$S/ud" --extensions-dir "$S/ext" --verbose --remote-debugging-port=9333 "$@" > "$S/run.log" 2>&1 &
sleep 30
grep -v "dyld: loaded" "$S/run.log" | head -80
pgrep -lf "VS Code Actual" | cut -c1-150
