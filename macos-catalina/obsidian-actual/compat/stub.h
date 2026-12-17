// Clases de macOS 11+ que no existen en 10.15: cualquier mensaje devuelve nil/0.
#import <Foundation/Foundation.h>
#import <objc/runtime.h>
#include <stdio.h>
#include <stdlib.h>
static id compat_nil_imp(id self, SEL _cmd, ...) {
  if (getenv("CATALINA_COMPAT_LOG")) fprintf(stderr, "[compat] %s %s -> nil\n", class_getName(object_getClass(self)), sel_getName(_cmd));
  return nil;
}
#define STUBCLASS(Name, Super) \
  __attribute__((visibility("default"))) @interface Name : Super @end \
  @implementation Name \
  + (BOOL)resolveInstanceMethod:(SEL)s { class_addMethod(self, s, (IMP)compat_nil_imp, "@@:"); return YES; } \
  + (BOOL)resolveClassMethod:(SEL)s { class_addMethod(object_getClass(self), s, (IMP)compat_nil_imp, "@@:"); return YES; } \
  @end
#define EXPORT __attribute__((visibility("default")))
