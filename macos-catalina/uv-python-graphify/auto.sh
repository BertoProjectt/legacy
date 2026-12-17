#!/bin/bash
# graphify automático para cualquier proyecto que abra Claude Code.
#   auto.sh start -> al empezar sesión: crea el grafo si es un proyecto sin grafo, o lo actualiza
#   auto.sh edit  -> tras una edición: actualiza el grafo si el proyecto ya tiene uno
# Solo análisis local (AST): no gasta tokens.

G="$HOME/.local/bin/graphify"
d="${CLAUDE_PROJECT_DIR:-$PWD}"
[ -d "$d" ] || exit 0

# Nunca carpetas personales enteras
case "$d" in
  "/"|"$HOME"|"$HOME/Desktop"|"$HOME/Documents"|"$HOME/Downloads"|"$HOME/Library"*) exit 0 ;;
esac

if [ ! -f "$d/graphify-out/graph.json" ]; then
  [ "$1" = "start" ] || exit 0
  # ¿Es un proyecto?
  es=0
  for m in package.json pyproject.toml requirements.txt Cargo.toml go.mod composer.json Gemfile pom.xml build.gradle .git; do
    [ -e "$d/$m" ] && es=1 && break
  done
  [ $es = 1 ] || exit 0
  # Evitar proyectos gigantes (más de 5000 archivos de código)
  n=$(find "$d" \( -name node_modules -o -name .git -o -name .next -o -name dist -o -name build -o -name .venv -o -name venv -o -name vendor -o -name graphify-out \) -prune -o -type f \
      \( -name '*.ts' -o -name '*.tsx' -o -name '*.js' -o -name '*.jsx' -o -name '*.mjs' -o -name '*.py' -o -name '*.go' -o -name '*.rs' -o -name '*.java' -o -name '*.kt' -o -name '*.swift' -o -name '*.rb' -o -name '*.php' -o -name '*.c' -o -name '*.cpp' -o -name '*.h' -o -name '*.cs' -o -name '*.vue' -o -name '*.svelte' \) -print 2>/dev/null | head -5001 | wc -l)
  [ "$n" -gt 0 ] && [ "$n" -le 5000 ] || exit 0
fi

# Un solo proceso a la vez por proyecto
lock="$d/graphify-out/.auto.lock"
mkdir -p "$d/graphify-out"
if ! mkdir "$lock" 2>/dev/null; then
  # lock viejo (>10 min) -> lo quitamos
  [ -n "$(find "$lock" -maxdepth 0 -mmin +10 2>/dev/null)" ] && rmdir "$lock" 2>/dev/null && mkdir "$lock" 2>/dev/null || exit 0
fi
trap 'rmdir "$lock" 2>/dev/null' EXIT

cd "$d" && "$G" update . >/dev/null 2>&1
exit 0
