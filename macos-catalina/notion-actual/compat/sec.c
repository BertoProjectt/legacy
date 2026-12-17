// Security: SecTrustCopyCertificateChain (macOS 12) con las funciones antiguas.
#include <Security/Security.h>
__attribute__((visibility("default"))) CFArrayRef SecTrustCopyCertificateChain(SecTrustRef t) {
  CFIndex n = SecTrustGetCertificateCount(t);
  CFMutableArrayRef a = CFArrayCreateMutable(NULL, n, &kCFTypeArrayCallBacks);
#pragma clang diagnostic ignored "-Wdeprecated-declarations"
  for (CFIndex i = 0; i < n; i++) CFArrayAppendValue(a, SecTrustGetCertificateAtIndex(t, i));
  return a;
}
