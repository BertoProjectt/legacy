#!/bin/bash
# VS Code actual (Electron moderno, minos 12) para macOS 10.15 Catalina con dylibs puente.
# Uso: bash build.sh [vscode-darwin-x64.zip]   -> dist/Visual Studio Code.app
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
ZIP="${1:-$W/dl/vscode.zip}"
if [ ! -f "$ZIP" ]; then mkdir -p dl; curl -fL -o "$ZIP" "https://update.code.visualstudio.com/latest/darwin/stable"; fi
OUT="$W/dist/Visual Studio Code.app"; C="$OUT/Contents"
if [ -z "${COMPAT_ONLY:-}" ]; then
rm -rf build dist; mkdir -p build dist
echo "[1/6] Extrayendo $ZIP"
ditto -x -k "$ZIP" build/
# firma original de Microsoft (Team ID UBF8T346G9) antes de tocar nada
codesign --verify --deep --strict "build/Visual Studio Code.app" || { echo "Firma de Microsoft no válida"; exit 1; }
case "$(codesign -dvv "build/Visual Studio Code.app" 2>&1)" in *TeamIdentifier=UBF8T346G9*) true;; *) false;; esac || { echo "No es de Microsoft"; exit 1; }
mv "build/Visual Studio Code.app" "$OUT"
fi; mkdir -p build
CD="$C/Frameworks/CatalinaCompat"; mkdir -p "$CD"
echo "[2/6] Compilando dylibs puente"
F="-dynamiclib -mmacosx-version-min=10.15 -O2 -Wno-objc-root-class"
cc() { # nombre fuente reexporta... -- extra
  local name=$1 src=$2; shift 2; local re=() ex=()
  while [ $# -gt 0 ]; do case $1 in --) shift; ex=("$@"); break;; *) re+=(-Wl,-reexport_library,"$1"); shift;; esac; done
  local comp=clang; case $src in *.cpp) comp="clang++ -std=c++17";; esac
  $comp $F ${src:+compat/$src} "${re[@]+"${re[@]}"}" "${ex[@]+"${ex[@]}"}" -install_name "@loader_path/$name" -o "$CD/$name"
}
SL=/System/Library/Frameworks
cc libSystemCompat.dylib sys.c /usr/lib/libSystem.B.dylib -- -lbsm
cc libcxxCompat.dylib cxx.cpp /usr/lib/libc++.1.dylib
cc libicuCompat.dylib icu.c /usr/lib/libicucore.A.dylib
cp compat/compat-exec.sh "$CD/compat-exec.sh"; chmod +x "$CD/compat-exec.sh"
cc libIOKitCompat.dylib iokit.c $SL/IOKit.framework/Versions/A/IOKit
cc libCoreGraphicsCompat.dylib cg.c $SL/CoreGraphics.framework/Versions/A/CoreGraphics -- -framework CoreFoundation
cc libCoreVideoCompat.dylib cv.c $SL/CoreVideo.framework/Versions/A/CoreVideo -- -framework CoreFoundation
cc libVideoToolboxCompat.dylib vt.c $SL/VideoToolbox.framework/Versions/A/VideoToolbox -- -framework CoreFoundation
cc libSecurityCompat.dylib sec.c $SL/Security.framework/Versions/A/Security -- -framework CoreFoundation
cc libCoreFoundationCompat.dylib cf.m $SL/CoreFoundation.framework/Versions/A/CoreFoundation -- -framework Foundation
cc libAuthenticationServicesCompat.dylib authsvc.m $SL/AuthenticationServices.framework/Versions/A/AuthenticationServices -- -framework Foundation
cc libGameControllerCompat.dylib gc.m $SL/GameController.framework/Versions/A/GameController -- -framework Foundation
cc libCoreAudioCompat.dylib coreaudio.m $SL/CoreAudio.framework/Versions/A/CoreAudio -- -framework Foundation
cc libMetalCompat.dylib metal.m $SL/Metal.framework/Versions/A/Metal -- -framework Foundation
cc libAppKitCompat.dylib appkit.m $SL/AppKit.framework/Versions/C/AppKit -- -framework Foundation -framework CoreServices
cc libAccessibilityCompat.dylib a11y.m -- -framework Foundation
cc libWebKitCompat.dylib webkit.m $SL/WebKit.framework/Versions/A/WebKit -- -framework Foundation
cc libUniformTypeIdentifiersCompat.dylib uti.m -- -framework Foundation -framework CoreServices
printf '' > build/empty.c
clang $F build/empty.c -Wl,-reexport_library,$SL/Foundation.framework/Versions/C/Foundation -Wl,-reexport_library,/usr/lib/swift/libswiftFoundation.dylib -install_name @loader_path/libFoundationCompat.dylib -o "$CD/libFoundationCompat.dylib"
if [ -z "${COMPAT_ONLY:-}" ]; then
echo "[3/6] Reenlazando binarios y bajando minos a 10.15"
find "$C" -type f \( -perm -u+x -o -name "*.dylib" -o -name "*.node" \) ! -path "$CD/*" | while read -r f; do
  file "$f" | grep -q "Mach-O" || continue
  case "$f" in *win32*) continue;; esac
  python3 tools/setminos.py "$f"
  python3 tools/relink.py "$C" "$CD" "$f"
done
echo "[4/6] Info.plist y product.json (datos aparte, sin autoactualización)"
find "$C" -name Info.plist -maxdepth 6 | while read -r p; do /usr/libexec/PlistBuddy -c "Set :LSMinimumSystemVersion 10.15" "$p" 2>/dev/null || true; done
P="$C/Info.plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier com.microsoft.VSCodeActual" -c "Set :CFBundleDisplayName Visual Studio Code" -c "Set :CFBundleName Code" "$P"
python3 tools/product.py "$C/Resources/app/product.json"
fi
echo "[5/6] Quitando cuarentena"
xattr -cr "$OUT"
echo "[6/6] Firmando"
SIGN_ID=$(security find-identity -p codesigning 2>/dev/null | awk '/"Claude Port Local Signing"/{print $2; exit}')
# --deep no firma los Mach-O de Resources (.node, vsce-sign, rg...): se firman uno a uno
find "$C/Resources" "$CD" -type f | while read -r f; do file "$f" | grep -q Mach-O && codesign --force --sign "${SIGN_ID:--}" "$f" 2>/dev/null; done
codesign --force --deep --sign "${SIGN_ID:--}" "$OUT" 2>&1 | tail -2 || true
codesign --verify --deep --strict "$OUT" && echo "firma OK"
echo "Listo: $OUT"
