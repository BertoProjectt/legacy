// libSystem: funciones de macOS 12+.
#include <spawn.h>
#include <signal.h>
#include <bsm/libbsm.h>
#include <stdio.h>
__attribute__((visibility("default"))) int posix_spawnattr_set_csm_np(posix_spawnattr_t *a, unsigned int f) { (void)a; (void)f; return 0; }
__attribute__((visibility("default"))) int proc_signal_with_audittoken(audit_token_t *t, int sig) { return kill(audit_token_to_pid(*t), sig) ? -1 : 0; }

// sysctl que no existen en 10.15 y Chromium da por hechos (PCHECK): se responden aquí.
#include <dlfcn.h>
#include <string.h>
#include <errno.h>
#include <stdint.h>
#include <fcntl.h>
#include <limits.h>
#include <unistd.h>
#include <sys/uio.h>
#include <sys/sysctl.h>
// Llamadas directas al kernel (sin dlopen: se llaman desde inicializadores y dlopen ahí se bloquea).
extern int __sysctlbyname(const char *, size_t, void *, size_t *, void *, size_t);
extern int __sysctl(int *, u_int, void *, size_t *, void *, size_t);
static int k_sbn(const char *n, void *o, size_t *l, void *nw, size_t nl) { return __sysctlbyname(n, strlen(n), o, l, nw, nl); }
typedef int (*sbn_t)(const char *, void *, size_t *, void *, size_t);
static sbn_t real_sbn(void) { return k_sbn; }
static int put_int(void *old, size_t *len, int v) {
  if (!len) { errno = EINVAL; return -1; }
  if (!old) { *len = sizeof(int); return 0; }
  if (*len < sizeof(int)) { errno = ENOMEM; return -1; }
  if (*len >= sizeof(int64_t)) { *(int64_t *)old = v; *len = sizeof(int64_t); }
  else { *(int *)old = v; *len = sizeof(int); }
  return 0;
}
// kern.memorystatus_level (macOS 11): % de memoria disponible, lo usa el GC de .NET (vsce-sign)
#include <mach/mach.h>
static int mem_level(void) {
  vm_statistics64_data_t vs; mach_msg_type_number_t n = HOST_VM_INFO64_COUNT;
  if (host_statistics64(mach_host_self(), HOST_VM_INFO64, (host_info64_t)&vs, &n) != KERN_SUCCESS) return 50;
  uint64_t total = 0; size_t l = sizeof total; real_sbn()("hw.memsize", &total, &l, NULL, 0);
  vm_size_t ps = 4096; host_page_size(mach_host_self(), &ps);
  uint64_t avail = ((uint64_t)vs.free_count + vs.inactive_count + vs.purgeable_count + vs.speculative_count) * ps;
  int p = total ? (int)(avail * 100 / total) : 50; return p < 1 ? 1 : (p > 100 ? 100 : p);
}
#define FAKE_MIB1 0x7ead
typedef int (*snm_t)(const char *, int *, size_t *);
typedef int (*sc_t)(int *, u_int, void *, size_t *, void *, size_t);
__attribute__((visibility("default"))) int sysctlnametomib(const char *name, int *mib, size_t *sz) {
  if (name && sz && !strcmp(name, "kern.memorystatus_level")) { if (mib && *sz >= 2) { mib[0] = CTL_KERN; mib[1] = FAKE_MIB1; } *sz = 2; return 0; }
  int oid[2] = {0, 3}; size_t b = *sz * sizeof(int);
  if (__sysctl(oid, 2, mib, &b, (void *)name, strlen(name)) < 0) return -1;
  *sz = b / sizeof(int); return 0;
}
__attribute__((visibility("default"))) int sysctl(int *name, u_int nl, void *old, size_t *len, void *nw, size_t nwl) {
  if (name && nl == 2 && name[0] == CTL_KERN && name[1] == FAKE_MIB1) return put_int(old, len, mem_level());
  return __sysctl(name, nl, old, len, nw, nwl);
}
__attribute__((visibility("default"))) int sysctlbyname(const char *name, void *old, size_t *len, void *nw, size_t nwlen) {
  int r = real_sbn()(name, old, len, nw, nwlen);
  if (r == 0 || errno != ENOENT || !name) return r;
  if (!strcmp(name, "sysctl.proc_translated") || !strcmp(name, "kern.hv_vmm_present")) return put_int(old, len, 0);
  if (!strcmp(name, "kern.nx")) return put_int(old, len, 1);
  if (!strcmp(name, "kern.memorystatus_level")) return put_int(old, len, mem_level());
  if (!strcmp(name, "hw.nperflevels")) return put_int(old, len, 1);
  if (!strncmp(name, "hw.perflevel0.", 14)) {  // un solo nivel = la CPU entera
    char alt[64]; snprintf(alt, sizeof alt, "hw.%s", name + 14);
    if (!strcmp(name + 14, "name")) { const char n[] = "Performance"; if (old && *len >= sizeof n) memcpy(old, n, sizeof n); *len = sizeof n; return 0; }
    return real_sbn()(alt, old, len, nw, nwlen);
  }
  errno = ENOENT; return -1;
}

// --- Lo que pide Claude Code nativo (de claude-desktop/compat/sys.c) ---
extern int __ulock_wait(uint32_t op, void *addr, uint64_t value, uint32_t timeout_us);
int __ulock_wait2(uint32_t op, void *addr, uint64_t value, uint64_t timeout_ns, uint64_t value2){
  uint64_t us = timeout_ns ? (timeout_ns + 999) / 1000 : 0;
  if (timeout_ns && us == 0) us = 1;
  if (us > UINT32_MAX) us = UINT32_MAX;
  return __ulock_wait(op, addr, value, (uint32_t)us);
}
int posix_spawn_file_actions_addfchdir(posix_spawn_file_actions_t *fa, int fd){
  char p[PATH_MAX];
  if (fcntl(fd, F_GETPATH, p) == -1) return errno;
  return posix_spawn_file_actions_addchdir_np(fa, p);
}
static ssize_t do_pv(int w, int fd, const struct iovec *iov, int n, off_t off){
  ssize_t t = 0;
  for (int i = 0; i < n; i++){
    size_t len = iov[i].iov_len, done = 0;
    while (done < len){
      ssize_t r = w ? pwrite(fd, (char*)iov[i].iov_base + done, len - done, off + t)
                    : pread(fd, (char*)iov[i].iov_base + done, len - done, off + t);
      if (r < 0) return t ? t : -1;
      if (r == 0) return t;
      done += r; t += r;
    }
  }
  return t;
}
ssize_t cc_preadv(int fd, const struct iovec *v, int n, off_t o) __asm__("_preadv$NOCANCEL");
ssize_t cc_preadv(int fd, const struct iovec *v, int n, off_t o){ return do_pv(0, fd, v, n, o); }
ssize_t cc_pwritev(int fd, const struct iovec *v, int n, off_t o) __asm__("_pwritev$NOCANCEL");
ssize_t cc_pwritev(int fd, const struct iovec *v, int n, off_t o){ return do_pv(1, fd, v, n, o); }
ssize_t cc_preadv2(int fd, const struct iovec *v, int n, off_t o) __asm__("_preadv");
ssize_t cc_preadv2(int fd, const struct iovec *v, int n, off_t o){ return do_pv(0, fd, v, n, o); }
ssize_t cc_pwritev2(int fd, const struct iovec *v, int n, off_t o) __asm__("_pwritev");
ssize_t cc_pwritev2(int fd, const struct iovec *v, int n, off_t o){ return do_pv(1, fd, v, n, o); }

// macOS 11.3: token de identidad de tarea. Chromium lo usa solo como comprobación extra.
#include <mach/mach.h>
__attribute__((visibility("default"))) kern_return_t task_create_identity_token(task_t t, mach_port_t *tok) { (void)t; if (tok) *tok = MACH_PORT_NULL; return KERN_NOT_SUPPORTED; }
__attribute__((visibility("default"))) kern_return_t task_identity_token_get_task_port(mach_port_t tok, int flavor, mach_port_t *p) { (void)tok; (void)flavor; if (p) *p = MACH_PORT_NULL; return KERN_NOT_SUPPORTED; }
