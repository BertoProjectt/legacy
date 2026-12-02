# Uso: /usr/bin/python unseticon.py <ruta.app> [<ruta.app> ...]
# Quita el icono personalizado y deja el original de la app.
import sys
from AppKit import NSWorkspace
for p in sys.argv[1:]:
    ok = NSWorkspace.sharedWorkspace().setIcon_forFile_options_(None, p, 0)
    print("%s -> %s" % (p, "restaurado" if ok else "FALLO"))
