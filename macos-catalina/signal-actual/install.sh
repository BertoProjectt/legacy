#!/bin/bash
# Instala dist/Signal Actual.app en /Applications (la versión anterior, si la hay, va a la Papelera).
set -euo pipefail
bash "$(cd "$(dirname "$0")" && pwd)/tools/install-app.sh" "Signal Actual.app"
