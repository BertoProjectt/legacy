#!/bin/bash
# Quita el aviso «Tu sistema operativo está desactualizado» de Spotify
# (versiones antiguas, p. ej. 1.2.37.701 en macOS Catalina).
# Solo desactiva ese aviso. No toca anuncios, Premium ni nada más.
#
# Uso:  bash quitar-aviso-sistema-spotify.sh
set -euo pipefail

APP="${1:-/Applications/Spotify.app}"
SPA="$APP/Contents/Resources/Apps/xpui.spa"
[ -f "$SPA" ] || { echo "No encuentro $SPA. ¿Está Spotify en Aplicaciones?"; exit 1; }

W="$(mktemp -d)"; trap 'rm -rf "$W"' EXIT

echo "1/4 Cerrando Spotify…"
osascript -e 'quit app "Spotify"' >/dev/null 2>&1 || true
sleep 2

echo "2/4 Copia de seguridad (xpui.spa.bak) la primera vez…"
[ -f "$SPA.bak" ] || cp "$SPA" "$SPA.bak"

echo "3/4 Desactivando el aviso…"
mkdir "$W/x" && (cd "$W/x" && unzip -q "$SPA")
JS="$W/x/xpui.js"
# a) Al abrir la app, Spotify pide al servidor el mensaje "app:deprecation:start"
#    si la cuenta marca el cliente como "client-deprecated": se anula esa petición.
# b) El mismo mensaje al pulsar ciertos botones (TRIGGER_CLICK_DEPRECATION_MESSAGE).
# c) La entrada de "versión desactualizada" del menú de la cuenta.
perl -0pi -e '
  s/o\.session\.productState\?\.\["client-deprecated"\]&&dM\.requestMessage/!1&&dM.requestMessage/g;
  s/(TRIGGER_CLICK_DEPRECATION_MESSAGE:)dM&&/${1}!1&&/g;
  s/i\?\.data\?\.\["client-deprecated"\]&&\(0,ct\.jsx\)\(mv,\{\}\)/!1/g;
' "$JS"
if grep -q 'client-deprecated"\]&&dM\|TRIGGER_CLICK_DEPRECATION_MESSAGE:dM&&' "$JS"; then
  echo "No he podido parchear esta versión de Spotify. No he cambiado nada."; exit 1
fi
if ! grep -q '!1&&dM.requestMessage({appUri:"spotify:home",trigger:oM})' "$JS"; then
  echo "Esta versión de Spotify es distinta y no sé parchearla. No he cambiado nada."; exit 1
fi
(cd "$W/x" && rm -f "$W/new.spa" && zip -qr -X "$W/new.spa" .)
cp "$W/new.spa" "$SPA"

echo "4/4 Volviendo a firmar Spotify…"
codesign --force --deep --sign - "$APP" 2>/dev/null
codesign --verify --deep --strict "$APP"
echo "Listo. Abre Spotify: el aviso de sistema desactualizado ya no saldrá."
echo "Para deshacerlo: cp \"$SPA.bak\" \"$SPA\" && codesign --force --deep --sign - \"$APP\""
