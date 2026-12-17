// IOKit: kIOMainPortDefault (macOS 12) es el antiguo kIOMasterPortDefault (0).
#include <mach/mach.h>
__attribute__((visibility("default"))) const mach_port_t kIOMainPortDefault = MACH_PORT_NULL;
