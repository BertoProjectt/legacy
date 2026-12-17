#!/bin/bash
# Arranca dist/Discord Actual.app (con su lanzador) con depuración remota y muestra errores
set -u
W="$(cd "$(dirname "$0")/.." && pwd)"; S="${TMPDIR:-/tmp}/discord-actual-test"; mkdir -p "$S"
pkill -9 -f "Discord Actual.app" 2>/dev/null; sleep 2
"$W/dist/Discord Actual.app/Contents/MacOS/Discord Actual" --remote-debugging-port=9335 --enable-logging=stderr "$@" > "$S/run.log" 2>&1 &
sleep 40
grep -iE "error|dyld|Symbol not found|setup failed|krisp" "$S/run.log" | grep -v "EGL\|GLDisplay\|viz_main" | head -20
pgrep -lf "Discord Actual" | cut -c1-160
