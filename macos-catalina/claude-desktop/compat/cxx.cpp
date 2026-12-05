// libc++ bridge for macOS 10.15: symbols that newer binaries (built for macOS 13) expect from
// /usr/lib/libc++.1.dylib but Catalina's libc++ doesn't export. The dylib re-exports the system
// libc++ (-Wl,-reexport_library) and adds only these.
#include <sstream>
#include <mutex>
#include <condition_variable>
#include <chrono>
#include <cstdint>

// String streams: vtables, VTTs and members (Claude Code 2.1.330+, ostringstream since 2.1.337)
template class std::basic_stringbuf<char>;
template class std::basic_stringstream<char>;
template class std::basic_ostringstream<char>;
template class std::basic_istringstream<char>;

// C++20 atomic wait/notify support (libc++ added these in macOS 11). Same contract as libc++:
// monitor() returns a ticket for the address, wait() blocks while the ticket is unchanged,
// notify_all() bumps the ticket and wakes every waiter. Callers re-check their atomic value
// after waking, so an early return is always safe.
namespace {
struct Bucket {
  std::mutex m;
  std::condition_variable cv;
  long long ticket = 0;
};
Bucket table[256];
Bucket &bucket(const volatile void *p) {
  return table[(reinterpret_cast<std::uintptr_t>(p) >> 4) & 255];
}
}

extern "C" long long legacy_atomic_monitor(const volatile void *p)
    __asm__("__ZNSt3__123__libcpp_atomic_monitorEPVKv");
extern "C" void legacy_atomic_wait(const volatile void *p, long long old)
    __asm__("__ZNSt3__120__libcpp_atomic_waitEPVKvx");
extern "C" void legacy_atomic_notify_all(const volatile void *p)
    __asm__("__ZNSt3__123__cxx_atomic_notify_allEPVKv");
extern "C" void legacy_atomic_notify_one(const volatile void *p)
    __asm__("__ZNSt3__122__cxx_atomic_notify_oneEPVKv");

extern "C" __attribute__((visibility("default"))) long long legacy_atomic_monitor(const volatile void *p) {
  Bucket &b = bucket(p);
  std::lock_guard<std::mutex> l(b.m);
  return b.ticket;
}

extern "C" __attribute__((visibility("default"))) void legacy_atomic_wait(const volatile void *p, long long old) {
  Bucket &b = bucket(p);
  std::unique_lock<std::mutex> l(b.m);
  // bounded wait: a missed wake-up only costs a few milliseconds
  b.cv.wait_for(l, std::chrono::milliseconds(20), [&] { return b.ticket != old; });
}

extern "C" __attribute__((visibility("default"))) void legacy_atomic_notify_all(const volatile void *p) {
  Bucket &b = bucket(p);
  { std::lock_guard<std::mutex> l(b.m); ++b.ticket; }
  b.cv.notify_all();
}

extern "C" __attribute__((visibility("default"))) void legacy_atomic_notify_one(const volatile void *p) {
  legacy_atomic_notify_all(p); // waking everyone is correct, just less efficient
}
