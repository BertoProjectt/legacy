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

# 3. Icono ORIGINAL de la última versión de WhatsApp para Mac: se saca del instalador oficial
#    (web.whatsapp.com, firma de WhatsApp Inc. 57T9237FN3 comprobada). El icono no se guarda en el repo.
#    El instalador pesa unos 400 MB; se guarda en dl/ para no volver a bajarlo.
WAURL=$(curl -fsS https://formulae.brew.sh/api/cask/whatsapp.json | python3 -c 'import json,sys;print(json.load(sys.stdin)["url"])')
case "$WAURL" in https://web.whatsapp.com/desktop/mac_native/*) ;; *) echo "URL inesperada: $WAURL"; exit 1;; esac
WAV=$(printf '%s' "$WAURL" | sed -n 's/.*version=\([0-9.]*\).*/\1/p'); mkdir -p dl; WZ="dl/WhatsApp-$WAV.zip"
[ -f "$WZ" ] || { echo "Descargando WhatsApp $WAV oficial (solo para su icono)"; curl -fL -o "$WZ" "$WAURL"; }
WT="$(mktemp -d)"; ditto -x -k "$WZ" "$WT"
codesign --verify --deep --strict "$WT/WhatsApp.app" || { echo "Firma de WhatsApp no válida"; exit 1; }
case "$(codesign -dvv "$WT/WhatsApp.app" 2>&1)" in *TeamIdentifier=57T9237FN3*) ;; *) echo "No es de WhatsApp"; exit 1;; esac
clang -fobjc-arc -framework Cocoa tools/icono.m -o "$WT/icono"
"$WT/icono" "$WT/WhatsApp.app" "$WT/icono.png" 1024
IS="$WT/icono.iconset"; mkdir -p "$IS"
for s in 16 32 128 256 512; do
  sips -z $s $s "$WT/icono.png" --out "$IS/icon_${s}x${s}.png" >/dev/null
  sips -z $((s*2)) $((s*2)) "$WT/icono.png" --out "$IS/icon_${s}x${s}@2x.png" >/dev/null
done
iconutil -c icns "$IS" -o "$OUT/Contents/Resources/electron.icns" && echo "Icono original de WhatsApp $WAV puesto"
rm -rf "$WT"
touch "$OUT"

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
