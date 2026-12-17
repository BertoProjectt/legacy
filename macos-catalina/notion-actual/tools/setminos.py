#!/usr/bin/env python3
# Pone minos=10.15 en LC_BUILD_VERSION (in situ; vtool de las CLT 12 se cuelga con estos binarios).
import struct, sys
f = sys.argv[1]; b = bytearray(open(f, 'rb').read())
magic, = struct.unpack_from('<I', b, 0)
if magic != 0xfeedfacf: sys.exit(0)
ncmds, = struct.unpack_from('<I', b, 16); off = 32; changed = False
for _ in range(ncmds):
    cmd, size = struct.unpack_from('<II', b, off)
    if cmd == 0x32:  # LC_BUILD_VERSION: platform, minos, sdk
        minos, = struct.unpack_from('<I', b, off + 12)
        if minos > 0x000A0F00:
            struct.pack_into('<I', b, off + 12, 0x000A0F00); changed = True
    off += size
if changed: open(f, 'wb').write(b); print('minos 10.15:', f)
