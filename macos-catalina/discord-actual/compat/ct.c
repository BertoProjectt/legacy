// CoreText: CTFontCopyVariationAxesInternal (macOS 13) = CTFontCopyVariationAxes.
#include <CoreText/CoreText.h>
__attribute__((visibility("default"))) CFArrayRef CTFontCopyVariationAxesInternal(CTFontRef f) { return CTFontCopyVariationAxes(f); }
