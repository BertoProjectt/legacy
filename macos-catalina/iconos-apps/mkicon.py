# -*- coding: utf-8 -*-
# Uso: /usr/bin/python mkicon.py <origen.png> <salida.png> <inset|fill> <escala>
# Icono 1024x1024 con la rejilla de macOS Big Sur+: squircle de 824 px, sombra suave.
# Usa el Python 2 del sistema (/usr/bin/python), que en Catalina trae PyObjC (AppKit).
import sys
from AppKit import *

src, out = sys.argv[1], sys.argv[2]
mode = sys.argv[3] if len(sys.argv) > 3 else 'inset'
scale = float(sys.argv[4]) if len(sys.argv) > 4 else 0.72
S, B, R = 1024, 824, 185
off = (S - B) / 2.0

img = NSImage.alloc().initWithContentsOfFile_(src)
rep = NSBitmapImageRep.alloc().initWithBitmapDataPlanes_pixelsWide_pixelsHigh_bitsPerSample_samplesPerPixel_hasAlpha_isPlanar_colorSpaceName_bytesPerRow_bitsPerPixel_(
    None, S, S, 8, 4, True, False, NSDeviceRGBColorSpace, 0, 0)
NSGraphicsContext.saveGraphicsState()
ctx = NSGraphicsContext.graphicsContextWithBitmapImageRep_(rep)
NSGraphicsContext.setCurrentContext_(ctx)
ctx.setImageInterpolation_(NSImageInterpolationHigh)

rect = NSMakeRect(off, off + 10, B, B)
path = NSBezierPath.bezierPathWithRoundedRect_xRadius_yRadius_(rect, R, R)

# Sombra
NSGraphicsContext.saveGraphicsState()
sh = NSShadow.alloc().init()
sh.setShadowColor_(NSColor.colorWithCalibratedWhite_alpha_(0, 0.30))
sh.setShadowOffset_(NSMakeSize(0, -10))
sh.setShadowBlurRadius_(24)
sh.set()
NSColor.whiteColor().setFill()
path.fill()
NSGraphicsContext.restoreGraphicsState()

# Fondo con degradado blanco -> gris muy claro
grad = NSGradient.alloc().initWithStartingColor_endingColor_(
    NSColor.colorWithCalibratedWhite_alpha_(1.0, 1), NSColor.colorWithCalibratedWhite_alpha_(0.92, 1))
grad.drawInBezierPath_angle_(path, -90)

NSGraphicsContext.saveGraphicsState()
path.addClip()
if mode == 'fill':
    img.drawInRect_fromRect_operation_fraction_(rect, NSZeroRect, NSCompositeSourceOver, 1.0)
else:
    g = B * scale
    img.drawInRect_fromRect_operation_fraction_(
        NSMakeRect(off + (B - g) / 2, off + 10 + (B - g) / 2, g, g), NSZeroRect, NSCompositeSourceOver, 1.0)
NSGraphicsContext.restoreGraphicsState()

# Borde fino
NSColor.colorWithCalibratedWhite_alpha_(0, 0.08).setStroke()
path.setLineWidth_(2)
path.stroke()

NSGraphicsContext.restoreGraphicsState()
rep.representationUsingType_properties_(NSPNGFileType, {}).writeToFile_atomically_(out, True)
