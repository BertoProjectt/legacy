#!/bin/bash
# Instala claude-tapa: el Mac no se duerme al cerrar la tapa mientras Claude Code trabaja.
# Uso (desde esta carpeta):  bash instalar.sh
# Pide tu contraseña una vez (sudo) para dejar que pmset se use sin contraseña SOLO
# para "disablesleep 0" y "disablesleep 1".
set -euo pipefail

AQUI="$(cd "$(dirname "$0")" && pwd)"
YO="$(id -un)"
AJUSTES="$HOME/.claude/settings.json"
PLIST="$HOME/Library/LaunchAgents/com.usuario.claude-tapa.plist"

echo "1/4 Copiando el script a ~/bin"
mkdir -p "$HOME/bin"
install -m 755 "$AQUI/claude-tapa.sh" "$HOME/bin/claude-tapa.sh"

echo "2/4 Añadiendo los hooks a $AJUSTES (copia de seguridad en .bak)"
mkdir -p "$HOME/.claude"
[ -f "$AJUSTES" ] || echo '{}' > "$AJUSTES"
cp "$AJUSTES" "$AJUSTES.bak"
python3 - "$AJUSTES" "$HOME/bin/claude-tapa.sh" <<'EOF'
import json, sys
ruta, script = sys.argv[1], sys.argv[2]
d = json.load(open(ruta))
hooks = d.setdefault("hooks", {})
def poner(evento, arg, extra=None):
    cmd = f"{script} {arg}"
    lista = hooks.setdefault(evento, [])
    if any(h.get("command") == cmd for g in lista for h in g.get("hooks", [])):
        return
    h = {"type": "command", "command": cmd, "timeout": 10}
    h.update(extra or {})
    lista.append({"hooks": [h]})
poner("UserPromptSubmit", "on")
poner("PreToolUse", "on", {"async": True})
for ev in ("Stop", "StopFailure", "SessionEnd"):
    poner(ev, "off")
json.dump(d, open(ruta, "w"), indent=2, ensure_ascii=False)
EOF

echo "3/4 Cargando el vigilante (cada 2 minutos)"
sed "s|/Users/TU_USUARIO|$HOME|g" "$AQUI/com.usuario.claude-tapa.plist" > "$PLIST"
launchctl unload "$PLIST" 2>/dev/null || true
launchctl load -w "$PLIST"

echo "4/4 Permiso para pmset (te pedirá tu contraseña)"
TMP="$(mktemp -d)"
sed "s/^TU_USUARIO/$YO/" "$AQUI/claude-tapa.sudoers" > "$TMP/claude-tapa"
/usr/sbin/visudo -cf "$TMP/claude-tapa"
sudo install -m 440 -o root -g wheel "$TMP/claude-tapa" /etc/sudoers.d/claude-tapa
rm -rf "$TMP"

sudo -n /usr/bin/pmset -a disablesleep 0 && echo "Listo. Comprueba con: ~/bin/claude-tapa.sh estado"
