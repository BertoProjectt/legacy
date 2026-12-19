#!/bin/bash
# Instala dist/Postman.app en /Applications (la anterior, si la hay, va a la Papelera).
set -euo pipefail
bash "$(cd "$(dirname "$0")" && pwd)/tools/install-app.sh" "Postman.app"
