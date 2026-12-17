// Lanzador de Google Chrome Actual: arranca el binario real con
// --disable-features=MacWebContentsOcclusion. En 10.15 el detector de oclusión de
// Chrome 159 cree que la ventana está tapada y congela requestAnimationFrame y el vídeo.
#include <mach-o/dyld.h>
#include <libgen.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
int main(int argc, char **argv) {
  char self[4096]; uint32_t n = sizeof self;
  if (_NSGetExecutablePath(self, &n) != 0) return 1;
  char real[4200]; snprintf(real, sizeof real, "%s/Google Chrome", dirname(self));
  char **a = calloc(argc + 2, sizeof *a);
  a[0] = argv[0]; a[1] = "--disable-features=MacWebContentsOcclusion";
  for (int i = 1; i < argc; i++) a[i + 1] = argv[i];
  execv(real, a);
  perror("execv"); return 1;
}
