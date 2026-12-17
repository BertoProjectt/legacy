#!/bin/bash
# Instala la última versión oficial del CLI de GitHub (gh) en macOS 10.15 Catalina.
# Desde la 2.83 gh pide macOS 12+ y falla con:
#   dyld: Symbol not found: _SecTrustCopyCertificateChain
# Este script descarga el binario oficial, comprueba su checksum, compila un puente
# pequeño (ghsec.dylib) que añade esa función usando APIs de 10.15 y reexporta
# Security.framework, reenlaza gh hacia el puente y lo firma ad-hoc.
# Uso: bash instalar-gh.sh            (última versión)
#      GH_VERSION=2.107.0 bash instalar-gh.sh   (versión concreta)
set -euo pipefail

DEST="$HOME/.local/opt/gh"
LINK="$HOME/.local/bin/gh"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

command -v clang >/dev/null || { echo "Falta clang: instala las Command Line Tools (xcode-select --install)"; exit 1; }

if [ -z "${GH_VERSION:-}" ]; then
  GH_VERSION="$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest \
    | python3 -c 'import json,sys;print(json.load(sys.stdin)["tag_name"].lstrip("v"))')"
fi
echo "==> gh $GH_VERSION"

BASE="https://github.com/cli/cli/releases/download/v$GH_VERSION"
ZIP="gh_${GH_VERSION}_macOS_amd64.zip"
cd "$TMP"
curl -fsSLO "$BASE/$ZIP"
curl -fsSLO "$BASE/gh_${GH_VERSION}_checksums.txt"
grep " $ZIP\$" "gh_${GH_VERSION}_checksums.txt" | shasum -a 256 -c -
unzip -q "$ZIP"
BIN="$TMP/gh_${GH_VERSION}_macOS_amd64/bin/gh"

echo "==> Compilando el puente ghsec.dylib"
cat > ghsec.c <<'C'
// SecTrustCopyCertificateChain (macOS 12+) hecho con APIs de macOS 10.15.
#include <Security/Security.h>
#include <CoreFoundation/CoreFoundation.h>
CFArrayRef SecTrustCopyCertificateChain(SecTrustRef trust) {
    if (!trust) return NULL;
    CFIndex n = SecTrustGetCertificateCount(trust);
    CFMutableArrayRef a = CFArrayCreateMutable(kCFAllocatorDefault, n, &kCFTypeArrayCallBacks);
    for (CFIndex i = 0; i < n; i++) {
        SecCertificateRef c = SecTrustGetCertificateAtIndex(trust, i);
        if (c) CFArrayAppendValue(a, c);
    }
    return a;
}
C
clang -dynamiclib -mmacosx-version-min=10.15 -Wno-deprecated-declarations \
  -o ghsec.dylib ghsec.c -framework CoreFoundation \
  -Wl,-reexport_framework,Security -install_name @executable_path/../lib/ghsec.dylib

SEC=/System/Library/Frameworks/Security.framework/Versions/A/Security
if otool -L "$BIN" | grep -q "$SEC" && ! ( "$BIN" --version ) >/dev/null 2>&1; then
  echo "==> Reenlazando gh hacia el puente"
  install_name_tool -change "$SEC" @executable_path/../lib/ghsec.dylib "$BIN" 2>/dev/null
fi

echo "==> Instalando en $DEST"
[ -d "$DEST" ] && mv "$DEST" "$DEST.bak.$(date +%Y%m%d%H%M%S)"
mkdir -p "$DEST/bin" "$DEST/lib" "$(dirname "$LINK")"
cp "$BIN" "$DEST/bin/gh"
cp ghsec.dylib "$DEST/lib/ghsec.dylib"
codesign -f -s - "$DEST/lib/ghsec.dylib" "$DEST/bin/gh"
ln -sf "$DEST/bin/gh" "$LINK"

"$LINK" --version
case ":$PATH:" in *":$HOME/.local/bin:"*) ;; *)
  echo "Aviso: añade ~/.local/bin al PATH (echo 'export PATH=\"\$HOME/.local/bin:\$PATH\"' >> ~/.zshrc)";;
esac
echo "Listo. Ahora: gh auth login --web --git-protocol https --hostname github.com && gh auth setup-git"
