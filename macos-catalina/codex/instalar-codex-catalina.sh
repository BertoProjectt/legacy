#!/usr/bin/env bash
# Instala OpenAI Codex CLI en macOS 10.15 Catalina (Intel) con npm.
set -euo pipefail
command -v node >/dev/null || { echo "Falta Node.js (usa nvm o MacPorts)"; exit 1; }
[ "$(uname -m)" = "x86_64" ] || { echo "Probado solo en Intel (x86_64)"; exit 1; }
npm install -g @openai/codex
codex --version
codex exec --help >/dev/null && echo "codex exec OK"
echo "Falta iniciar sesión tú mismo: codex login   (o codex login --device-auth)"
