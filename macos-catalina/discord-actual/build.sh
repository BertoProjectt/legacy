#!/bin/bash
# Discord actual (host 0.0.421, Electron 44, pide macOS 13) para macOS 10.15 Catalina con dylibs puente.
# Uso: bash build.sh [Discord.zip]   -> dist/Discord Actual.app
# Descarga el paquete completo oficial (el mismo que usa el actualizador de Discord), comprueba la firma
# de Discord, Inc. (53Q6R32WPB) y lo adapta. install.sh desactiva la actualización del host (SKIP_HOST_UPDATE).
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
ZIP="${1:-}"
if [ -z "$ZIP" ]; then
  URL=$(curl -fsS "https://discord.com/api/updates/stable?platform=osx&version=0.0.1" | python3 -c 'import json,sys;print(json.load(sys.stdin)["url"])')
  ZIP="$W/dl/$(basename "$(dirname "$URL")")-Discord.zip"
  [ -f "$ZIP" ] || { mkdir -p dl; echo "Descargando $URL"; curl -fL -o "$ZIP" "$URL"; }
fi
OUT="$W/dist/Discord Actual.app"; C="$OUT/Contents"
if [ -z "${COMPAT_ONLY:-}" ]; then
  rm -rf build dist; mkdir -p build dist
  echo "[1/7] Extrayendo y comprobando la firma de Discord"
  ditto -x -k "$ZIP" build/
  codesign --verify --deep --strict build/Discord.app || { echo "Firma de Discord no válida"; exit 1; }
  case "$(codesign -dvv build/Discord.app 2>&1)" in *TeamIdentifier=53Q6R32WPB*) ;; *) echo "No es de Discord, Inc."; exit 1;; esac
  ditto --arch x86_64 build/Discord.app "$OUT"
fi
mkdir -p build
CD="$C/Frameworks/CatalinaCompat"; mkdir -p "$CD"
echo "[2/7] Compilando dylibs puente"
F="-dynamiclib -mmacosx-version-min=10.15 -O2 -Wno-objc-root-class -w"
cc() { local name=$1 src=$2; shift 2; local re=() ex=()
  while [ $# -gt 0 ]; do case $1 in --) shift; ex=("$@"); break;; *) re+=(-Wl,-reexport_library,"$1"); shift;; esac; done
  local comp=clang; case $src in *.cpp) comp="clang++ -std=c++17";; esac
  $comp $F compat/$src "${re[@]+"${re[@]}"}" "${ex[@]+"${ex[@]}"}" -install_name "@loader_path/$name" -o "$CD/$name"; }
SL=/System/Library/Frameworks
cc libSystemCompat.dylib sys.c /usr/lib/libSystem.B.dylib -- -lbsm
cc libcxxCompat.dylib cxx.cpp /usr/lib/libc++.1.dylib
cc libIOKitCompat.dylib iokit.c $SL/IOKit.framework/Versions/A/IOKit
cc libCoreGraphicsCompat.dylib cg.c $SL/CoreGraphics.framework/Versions/A/CoreGraphics -- -framework CoreFoundation
cc libCoreVideoCompat.dylib cv.c $SL/CoreVideo.framework/Versions/A/CoreVideo -- -framework CoreFoundation
cc libVideoToolboxCompat.dylib vt.c $SL/VideoToolbox.framework/Versions/A/VideoToolbox -- -framework CoreFoundation
cc libSecurityCompat.dylib sec.c $SL/Security.framework/Versions/A/Security -- -framework CoreFoundation
cc libCoreFoundationCompat.dylib cf.m $SL/CoreFoundation.framework/Versions/A/CoreFoundation -- -framework Foundation
cc libCoreTextCompat.dylib ct.c $SL/CoreText.framework/Versions/A/CoreText -- -framework CoreFoundation
cc libCoreMIDICompat.dylib midi.c $SL/CoreMIDI.framework/Versions/A/CoreMIDI
cc libAuthenticationServicesCompat.dylib authsvc.m $SL/AuthenticationServices.framework/Versions/A/AuthenticationServices -- -framework Foundation
cc libGameControllerCompat.dylib gc.m $SL/GameController.framework/Versions/A/GameController -- -framework Foundation
cc libCoreAudioCompat.dylib coreaudio.m $SL/CoreAudio.framework/Versions/A/CoreAudio -- -framework Foundation
cc libMetalCompat.dylib metal.m $SL/Metal.framework/Versions/A/Metal -- -framework Foundation
cc libAppKitCompat.dylib appkit.m $SL/AppKit.framework/Versions/C/AppKit -- -framework Foundation -framework CoreServices
cc libWebKitCompat.dylib webkit.m $SL/WebKit.framework/Versions/A/WebKit -- -framework Foundation
cc libAccessibilityCompat.dylib a11y.m -- -framework Foundation
cc libLAEmbeddedUICompat.dylib laui.m -- -framework Foundation
cc libServiceManagementCompat.dylib sm.m $SL/ServiceManagement.framework/Versions/A/ServiceManagement -- -framework Foundation
cc libUniformTypeIdentifiersCompat.dylib uti.m -- -framework Foundation -framework CoreServices -framework Intents
# fixdata.sh y sus herramientas, para los módulos que Discord descarga después
mkdir -p "$CD/tools"; cp tools/setminos.py tools/relink.py tools/missing.py "$CD/tools/"
cp compat/fixdata.sh compat/osrelease.py "$CD/"; chmod +x "$CD/fixdata.sh"
printf '' > build/empty.c
clang $F build/empty.c -Wl,-reexport_library,$SL/Foundation.framework/Versions/C/Foundation -Wl,-reexport_library,/usr/lib/swift/libswiftFoundation.dylib -install_name @loader_path/libFoundationCompat.dylib -o "$CD/libFoundationCompat.dylib"
if [ -z "${COMPAT_ONLY:-}" ]; then
  echo "[3/7] Quitando la cuarentena del zip"; xattr -cr "$OUT"
  echo "[4/7] Reenlazando binarios y bajando minos a 10.15"
  find "$C" -type f \( -perm -u+x -o -name "*.dylib" -o -name "*.node" -o -name "*.so" \) ! -path "$CD/*" | while read -r f; do
    file "$f" | grep -q "Mach-O" || continue
    python3 tools/setminos.py "$f" >/dev/null
    python3 tools/relink.py "$C" "$CD" "$f" | sed 's|.*/Contents/|  |'
  done
  echo "[5/7] Info.plist"
  find "$C" -name Info.plist | while read -r p; do /usr/libexec/PlistBuddy -c "Set :LSMinimumSystemVersion 10.15" "$p" 2>/dev/null || true; done
  P="$C/Info.plist"
  /usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier com.hnc.Discord.actual" "$P"
  /usr/libexec/PlistBuddy -c "Set :CFBundleDisplayName Discord Actual" "$P" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :CFBundleDisplayName string Discord Actual" "$P"
  /usr/libexec/PlistBuddy -c "Delete :SUFeedURL" "$P" 2>/dev/null || true
  # lanzador (compat/launcher.sh): adapta los módulos descargados en cada arranque
  cp compat/launcher.sh "$C/MacOS/Discord Actual"; chmod +x "$C/MacOS/Discord Actual"
  /usr/libexec/PlistBuddy -c "Set :CFBundleExecutable Discord Actual" "$P"
fi
echo "[6/7] Quitando cuarentena"
xattr -cr "$OUT"
echo "[7/7] Firmando"
ID=$(security find-identity -p codesigning 2>/dev/null | awk '/"Claude Port Local Signing"/{print $2; exit}')
find "$C" -type f | while read -r f; do case "$f" in *.app/Contents/MacOS/*) continue;; esac
  file "$f" | grep -q Mach-O && codesign --force --sign "${ID:--}" "$f" 2>/dev/null || true; done
codesign --force --sign "${ID:--}" "$C/MacOS/Discord"
codesign --force --deep --sign "${ID:--}" "$OUT" 2>&1 | tail -1
codesign --verify --deep --strict "$OUT" && echo "firma OK"
echo "Listo: $OUT"
