# -*- coding: utf-8 -*-
import sys
from AppKit import *
S = int(sys.argv[2]) if len(sys.argv) > 2 else 512
k = S / 512.0
def C(r, g, b, a=1): return NSColor.colorWithCalibratedRed_green_blue_alpha_(r/255., g/255., b/255., a)
rep = NSBitmapImageRep.alloc().initWithBitmapDataPlanes_pixelsWide_pixelsHigh_bitsPerSample_samplesPerPixel_hasAlpha_isPlanar_colorSpaceName_bytesPerRow_bitsPerPixel_(None, S, S, 8, 4, True, False, NSDeviceRGBColorSpace, 0, 0)
NSGraphicsContext.saveGraphicsState()
ctx = NSGraphicsContext.graphicsContextWithBitmapImageRep_(rep)
NSGraphicsContext.setCurrentContext_(ctx)
ctx.setShouldAntialias_(True)
R = 115 * k
tile = NSBezierPath.bezierPathWithRoundedRect_xRadius_yRadius_(NSMakeRect(0, 0, S, S), R, R)
# background: deep graphite gradient (top lighter)
NSGradient.alloc().initWithStartingColor_endingColor_(C(58, 58, 62), C(22, 22, 24)).drawInBezierPath_angle_(tile, -90)
# soft top glow
NSGraphicsContext.saveGraphicsState(); tile.addClip()
NSGradient.alloc().initWithStartingColor_endingColor_(C(255, 255, 255, 0.10), C(255, 255, 255, 0)).drawInRect_angle_(NSMakeRect(0, S*0.45, S, S*0.55), -90)
NSGraphicsContext.restoreGraphicsState()
# inner hairline
C(255, 255, 255, 0.10).setStroke()
inner = NSBezierPath.bezierPathWithRoundedRect_xRadius_yRadius_(NSMakeRect(1.5*k, 1.5*k, S-3*k, S-3*k), R-1.5*k, R-1.5*k)
inner.setLineWidth_(3*k); inner.stroke()
# "10.15"
font = NSFont.systemFontOfSize_weight_(176*k, 0.56)
attrs = {NSFontAttributeName: font, NSForegroundColorAttributeName: C(245, 245, 247), NSKernAttributeName: -8*k}
t = NSAttributedString.alloc().initWithString_attributes_(u"10.15", attrs)
sz = t.size()
t.drawAtPoint_(NSMakePoint((S - sz.width)/2.0 + 4*k, (S - sz.height)/2.0 - 34*k))
# green check badge (top-right)
cx, cy, r = S*0.735, S*0.735, 64*k
badge = NSBezierPath.bezierPathWithOvalInRect_(NSMakeRect(cx-r, cy-r, 2*r, 2*r))
NSGradient.alloc().initWithStartingColor_endingColor_(C(64, 214, 120), C(31, 170, 89)).drawInBezierPath_angle_(badge, -90)
C(22, 22, 24).setStroke(); ring = NSBezierPath.bezierPathWithOvalInRect_(NSMakeRect(cx-r-5*k, cy-r-5*k, 2*r+10*k, 2*r+10*k)); ring.setLineWidth_(10*k); ring.stroke()
chk = NSBezierPath.bezierPath()
chk.moveToPoint_(NSMakePoint(cx-28*k, cy+0*k)); chk.lineToPoint_(NSMakePoint(cx-8*k, cy-20*k)); chk.lineToPoint_(NSMakePoint(cx+29*k, cy+22*k))
chk.setLineWidth_(15*k); chk.setLineCapStyle_(NSRoundLineCapStyle); chk.setLineJoinStyle_(NSRoundLineJoinStyle)
C(255, 255, 255).setStroke(); chk.stroke()
NSGraphicsContext.restoreGraphicsState()
rep.representationUsingType_properties_(NSPNGFileType, {}).writeToFile_atomically_(sys.argv[1], True)
