#!/bin/bash
# Instala dist/Obsidian Actual.app en /Applications. Obsidian solo se actualiza por dentro
# (obsidian-X.asar firmado, en ~/Library/Application Support/obsidian), así que no hace falta bloquearlo.
set -euo pipefail
bash "$(cd "$(dirname "$0")" && pwd)/tools/install-app.sh" "Obsidian Actual.app"
