// Catalina: añade a la app los argumentos de la clave CatalinaArgs de Info.plist, sin lanzador
// (con un lanzador, macOS no reconoce la app abierta: se pierden los enlaces como notion:// y las notificaciones).
// Al cargar, cambia en el ejecutable principal el puntero a ElectronMain o ChromeMain por my_main, que añade
// los argumentos y llama a la función de verdad. Solo toca el ejecutable principal: si no importa ninguna de
// las dos (otros procesos que cargan este puente), no hace nada.
#include <CoreFoundation/CoreFoundation.h>
#include <mach-o/dyld.h>
#include <mach-o/loader.h>
#include <mach-o/nlist.h>
#include <dlfcn.h>
#include <stdlib.h>
#include <string.h>
#include <sys/mman.h>
#include <unistd.h>

typedef int (*main_fn)(int, char **);
static main_fn real_main;

static int my_main(int argc, char *argv[]) {
  CFArrayRef a = CFBundleGetValueForInfoDictionaryKey(CFBundleGetMainBundle(), CFSTR("CatalinaArgs"));
  if (!a || CFGetTypeID(a) != CFArrayGetTypeID() || CFArrayGetCount(a) == 0) return real_main(argc, argv);
  CFIndex n = CFArrayGetCount(a); char **v = calloc(argc + n + 1, sizeof(char *)); int k = 0;
  v[k++] = argv[0];
  for (CFIndex i = 0; i < n; i++) { CFStringRef s = CFArrayGetValueAtIndex(a, i); char b[1024];
    if (CFGetTypeID(s) == CFStringGetTypeID() && CFStringGetCString(s, b, sizeof b, kCFStringEncodingUTF8)) v[k++] = strdup(b); }
  for (int i = 1; i < argc; i++) v[k++] = argv[i];
  return real_main(k, v);
}

__attribute__((constructor)) static void args_init(void) {
  const struct mach_header_64 *mh = (const struct mach_header_64 *)_dyld_get_image_header(0);
  intptr_t slide = _dyld_get_image_vmaddr_slide(0);
  if (!mh || mh->magic != MH_MAGIC_64) return;
  const struct segment_command_64 *linkedit = NULL; const struct symtab_command *st = NULL; const struct dysymtab_command *dst = NULL;
  const struct load_command *lc = (const void *)(mh + 1);
  for (uint32_t i = 0; i < mh->ncmds; i++, lc = (const void *)((const char *)lc + lc->cmdsize)) {
    if (lc->cmd == LC_SEGMENT_64 && !strcmp(((const struct segment_command_64 *)lc)->segname, SEG_LINKEDIT)) linkedit = (const void *)lc;
    else if (lc->cmd == LC_SYMTAB) st = (const void *)lc;
    else if (lc->cmd == LC_DYSYMTAB) dst = (const void *)lc;
  }
  if (!linkedit || !st || !dst) return;
  uintptr_t base = (uintptr_t)slide + linkedit->vmaddr - linkedit->fileoff;
  const struct nlist_64 *syms = (const void *)(base + st->symoff);
  const char *strs = (const char *)(base + st->stroff);
  const uint32_t *ind = (const uint32_t *)(base + dst->indirectsymoff);
  lc = (const void *)(mh + 1);
  for (uint32_t i = 0; i < mh->ncmds; i++, lc = (const void *)((const char *)lc + lc->cmdsize)) {
    if (lc->cmd != LC_SEGMENT_64) continue;
    const struct segment_command_64 *seg = (const void *)lc;
    const struct section_64 *sec = (const void *)(seg + 1);
    for (uint32_t j = 0; j < seg->nsects; j++, sec++) {
      uint32_t t = sec->flags & SECTION_TYPE;
      if (t != S_LAZY_SYMBOL_POINTERS && t != S_NON_LAZY_SYMBOL_POINTERS) continue;
      void **ptrs = (void **)((uintptr_t)slide + sec->addr);
      for (uint64_t p = 0; p < sec->size / sizeof(void *); p++) {
        uint32_t si = ind[sec->reserved1 + p];
        if (si & (INDIRECT_SYMBOL_ABS | INDIRECT_SYMBOL_LOCAL)) continue;
        const char *name = strs + syms[si].n_un.n_strx;
        if (strcmp(name, "_ElectronMain") && strcmp(name, "_ChromeMain")) continue;
        real_main = (main_fn)dlsym(RTLD_DEFAULT, name + 1);
        if (!real_main) return;
        uintptr_t pg = (uintptr_t)&ptrs[p] & ~(uintptr_t)(getpagesize() - 1);
        mprotect((void *)pg, getpagesize(), PROT_READ | PROT_WRITE);
        ptrs[p] = (void *)my_main;
        return;
      }
    }
  }
}
