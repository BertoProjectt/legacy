// Pone el icono cuadrado de la app oficial de iOS con la forma de los iconos de Mac:
// esquinas redondeadas y margen (rejilla de Apple: 824 px de 1024) y una sombra suave. No cambia el dibujo.
// Uso: redondea <entrada.png> <salida.png>
#import <Cocoa/Cocoa.h>
int main(int argc, char **argv) {
  @autoreleasepool {
    if (argc < 3) { fprintf(stderr, "uso: redondea entrada.png salida.png\n"); return 1; }
    NSImage *src = [[NSImage alloc] initWithContentsOfFile:@(argv[1])];
    if (!src) { fprintf(stderr, "no puedo leer %s\n", argv[1]); return 1; }
    int px = 1024; CGFloat side = 824, off = (px - side) / 2, radius = side * 0.225;
    NSBitmapImageRep *rep = [[NSBitmapImageRep alloc] initWithBitmapDataPlanes:NULL pixelsWide:px pixelsHigh:px
      bitsPerSample:8 samplesPerPixel:4 hasAlpha:YES isPlanar:NO colorSpaceName:NSDeviceRGBColorSpace bytesPerRow:0 bitsPerPixel:0];
    [NSGraphicsContext saveGraphicsState];
    [NSGraphicsContext setCurrentContext:[NSGraphicsContext graphicsContextWithBitmapImageRep:rep]];
    NSRect r = NSMakeRect(off, off + 10, side, side);
    NSBezierPath *p = [NSBezierPath bezierPathWithRoundedRect:r xRadius:radius yRadius:radius];
    NSShadow *sh = [NSShadow new]; sh.shadowColor = [NSColor colorWithWhite:0 alpha:0.3]; sh.shadowBlurRadius = 20; sh.shadowOffset = NSMakeSize(0, -8);
    [NSGraphicsContext saveGraphicsState]; [sh set]; [[NSColor whiteColor] setFill]; [p fill]; [NSGraphicsContext restoreGraphicsState];
    [p addClip];
    [src drawInRect:r fromRect:NSZeroRect operation:NSCompositingOperationSourceOver fraction:1];
    [NSGraphicsContext restoreGraphicsState];
    [[rep representationUsingType:NSBitmapImageFileTypePNG properties:@{}] writeToFile:@(argv[2]) atomically:YES];
  }
  return 0;
}
