#!/bin/bash
# Ejecuta un binario nativo para macOS 11+ (p. ej. el claude de la extensión Claude Code)
# con las dylibs puente de VS Code Actual: hace una copia reenlazada en caché y la lanza.
# Uso: compat-exec.sh /ruta/al/binario [args...]   (sirve como "claudeCode.claudeProcessWrapper")
set -e
BIN="$1"; shift
CD="$(cd "$(dirname "$0")" && pwd)"
KEY=$(stat -f '%i-%m-%z' "$BIN")
OUT="$HOME/Library/Caches/VSCodeActual-compat/$KEY/$(basename "$BIN")"
if [ ! -x "$OUT" ]; then
  mkdir -p "$(dirname "$OUT")"; cp "$BIN" "$OUT.tmp"
  install_name_tool \
    -change /usr/lib/libc++.1.dylib "$CD/libcxxCompat.dylib" \
    -change /usr/lib/libSystem.B.dylib "$CD/libSystemCompat.dylib" \
    -change /usr/lib/libicucore.A.dylib "$CD/libicuCompat.dylib" "$OUT.tmp" 2>/dev/null
  codesign --force --sign - "$OUT.tmp" 2>/dev/null
  mv "$OUT.tmp" "$OUT"
fi
exec "$OUT" "$@"
