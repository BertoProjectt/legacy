// VideoToolbox: claves y función de macOS 11+.
#include <CoreFoundation/CoreFoundation.h>
#define EXPORT __attribute__((visibility("default")))
EXPORT void VTRegisterSupplementalVideoDecoderIfAvailable(unsigned int codec) { (void)codec; }
EXPORT const CFStringRef kVTCompressionPropertyKey_BaseLayerFrameRateFraction = CFSTR("BaseLayerFrameRateFraction");
EXPORT const CFStringRef kVTEncodeFrameOptionKey_BaseFrameQP = CFSTR("BaseFrameQP");
EXPORT const CFStringRef kVTVideoEncoderSpecification_EnableLowLatencyRateControl = CFSTR("EnableLowLatencyRateControl");
