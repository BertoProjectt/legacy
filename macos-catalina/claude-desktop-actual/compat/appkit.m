// AppKit: API de macOS 11 que Chromium/Electron llama sin comprobar versión.
#import <AppKit/AppKit.h>
#import <CoreServices/CoreServices.h>
#pragma clang diagnostic ignored "-Wdeprecated-declarations"
#import "stub.h"
@class UTType;
STUBCLASS(NSImageSymbolConfiguration, NSObject)
STUBCLASS(NSPreviewRepresentingActivityItem, NSObject)

@implementation NSSavePanel (CatalinaCompat)
- (NSArray *)allowedContentTypes {
  NSMutableArray *r = [NSMutableArray array]; Class U = NSClassFromString(@"UTType");
  for (NSString *t in self.allowedFileTypes) [r addObject:[U performSelector:@selector(typeWithIdentifier:) withObject:t]];
  return r;
}
- (void)setAllowedContentTypes:(NSArray *)types {
  NSMutableArray *a = [NSMutableArray array];
  for (id t in types) { NSString *i = [t valueForKey:@"identifier"]; if (i) [a addObject:i];
    NSString *e = [t valueForKey:@"preferredFilenameExtension"]; if (e) [a addObject:e]; }
  self.allowedFileTypes = a.count ? a : nil;
}
@end

@implementation NSImage (CatalinaCompat)
+ (instancetype)imageWithSystemSymbolName:(NSString *)n accessibilityDescription:(NSString *)d { return nil; }
+ (instancetype)imageWithSymbolName:(NSString *)n variableValue:(double)v { return nil; }
- (NSImage *)imageWithSymbolConfiguration:(id)c { return self; }
@end

// macOS 12: frecuencia de refresco y zona segura de la pantalla.
@implementation NSScreen (CatalinaCompat)
- (NSInteger)maximumFramesPerSecond { return 60; }
- (NSTimeInterval)minimumRefreshInterval { return 1.0 / 60; }
- (NSTimeInterval)maximumRefreshInterval { return 1.0 / 60; }
- (NSTimeInterval)displayUpdateGranularity { return 0; }
- (NSEdgeInsets)safeAreaInsets { return NSEdgeInsetsMake(0, 0, 0, 0); }
- (NSRect)auxiliaryTopLeftArea { return NSZeroRect; }
- (NSRect)auxiliaryTopRightArea { return NSZeroRect; }
@end

// macOS 11: estilos de barra de título / herramientas y subtítulo.
@implementation NSWindow (CatalinaCompat)
- (NSInteger)titlebarSeparatorStyle { return 0; }
- (void)setTitlebarSeparatorStyle:(NSInteger)s {}
- (NSInteger)toolbarStyle { return 0; }
- (void)setToolbarStyle:(NSInteger)s {}
- (NSString *)subtitle { return @""; }
- (void)setSubtitle:(NSString *)s {}
@end

@implementation NSAppearance (CatalinaCompat)
- (void)performAsCurrentDrawingAppearance:(void (^)(void))block {
  NSAppearance *old = NSAppearance.currentAppearance;
  NSAppearance.currentAppearance = self; if (block) block(); NSAppearance.currentAppearance = old;
}
@end

@implementation NSWorkspace (CatalinaCompat)
- (NSArray<NSURL *> *)URLsForApplicationsToOpenURL:(NSURL *)url {
  NSArray *a = (__bridge_transfer NSArray *)LSCopyApplicationURLsForURL((__bridge CFURLRef)url, kLSRolesAll);
  return a ?: @[];
}
- (NSURL *)URLForApplicationToOpenContentType:(id)t {
  NSString *i = [t valueForKey:@"identifier"]; if (!i) return nil;
  NSArray *a = (__bridge_transfer NSArray *)LSCopyAllRoleHandlersForContentType((__bridge CFStringRef)i, kLSRolesAll);
  return a.count ? [self URLForApplicationWithBundleIdentifier:a[0]] : nil;
}
- (NSImage *)iconForContentType:(id)t { NSString *i = [t valueForKey:@"identifier"]; return [self iconForFileType:i ?: @"public.data"]; }
@end

// macOS 14: Brave (Chromium) lo consulta al montar el menú
@implementation NSMenuItem (CatalinaCompat)
- (BOOL)allowsAutomaticKeyEquivalentLocalization { return YES; }
- (void)setAllowsAutomaticKeyEquivalentLocalization:(BOOL)v { }
- (BOOL)allowsAutomaticKeyEquivalentMirroring { return YES; }
- (void)setAllowsAutomaticKeyEquivalentMirroring:(BOOL)v { }
@end
// Catalina: Electron (trafficLightPosition) coloca los botones de la ventana contando con la barra de título
// más alta de macOS 11+. En 10.15 la barra mide 22 pt y los botones quedan cortados por arriba. Si un botón
// estándar cae por encima de la barra (y < 0), se agranda la barra para que quepa centrado, como en el original.
static char kBase, kNeed;
static void tl_install(void) {
  Class cc = NSClassFromString(@"NSTitlebarContainerView"); if (!cc) return;
  { SEL sel = @selector(setFrame:); Method om = class_getInstanceMethod(cc, sel); IMP o = method_getImplementation(om);
    IMP n = imp_implementationWithBlock(^(NSView *self, NSRect r) {
      objc_setAssociatedObject(self, &kBase, @(r.size.height), OBJC_ASSOCIATION_RETAIN_NONATOMIC);
      CGFloat need = [objc_getAssociatedObject(self, &kNeed) doubleValue];
      if (need > r.size.height) { r.origin.y -= need - r.size.height; r.size.height = need; }
      ((void (*)(id, SEL, NSRect))o)(self, sel, r); });
    if (!class_addMethod(cc, sel, n, method_getTypeEncoding(om))) method_setImplementation(om, n); }
  for (NSString *name in @[@"_NSThemeCloseWidget", @"_NSThemeWidget", @"_NSThemeZoomWidget"]) {
    Class bc = NSClassFromString(name); if (!bc) continue;
    SEL sel = @selector(setFrameOrigin:); Method om = class_getInstanceMethod(bc, sel); IMP o = method_getImplementation(om);
    IMP n = imp_implementationWithBlock(^(NSView *self, NSPoint p) {
      NSView *cv = self.superview.superview;
      if (p.y < 0 && [cv isKindOfClass:cc]) {
        NSNumber *b = objc_getAssociatedObject(cv, &kBase);
        CGFloat base = b ? b.doubleValue : NSHeight(cv.frame), bh = NSHeight(self.frame);
        CGFloat m = base - bh - p.y, need = bh + 2 * m;
        if (need > NSHeight(cv.frame)) {
          objc_setAssociatedObject(cv, &kNeed, @(need), OBJC_ASSOCIATION_RETAIN_NONATOMIC);
          NSRect r = cv.frame; r.size.height = base; r.origin.y = NSMaxY(cv.frame) - base; [cv setFrame:r];
        }
        p.y = NSHeight(cv.frame) - bh - m;
      }
      ((void (*)(id, SEL, NSPoint))o)(self, sel, p); });
    if (!class_addMethod(bc, sel, n, method_getTypeEncoding(om))) method_setImplementation(om, n);
  }
}
__attribute__((constructor)) static void tl_init(void) { tl_install(); }
