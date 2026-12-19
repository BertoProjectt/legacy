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
