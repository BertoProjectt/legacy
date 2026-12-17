#!/bin/bash
# Arranca dist/Google Chrome Actual.app con un perfil de prueba y llavero simulado, y muestra errores
set -u
W="$(cd "$(dirname "$0")/.." && pwd)"; S="${TMPDIR:-/tmp}/chrome-actual-test"; mkdir -p "$S"
pkill -9 -f "Google Chrome Actual.app" 2>/dev/null; sleep 2
"$W/dist/Google Chrome Actual.app/Contents/MacOS/Google Chrome Actual" --remote-debugging-port=9334 --no-first-run --use-mock-keychain --password-store=basic --enable-logging=stderr --user-data-dir="$S/perfil" "$@" > "$S/run.log" 2>&1 &
sleep 20
grep -E "ERROR|FATAL|unrecognized|dyld|Check failed" "$S/run.log" | head -20
pgrep -lf "Google Chrome Actual" | cut -c1-160
