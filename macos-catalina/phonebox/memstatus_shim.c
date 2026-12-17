// PhoneBox on macOS 10.15: .NET 10 reads the sysctl "kern.memorystatus_level" (macOS 11+).
// This interposer provides it (percentage of available memory) so the runtime can start.
#include <sys/types.h>
#include <sys/sysctl.h>
#include <string.h>
#include <errno.h>
#include <mach/mach.h>

#define FAKE_MIB0 CTL_KERN
#define FAKE_MIB1 0x7ead

static int level(void) {
    vm_statistics64_data_t vs; mach_msg_type_number_t n = HOST_VM_INFO64_COUNT;
    if (host_statistics64(mach_host_self(), HOST_VM_INFO64, (host_info64_t)&vs, &n) != KERN_SUCCESS) return 50;
    uint64_t total = 0; size_t l = sizeof(total);
    sysctlbyname("hw.memsize", &total, &l, NULL, 0);
    vm_size_t ps = 4096; host_page_size(mach_host_self(), &ps);
    uint64_t avail = ((uint64_t)vs.free_count + vs.inactive_count + vs.purgeable_count + vs.speculative_count) * ps;
    if (!total) return 50;
    int p = (int)(avail * 100 / total);
    return p < 1 ? 1 : (p > 100 ? 100 : p);
}

static int fill(void *oldp, size_t *oldlenp) {
    int v = level();
    if (!oldp) { if (oldlenp) *oldlenp = sizeof(int); return 0; }
    if (!oldlenp || *oldlenp < sizeof(int)) { errno = ENOMEM; return -1; }
    memcpy(oldp, &v, sizeof(int)); *oldlenp = sizeof(int); return 0;
}

int my_sysctlnametomib(const char *name, int *mibp, size_t *sizep) {
    if (name && strcmp(name, "kern.memorystatus_level") == 0 && sizep) {
        if (mibp && *sizep >= 2) { mibp[0] = FAKE_MIB0; mibp[1] = FAKE_MIB1; }
        *sizep = 2; return 0;
    }
    return sysctlnametomib(name, mibp, sizep);
}

int my_sysctl(int *name, u_int namelen, void *oldp, size_t *oldlenp, void *newp, size_t newlen) {
    if (name && namelen == 2 && name[0] == FAKE_MIB0 && name[1] == FAKE_MIB1) return fill(oldp, oldlenp);
    return sysctl(name, namelen, oldp, oldlenp, newp, newlen);
}

int my_sysctlbyname(const char *n, void *oldp, size_t *oldlenp, void *newp, size_t newlen) {
    if (n && strcmp(n, "kern.memorystatus_level") == 0) return fill(oldp, oldlenp);
    return sysctlbyname(n, oldp, oldlenp, newp, newlen);
}

#define INTERPOSE(r, o) __attribute__((used)) static struct { const void *a, *b; } _i_##o \
    __attribute__((section("__DATA,__interpose"))) = { (const void *)(r), (const void *)(o) }
INTERPOSE(my_sysctlnametomib, sysctlnametomib);
INTERPOSE(my_sysctl, sysctl);
INTERPOSE(my_sysctlbyname, sysctlbyname);
