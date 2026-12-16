#!/bin/bash
# Crea /Applications/WhatsApp.app para macOS 10.15 Catalina: Electron 32.3.3 oficial
# (el último que arranca en Catalina) + app/main.js, que abre WhatsApp Web.
# Uso: ./build.sh            (construye e instala)
#      ./build.sh --test     (construye, abre en modo prueba y guarda captura en /tmp/wa-test)
set -euo pipefail
cd "$(dirname "$0")"
W="$PWD"; EV=32.3.3
E32="$W/e32/Electron.app"; OUT="$W/dist/WhatsApp.app"

# 1. Electron oficial (GitHub de Electron), comprobado con su SHA-256 publicado
if [ ! -x "$E32/Contents/MacOS/Electron" ]; then
  Z="electron-v$EV-darwin-x64.zip"
  curl -fL -o "$Z" "https://github.com/electron/electron/releases/download/v$EV/$Z"
  curl -fsSL -o SHASUMS256.txt "https://github.com/electron/electron/releases/download/v$EV/SHASUMS256.txt"
  grep " \*$Z\$" SHASUMS256.txt | sed "s/ \*/  /" | shasum -a 256 -c -
  rm -rf e32; mkdir e32; ditto -x -k "$Z" e32; rm -f "$Z" SHASUMS256.txt
  xattr -cr "$E32"
fi

# 2. Copia de Electron con nuestro código y nombre
rm -rf "$OUT"; mkdir -p dist
ditto "$E32" "$OUT"
mv "$OUT/Contents/MacOS/Electron" "$OUT/Contents/MacOS/WhatsApp"
rm -f "$OUT/Contents/Resources/default_app.asar"
mkdir -p "$OUT/Contents/Resources/app"
cp app/main.js app/package.json "$OUT/Contents/Resources/app/"

P="$OUT/Contents/Info.plist"
pb() { /usr/libexec/PlistBuddy -c "$1" "$P" 2>/dev/null || true; }
pb "Set :CFBundleExecutable WhatsApp"
pb "Set :CFBundleName WhatsApp"
pb "Set :CFBundleDisplayName WhatsApp" ; pb "Add :CFBundleDisplayName string WhatsApp"
pb "Set :CFBundleIdentifier com.bertoproject.legacy.whatsapp"
pb "Set :CFBundleShortVersionString 1.0.0"
pb "Set :NSMicrophoneUsageDescription WhatsApp usa el micrófono para las notas de voz y las llamadas."
pb "Set :NSCameraUsageDescription WhatsApp usa la cámara para las videollamadas."
pb "Delete :ElectronAsarIntegrity"

# 3. Icono: el de WhatsApp Web (se descarga al construir; no lo guardamos en el repo)
ICON_PNG="$W/dist/icono.png"
for u in https://static.whatsapp.net/rsrc.php/v4/yz/r/ujTY9i_Jhs1.png https://web.whatsapp.com/img/favicon/1x/favicon.png; do
  if curl -fsL -o "$ICON_PNG" "$u" && sips -g pixelWidth "$ICON_PNG" >/dev/null 2>&1; then break; fi
  rm -f "$ICON_PNG"
done
if [ -f "$ICON_PNG" ]; then
  IS="$W/dist/icono.iconset"; rm -rf "$IS"; mkdir "$IS"
  for s in 16 32 128 256 512; do
    sips -z $s $s "$ICON_PNG" --out "$IS/icon_${s}x${s}.png" >/dev/null
    sips -z $((s*2)) $((s*2)) "$ICON_PNG" --out "$IS/icon_${s}x${s}@2x.png" >/dev/null
  done
  iconutil -c icns "$IS" -o "$OUT/Contents/Resources/electron.icns" && echo "Icono puesto"
  rm -rf "$IS"
fi

# 4. Firma local (la misma identidad que el port de Claude si existe; si no, ad hoc)
SIGN_ID=$(security find-identity -p codesigning 2>/dev/null | awk '/"Claude Port Local Signing"/{print $2; exit}')
codesign --force --deep --sign "${SIGN_ID:--}" "$OUT"
if [ -n "$SIGN_ID" ]; then QUIEN="Claude Port Local Signing"; else QUIEN="ad hoc"; fi
codesign --verify --deep --strict "$OUT" && echo "Firma correcta ($QUIEN)"

if [ "${1:-}" = "--test" ]; then
  rm -rf /tmp/wa-test
  WA_TEST=1 "$OUT/Contents/MacOS/WhatsApp" || true
  cat /tmp/wa-test/info.json 2>/dev/null || cat /tmp/wa-test/error.txt
  exit 0
fi

# 5. Instalar
osascript -e 'quit app "WhatsApp"' 2>/dev/null || true
sleep 1
if [ -d /Applications/WhatsApp.app ]; then
  ID=$(/usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" /Applications/WhatsApp.app/Contents/Info.plist 2>/dev/null || true)
  if [ "$ID" != "com.bertoproject.legacy.whatsapp" ]; then
    echo "Ya hay otra WhatsApp.app ($ID) en Aplicaciones: no la toco. Muévela o bórrala tú y vuelve a ejecutar." >&2; exit 1
  fi
  rm -rf /Applications/WhatsApp.app
fi
ditto "$OUT" /Applications/WhatsApp.app
echo "Instalado en /Applications/WhatsApp.app"
