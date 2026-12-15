#!/bin/bash
# claude-tapa: el Mac NO se duerme al cerrar la tapa mientras Claude trabaja.
#
#   claude-tapa.sh on      -> lo llaman los hooks al empezar/usar herramientas (lee el JSON del hook por stdin)
#   claude-tapa.sh off     -> lo llaman los hooks cuando Claude termina el turno o se cierra la sesión
#   claude-tapa.sh check   -> lo llama launchd cada 2 min: limpia sesiones caducadas y decide
#   claude-tapa.sh estado  -> muestra qué está pasando
#   claude-tapa.sh reset   -> vuelve a dejarlo todo normal (la tapa duerme)
#
# Cómo funciona: cada sesión de Claude que trabaja deja un fichero en ~/.claude/tapa/.
# Mientras haya alguno reciente, se ejecuta "pmset -a disablesleep 1" (la tapa no duerme).
# Cuando no queda ninguno y han pasado GRACIA_MIN minutos desde que terminó la última,
# "pmset -a disablesleep 0" (todo vuelve a lo normal).
#
# Seguridad (va en la mochila):
#   - una sesión sin actividad en CADUCA_MIN minutos deja de contar (por si Claude se cuelga);
#   - si el Mac se calienta (CPU_Speed_Limit < LIMITE_CPU) o la batería baja de BATERIA_MIN %
#     sin cargador, se desactiva para que pueda dormir;
#   - si lleva MAX_HORAS seguidas sin poder dormir, se desactiva y no vuelve a activarse
#     hasta que no quede ninguna sesión trabajando (o hasta "reset").
#
# Necesita poder ejecutar pmset sin contraseña (fichero /etc/sudoers.d/claude-tapa).

set -uo pipefail   # sin -e: un hook nunca debe cortarse a medias

CADUCA_MIN=30
LIMITE_CPU=70
BATERIA_MIN=15
MAX_HORAS=10
GRACIA_MIN=30   # sigue despierto este tiempo después de que Claude termine (para mandarle otra tarea desde el móvil)

DIR="$HOME/.claude/tapa"                     # un fichero por sesión trabajando
EST="$HOME/.claude/tapa-estado"              # desde (hora de activación) y bloqueo (límite de horas)
LOG="$HOME/Library/Logs/claude-tapa.log"
mkdir -p "$DIR" "$EST"

log() { echo "$(date '+%F %T') $*" >> "$LOG"; }

activo_ahora() { pmset -g | awk '/SleepDisabled/ {print $2; exit}'; }

poner() {  # $1 = 0 o 1
  if [ "$1" = 1 ]; then [ -f "$EST/desde" ] || date +%s > "$EST/desde"; else rm -f "$EST/desde"; fi
  [ "$(activo_ahora)" = "$1" ] && return 0
  if sudo -n /usr/bin/pmset -a disablesleep "$1" 2>/dev/null; then
    log "disablesleep=$1 ($2)"
  else
    log "ERROR: no puedo ejecutar pmset sin contraseña (falta /etc/sudoers.d/claude-tapa)"
  fi
}

motivo_peligro() {
  local cpu bat ac
  cpu=$(pmset -g therm | awk -F'= *' '/CPU_Speed_Limit/ {print $2; exit}')
  [ -n "$cpu" ] && [ "$cpu" -lt "$LIMITE_CPU" ] && { echo "calor (CPU al $cpu%)"; return; }
  ac=$(pmset -g batt | head -1)
  bat=$(pmset -g batt | grep -o '[0-9]*%' | head -1 | tr -d '%')
  case "$ac" in *"AC Power"*) return ;; esac
  [ -n "$bat" ] && [ "$bat" -lt "$BATERIA_MIN" ] && echo "batería baja ($bat%)"
}

sesion() {  # saca session_id del JSON del hook
  local id
  id=$(sed -n 's/.*"session_id"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
  echo "${id:-sin-id}" | tr -cd 'A-Za-z0-9_-'
}

decidir() {
  find "$DIR" -type f -mmin +"$CADUCA_MIN" -delete 2>/dev/null
  local n peligro
  n=$(find "$DIR" -type f | wc -l | tr -d ' ')
  peligro=$(motivo_peligro)
  # Margen: si la última sesión acabó hace menos de GRACIA_MIN, cuenta como si siguiera trabajando
  local margen=0
  if [ "$n" -eq 0 ] && [ -f "$EST/ultimo" ] && [ -z "$(find "$EST/ultimo" -mmin +"$GRACIA_MIN")" ]; then
    margen=1
  fi
  if [ "$n" -eq 0 ] && [ "$margen" -eq 0 ]; then
    rm -f "$EST/bloqueo" "$EST/ultimo"         # sin trabajo ni margen: se levanta el bloqueo de horas
  elif [ -f "$EST/desde" ] && [ $(( $(date +%s) - $(cat "$EST/desde") )) -ge $(( MAX_HORAS * 3600 )) ]; then
    touch "$EST/bloqueo"
  fi
  [ -z "$peligro" ] && [ -f "$EST/bloqueo" ] && peligro="lleva $MAX_HORAS h o más sin dormir"
  if [ "$n" -gt 0 ] && [ -z "$peligro" ]; then
    poner 1 "$n sesión(es) trabajando"
  elif [ "$margen" -eq 1 ] && [ -z "$peligro" ]; then
    poner 1 "margen de $GRACIA_MIN min tras terminar Claude"
  else
    poner 0 "${peligro:-ninguna sesión trabajando}"
  fi
}

case "${1:-}" in
  on)     touch "$DIR/$(sesion)"; decidir ;;
  off)    rm -f "$DIR/$(sesion)"; touch "$EST/ultimo"; decidir ;;
  check)  decidir ;;
  reset)  rm -f "$DIR"/* "$EST/bloqueo" "$EST/ultimo"; poner 0 "reset manual" ;;
  estado)
    echo "Tapa sin dormir ahora: $([ "$(activo_ahora)" = 1 ] && echo SÍ || echo no)"
    [ -f "$EST/desde" ] && echo "Activo desde hace: $(( ($(date +%s) - $(cat "$EST/desde")) / 60 )) min (máx. $MAX_HORAS h)"
    echo "Sesiones trabajando: $(ls "$DIR" | wc -l | tr -d ' ')"
    [ -f "$EST/ultimo" ] && echo "Claude terminó por última vez hace: $(( ($(date +%s) - $(stat -f %m "$EST/ultimo")) / 60 )) min (margen $GRACIA_MIN min)"
    [ -f "$EST/bloqueo" ] && echo "Bloqueado: llegó a $MAX_HORAS h; se levanta cuando paren todas las sesiones"
    p=$(motivo_peligro); [ -n "$p" ] && echo "Bloqueado por seguridad: $p"
    tail -5 "$LOG" 2>/dev/null ;;
  *) echo "uso: $0 on|off|check|estado|reset"; exit 1 ;;
esac
exit 0
