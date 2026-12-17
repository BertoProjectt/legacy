#!/bin/bash
# Instala dist/Google Chrome Actual.app en /Applications sin tocar el Google Chrome instalado.
# Perfil: ~/Library/Application Support/ChromeActual. Sin actualizador automático.
set -e
cd "$(dirname "$0")"
APP="dist/Google Chrome Actual.app"
[ -d "$APP" ] || { echo "Primero ejecuta: bash build.sh"; exit 1; }
DEST="/Applications/Google Chrome Actual.app"
if [ -d "$DEST" ]; then
  osascript -e 'tell application "Finder" to delete POSIX file "'"$DEST"'"' >/dev/null 2>&1 || rm -rf "$DEST"
fi
ditto "$APP" "$DEST"
xattr -dr com.apple.quarantine "$DEST" 2>/dev/null || true
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$DEST"
echo "Instalado: $DEST"
echo "Ábrelo desde Aplicaciones. La primera vez macOS puede pedir permiso para guardar «ChrAct Safe Storage» en el llavero."
