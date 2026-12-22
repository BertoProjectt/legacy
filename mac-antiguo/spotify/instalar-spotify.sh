#!/bin/bash
# Instala la última versión de Spotify para tu macOS (de El Capitan a Monterey, Intel):
# el archivo original de Spotify guardado en el Internet Archive, con las actualizaciones bloqueadas.
# Installs the last Spotify for your macOS (El Capitan to Monterey, Intel).
#
# Uso / Usage:  bash instalar-spotify.sh                 descarga e instala / downloads and installs
#               bash instalar-spotify.sh archivo         usa un .tbz o .dmg ya descargado / uses a .tbz or .dmg you already have
#
# Probado en un Mac con Catalina (22-12-2026); en los demás macOS, no: la app anterior se guarda en la Papelera por si acaso.
# Tested on a Mac with Catalina (Dec 22, 2026), not on the other macOS versions: your previous app is kept in the Trash just in case.
set -euo pipefail

TEAM_SPOTIFY="2FNC3A47ZF"
CDN="https://upgrade.scdn.co/upgrade/client/osx-x86_64"
WEB="https://web.archive.org/web"
APP="/Applications/Spotify.app"
TBZ="${1:-}"
SHA=""
VER2=""

SO="$(sw_vers -productVersion)"
if [ "$(uname -m)" != "x86_64" ]; then
  echo "Este script es para Mac con procesador Intel. / This script is for Intel Macs."; exit 1
fi

case "$SO" in
  10.13*|10.14*)  VER="1.2.20.1218"; URL="$WEB/20260131133647id_/$CDN/spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz"
                  VER2="1.2.20.1216" ;;  # la del .dmg oficial / the one in the official .dmg
  10.15*)         VER="1.2.37.701";  URL="$WEB/20260131143352id_/$CDN/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz" ;;
  11|11.*|10.16*) VER="1.2.66.447";  URL="$WEB/20260131145810id_/$CDN/spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz" ;;
  10.11*|10.12*)  VER="1.1.89.862";  URL="$WEB/20230311034558id_/http://download.scdn.co/Spotify-10.11-12.dmg"
                  SHA="31a71c3da86d819955a12903f6404a47448a1ee711e7e42974a67eff6fb6b928" ;;
  12|12.*)        VER="1.2.83.461";  URL="$WEB/20260228112455id_/$CDN/spotify-autoupdate-1.2.83.461.g4d9c3dae-802.tbz"  # la más nueva guardada / newest archived
                  VER2="1.2.98.301"  # la última que admite, si tienes el .tbz / last supported, if you have the .tbz
                  SHA="4ffe1c369769557867432e1a2e8cb0497f7af39396bd7715a642524dd7d4d859" ;;
  *) echo "macOS $SO: la versión actual de spotify.com pide macOS 13 o posterior. / The current version needs macOS 13 or later."; exit 1 ;;
esac
echo "macOS $SO → Spotify $VER"

W="$(mktemp -d)"
trap 'hdiutil detach "$W/dmg" -quiet >/dev/null 2>&1 || true; rm -rf "$W"' EXIT

if [ -z "$TBZ" ]; then
  echo "1/5 Descargando el archivo original… / Downloading the original file…"
  TBZ="$W/sp.${URL##*.}"
  if ! curl -fL --retry 3 -o "$TBZ" "$URL"; then
    echo "La descarga ha fallado. Baja este enlace con Firefox y pásale el archivo al script:"
    echo "Download failed. Get this link with Firefox and pass the file to this script:"
    echo "  $URL"
    exit 1
  fi
else
  echo "1/5 Usando / Using $TBZ"
fi
if [ -n "$SHA" ] && { [ -z "${1:-}" ] || [ "$(basename "$TBZ")" = "$(basename "$URL")" ]; } && [ "$(shasum -a 256 "$TBZ" | cut -d' ' -f1)" != "$SHA" ]; then
  echo "El archivo no es el original (o está a medias). Paro. / Not the original file (or incomplete). Stopping."; exit 1
fi
case "$TBZ" in
  *.dmg)
    # El .dmg oficial trae la app entera, con su firma completa. / The official .dmg has the whole app, fully signed.
    ENTERA=1
    mkdir -p "$W/dmg"
    hdiutil attach "$TBZ" -nobrowse -readonly -quiet -mountpoint "$W/dmg"
    ditto "$W/dmg/Spotify.app" "$W/Spotify.app"
    hdiutil detach "$W/dmg" -quiet ;;
  *)
    ENTERA=0
    mkdir -p "$W/Spotify.app"
    tar -xpf "$TBZ" -C "$W/Spotify.app" ;;
esac

echo "2/5 Comprobando la firma de Spotify y la versión… / Checking Spotify's signature and version…"
PLIST="$W/Spotify.app/Contents/Info.plist"
V="$(/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "$PLIST")"
M="$(/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "$PLIST")"
T="$(codesign -dv "$W/Spotify.app" 2>&1 | sed -n 's/^TeamIdentifier=//p')"
echo "    Spotify $V · macOS mínimo / minimum $M · equipo / team $T"
[ "$T" = "$TEAM_SPOTIFY" ] || { echo "La firma no es de Spotify. Paro. / Not signed by Spotify. Stopping."; exit 1; }
case "$V" in
  "$VER"*) ;;
  "${VER2:-$VER}"*) ;;
  *) echo "Esperaba la $VER y es la $V. Paro. / Expected $VER but got $V. Stopping."; exit 1 ;;
esac
if [ "$ENTERA" = 1 ]; then
  codesign --verify --deep --strict "$W/Spotify.app" || { echo "Firma inválida. Paro. / Invalid signature. Stopping."; exit 1; }
fi
N=0
for h in "$W"/Spotify.app/Contents/Frameworks/*.app; do
  [ -d "$h" ] || continue
  codesign --verify --strict "$h" || { echo "Firma inválida / Invalid signature: $h"; exit 1; }
  N=$((N+1))
done
[ "$ENTERA" = 1 ] || [ "$N" -gt 0 ] || { echo "Faltan componentes de Spotify. Paro. / Spotify components missing. Stopping."; exit 1; }

echo "3/5 Instalando en Aplicaciones… / Installing into Applications…"
if [ -d "$APP" ]; then
  osascript -e 'quit app "Spotify"' >/dev/null 2>&1 || true
  mv "$APP" "$HOME/.Trash/Spotify-anterior-$(date +%s).app"
fi
ditto "$W/Spotify.app" "$APP"

if [ "$ENTERA" = 1 ]; then
  echo "4/5 La firma original está completa: se queda como está. / The original signature is complete: kept as is."
else
  echo "4/5 Firmando en local (el .tbz pierde parte de la firma)… / Signing locally (the .tbz loses part of the signature)…"
  codesign --force --deep --sign - "$APP"
fi
codesign --verify --deep --strict "$APP"

echo "5/5 Bloqueando las actualizaciones… / Blocking updates…"
U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
chflags nouchg "$U" 2>/dev/null || true
mkdir -p "$U"
chflags uchg "$U"

echo
echo "Listo: abre Spotify desde Aplicaciones. / Done: open Spotify from Applications."
echo "Para volver atrás / To undo:  chflags nouchg \"$U\""
echo "¿Ha funcionado en tu macOS? Cuéntanoslo / Did it work on your macOS? Tell us:"
echo "  https://github.com/BertoProjectt/legacy/issues/new?template=pregunta.yml"
