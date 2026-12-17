#!/usr/bin/env python3
# Quita la firma de un Mach-O de 64 bits (thin) a mano: borra LC_CODE_SIGNATURE, recorta el fichero
# y ajusta __LINKEDIT. Hace falta cuando el linker nuevo de Apple deja la firma sin alinear y las
# cctools de Catalina (codesign_allocate, install_name_tool) dicen "code signature data out of place".
import struct, sys, os
f = sys.argv[1]
d = bytearray(open(f, 'rb').read())
if struct.unpack_from('<I', d, 0)[0] != 0xfeedfacf: sys.exit(0)
ncmds, sizeofcmds = struct.unpack_from('<II', d, 16)
off = 32; sig = None; linkedit = None
for _ in range(ncmds):
    cmd, size = struct.unpack_from('<II', d, off)
    if cmd == 0x1d: sig = (off, size) + struct.unpack_from('<II', d, off + 8)
    if cmd == 0x19 and d[off+8:off+24].rstrip(b'\0') == b'__LINKEDIT': linkedit = off
    off += size
if not sig: sys.exit(0)
lc_off, lc_size, dataoff, datasize = sig
end = 32 + sizeofcmds
d[lc_off:end] = d[lc_off + lc_size:end] + b'\0' * lc_size
struct.pack_into('<II', d, 16, ncmds - 1, sizeofcmds - lc_size)
if linkedit is not None and linkedit > lc_off: linkedit -= lc_size
del d[dataoff:]
if linkedit is not None:
    fileoff = struct.unpack_from('<Q', d, linkedit + 40)[0]
    fs = dataoff - fileoff
    struct.pack_into('<Q', d, linkedit + 32, (fs + 0xfff) & ~0xfff)
    struct.pack_into('<Q', d, linkedit + 48, fs)
open(f, 'wb').write(d); print('sin firma:', os.path.basename(f))
