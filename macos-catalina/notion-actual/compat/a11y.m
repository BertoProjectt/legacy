// Accessibility.framework no existe en 10.15.
#import "stub.h"
STUBCLASS(AXCustomContent, NSObject)
EXPORT NSString *const AXPrefersNonBlinkingTextInsertionIndicatorDidChangeNotification = @"AXPrefersNonBlinkingTextInsertionIndicatorDidChangeNotification";
EXPORT BOOL AXPrefersNonBlinkingTextInsertionIndicator(void) { return NO; }
