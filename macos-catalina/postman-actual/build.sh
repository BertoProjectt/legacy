#!/bin/bash
# Postman actual (pide macOS 12) para macOS 10.15 Catalina con dylibs puente.
# Uso: bash build.sh [Postman-osx64.zip]   -> dist/Postman Actual.app
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
ZIP="${1:-}"
if [ -z "$ZIP" ]; then
  mkdir -p dl; ZIP="$W/dl/Postman-osx64.zip"; echo "Descargando el Postman más reciente (Intel)"
  curl -fL -o "$ZIP" https://dl.pstmn.io/download/latest/osx_64
fi
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
ditto -x -k "$ZIP" "$T"
echo "Comprobando la firma de Postman, Inc. (H7H8Q7M5CK)"
codesign --verify --deep --strict "$T/Postman.app" || { echo "Firma no válida"; exit 1; }
case "$(codesign -dvv "$T/Postman.app" 2>&1)" in *TeamIdentifier=H7H8Q7M5CK*) ;; *) echo "No es de Postman"; exit 1;; esac
# en Catalina la ventana se cree tapada (oclusión) y no se dibuja: se desactiva esa detección
PORT_FLAGS="--disable-features=MacWebContentsOcclusion" bash tools/port.sh "$T/Postman.app" "$W/dist/Postman Actual.app" com.postmanlabs.mac.actual "Postman Actual"
echo "Listo: $W/dist/Postman Actual.app"
