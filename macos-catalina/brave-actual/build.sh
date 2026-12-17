#!/bin/bash
# Brave actual (pide macOS 13) para macOS 10.15 Catalina con dylibs puente (mismo método que Chrome actual).
# Uso: bash build.sh [Brave-Browser-x64.dmg]   -> dist/Brave Actual.app
# Perfil propio (~/Library/Application Support/BraveSoftware/BraveActual) y clave de llavero propia:
# no toca un Brave instalado ni su perfil. Sin BraveUpdater ni Sparkle: no se actualiza solo.
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
DMG="${1:-}"
if [ -z "$DMG" ]; then
  U=$(curl -fsS https://formulae.brew.sh/api/cask/brave-browser.json | python3 -c 'import json,sys;print(json.load(sys.stdin)["variations"]["ventura"]["url"])')
  mkdir -p dl; DMG="$W/dl/$(basename "$U")"; echo "Descargando $U"; curl -fL -o "$DMG" "$U"
fi
OUT="$W/dist/Brave Actual.app"; C="$OUT/Contents"
rm -rf dist; mkdir -p dist
M="$(mktemp -d)"; hdiutil attach -nobrowse -readonly -mountpoint "$M" "$DMG" >/dev/null
trap 'hdiutil detach "$M" >/dev/null 2>&1 || true' EXIT
echo "[1/6] Comprobando la firma de Brave Software (KL8N8XSYF4) y copiando la parte Intel"
codesign --verify "$M/Brave Browser.app" || { echo "Firma no válida"; exit 1; }
case "$(codesign -dvv "$M/Brave Browser.app" 2>&1)" in *TeamIdentifier=KL8N8XSYF4*) ;; *) echo "No es de Brave"; exit 1;; esac
ditto --arch x86_64 "$M/Brave Browser.app" "$OUT"; xattr -cr "$OUT"
FW=$(ls -d "$C/Frameworks/Brave Browser Framework.framework/Versions/"[0-9]*)
echo "[2/6] Quitando el actualizador y separando perfil y llavero"
rm -rf "$FW/Helpers/BraveUpdater.app" "$C/Library/LaunchServices"
python3 tools/patchstr.py "$FW/Brave Browser Framework" "Brave-Browser=>BraveActual" "Brave Safe Storage=>BrAct Safe Storage" \
  "raw:iokit-open-service=>iokit-open" "raw:iokit-open-user-client=>iokit-open"
echo "[3/6] Compilando dylibs puente, reenlazando y bajando minos (tools/port.sh sobre la copia)"
mv "$OUT" "$W/dist/tmp.app"
bash tools/port.sh "$W/dist/tmp.app" "$OUT" com.brave.Browser.actual "Brave Actual"
rm -rf "$W/dist/tmp.app"
echo "[4/6] Info.plist"
P="$C/Info.plist"
for k in KSVersion KSChannelID KSProductID KSUpdateURL SUFeedURL SUPublicEDKey SMPrivilegedExecutables; do /usr/libexec/PlistBuddy -c "Delete :$k" "$P" 2>/dev/null || true; done
echo "[5/6] Lanzador (desactiva MacWebContentsOcclusion, ver compat/launcher.c)"
clang -O2 -mmacosx-version-min=10.15 -arch x86_64 -DREAL='"Brave Browser"' -o "$C/MacOS/Brave Actual" compat/launcher.c
/usr/libexec/PlistBuddy -c "Set :CFBundleExecutable Brave Actual" "$P"
echo "[6/6] Firmando"
bash tools/sign.sh "$OUT"
codesign --verify --deep --strict "$OUT" && echo "firma OK"
echo "Listo: $OUT"
