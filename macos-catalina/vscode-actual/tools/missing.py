#!/usr/bin/env python3
# Lista los símbolos importados por un Mach-O que no exporta la librería de este macOS.
import subprocess, sys, re, os, functools
def run(*a): return subprocess.run(a, capture_output=True, text=True).stdout
@functools.lru_cache(None)
def exports(lib):
    if not os.path.exists(lib): return None
    s=set(l.strip() for l in run('nm','-gUj',lib).splitlines() if l.strip())
    # reexports
    out=run('otool','-l',lib).splitlines()
    for i,l in enumerate(out):
        if 'LC_REEXPORT_DYLIB' in l:
            for j in range(i,i+4):
                m=re.search(r'name (\S.*) \(offset',out[j])
                if m:
                    e=exports(m.group(1))
                    if e: s|=e
    return s
def libs(f):
    return [l.split(' (compat')[0].strip() for l in run('otool','-L',f).splitlines()[1:]]
def main(f):
    L=libs(f)
    short={}
    for p in L:
        b=os.path.basename(p); short[b]=p
        if b.endswith('.dylib'): short[b.split('.')[0]]=p
    res={}
    for l in run('nm','-m','-u',f).splitlines():
        m=re.match(r'\s*\(undefined\) (weak )?external (\S+) \(from (.+)\)',l)
        if not m: continue
        weak,sym,frm=m.groups()
        if weak: continue
        p=short.get(frm) or next((x for x in L if os.path.basename(x)==frm or ('/'+frm+'.framework/') in x),None)
        if not p or p.startswith('@'): continue
        e=exports(p)
        if e is None: res.setdefault(p,['<LIB MISSING>'])
        elif sym not in e: res.setdefault(p,[]).append(sym)
    for p,s in res.items():
        print(f'## {p} ({len(s)})'); [print('  '+x) for x in s]
import tempfile
for f in sys.argv[1:]:
    print('=====',f)
    if f.endswith(')'):
        d=tempfile.mkdtemp(); l=os.path.join(d,'bin'); os.symlink(os.path.abspath(f),l); main(l)
    else: main(f)
