#!/bin/bash
# Crea /Applications/DeepSeek.app para macOS 10.15 Catalina: Electron 32.3.3 oficial
# (el último que arranca en Catalina) + app/main.js, que abre el chat oficial chat.deepseek.com.
# Uso: ./build.sh            (construye e instala)
#      ./build.sh --test     (construye, abre en modo prueba y guarda captura en /tmp/ds-test)
set -euo pipefail
cd "$(dirname "$0")"
W="$PWD"; EV=32.3.3
E32="$W/e32/Electron.app"; OUT="$W/dist/DeepSeek.app"; BID=com.bertoproject.legacy.deepseek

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
mv "$OUT/Contents/MacOS/Electron" "$OUT/Contents/MacOS/DeepSeek"
rm -f "$OUT/Contents/Resources/default_app.asar"
mkdir -p "$OUT/Contents/Resources/app"
cp app/main.js app/package.json "$OUT/Contents/Resources/app/"

P="$OUT/Contents/Info.plist"
pb() { /usr/libexec/PlistBuddy -c "$1" "$P" 2>/dev/null || true; }
pb "Set :CFBundleExecutable DeepSeek"
pb "Set :CFBundleName DeepSeek"
pb "Set :CFBundleDisplayName DeepSeek" ; pb "Add :CFBundleDisplayName string DeepSeek"
pb "Set :CFBundleIdentifier $BID"
pb "Set :CFBundleShortVersionString 1.0.0"
pb "Set :NSMicrophoneUsageDescription DeepSeek usa el micrófono para dictar mensajes."
pb "Set :NSCameraUsageDescription DeepSeek usa la cámara para hacer fotos que enviar al chat."
pb "Delete :ElectronAsarIntegrity"

# 3. Icono ORIGINAL de DeepSeek: el de su app oficial de iPhone, sacado de la App Store
#    (vendedor Hangzhou DeepSeek Artificial Intelligence Co., Ltd., comprobado). No se guarda en el repo;
#    solo se le da la forma de los iconos de Mac (esquinas redondeadas y margen).
mkdir -p dl
python3 - > dl/icono-url.txt <<'PY'
import json, urllib.request
r = json.load(urllib.request.urlopen('https://itunes.apple.com/lookup?id=6737597349'))['results']
r = [x for x in r if x.get('sellerName', '').startswith('Hangzhou DeepSeek')]
if not r: raise SystemExit('No encuentro la app oficial de DeepSeek en la App Store')
print(r[0]['artworkUrl512'].replace('512x512bb.jpg', '1024x1024bb.png'))
PY
WT="$(mktemp -d)"; curl -fsSL -o "$WT/ios.png" "$(cat dl/icono-url.txt)"
clang -fobjc-arc -framework Cocoa tools/redondea.m -o "$WT/redondea"
"$WT/redondea" "$WT/ios.png" "$WT/icono.png"
IS="$WT/icono.iconset"; mkdir -p "$IS"
for s in 16 32 128 256 512; do
  sips -z $s $s "$WT/icono.png" --out "$IS/icon_${s}x${s}.png" >/dev/null
  sips -z $((s*2)) $((s*2)) "$WT/icono.png" --out "$IS/icon_${s}x${s}@2x.png" >/dev/null
done
iconutil -c icns "$IS" -o "$OUT/Contents/Resources/electron.icns" && echo "Icono original de DeepSeek puesto"
rm -rf "$WT"
touch "$OUT"

# 4. Firma local (la misma identidad que el port de Claude si existe; si no, ad hoc)
SIGN_ID=$(security find-identity -p codesigning 2>/dev/null | awk '/"Claude Port Local Signing"/{print $2; exit}')
codesign --force --deep --sign "${SIGN_ID:--}" "$OUT"
if [ -n "$SIGN_ID" ]; then QUIEN="Claude Port Local Signing"; else QUIEN="ad hoc"; fi
codesign --verify --deep --strict "$OUT" && echo "Firma correcta ($QUIEN)"

if [ "${1:-}" = "--test" ]; then
  rm -rf /tmp/ds-test
  DS_TEST=1 "$OUT/Contents/MacOS/DeepSeek" || true
  cat /tmp/ds-test/info.json 2>/dev/null || cat /tmp/ds-test/error.txt
  exit 0
fi

# 5. Instalar
osascript -e 'quit app "DeepSeek"' 2>/dev/null || true
sleep 1
if [ -d /Applications/DeepSeek.app ]; then
  ID=$(/usr/libexec/PlistBuddy -c "Print :CFBundleIdentifier" /Applications/DeepSeek.app/Contents/Info.plist 2>/dev/null || true)
  if [ "$ID" != "$BID" ]; then
    echo "Ya hay otra DeepSeek.app ($ID) en Aplicaciones: no la toco. Muévela o bórrala tú y vuelve a ejecutar." >&2; exit 1
  fi
  mv /Applications/DeepSeek.app "$HOME/.Trash/DeepSeek $(date +%Y%m%d-%H%M%S).app"
fi
ditto "$OUT" /Applications/DeepSeek.app
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f /Applications/DeepSeek.app
echo "Instalado en /Applications/DeepSeek.app"
