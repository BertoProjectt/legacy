#!/usr/bin/env python3
# Cambia las librerías de macOS 11+ de un Mach-O por las dylibs puente (rutas @loader_path relativas).
import subprocess, sys, os
app_contents, compat_dir, f = sys.argv[1], sys.argv[2], sys.argv[3]
MAP = {
 '/usr/lib/libSystem.B.dylib': 'libSystemCompat.dylib',
 '/usr/lib/libc++.1.dylib': 'libcxxCompat.dylib',
 '/System/Library/Frameworks/IOKit.framework/Versions/A/IOKit': 'libIOKitCompat.dylib',
 '/System/Library/Frameworks/CoreGraphics.framework/Versions/A/CoreGraphics': 'libCoreGraphicsCompat.dylib',
 '/System/Library/Frameworks/CoreVideo.framework/Versions/A/CoreVideo': 'libCoreVideoCompat.dylib',
 '/System/Library/Frameworks/VideoToolbox.framework/Versions/A/VideoToolbox': 'libVideoToolboxCompat.dylib',
 '/System/Library/Frameworks/Security.framework/Versions/A/Security': 'libSecurityCompat.dylib',
 '/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation': 'libCoreFoundationCompat.dylib',
 '/System/Library/Frameworks/AuthenticationServices.framework/Versions/A/AuthenticationServices': 'libAuthenticationServicesCompat.dylib',
 '/System/Library/Frameworks/GameController.framework/Versions/A/GameController': 'libGameControllerCompat.dylib',
 '/System/Library/Frameworks/CoreAudio.framework/Versions/A/CoreAudio': 'libCoreAudioCompat.dylib',
 '/System/Library/Frameworks/Metal.framework/Versions/A/Metal': 'libMetalCompat.dylib',
 '/System/Library/Frameworks/AppKit.framework/Versions/C/AppKit': 'libAppKitCompat.dylib',
 '/System/Library/Frameworks/Accessibility.framework/Versions/A/Accessibility': 'libAccessibilityCompat.dylib',
 '/System/Library/Frameworks/UniformTypeIdentifiers.framework/Versions/A/UniformTypeIdentifiers': 'libUniformTypeIdentifiersCompat.dylib',
 '/System/Library/Frameworks/Foundation.framework/Versions/C/Foundation': 'libFoundationCompat.dylib',
 '/System/Library/Frameworks/WebKit.framework/Versions/A/WebKit': 'libWebKitCompat.dylib',
 '/System/Library/Frameworks/CoreText.framework/Versions/A/CoreText': 'libCoreTextCompat.dylib',
 '/System/Library/Frameworks/CoreMIDI.framework/Versions/A/CoreMIDI': 'libCoreMIDICompat.dylib',
 '/System/Library/Frameworks/ServiceManagement.framework/Versions/A/ServiceManagement': 'libServiceManagementCompat.dylib',
 '/System/Library/Frameworks/LocalAuthenticationEmbeddedUI.framework/Versions/A/LocalAuthenticationEmbeddedUI': 'libLAEmbeddedUICompat.dylib',
}
DIRECT = {
 '/System/Library/Frameworks/AVFAudio.framework/Versions/A/AVFAudio': '/System/Library/Frameworks/AVFoundation.framework/Versions/A/Frameworks/AVFAudio.framework/Versions/A/AVFAudio',
 '/System/Library/Frameworks/QuickLookUI.framework/Versions/A/QuickLookUI': '/System/Library/Frameworks/Quartz.framework/Versions/A/Frameworks/QuickLookUI.framework/Versions/A/QuickLookUI',
}
# solo se cambian las librerías a las que de verdad les falta algo (lo dice missing.py)
need = set()
out = subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'missing.py'), f], capture_output=True, text=True).stdout
for l in out.splitlines():
    if l.startswith('## '): need.add(l[3:].rsplit(' (', 1)[0])
# AppKit siempre: su puente añade métodos Objective-C (NSScreen, NSMenuItem…) que missing.py no ve
AK = '/System/Library/Frameworks/AppKit.framework/Versions/C/AppKit'
if AK in subprocess.run(['otool', '-L', f], capture_output=True, text=True).stdout: need.add(AK)
rel = os.path.relpath(compat_dir, os.path.dirname(os.path.realpath(f)))
args = []
for lib in need:
    if lib in DIRECT: args += ['-change', lib, DIRECT[lib]]
    elif lib in MAP: args += ['-change', lib, '@loader_path/' + rel + '/' + MAP[lib]]
    else: print('SIN PUENTE:', lib, file=sys.stderr); sys.exit(2)
if args:
    def freepad(path):
        # bytes libres entre los load commands y la primera sección (la firma necesita 16)
        import struct
        b = open(path, 'rb').read(65536)
        if struct.unpack_from('<I', b, 0)[0] != 0xfeedfacf: return 1 << 20
        n, sz = struct.unpack_from('<II', b, 16); o = 32; first = 1 << 40
        for _ in range(n):
            c, cs = struct.unpack_from('<II', b, o)
            if c == 0x19:
                ns = struct.unpack_from('<I', b, o + 64)[0]
                for k in range(ns):
                    so = o + 72 + k * 80; off = struct.unpack_from('<I', b, so + 48)[0]
                    if off: first = min(first, off)
            o += cs
        return first - (32 + sz)
    r = subprocess.run(['install_name_tool'] + args + [f], stderr=subprocess.DEVNULL)
    if r.returncode == 0 and freepad(f) < 32:
        # cabe, pero no deja sitio para la firma: se deshace y se usan nombres cortos
        back = []
        for i in range(0, len(args), 3): back += ['-change', args[i+2], args[i+1]]
        subprocess.run(['install_name_tool'] + back + [f], check=True); r.returncode = 1
    if r.returncode != 0:
        # sin sitio en la cabecera para la ruta larga: enlace simbólico corto junto al binario
        args2 = []
        for i in range(0, len(args), 3):
            old, new = args[i+1], args[i+2]
            if new.startswith('@loader_path/'):
                import hashlib; short = 'c' + hashlib.md5(new.encode()).hexdigest()[:3] + '.dylib'
                link = os.path.join(os.path.dirname(f), short)
                if os.path.lexists(link): os.remove(link)
                os.symlink(new[len('@loader_path/'):], link)
                new = '@loader_path/' + short
            args2 += ['-change', old, new]
        subprocess.run(['install_name_tool'] + args2 + [f], check=True)
    print('relink', f, sorted(need))
