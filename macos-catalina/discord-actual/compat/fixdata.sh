#!/bin/bash
# Adapta a 10.15 los módulos nativos que Discord descarga en su carpeta de datos
# (discord_voice, discord_utils, discord_intents…): los deja solo en x86_64 (cada parte conserva su firma)
# y, solo si les falta alguna función, baja minos, los reenlaza con las dylibs puente y los firma en local. Cada fichero se marca
# con el atributo com.legacy.catalina y no se vuelve a tocar. Lo llama el lanzador en cada arranque.
CD="$(cd "$(dirname "$0")" && pwd)"; C="$(dirname "$(dirname "$CD")")"
DATA="$HOME/Library/Application Support/discord"
[ -d "$DATA" ] || exit 0
command -v install_name_tool >/dev/null 2>&1 || exit 0
ID=$(security find-identity -p codesigning 2>/dev/null | awk '/"Claude Port Local Signing"/{print $2; exit}')
find "$DATA" -type f \( -name "*.node" -o -name "*.dylib" -o -perm -u+x \) ! -name "*.sh" 2>/dev/null | while read -r f; do
  xattr -p com.legacy.catalina "$f" >/dev/null 2>&1 && continue
  file "$f" | grep -q "Mach-O" || continue
  if lipo -info "$f" 2>/dev/null | grep -q "^Architectures in the fat file"; then
    lipo -thin x86_64 "$f" -output "$f.x64" 2>/dev/null && mv "$f.x64" "$f"
  fi
  # si no le falta nada, se deja con la firma de Discord (Krisp comprueba la suya)
  if python3 "$CD/tools/missing.py" "$f" 2>/dev/null | grep -q "^## "; then
    python3 "$CD/tools/setminos.py" "$f" >/dev/null
    python3 "$CD/tools/relink.py" "$C" "$CD" "$f" >/dev/null 2>&1
    codesign --force --sign "${ID:--}" "$f" >/dev/null 2>&1
  fi
  xattr -w com.legacy.catalina 1 "$f"
done
# sin el aviso de «macOS obsoleto»: el módulo central le dice a la web que el sistema es macOS 13
find "$DATA" -name core.asar -path "*discord_desktop_core*" 2>/dev/null | while read -r a; do python3 "$CD/osrelease.py" "$a"; done
exit 0
