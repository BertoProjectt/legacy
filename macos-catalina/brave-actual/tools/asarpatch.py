#!/usr/bin/env python3
# Cambia texto dentro de un fichero de app.asar SIN cambiar su tamaño (la sustitución se rellena con
# espacios), actualiza los hashes de integridad del fichero y el ElectronAsarIntegrity de Info.plist.
# Uso: asarpatch.py <App.app> <ruta dentro del asar> <texto viejo> <texto nuevo>
import sys, json, struct, hashlib, plistlib, os
app, inner, old, new = sys.argv[1], sys.argv[2], sys.argv[3].encode(), sys.argv[4].encode()
A = os.path.join(app, 'Contents/Resources/app.asar')
d = bytearray(open(A, 'rb').read())
hsize = struct.unpack_from('<I', d, 4)[0]          # tamaño del pickle de cabecera
slen = struct.unpack_from('<I', d, 12)[0]          # longitud del JSON
hjson = d[16:16 + slen].decode(); h = json.loads(hjson); base = 8 + hsize
node = h
for part in inner.split('/'): node = node['files'][part]
off, size = base + int(node['offset']), node['size']
body = bytes(d[off:off + size])
if body.count(old) != 1: sys.exit(f'el texto aparece {body.count(old)} veces en {inner}')
if len(new) > len(old):
    sys.exit('el texto nuevo es más largo que el viejo')
body = body.replace(old, new + b' ' * (len(old) - len(new)))
d[off:off + size] = body
ig = node.get('integrity')
if ig:
    bs = ig['blockSize']
    ig['hash'] = hashlib.sha256(body).hexdigest()
    ig['blocks'] = [hashlib.sha256(body[i:i + bs]).hexdigest() for i in range(0, len(body), bs)]
nj = json.dumps(h, separators=(',', ':'))
if len(nj) != slen: sys.exit('la cabecera cambiaría de tamaño')
d[16:16 + slen] = nj.encode()
open(A, 'wb').write(d)
P = os.path.join(app, 'Contents/Info.plist'); pl = plistlib.load(open(P, 'rb'))
if 'ElectronAsarIntegrity' in pl:
    pl['ElectronAsarIntegrity']['Resources/app.asar']['hash'] = hashlib.sha256(nj.encode()).hexdigest()
    plistlib.dump(pl, open(P, 'wb'))
print('asar parcheado:', inner)
