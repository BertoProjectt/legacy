#!/bin/bash
# Firma con la identidad local (o ad-hoc si no existe)
ID=$(security find-identity -p codesigning 2>/dev/null | awk '/"Claude Port Local Signing"/{print $2; exit}')
codesign --force --deep --sign "${ID:--}" "$1" 2>&1 | tail -1
