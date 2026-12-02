// Uso: osascript -l JavaScript mkicon.js <icono_origen> <salida.png> <modo: inset|fill> <escala_glifo>
// Genera un icono 1024x1024 con la rejilla de macOS Big Sur+: squircle de 824 px centrado, sombra suave.
ObjC.import('AppKit');
function run(argv) {
  const src = argv[0], out = argv[1], mode = argv[2] || 'inset', scale = parseFloat(argv[3] || '0.72');
  const S = 1024, B = 824, off = (S - B) / 2, R = 185;
  const srcImg = $.NSImage.alloc.initWithContentsOfFile(src);
  const rep = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(
    null, S, S, 8, 4, true, false, $.NSDeviceRGBColorSpace, 0, 0);
  $.NSGraphicsContext.saveGraphicsState;
  const ctx = $.NSGraphicsContext.graphicsContextWithBitmapImageRep(rep);
  $.NSGraphicsContext.setCurrentContext(ctx);
  ctx.imageInterpolation = $.NSImageInterpolationHigh;

  const rect = $.NSMakeRect(off, off + 10, B, B);
  const path = $.NSBezierPath.bezierPathWithRoundedRectXRadiusYRadius(rect, R, R);

  // Sombra
  $.NSGraphicsContext.saveGraphicsState;
  const sh = $.NSShadow.alloc.init;
  sh.shadowColor = $.NSColor.colorWithCalibratedWhiteAlpha(0, 0.30);
  sh.shadowOffset = $.NSMakeSize(0, -10);
  sh.shadowBlurRadius = 24;
  sh.set;
  $.NSColor.whiteColor.setFill;
  path.fill;
  $.NSGraphicsContext.restoreGraphicsState;

  // Fondo con degradado blanco -> gris muy claro
  const grad = $.NSGradient.alloc.initWithStartingColorEndingColor(
    $.NSColor.colorWithCalibratedWhiteAlpha(1.0, 1), $.NSColor.colorWithCalibratedWhiteAlpha(0.92, 1));
  grad.drawInBezierPathAngle(path, -90);

  $.NSGraphicsContext.saveGraphicsState;
  path.addClip;
  if (mode === 'fill') {
    srcImg.drawInRectFromRectOperationFraction(rect, $.NSZeroRect, $.NSCompositingOperationSourceOver, 1.0);
  } else {
    const g = B * scale, gx = off + (B - g) / 2, gy = off + 10 + (B - g) / 2;
    srcImg.drawInRectFromRectOperationFraction($.NSMakeRect(gx, gy, g, g), $.NSZeroRect, $.NSCompositingOperationSourceOver, 1.0);
  }
  $.NSGraphicsContext.restoreGraphicsState;

  // Borde fino
  $.NSColor.colorWithCalibratedWhiteAlpha(0, 0.08).setStroke;
  path.lineWidth = 2;
  path.stroke;

  $.NSGraphicsContext.restoreGraphicsState;
  const data = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $({}));
  data.writeToFileAtomically(out, true);
}

