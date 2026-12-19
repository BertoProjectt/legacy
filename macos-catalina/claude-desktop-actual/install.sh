#!/bin/bash
# Instala dist/Claude Actual.app en /Applications (la anterior, si la hay, va a la Papelera). No toca Claude.app.
set -euo pipefail
bash "$(cd "$(dirname "$0")" && pwd)/tools/install-app.sh" "Claude Actual.app"
