// CoreMIDI: API MIDI 2.0 (macOS 11). Sin soporte: devuelven error y Web MIDI usa lo antiguo o falla limpio.
#include <stdint.h>
#include <stddef.h>
#define EXPORT __attribute__((visibility("default")))
#define kMIDIUnknownError (-10845)
EXPORT void *MIDIEventListInit(void *list, int32_t protocol) { (void)protocol; return list; }
EXPORT void *MIDIEventListAdd(void *list, size_t size, void *cur, uint64_t t, size_t n, const uint32_t *w) { return NULL; }
EXPORT int32_t MIDIInputPortCreateWithProtocol(uint32_t client, const void *name, int32_t proto, uint32_t *out, void *block) { if (out) *out = 0; return kMIDIUnknownError; }
EXPORT int32_t MIDISendEventList(uint32_t port, uint32_t dest, const void *list) { return kMIDIUnknownError; }
