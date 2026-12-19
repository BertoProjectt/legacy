#!/bin/bash
# Lanzador de Discord: adapta los módulos nativos descargados y arranca Discord.
C="$(cd "$(dirname "$0")/.." && pwd)"
"$C/Frameworks/CatalinaCompat/fixdata.sh" >/dev/null 2>&1
exec "$C/MacOS/Discord" "$@"
