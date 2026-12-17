#!/bin/bash
# Google Chrome actual (pide macOS 13) para macOS 10.15 Catalina con dylibs puente.
# Uso: bash build.sh [googlechrome.dmg]   -> dist/Google Chrome Actual.app
# Perfil propio (~/Library/Application Support/ChromeActual) y clave de llavero propia:
# no toca el Chrome instalado ni su perfil. Sin GoogleUpdater: no se actualiza solo.
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
DMG="${1:-$W/dl/googlechrome.dmg}"
[ -f "$DMG" ] || { mkdir -p dl; curl -fL -o "$DMG" https://dl.google.com/chrome/mac/universal/stable/GGRO/googlechrome.dmg; }
OUT="$W/dist/Google Chrome Actual.app"; C="$OUT/Contents"
if [ -z "${COMPAT_ONLY:-}" ]; then
  rm -rf build dist; mkdir -p build dist
  echo "[1/7] Extrayendo Google Chrome.app (solo x86_64)"
  hdiutil attach -nobrowse -readonly -mountpoint "$W/build/mnt" "$DMG" >/dev/null
  # firma original de Google (Team ID EQHXZ8M8AV) antes de tocar nada
  codesign --verify "$W/build/mnt/Google Chrome.app" || { hdiutil detach "$W/build/mnt" >/dev/null; echo "Firma de Google no válida"; exit 1; }
  case "$(codesign -dvv "$W/build/mnt/Google Chrome.app" 2>&1)" in *TeamIdentifier=EQHXZ8M8AV*) true;; *) false;; esac || { hdiutil detach "$W/build/mnt" >/dev/null; echo "No es de Google"; exit 1; }
  ditto --arch x86_64 "$W/build/mnt/Google Chrome.app" "$OUT"
  hdiutil detach "$W/build/mnt" >/dev/null
fi
mkdir -p build
FW=$(ls -d "$C/Frameworks/Google Chrome Framework.framework/Versions/"[0-9]*)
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
cc libUniformTypeIdentifiersCompat.dylib uti.m -- -framework Foundation -framework CoreServices
printf '' > build/empty.c
clang $F build/empty.c -Wl,-reexport_library,$SL/Foundation.framework/Versions/C/Foundation -Wl,-reexport_library,/usr/lib/swift/libswiftFoundation.dylib -install_name @loader_path/libFoundationCompat.dylib -o "$CD/libFoundationCompat.dylib"
if [ -z "${COMPAT_ONLY:-}" ]; then
  echo "[3/7] Quitando el actualizador (GoogleUpdater)"
  rm -rf "$FW/Helpers/GoogleUpdater.app" "$C/Library/LaunchServices"
  echo "[4/7] Perfil y clave de llavero propios"
  python3 tools/patchstr.py "$FW/Google Chrome Framework" "Google/Chrome=>ChromeActual" "Chrome Safe Storage=>ChrAct Safe Storage" \
    "raw:iokit-open-service=>iokit-open" "raw:iokit-open-user-client=>iokit-open"
  echo "[5/7] Reenlazando binarios y bajando minos a 10.15"
  find "$C" -type f \( -perm -u+x -o -name "*.dylib" -o -name "*.so" \) ! -path "$CD/*" | while read -r f; do
    file "$f" | grep -q "Mach-O" || continue
    python3 tools/setminos.py "$f" >/dev/null
    python3 tools/relink.py "$C" "$CD" "$f" | sed 's|.*/Contents/|  |'
  done
  echo "[6/7] Info.plist"
  find "$C" -name Info.plist | while read -r p; do /usr/libexec/PlistBuddy -c "Set :LSMinimumSystemVersion 10.15" "$p" 2>/dev/null || true; done
  P="$C/Info.plist"
  for k in KSVersion KSChannelID KSChannelID-full KSUpdateURL KSBrandID KSProductID SMPrivilegedExecutables; do /usr/libexec/PlistBuddy -c "Delete :$k" "$P" 2>/dev/null || true; done
  # lanzador que desactiva MacWebContentsOcclusion (ver compat/launcher.c)
  clang -O2 -mmacosx-version-min=10.15 -arch x86_64 -o "$C/MacOS/Google Chrome Actual" compat/launcher.c
  /usr/libexec/PlistBuddy -c "Set :CFBundleExecutable Google Chrome Actual" "$P"
  /usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier com.google.Chrome.actual" -c "Set :CFBundleDisplayName Google Chrome Actual" "$P" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :CFBundleDisplayName string Google Chrome Actual" "$P"
fi
echo "[7/7] Firmando"
xattr -cr "$OUT"
ID=$(security find-identity -p codesigning 2>/dev/null | awk '/"Claude Port Local Signing"/{print $2; exit}')
# primero los Mach-O sueltos (dylibs, Libraries, ejecutables de Helpers), después los bundles
find "$C" -type f | while read -r f; do case "$f" in *.app/Contents/MacOS/*) continue;; esac
  file "$f" | grep -q Mach-O && codesign --force --sign "${ID:--}" "$f" 2>/dev/null || true; done
codesign --force --sign "${ID:--}" "$C/MacOS/Google Chrome"
codesign --force --deep --sign "${ID:--}" "$OUT" 2>&1 | tail -1
codesign --verify --deep --strict "$OUT" && echo "firma OK"
echo "Listo: $OUT"
