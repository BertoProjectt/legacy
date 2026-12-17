#import "stub.h"
STUBCLASS(MTLBlitPassDescriptor, NSObject)
STUBCLASS(MTLComputePassDescriptor, NSObject)

// macOS 11: codificadores con descriptor y capacidades nuevas del dispositivo.
@protocol CompatCB
- (id)computeCommandEncoder;
- (id)blitCommandEncoder;
@end
@implementation NSObject (CatalinaCompatMetal)
- (id)computeCommandEncoderWithDescriptor:(id)d { return [(id<CompatCB>)self computeCommandEncoder]; }
- (id)blitCommandEncoderWithDescriptor:(id)d { return [(id<CompatCB>)self blitCommandEncoder]; }
- (BOOL)supports32BitFloatFiltering { return NO; }
- (BOOL)supportsCounterSampling:(NSUInteger)p { return NO; }
@end
