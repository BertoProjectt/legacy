#!/usr/bin/env python3
"""Regenera _data/fechas.yml con la fecha de creación y de último cambio (según git) de cada página .md y .html.
Ejecutar desde la raíz del repo después de cambiar guías: python3 _tools/genfechas.py"""
import subprocess, yaml
files = subprocess.run(["git", "ls-files", "*.md", "*.html"], capture_output=True, text=True).stdout.split()
out = {}
for f in files:
    log = subprocess.run(["git", "log", "--follow", "--format=%cd", "--date=short", "--", f], capture_output=True, text=True).stdout.split()
    if log:
        out[f] = {"creada": log[-1], "cambiada": log[0]}
with open("_data/fechas.yml", "w") as fh:
    fh.write("# Fechas de cada página (datePublished / dateModified y la línea 'Actualizado').\n# Se regenera con: python3 _tools/genfechas.py\n")
    yaml.safe_dump(out, fh, allow_unicode=True, sort_keys=True)
