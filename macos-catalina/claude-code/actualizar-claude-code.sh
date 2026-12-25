#!/bin/bash
# Update Claude Code to the latest native release on macOS 10.15 Catalina (Intel), without upgrading macOS.
# Actualiza Claude Code al último binario nativo en macOS 10.15 Catalina (Intel), sin actualizar el sistema.
#
# What it does / Qué hace:
#   1. Builds three small "bridge" dylibs that re-export the system libc++, libSystem and ICU
#      and add the symbols Catalina lacks (42 as of Claude Code 2.1.337) (sources in ../claude-desktop/compat).
#      libicuCompat also rewrites ICU 67+ number skeletons for Catalina's ICU 64 (numskel.h);
#      without it toLocaleString throws "Failed to initialize NumberFormat".
#   2. Downloads the official native binary from npm (@anthropic-ai/claude-code-darwin-x64, or -arm64 on M1).
#   3. Points the binary at the bridge dylibs (install_name_tool) and signs it ad-hoc.
#   4. Installs it as ~/.local/bin/claude and turns auto-updates off.
#
# Tested on / Probado en: macOS 10.15 (Intel). Untested on Big Sur (Intel and M1): there, all the symbols
# the binary needs are covered by the system plus these dylibs. Monterey does not need this script.
#
# Usage / Uso:   bash actualizar-claude-code.sh [version]      (default: latest)
# Undo / Deshacer: rm -rf ~/.local/share/claude-legacy ~/.local/bin/claude
set -euo pipefail

VERSION="${1:-latest}"
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="$HERE/../claude-desktop/compat"
BASE="$HOME/.local/share/claude-legacy"
LIB="$BASE/lib"
BIN_DIR="$HOME/.local/bin"

say() { printf '\n==> %s\n' "$*"; }

MACOS="$(sw_vers -productVersion)"
case "$(uname -m)" in
  x86_64) ARCH=x64;   MIN=10.15 ;;
  arm64)  ARCH=arm64; MIN=11.0 ;;
  *) echo "Procesador no compatible / unsupported processor"; exit 1 ;;
esac
case "$MACOS" in
  1[2-9].*|[2-9][0-9].*) echo "macOS $MACOS: aquí el Claude Code oficial debería abrir sin este script / the official Claude Code should open here without this script:"
     echo "  npm install -g @anthropic-ai/claude-code" ;;
esac
command -v clang >/dev/null || { echo "Falta clang: xcode-select --install"; exit 1; }
command -v npm >/dev/null || { echo "Falta npm (Node.js >= 18)"; exit 1; }
# Since Big Sur the system dylibs are not on disk: link against the SDK stubs (.tbd) instead
syslib() {
  if [ -e "/usr/lib/$1.dylib" ]; then echo "/usr/lib/$1.dylib"; else echo "$(xcrun --show-sdk-path)/usr/lib/$1.tbd"; fi
}
for f in sys.c icu.c numskel.h cxx.cpp; do [ -f "$SRC/$f" ] || { echo "Falta $SRC/$f (clona el repo entero)"; exit 1; }; done

if [ "$VERSION" = "latest" ]; then VERSION="$(npm view @anthropic-ai/claude-code version)"; fi
DEST="$BASE/$VERSION"
say "Claude Code $VERSION"

say "1/4 Dylibs puente / bridge dylibs → $LIB"
mkdir -p "$LIB"
F="-dynamiclib -mmacosx-version-min=$MIN -O2"
clang   $F "$SRC/sys.c"   -o "$LIB/libSystemCompat.dylib" -install_name "$LIB/libSystemCompat.dylib" -Wl,-reexport_library,"$(syslib libSystem.B)"
clang   $F "$SRC/icu.c"   -o "$LIB/libicuCompat.dylib"    -install_name "$LIB/libicuCompat.dylib"    -Wl,-reexport_library,"$(syslib libicucore.A)"
clang++ $F -std=c++17 "$SRC/cxx.cpp" -o "$LIB/libcxxCompat.dylib" -install_name "$LIB/libcxxCompat.dylib" -Wl,-reexport_library,"$(syslib libc++.1)"

say "2/4 Binario oficial / official binary (npm)"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
PKG="@anthropic-ai/claude-code-darwin-$ARCH@$VERSION"
URL="$(npm view "$PKG" dist.tarball)"
SRI="$(npm view "$PKG" dist.integrity)"            # sha512-<base64>, published by npm
TGZ="${CLAUDE_LEGACY_TGZ:-$TMP/claude.tgz}"        # optional: a tarball you already downloaded
if [ ! -f "$TGZ" ]; then
  echo "$URL"
  curl -fL -C - --retry 20 --retry-delay 5 -o "$TGZ" "$URL"   # resumes on slow connections
fi
GOT="sha512-$(openssl dgst -sha512 -binary "$TGZ" | openssl base64 -A)"
[ "$GOT" = "$SRI" ] || { echo "El hash no coincide con el de npm / checksum mismatch"; exit 1; }
echo "sha512 OK"
tar -xzf "$TGZ" -C "$TMP"
SRC_BIN="$(find "$TMP/package" -type f -name claude -perm -u+x | head -1)"
[ -n "$SRC_BIN" ] || { echo "No se encontró el binario en el paquete"; exit 1; }
# The untouched binary must carry Anthropic's Developer ID signature
SIG="$(codesign -dvv "$SRC_BIN" 2>&1 || true)"
echo "$SIG" | grep -E "^Authority=Developer ID Application|^TeamIdentifier" || true
echo "$SIG" | grep -q "Authority=Developer ID Application: Anthropic" || { echo "Firma inesperada / unexpected signature"; exit 1; }
mkdir -p "$DEST"; cp "$SRC_BIN" "$DEST/claude"; chmod +x "$DEST/claude"

say "3/4 Enlazar a las dylibs puente y firmar / relink and sign"
install_name_tool \
  -change /usr/lib/libc++.1.dylib     "$LIB/libcxxCompat.dylib" \
  -change /usr/lib/libSystem.B.dylib  "$LIB/libSystemCompat.dylib" \
  -change /usr/lib/libicucore.A.dylib "$LIB/libicuCompat.dylib" \
  "$DEST/claude"
codesign --force --sign - "$DEST/claude"
xattr -c "$DEST/claude" 2>/dev/null || true

say "4/4 Instalar / install → $BIN_DIR/claude"
"$DEST/claude" --version
mkdir -p "$BIN_DIR"
ln -sf "$DEST/claude" "$BIN_DIR/claude"

# The user's shell, not the one running this script: zsh (Catalina's default) never reads ~/.profile,
# and bash skips it when ~/.bash_profile or ~/.bash_login exists.
case "${SHELL:-/bin/zsh}" in
  */zsh) PROFILE="${ZDOTDIR:-$HOME}/.zprofile" ;;
  *) PROFILE="$HOME/.profile"
     if [ -f "$HOME/.bash_profile" ]; then PROFILE="$HOME/.bash_profile"
     elif [ -f "$HOME/.bash_login" ]; then PROFILE="$HOME/.bash_login"; fi ;;
esac
grep -q 'claude-legacy' "$PROFILE" 2>/dev/null || cat >> "$PROFILE" <<'EOF'

# claude-legacy: native Claude Code with bridge dylibs (legacy.bertoproject.com)
export PATH="$HOME/.local/bin:$PATH"
export DISABLE_AUTOUPDATER=1
export CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL=1
EOF

cat <<EOF

Listo / Done: $("$DEST/claude" --version)
Abre una terminal nueva y ejecuta:  claude --model opus
Open a new terminal and run:        claude --model opus

No uses 'claude update' ni el instalador oficial: traerían un binario sin enlazar.
Para otra versión, vuelve a ejecutar este script / To update again, re-run this script.
EOF

echo
echo "Guía completa, ayuda si algo falla y avisos si deja de funcionar / Full guide, help and updates:"
echo "  https://legacy.bertoproject.com/macos-catalina/claude-code/?utm_source=script"
echo "¿Te ha servido? Una estrella en GitHub ayuda a que más gente lo encuentre / Did it help? Star it:"
echo "  https://github.com/BertoProjectt/legacy"
