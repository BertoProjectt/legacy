// UniformTypeIdentifiers.framework (macOS 11) sobre las funciones UTType* de CoreServices de 10.15.
#import <Foundation/Foundation.h>
#import <CoreServices/CoreServices.h>
#import <AppKit/AppKit.h>
#pragma clang diagnostic ignored "-Wdeprecated-declarations"
#define EXPORT __attribute__((visibility("default")))

EXPORT @interface UTType : NSObject <NSCopying, NSSecureCoding>
@property(readonly, copy) NSString *identifier;
@end

EXPORT NSString *const UTTagClassFilenameExtension = @"public.filename-extension";
EXPORT NSString *const UTTagClassMIMEType = @"public.mime-type";

@implementation UTType { NSString *_id; }
+ (BOOL)supportsSecureCoding { return YES; }
- (instancetype)initWithIdentifier:(NSString *)i { if ((self = [super init])) _id = [i copy]; return self; }
- (instancetype)initWithCoder:(NSCoder *)c { return [self initWithIdentifier:[c decodeObjectOfClass:NSString.class forKey:@"id"]]; }
- (void)encodeWithCoder:(NSCoder *)c { [c encodeObject:_id forKey:@"id"]; }
- (id)copyWithZone:(NSZone *)z { return self; }
- (NSString *)identifier { return _id; }
- (NSString *)description { return _id; }
- (NSUInteger)hash { return _id.hash; }
- (BOOL)isEqual:(id)o { return [o isKindOfClass:UTType.class] && [((UTType *)o)->_id isEqualToString:_id]; }
+ (instancetype)typeWithIdentifier:(NSString *)i { return i ? [[self alloc] initWithIdentifier:i] : nil; }
+ (instancetype)_fromTag:(NSString *)tag cls:(NSString *)cls conf:(UTType *)c {
  if (!tag) return nil;
  CFStringRef u = UTTypeCreatePreferredIdentifierForTag((__bridge CFStringRef)cls, (__bridge CFStringRef)tag, (__bridge CFStringRef)c.identifier);
  return u ? [self typeWithIdentifier:(__bridge_transfer NSString *)u] : nil;
}
+ (instancetype)typeWithFilenameExtension:(NSString *)e { return [self _fromTag:e cls:UTTagClassFilenameExtension conf:nil]; }
+ (instancetype)typeWithFilenameExtension:(NSString *)e conformingToType:(UTType *)c { return [self _fromTag:e cls:UTTagClassFilenameExtension conf:c]; }
+ (instancetype)typeWithMIMEType:(NSString *)m { return [self _fromTag:m cls:UTTagClassMIMEType conf:nil]; }
+ (instancetype)typeWithMIMEType:(NSString *)m conformingToType:(UTType *)c { return [self _fromTag:m cls:UTTagClassMIMEType conf:c]; }
+ (instancetype)typeWithTag:(NSString *)t tagClass:(NSString *)k conformingToType:(UTType *)c { return [self _fromTag:t cls:k conf:c]; }
+ (NSArray *)typesWithTag:(NSString *)t tagClass:(NSString *)k conformingToType:(UTType *)c {
  CFArrayRef a = UTTypeCreateAllIdentifiersForTag((__bridge CFStringRef)k, (__bridge CFStringRef)t, (__bridge CFStringRef)c.identifier);
  NSMutableArray *r = [NSMutableArray array];
  for (NSString *i in (__bridge_transfer NSArray *)a) [r addObject:[self typeWithIdentifier:i]];
  return r;
}
+ (instancetype)exportedTypeWithIdentifier:(NSString *)i { return [self typeWithIdentifier:i]; }
+ (instancetype)importedTypeWithIdentifier:(NSString *)i { return [self typeWithIdentifier:i]; }
- (NSString *)_tag:(NSString *)cls { return (__bridge_transfer NSString *)UTTypeCopyPreferredTagWithClass((__bridge CFStringRef)_id, (__bridge CFStringRef)cls); }
- (NSString *)preferredFilenameExtension { return [self _tag:UTTagClassFilenameExtension]; }
- (NSString *)preferredMIMEType { return [self _tag:UTTagClassMIMEType]; }
- (NSDictionary *)tags {
  NSMutableDictionary *d = [NSMutableDictionary dictionary];
  for (NSString *k in @[UTTagClassFilenameExtension, UTTagClassMIMEType]) {
    NSArray *a = (__bridge_transfer NSArray *)UTTypeCopyAllTagsWithClass((__bridge CFStringRef)_id, (__bridge CFStringRef)k);
    if (a.count) d[k] = a;
  }
  return d;
}
- (NSString *)localizedDescription { return (__bridge_transfer NSString *)UTTypeCopyDescription((__bridge CFStringRef)_id); }
- (NSString *)version { return nil; }
- (NSURL *)referenceURL { return nil; }
- (BOOL)isDynamic { return UTTypeIsDynamic((__bridge CFStringRef)_id); }
- (BOOL)isDeclared { return UTTypeIsDeclared((__bridge CFStringRef)_id); }
- (BOOL)isPublicType { return [_id hasPrefix:@"public."]; }
- (BOOL)conformsToType:(UTType *)t { return t && UTTypeConformsTo((__bridge CFStringRef)_id, (__bridge CFStringRef)t.identifier); }
- (BOOL)isSubtypeOfType:(UTType *)t { return ![self isEqual:t] && [self conformsToType:t]; }
- (BOOL)isSupertypeOfType:(UTType *)t { return [t isSubtypeOfType:self]; }
- (NSSet *)supertypes {
  NSDictionary *d = (__bridge_transfer NSDictionary *)UTTypeCopyDeclaration((__bridge CFStringRef)_id);
  id c = d[(__bridge NSString *)kUTTypeConformsToKey]; NSMutableSet *s = [NSMutableSet set];
  for (NSString *i in ([c isKindOfClass:NSArray.class] ? c : (c ? @[c] : @[]))) [s addObject:[UTType typeWithIdentifier:i]];
  return s;
}
@end

#define T(name, ident) EXPORT UTType *name;
#define TYPES \
  T(UTTypeContent, "public.content") T(UTTypeImage, "public.image") T(UTTypeInternetLocation, "com.apple.internet-location") \
  T(UTTypeInternetShortcut, "com.microsoft.internet-shortcut") T(UTTypePNG, "public.png") T(UTTypeSVG, "public.svg-image") \
  T(UTTypeUTF8PlainText, "public.utf8-plain-text") T(UTTypeApplicationBundle, "com.apple.application-bundle") \
  T(UTTypeItem, "public.item") T(UTTypeData, "public.data") T(UTTypeText, "public.text") T(UTTypePlainText, "public.plain-text") \
  T(UTTypeURL, "public.url") T(UTTypeFileURL, "public.file-url") T(UTTypeFolder, "public.folder") T(UTTypeDirectory, "public.directory") \
  T(UTTypeJPEG, "public.jpeg") T(UTTypeHTML, "public.html") T(UTTypeJSON, "public.json") T(UTTypeApplication, "com.apple.application") \
  T(UTTypeMovie, "public.movie") T(UTTypeAudio, "public.audio") T(UTTypePDF, "com.adobe.pdf") T(UTTypeRTF, "public.rtf") \
  T(UTTypeContact, "public.contact") T(UTTypeTIFF, "public.tiff") T(UTTypeGIF, "com.compuserve.gif") T(UTTypeWebP, "org.webmproject.webp") T(UTTypeSourceCode, "public.source-code")
TYPES
#undef T
#define T(name, ident) name = [UTType typeWithIdentifier:@ident];
__attribute__((constructor)) static void uti_init(void) { TYPES }

// macOS 11: claude-native (19.x) filtra los paneles de abrir/guardar con allowedContentTypes.
@implementation NSSavePanel (CatalinaCompat)
- (NSArray *)allowedContentTypes {
  NSMutableArray *r = [NSMutableArray array];
  for (NSString *t in self.allowedFileTypes) {
    UTType *u = [t containsString:@"."] ? [UTType typeWithIdentifier:t] : [UTType typeWithFilenameExtension:t];
    if (u) [r addObject:u];
  }
  return r;
}
- (void)setAllowedContentTypes:(NSArray *)types {
  NSMutableArray *a = [NSMutableArray array];
  for (UTType *t in types) {
    [a addObject:t.identifier];
    NSString *e = [t valueForKey:@"preferredFilenameExtension"]; if (e) [a addObject:e];
  }
  self.allowedFileTypes = a.count ? a : nil;
}
@end
