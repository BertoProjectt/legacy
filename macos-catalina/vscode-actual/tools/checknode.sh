#!/bin/bash
# Revisa minos y símbolos que faltan de los .node de una app
cd "$1"
find . -name "*.node" ! -name "*win32*" | while read -r f; do
  file "$f" | grep -q Mach-O || continue
  m=$(otool -l "$f" | awk '/minos/{print $2}')
  echo "$f minos=$m"
  python3 "$(dirname "$0")/missing.py" "$f" | grep -v =====
done
