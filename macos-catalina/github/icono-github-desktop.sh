#!/bin/bash
# Pone el icono actual de GitHub Desktop (el de la versión 4.x) a la 3.4.16 instalada en Catalina.
# Descarga solo el .icns oficial del repositorio de GitHub Desktop, guarda una copia del icono
# anterior, lo cambia dentro de la app y la vuelve a firmar ad-hoc (el icono cambia el sello).
# Deshacer: cp ~/GitHubDesktop-electron.icns.bak "/Applications/GitHub Desktop.app/Contents/Resources/electron.icns" y firmar de nuevo.
set -euo pipefail
APP="/Applications/GitHub Desktop.app"
[ -d "$APP" ] || { echo "No encuentro $APP"; exit 1; }
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
curl -fsSL -o "$TMP/new.icns" https://raw.githubusercontent.com/desktop/desktop/release-4.0.0/app/static/logos/prod/icon-logo-legacy.icns
file "$TMP/new.icns" | grep -q 'Mac OS X icon'
osascript -e 'tell application "GitHub Desktop" to quit' 2>/dev/null || true
sleep 2
BAK="$HOME/GitHubDesktop-electron.icns.bak"
[ -f "$BAK" ] || cp "$APP/Contents/Resources/electron.icns" "$BAK"
cp "$TMP/new.icns" "$APP/Contents/Resources/electron.icns"
codesign -f -s - --deep "$APP"
codesign --verify --deep --strict "$APP" && echo "firma ad-hoc OK"
touch "$APP"; killall Dock
echo "Listo: abre GitHub Desktop."
