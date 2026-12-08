#!/usr/bin/env bash
# PhoneBox (panel de escritorio en un móvil Android) en macOS 10.15 Catalina.
#
# El agente oficial está compilado con .NET 10 para macOS 12+ y en Catalina muere al arrancar:
#   GC: Failed to initialize GCToOSInterface
# porque el runtime lee el sysctl "kern.memorystatus_level", que Catalina no tiene.
# Este script compila una dylib puente que lo proporciona (memstatus_shim.c), instala el agente
# oficial de la release de GitHub (con su SHA-256 comprobado) y lo arranca con launchd.
#
#   bash instalar-phonebox.sh            # instala o actualiza, activa el Wi-Fi
#   bash instalar-phonebox.sh --no-wifi  # solo por USB
#   bash instalar-phonebox.sh --version 0.10.20
#
# No uses el setup.sh oficial en Catalina: se para con el error de arriba y reescribe el plist de launchd.
set -euo pipefail

repo="ersinkoc/phonebox"
version=""
wifi=1
while [ $# -gt 0 ]; do
  case "$1" in
    --no-wifi) wifi=0 ;;
    --version) version="${2:?--version necesita un valor}"; shift ;;
    *) echo "Opción desconocida: $1" >&2; exit 1 ;;
  esac
  shift
done

here="$(cd "$(dirname "$0")" && pwd)"
base="$HOME/Library/Application Support/PhoneBox"
app="$base/app"
shim_dir="$base/shim"
shim="$shim_dir/libphonebox_memstatus.dylib"
plist="$HOME/Library/LaunchAgents/net.oxog.phonebox.agent.plist"
config="$base/config.json"
adb_dir="$HOME/Library/Android/sdk"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

[ "$(uname -s)" = Darwin ] || { echo "Este script es para macOS." >&2; exit 1; }
[ "$(uname -m)" = x86_64 ] || { echo "Probado solo en Mac Intel (x86_64)." >&2; exit 1; }
command -v cc >/dev/null || { echo "Falta el compilador: xcode-select --install" >&2; exit 1; }

echo "==> Versión"
if [ -z "$version" ]; then
  version="$(curl -fsSLI -o /dev/null -w '%{url_effective}' "https://github.com/$repo/releases/latest" | sed -n 's#.*/tag/v##p')"
fi
printf '%s' "$version" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+$' || { echo "Versión inesperada: '$version'" >&2; exit 1; }
rel="https://github.com/$repo/releases/download/v$version"
zip="PhoneBoxAgent-$version-osx-x64.zip"
echo "    PhoneBox $version"

echo "==> Descargando el agente oficial y comprobando el SHA-256"
curl -fsSL --retry 3 -o "$tmp/SUMS.txt" "$rel/SHA256SUMS-$version.txt"
curl -fsSL --retry 3 -o "$tmp/$zip" "$rel/$zip"
want="$(awk -v n="$zip" '{f=$2; sub(/^\*/,"",f); if (f==n) {print tolower($1); exit}}' "$tmp/SUMS.txt")"
got="$(shasum -a 256 "$tmp/$zip" | cut -d' ' -f1)"
[ -n "$want" ] && [ "$want" = "$got" ] || { echo "El SHA-256 no coincide ($got). No se instala nada." >&2; exit 1; }
echo "    OK $got"
mkdir -p "$tmp/agent" && unzip -q -o "$tmp/$zip" -d "$tmp/agent"
xattr -dr com.apple.quarantine "$tmp/agent" 2>/dev/null || true
chmod +x "$tmp/agent/PhoneBoxAgent"

echo "==> Compilando la dylib puente (kern.memorystatus_level)"
mkdir -p "$shim_dir"
cp "$here/memstatus_shim.c" "$shim_dir/memstatus_shim.c"
cc -dynamiclib -O2 -mmacosx-version-min=10.15 -o "$shim" "$shim_dir/memstatus_shim.c"
DYLD_INSERT_LIBRARIES="$shim" "$tmp/agent/PhoneBoxAgent" --print-install-dir >/dev/null \
  || { echo "El agente no arranca ni con la dylib puente." >&2; exit 1; }
echo "    OK, el runtime de .NET 10 arranca"

echo "==> adb (para conectar el móvil por USB)"
if ! command -v adb >/dev/null && [ ! -x "$adb_dir/platform-tools/adb" ]; then
  curl -fsSL -o "$tmp/pt.zip" https://dl.google.com/android/repository/platform-tools-latest-darwin.zip
  mkdir -p "$adb_dir" && unzip -q -o "$tmp/pt.zip" -d "$adb_dir"
fi
echo "    $(command -v adb || echo "$adb_dir/platform-tools/adb")"

echo "==> Instalando en $app"
if [ -f "$plist" ]; then launchctl unload "$plist" 2>/dev/null || true; fi
pkill -x PhoneBoxAgent 2>/dev/null || true
sleep 1
mkdir -p "$base"
rm -rf "$app.new" && cp -R "$tmp/agent" "$app.new"
if [ -d "$app" ]; then rm -rf "$app.old" && mv "$app" "$app.old"; fi
mv "$app.new" "$app" && rm -rf "$app.old"

echo "==> Arranque al iniciar sesión (launchd)"
mkdir -p "$(dirname "$plist")"
[ -f "$plist" ] && cp "$plist" "$plist.bak"
cat > "$plist" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>net.oxog.phonebox.agent</string>
  <key>ProgramArguments</key><array><string>$app/PhoneBoxAgent</string></array>
  <key>EnvironmentVariables</key><dict>
    <key>PATH</key><string>$adb_dir/platform-tools:/opt/local/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin</string>
    <key>DYLD_INSERT_LIBRARIES</key><string>$shim</string>
    <key>DOTNET_GCConserveMemory</key><string>7</string>
  </dict>
  <key>Nice</key><integer>10</integer>
  <key>LowPriorityIO</key><true/>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><dict><key>SuccessfulExit</key><false/></dict>
</dict></plist>
EOF
plutil -lint "$plist" >/dev/null
launchctl load "$plist"

up() { curl -fsS --max-time 2 http://127.0.0.1:8765/api/info >/dev/null 2>&1; }
wait_up() { local i; for i in $(seq 1 40); do up && return 0; sleep 1; done; return 1; }
wait_up || { echo "El agente no responde. Log: $base/agent.log" >&2; exit 1; }

if [ "$wifi" = 1 ] && [ -f "$config" ]; then
  echo "==> Activando el Wi-Fi (puerto 8766)"
  if ! /usr/bin/python3 -I -c 'import json,sys; sys.exit(0 if json.load(open(sys.argv[1]))["lan"]["enabled"] else 1)' "$config"; then
    launchctl unload "$plist"; sleep 2
    cp "$config" "$config.bak"
    /usr/bin/python3 -I -c 'import json,sys; p=sys.argv[1]; d=json.load(open(p)); d["lan"]["enabled"]=True; json.dump(d,open(p,"w"),indent=2)' "$config"
    launchctl load "$plist"
    wait_up || { echo "El agente no responde tras activar el Wi-Fi." >&2; exit 1; }
  fi
fi

echo
echo "Listo: PhoneBox $version en http://127.0.0.1:8765"
echo "Móvil: Ajustes > Sistema > Wi-Fi & Tailscale > Emparejar teléfono por Wi-Fi, y escanea los dos QR."
echo "Consejo: cierra la página de ajustes cuando acabes; se actualiza en directo y gasta CPU."

echo
echo "Guía completa, ayuda si algo falla y avisos si deja de funcionar / Full guide, help and updates:"
echo "  https://legacy.bertoproject.com/macos-catalina/phonebox/?utm_source=script"
echo "¿Te ha servido? Una estrella en GitHub ayuda a que más gente lo encuentre / Did it help? Star it:"
echo "  https://github.com/BertoProjectt/legacy"
