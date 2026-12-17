# Uso: /usr/bin/python seticon.py <icono.png> <ruta.app>
# Pone un icono personalizado (no borra el original; se puede quitar con unseticon.py o con Cmd+I).
import sys
from AppKit import NSWorkspace, NSImage
ok = NSWorkspace.sharedWorkspace().setIcon_forFile_options_(NSImage.alloc().initWithContentsOfFile_(sys.argv[1]), sys.argv[2], 0)
print("%s -> %s" % (sys.argv[2], "OK" if ok else "FALLO"))
