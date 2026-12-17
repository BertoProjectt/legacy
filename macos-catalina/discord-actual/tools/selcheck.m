// Lista los selectores de un binario que ninguna clase cargada implementa (candidatos a API de macOS 11+).
#import <Foundation/Foundation.h>
#import <objc/runtime.h>
#include <dlfcn.h>
int main(int argc, char **argv) {
  @autoreleasepool {
    for (int i = 2; i < argc; i++) if (!dlopen(argv[i], RTLD_LAZY)) fprintf(stderr, "dlopen %s: %s\n", argv[i], dlerror());
    NSMutableSet *all = [NSMutableSet set];
    unsigned n; Class *cl = objc_copyClassList(&n);
    for (unsigned i = 0; i < n; i++) for (Class c = cl[i], m = object_getClass(cl[i]); c; c = nil) {
      Class pair[2] = {c, m};
      for (int k = 0; k < 2; k++) { unsigned mc; Method *ms = class_copyMethodList(pair[k], &mc);
        for (unsigned j = 0; j < mc; j++) [all addObject:NSStringFromSelector(method_getName(ms[j]))]; free(ms); }
    }
    unsigned pn; Protocol * __unsafe_unretained *ps = objc_copyProtocolList(&pn);
    for (unsigned i = 0; i < pn; i++) for (int req = 0; req < 2; req++) for (int inst = 0; inst < 2; inst++) {
      unsigned mc; struct objc_method_description *d = protocol_copyMethodDescriptionList(ps[i], req, inst, &mc);
      for (unsigned j = 0; j < mc; j++) [all addObject:NSStringFromSelector(d[j].name)]; free(d); }
    NSString *s = [NSString stringWithContentsOfFile:@(argv[1]) encoding:NSUTF8StringEncoding error:nil];
    for (NSString *l in [s componentsSeparatedByString:@"\n"]) if (l.length && ![all containsObject:l]) printf("%s\n", l.UTF8String);
  }
}
