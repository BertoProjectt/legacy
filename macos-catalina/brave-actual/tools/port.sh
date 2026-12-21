#!/bin/bash
# Adapta a macOS 10.15 una app Electron/Chromium oficial ya descargada y con la firma comprobada.
# Uso: bash tools/port.sh <App.app original> <App Actual.app destino> <bundle id nuevo> <nombre visible>
# Compila las dylibs puente de compat/, deja solo x86_64, baja minos a 10.15, reenlaza, ajusta Info.plist y firma en local.
set -euo pipefail
K="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$1"; OUT="$2"; BID="$3"; NAME="$4"; C="$OUT/Contents"
rm -rf "$OUT"; mkdir -p "$(dirname "$OUT")"
echo "[port 1/5] Copiando solo la parte Intel"
ditto --arch x86_64 "$SRC" "$OUT"
xattr -cr "$OUT"
# partes opcionales que no se pueden adaptar (PORT_REMOVE="Contents/PlugIns/X.appex:...")
IFS=':' read -r -a RM <<< "${PORT_REMOVE:-}"; for r in "${RM[@]+"${RM[@]}"}"; do [ -n "$r" ] && rm -rf "$OUT/$r" && echo "  quitado: $r"; done
CD="$C/Frameworks/CatalinaCompat"; mkdir -p "$CD"
echo "[port 2/5] Compilando dylibs puente"
B="$(mktemp -d)"; trap 'rm -rf "$B"' EXIT
F="-dynamiclib -mmacosx-version-min=10.15 -O2 -Wno-objc-root-class -w"
cc() { local name=$1 src=$2; shift 2; local re=() ex=()
  while [ $# -gt 0 ]; do case $1 in --) shift; ex=("$@"); break;; *) re+=(-Wl,-reexport_library,"$1"); shift;; esac; done
  local comp=clang; case $src in *.cpp) comp="clang++ -std=c++17";; esac
  $comp $F "$K/compat/$src" "${re[@]+"${re[@]}"}" "${ex[@]+"${ex[@]}"}" -install_name "@loader_path/$name" -o "$CD/$name"; }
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
# en apps de Electron, el puente de AppKit también añade los argumentos de PORT_FLAGS (args.c) sin lanzador
MEXE=$(/usr/libexec/PlistBuddy -c "Print :CFBundleExecutable" "$C/Info.plist")
MAINFN=$(nm -u "$C/MacOS/$MEXE" 2>/dev/null | grep -oE '^_(ElectronMain|ChromeMain)$' | head -1 | tr -d _ || true)
if [ -n "$MAINFN" ]; then
  clang $F "$K/compat/appkit.m" "$K/compat/args.c" -I"$K/compat" -Wl,-reexport_library,$SL/AppKit.framework/Versions/C/AppKit \
    -framework Foundation -framework CoreServices -install_name @loader_path/libAppKitCompat.dylib -o "$CD/libAppKitCompat.dylib"
else cc libAppKitCompat.dylib appkit.m $SL/AppKit.framework/Versions/C/AppKit -- -framework Foundation -framework CoreServices; fi
cc libWebKitCompat.dylib webkit.m $SL/WebKit.framework/Versions/A/WebKit -- -framework Foundation
cc libAccessibilityCompat.dylib a11y.m -- -framework Foundation
cc libLAEmbeddedUICompat.dylib laui.m -- -framework Foundation
cc libServiceManagementCompat.dylib sm.m $SL/ServiceManagement.framework/Versions/A/ServiceManagement -- -framework Foundation
cc libUniformTypeIdentifiersCompat.dylib uti.m -- -framework Foundation -framework CoreServices -framework Intents
printf '' > "$B/empty.c"
clang $F "$B/empty.c" -Wl,-reexport_library,$SL/Foundation.framework/Versions/C/Foundation -Wl,-reexport_library,/usr/lib/swift/libswiftFoundation.dylib -install_name @loader_path/libFoundationCompat.dylib -o "$CD/libFoundationCompat.dylib"
# herramientas dentro de la app, para adaptar módulos que la app descargue después (ver fixdata.sh)
mkdir -p "$CD/tools"; cp "$K/tools/setminos.py" "$K/tools/relink.py" "$K/tools/missing.py" "$CD/tools/"
echo "[port 3/5] Reenlazando binarios y bajando minos a 10.15"
find "$C" -type f \( -perm -u+x -o -name "*.dylib" -o -name "*.node" -o -name "*.so" \) ! -path "$CD/*" | while read -r f; do
  file "$f" | grep -q "Mach-O" || continue
  codesign --remove-signature "$f" 2>/dev/null || python3 "$K/tools/unsign.py" "$f"
  python3 "$K/tools/setminos.py" "$f" >/dev/null
  python3 "$K/tools/relink.py" "$C" "$CD" "$f" | sed 's|.*/Contents/|  |'
done
echo "[port 4/5] Info.plist"
find "$C" -name Info.plist | while read -r p; do /usr/libexec/PlistBuddy -c "Set :LSMinimumSystemVersion 10.15" "$p" 2>/dev/null || true; done
P="$C/Info.plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier $BID" "$P"
/usr/libexec/PlistBuddy -c "Set :CFBundleDisplayName $NAME" "$P" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :CFBundleDisplayName string $NAME" "$P"
/usr/libexec/PlistBuddy -c "Set :CFBundleName $NAME" "$P" 2>/dev/null || true
/usr/libexec/PlistBuddy -c "Delete :SUFeedURL" "$P" 2>/dev/null || true
# sin actualizador de Squirrel: una versión nueva llegaría sin adaptar y la app dejaría de abrir en 10.15
SH="$C/Frameworks/Squirrel.framework/Versions/A/Resources/ShipIt"; [ -e "$SH" ] && rm -f "$SH" && echo "  quitado: ShipIt (actualizador)"
# argumentos fijos (PORT_FLAGS="--disable-features=MacWebContentsOcclusion"). En Electron van en la clave
# CatalinaArgs de Info.plist y los añade el puente; un lanzador haría que macOS no reconociera la app abierta
# (se perderían los enlaces como notion:// y las notificaciones). Si no es Electron, se usa un lanzador.
if [ -n "${PORT_FLAGS:-}" ]; then
  # PORT_LAUNCHER=1 fuerza el lanzador (hace falta si los argumentos usan variables como $HOME)
  if [ -n "$MAINFN" ] && [ -z "${PORT_LAUNCHER:-}" ]; then
    /usr/libexec/PlistBuddy -c "Delete :CatalinaArgs" "$P" 2>/dev/null || true; /usr/libexec/PlistBuddy -c "Add :CatalinaArgs array" "$P"
    i=0; for a in $PORT_FLAGS; do /usr/libexec/PlistBuddy -c "Add :CatalinaArgs:$i string $a" "$P"; i=$((i+1)); done
  else
    EXE=$(/usr/libexec/PlistBuddy -c "Print :CFBundleExecutable" "$P")
    L="$EXE-catalina"
    printf '#!/bin/bash\n# Lanzador de Catalina: abre la app con estos argumentos\nexec "$(dirname "$0")/%s" %s "$@"\n' "$EXE" "$PORT_FLAGS" > "$C/MacOS/$L"
    chmod +x "$C/MacOS/$L"; /usr/libexec/PlistBuddy -c "Set :CFBundleExecutable $L" "$P"
  fi
fi
echo "[port 5/5] Firmando"
ID=$(security find-identity -p codesigning 2>/dev/null | awk '/"Claude Port Local Signing"/{print $2; exit}')
# primero cada Mach-O suelto (también los de Resources, que --deep no firma) y los ejecutables de MacOS
find "$C" -type f | while read -r f; do case "$f" in *.app/Contents/MacOS/*) continue;; esac
  file "$f" | grep -q Mach-O && codesign --force --sign "${ID:--}" "$f" 2>/dev/null || true; done
# el ejecutable real lleva el identificador de la app aunque arranque desde el lanzador: si no, macOS no le deja
# mandar notificaciones («Signed identifier … doesn't match requested identifier»)
find "$C/MacOS" -type f | while read -r f; do file "$f" | grep -q Mach-O && codesign --force --sign "${ID:--}" -i "$BID" "$f" 2>/dev/null || true; done
codesign --force --deep --sign "${ID:--}" "$OUT" 2>&1 | tail -1
# --deep vuelve a firmar el ejecutable real con su nombre de archivo: se le devuelve el identificador de la app
RE=$(/usr/libexec/PlistBuddy -c "Print :CFBundleExecutable" "$P"); RE="${RE%-catalina}"
if [ -f "$C/MacOS/$RE" ] && [ "$RE" != "$(/usr/libexec/PlistBuddy -c "Print :CFBundleExecutable" "$P")" ]; then
  codesign --force --sign "${ID:--}" -i "$BID" "$C/MacOS/$RE" && codesign --force --sign "${ID:--}" "$OUT"; fi
codesign --verify --deep --strict "$OUT" && echo "firma OK"
