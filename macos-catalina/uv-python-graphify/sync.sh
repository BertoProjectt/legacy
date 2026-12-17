#!/bin/bash
# Copia todas las memorias de Claude a ~/claude-memoria y regenera su grafo.
set -e
M="$HOME/claude-memoria"
rm -rf "$M/memorias"; mkdir -p "$M/memorias"
cp "$HOME/.claude/CLAUDE.md" "$M/memorias/CLAUDE-global.md" 2>/dev/null || true
for d in "$HOME"/.claude/projects/*/memory; do
  [ -d "$d" ] || continue
  n=$(basename "$(dirname "$d")" | sed -e "s/^$(echo "$HOME" | tr / -)//" -e 's/^-//' -e 's/Library-Application-Support-Claude-scratch-workspaces-[0-9a-f-]*-scratch-/sesion-/')
  [ -z "$n" ] && n=home
  mkdir -p "$M/memorias/$n"; cp "$d"/*.md "$M/memorias/$n/" 2>/dev/null || true
done
cd "$M" && "$HOME/.local/bin/graphify" update . >/dev/null 2>&1
"$HOME/.local/bin/graphify" global add "$M/graphify-out/graph.json" >/dev/null 2>&1 || true
