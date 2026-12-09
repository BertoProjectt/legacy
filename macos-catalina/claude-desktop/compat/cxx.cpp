#include <sstream>
#include <atomic>
#include <chrono>
#include <condition_variable>
#include <cstdint>
#include <mutex>
template class std::basic_stringbuf<char>;
template class std::basic_stringstream<char>;
template class std::basic_ostringstream<char>;
template class std::basic_istringstream<char>;

// std::atomic::wait/notify de libc++ (macOS 11+). Quien espera vuelve a comprobar el valor,
// así que basta un contador por dirección y una espera con plazo corto.
namespace {
struct Slot { std::mutex m; std::condition_variable cv; std::atomic<long long> n{0}; };
Slot slots[256];
Slot &slot(const volatile void *p) { return slots[(reinterpret_cast<std::uintptr_t>(p) >> 4) & 255]; }
}
extern "C" long long cc_atomic_monitor(const volatile void *p) __asm__("__ZNSt3__123__libcpp_atomic_monitorEPVKv");
extern "C" void cc_atomic_wait(const volatile void *p, long long old) __asm__("__ZNSt3__120__libcpp_atomic_waitEPVKvx");
extern "C" void cc_notify_all(const volatile void *p) __asm__("__ZNSt3__123__cxx_atomic_notify_allEPVKv");
extern "C" void cc_notify_one(const volatile void *p) __asm__("__ZNSt3__122__cxx_atomic_notify_oneEPVKv");
extern "C" long long cc_atomic_monitor(const volatile void *p) { return slot(p).n.load(std::memory_order_seq_cst); }
extern "C" void cc_atomic_wait(const volatile void *p, long long old) {
  Slot &s = slot(p);
  std::unique_lock<std::mutex> l(s.m);
  if (s.n.load() == old) s.cv.wait_for(l, std::chrono::milliseconds(2));
}
extern "C" void cc_notify_all(const volatile void *p) {
  Slot &s = slot(p);
  { std::lock_guard<std::mutex> l(s.m); s.n.fetch_add(1); }
  s.cv.notify_all();
}
extern "C" void cc_notify_one(const volatile void *p) { cc_notify_all(p); }
