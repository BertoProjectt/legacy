// CoreGraphics: permiso de captura de pantalla (macOS 11) y espacios de color BT.2100.
#include <CoreGraphics/CoreGraphics.h>
#include <stdbool.h>
#define EXPORT __attribute__((visibility("default")))
EXPORT bool CGPreflightScreenCaptureAccess(void) { return true; }
EXPORT bool CGRequestScreenCaptureAccess(void) { return true; }
EXPORT const CFStringRef kCGColorSpaceITUR_2100_HLG = CFSTR("kCGColorSpaceITUR_2020_HLG");
EXPORT const CFStringRef kCGColorSpaceITUR_2100_PQ = CFSTR("kCGColorSpaceITUR_2020_PQ");
