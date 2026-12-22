#!/bin/bash
# Instala Spotify 1.2.37.701 (la última versión que funciona en macOS 10.15 Catalina)
# con el icono de la versión actual, sin el aviso «Tu sistema operativo está desactualizado»
# y con las actualizaciones automáticas bloqueadas.
#
# Installs Spotify 1.2.37.701 (the last one that runs on macOS 10.15 Catalina) with the current icon,
# without the "Your operating system is out of date" notice and with automatic updates blocked.
#
# Uso / Usage:  bash instalar-spotify-catalina.sh
set -euo pipefail

VER_URL="https://web.archive.org/web/20250207073218id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz"
DMG_ACTUAL="https://download.scdn.co/Spotify.dmg"   # solo para sacar el icono nuevo
TEAM_SPOTIFY="2FNC3A47ZF"

W="$(mktemp -d)"
trap 'hdiutil detach "$W/mnt" >/dev/null 2>&1 || true; rm -rf "$W"' EXIT

echo "1/7 Descargando Spotify 1.2.37.701 (copia archivada del CDN oficial)… / Downloading it (archived copy of the official CDN)…"
curl -fL --retry 3 -o "$W/sp.tbz" "$VER_URL"
mkdir -p "$W/Spotify.app"
tar -xpf "$W/sp.tbz" -C "$W/Spotify.app"

echo "2/7 Comprobando que es el Spotify firmado por Spotify… / Checking it is signed by Spotify…"
V=$(/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "$W/Spotify.app/Contents/Info.plist")
M=$(/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "$W/Spotify.app/Contents/Info.plist")
T=$(codesign -dv "$W/Spotify.app" 2>&1 | sed -n 's/^TeamIdentifier=//p')
echo "    versión $V · macOS mínimo/minimum $M · equipo/team $T"
[ "$T" = "$TEAM_SPOTIFY" ] || { echo "La firma no es de Spotify ($T). Paro. / Not signed by Spotify. Stopping."; exit 1; }
for h in "$W"/Spotify.app/Contents/Frameworks/*.app; do
  codesign --verify --strict "$h" || { echo "Firma inválida / Invalid signature: $h"; exit 1; }
done

echo "3/7 Sacando el icono de la versión actual… / Getting the current icon…"
# El icono es un adorno: si Spotify cambia su instalador o falla la descarga, se instala con el de siempre.
ICONO="$W/Spotify-new.icns"
curl -fL --retry 3 -o "$W/Spotify.dmg" "$DMG_ACTUAL" &&
  hdiutil attach -nobrowse -readonly -mountpoint "$W/mnt" "$W/Spotify.dmg" >/dev/null &&
  iconutil -c iconset "$W/mnt/Spotify.app/Contents/Resources/AppIcon.icns" -o "$W/new.iconset" &&
  { [ -f "$W/new.iconset/icon_256x256.png" ] || sips -z 256 256 "$W/new.iconset/icon_512x512.png" --out "$W/new.iconset/icon_256x256.png" >/dev/null; } &&
  iconutil -c icns "$W/new.iconset" -o "$ICONO" ||
  { rm -f "$ICONO"; echo "    No he podido sacar el icono nuevo; sigo con el de siempre. / Couldn't get the new icon; keeping the original."; }

echo "4/7 Instalando en /Applications… / Installing…"
if [ -d /Applications/Spotify.app ]; then
  osascript -e 'quit app "Spotify"' >/dev/null 2>&1 || true
  mv /Applications/Spotify.app "$HOME/.Trash/Spotify-anterior-$(date +%s).app"
fi
ditto "$W/Spotify.app" /Applications/Spotify.app
if [ -f "$ICONO" ]; then cp "$ICONO" /Applications/Spotify.app/Contents/Resources/Icon.icns; fi

echo "5/7 Quitando el aviso «Tu sistema operativo está desactualizado» (solo ese aviso)… / Removing the out-of-date notice (only that)…"
SPA=/Applications/Spotify.app/Contents/Resources/Apps/xpui.spa
mkdir "$W/xpui" && (cd "$W/xpui" && unzip -q "$SPA")
perl -0pi -e '
  s/o\.session\.productState\?\.\["client-deprecated"\]&&dM\.requestMessage/!1&&dM.requestMessage/g;
  s/(TRIGGER_CLICK_DEPRECATION_MESSAGE:)dM&&/${1}!1&&/g;
  s/i\?\.data\?\.\["client-deprecated"\]&&\(0,ct\.jsx\)\(mv,\{\}\)/!1/g;
' "$W/xpui/xpui.js"
if grep -q '!1&&dM.requestMessage({appUri:"spotify:home",trigger:oM})' "$W/xpui/xpui.js"; then
  (cd "$W/xpui" && zip -qr -X "$W/xpui.spa" .) && cp "$W/xpui.spa" "$SPA"
else
  echo "    No he podido quitar el aviso en esta versión; sigo sin tocarlo. / Couldn't remove the notice in this version; leaving it."
fi

echo "6/7 Re-firmando (el .tbz pierde las firmas en atributos de los *.sig y el icono cambia el sello)… / Signing it locally…"
codesign --force --deep --sign - /Applications/Spotify.app
codesign --verify --deep --strict /Applications/Spotify.app
xattr -dr com.apple.quarantine /Applications/Spotify.app 2>/dev/null || true
touch /Applications/Spotify.app

echo "7/7 Bloqueando las actualizaciones automáticas… / Blocking automatic updates…"
U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
mkdir -p "$U"
chflags uchg "$U"

echo "Listo. Abre Spotify desde Aplicaciones e inicia sesión. / Done: open Spotify from Applications and sign in."

echo
echo "Guía completa, ayuda si algo falla y avisos si deja de funcionar / Full guide, help and updates:"
echo "  https://legacy.bertoproject.com/macos-catalina/spotify/?utm_source=script"
echo "¿Te ha servido? Una estrella en GitHub ayuda a que más gente lo encuentre / Did it help? Star it:"
echo "  https://github.com/BertoProjectt/legacy"
