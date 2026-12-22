#!/bin/bash
# Mientras Claude Desktop esté abierto:
#   1) mantiene el Mac despierto (caffeinate; la pantalla sí puede apagarse)
#   2) deja este Mac como entorno de Remote Control ("Mi MacBook"),
#      para abrir sesiones nuevas desde el móvil (Claude app > Code).
# Al cerrar Claude, lo para todo. Lo lanza el LaunchAgent com.usuario.claude-despierto.
# Ojo: si cierras la tapa del portátil, se duerme igualmente.

APP="/Applications/Claude.app/Contents/MacOS/Claude"
NOMBRE="Mi MacBook"   # el nombre que verás en el móvil
CARPETA="$HOME/claude-movil"   # el Escritorio está protegido por macOS para launchd
CLAUDE="$HOME/.local/bin/claude"   # el nuevo (claude-legacy), no el de npm/nvm
RC_LOG="$HOME/Library/Logs/claude-remote-control-server.log"
export PATH="$HOME/.local/bin:$HOME/.nvm/versions/node/v22.23.4/bin:$HOME/.npm-global/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
[ -x "$CLAUDE" ] || CLAUDE=$(command -v claude)   # si no usaste actualizar-claude-code.sh

log() { echo "$(date '+%F %T') $*"; }
claude_pid() { ps -axo pid=,args= | awk -v app="$APP" '$2==app {print $1; exit}'; }
rc_pids() { ps -axo pid=,args= | awk '/claude remote-control --name/ && !/awk/ {print $1}'; }
mantener_pids() { ps -axo pid=,args= | awk '$2=="sleep" && $3=="2147483"{print $1}'; }

arrancar_rc() {
  parar_rc   # limpia restos de un intento fallido
  log "Arrancando servidor de Remote Control ($("$CLAUDE" --version 2>/dev/null))"
  ( cd "$CARPETA" && sleep 2147483 | script -q /dev/null \
      "$CLAUDE" remote-control --name "$NOMBRE" --permission-mode default \
      >> "$RC_LOG" 2>&1 ) &
}

parar_rc() {
  for p in $(rc_pids) $(mantener_pids); do kill "$p" 2>/dev/null; done
}

trap 'parar_rc; exit 0' TERM INT

while true; do
  PID=$(claude_pid)
  if [ -z "$PID" ]; then sleep 15; continue; fi

  log "Claude abierto (pid $PID): despierto + Remote Control"
  /usr/bin/caffeinate -i -s -w "$PID" &
  CAF=$!

  ULTIMO=0
  while kill -0 "$PID" 2>/dev/null; do
    AHORA=$(date +%s)
    # Si no hay servidor, lo arranca (como mucho un intento por minuto si falla)
    if [ -z "$(rc_pids)" ] && [ $((AHORA - ULTIMO)) -ge 60 ]; then
      arrancar_rc; ULTIMO=$AHORA
    fi
    sleep 30
  done

  log "Claude cerrado: paro Remote Control y el Mac puede dormir"
  parar_rc
  kill "$CAF" 2>/dev/null
done
