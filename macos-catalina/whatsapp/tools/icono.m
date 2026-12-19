// Saca a PNG el AppIcon de una app (del Assets.car o del .icns) al tamaño pedido, sin la marca de
// «no compatible» que el Finder pone a las apps que no abren en este macOS.
// Uso: icono <App.app> <salida.png> <px>
#import <Cocoa/Cocoa.h>
int main(int c, char **v) { @autoreleasepool {
  if (c < 4) return 2;
  NSImage *im = [[NSBundle bundleWithPath:@(v[1])] imageForResource:@"AppIcon"];
  if (!im) { fprintf(stderr, "sin AppIcon\n"); return 1; }
  int px = atoi(v[3]);
  NSBitmapImageRep *r = [[NSBitmapImageRep alloc] initWithBitmapDataPlanes:NULL pixelsWide:px pixelsHigh:px bitsPerSample:8 samplesPerPixel:4 hasAlpha:YES isPlanar:NO colorSpaceName:NSCalibratedRGBColorSpace bytesPerRow:0 bitsPerPixel:0];
  [NSGraphicsContext saveGraphicsState]; [NSGraphicsContext setCurrentContext:[NSGraphicsContext graphicsContextWithBitmapImageRep:r]];
  [im drawInRect:NSMakeRect(0, 0, px, px) fromRect:NSZeroRect operation:NSCompositingOperationCopy fraction:1];
  [NSGraphicsContext restoreGraphicsState];
  [[r representationUsingType:NSBitmapImageFileTypePNG properties:@{}] writeToFile:@(v[2]) atomically:YES]; } }
