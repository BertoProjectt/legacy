#!/usr/bin/env python3
# Sustituye cadenas C (terminadas en NUL) de igual o menor longitud dentro de un binario.
import sys
f = sys.argv[1]; b = bytearray(open(f, 'rb').read())
for pair in sys.argv[2:]:
    raw = pair.startswith('raw:')
    if raw: pair = pair[4:]
    old, new = pair.split('=>')
    o = old.encode() + (b'' if raw else b'\0'); n = new.encode()
    assert len(n) <= len(old), pair
    n = n + (b' ' if raw else b'\0') * (len(o) - len(n))
    c = b.count(o)
    if c != 1 and not raw: print(f'AVISO: "{old}" aparece {c} veces'); 
    if c == 0: sys.exit(1)
    b = b.replace(o, n); print(f'"{old}" -> "{new}" ({c})')
open(f, 'wb').write(b)
