// CoreVideo: CVBufferCopyAttachment / CVBufferHasAttachment (macOS 12).
#include <CoreVideo/CoreVideo.h>
#define EXPORT __attribute__((visibility("default")))
EXPORT CFTypeRef CVBufferCopyAttachment(CVBufferRef b, CFStringRef k, CVAttachmentMode *m) {
  CFTypeRef v = CVBufferGetAttachment(b, k, m); return v ? CFRetain(v) : NULL; }
EXPORT Boolean CVBufferHasAttachment(CVBufferRef b, CFStringRef k) { return CVBufferGetAttachment(b, k, NULL) != NULL; }
EXPORT const CFStringRef kCVImageBufferAmbientViewingEnvironmentKey = CFSTR("AmbientViewingEnvironment");
EXPORT Boolean CVIsCompressedPixelFormatAvailable(OSType f) { (void)f; return false; }
