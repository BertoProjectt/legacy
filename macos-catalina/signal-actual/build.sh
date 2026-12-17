#!/bin/bash
# Signal Desktop actual (pide macOS 13) para macOS 10.15 Catalina con dylibs puente.
# Uso: bash build.sh   -> dist/Signal Actual.app
# Descarga el zip x64 oficial de updates.signal.org, comprueba su SHA-512 (latest-mac.yml) y la firma
# de Signal Messenger, LLC (U68MSDN6DR), y lo adapta con tools/port.sh.
set -euo pipefail
W="$(cd "$(dirname "$0")" && pwd)"; cd "$W"
Y="$(curl -fsS https://updates.signal.org/desktop/latest-mac.yml)"
V=$(printf '%s\n' "$Y" | awk '/^version:/{print $2; exit}')
F="signal-desktop-mac-x64-$V.zip"
SHA=$(printf '%s\n' "$Y" | awk -v f="$F" '$0 ~ "url: "f {getline; print $2; exit}')
ZIP="$W/dl/$F"; [ -f "$ZIP" ] || { mkdir -p dl; echo "Descargando Signal $V"; curl -fL -o "$ZIP" "https://updates.signal.org/desktop/$F"; }
python3 -c 'import hashlib,base64,sys; h=base64.b64encode(hashlib.sha512(open(sys.argv[1],"rb").read()).digest()).decode(); sys.exit(0 if h==sys.argv[2] else 1)' "$ZIP" "$SHA" || { echo "SHA-512 incorrecto"; exit 1; }
echo "SHA-512 correcto ($V)"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
ditto -x -k "$ZIP" "$T"
codesign --verify --deep --strict "$T/Signal.app" || { echo "Firma no válida"; exit 1; }
case "$(codesign -dvv "$T/Signal.app" 2>&1)" in *TeamIdentifier=U68MSDN6DR*) ;; *) echo "No es de Signal"; exit 1;; esac
bash tools/port.sh "$T/Signal.app" "$W/dist/Signal Actual.app" org.whispersystems.signal-desktop.actual "Signal Actual"
# En Catalina, Electron no emite el evento «show» de la ventana (sale del estado de oclusión), y Signal
# espera ese evento para mostrar la pantalla de vincular. Se envía «activate» también al mostrar la ventana,
# igual que hace Signal en sus pruebas automáticas (mismo tamaño; se actualiza la integridad del asar).
python3 tools/asarpatch.py "$W/dist/Signal Actual.app" bundles/main.js 'Z.info(`showing main window`)' 'x(),Z.info(`showing window`)'
bash tools/sign.sh "$W/dist/Signal Actual.app"
codesign --verify --deep --strict "$W/dist/Signal Actual.app" && echo "firma OK"
echo "Listo: $W/dist/Signal Actual.app"
