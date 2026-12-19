#!/usr/bin/env python3
# Discord muestra un aviso de «macOS obsoleto» según la versión del núcleo (os.release) que el módulo
# discord_desktop_core pasa a la web. Este script hace que ese valor diga 22.6.0 (macOS 13), sin cambiar
# el tamaño del fichero, y actualiza los hashes del asar. El resto de la app sigue viendo la versión real.
# Uso: osrelease.py <core.asar>
import sys, json, struct, hashlib
A = sys.argv[1]; d = bytearray(open(A, 'rb').read())
old = b'exports.release=os_1.default.release()'; new = b'exports.release="22.6.0"'
hsize = struct.unpack_from('<I', d, 4)[0]; slen = struct.unpack_from('<I', d, 12)[0]
h = json.loads(d[16:16 + slen].decode()); base = 8 + hsize
def walk(n):
    for k, v in n.get('files', {}).items():
        if 'files' in v: yield from walk(v)
        elif 'offset' in v: yield v
done = 0
for node in walk(h):
    off, size = base + int(node['offset']), node['size']; body = bytes(d[off:off + size])
    if old not in body: continue
    body = body.replace(old, new + b' ' * (len(old) - len(new))); d[off:off + size] = body; done += 1
    ig = node.get('integrity')
    if ig:
        bs = ig['blockSize']; ig['hash'] = hashlib.sha256(body).hexdigest()
        ig['blocks'] = [hashlib.sha256(body[i:i + bs]).hexdigest() for i in range(0, len(body), bs)]
if not done: sys.exit(0)
nj = json.dumps(h, separators=(',', ':'))
if len(nj) != slen: sys.exit('la cabecera cambiaría de tamaño')
d[16:16 + slen] = nj.encode(); open(A, 'wb').write(d); print('aviso de macOS quitado en', A)
