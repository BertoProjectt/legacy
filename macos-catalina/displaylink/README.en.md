# DisplayLink USB monitor on macOS 10.15 Catalina — real refresh rate and lag

🇪🇸 [Versión en español](README.md)

> **Status: ⚠️ works, with stutter.** ASUS MB169B+ over USB 3 with DisplayLink Manager 1.4.0: 1920×1080 at 60 Hz, but the cursor feels like "24 fps" when the CPU is busy.

| Fact sheet | |
|---|---|
| Status | ⚠️ Works, with stutter |
| Difficulty | Easy |
| Source | Official DisplayLink Manager 1.4.0 driver |
| Security | Needs Screen Recording permission, as on any Mac. |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

`system_profiler SPDisplaysDataType` doesn't list DisplayLink screens. Use CoreGraphics:

```bash
cat > /tmp/hz.swift <<'EOF'
import CoreGraphics
var n: UInt32 = 0; CGGetOnlineDisplayList(16, nil, &n)
var ids = [CGDirectDisplayID](repeating: 0, count: Int(n)); CGGetOnlineDisplayList(n, &ids, &n)
for d in ids { if let m = CGDisplayCopyDisplayMode(d) { print(d, CGDisplayIsBuiltin(d) != 0 ? "internal" : "external", m.width, "x", m.height, m.refreshRate, "Hz") } }
EOF
swift /tmp/hz.swift      # external 1920 x 1080 60.0 Hz
system_profiler SPUSBDataType | grep -i -B12 "0x17e9"
```

**Why it stutters:** DisplayLink compresses every frame on the **CPU**; a dual-core 2014 i5 with a busy browser can't keep up.

**What helps:** close heavy browser tabs (Safari uses less than Firefox here); System Preferences → Accessibility → Display → Reduce transparency + Reduce motion (`defaults write com.apple.universalaccess …` fails with `Could not write domain`); update DisplayLink Manager; plug directly into USB 3; keep video on the built-in screen; for real 60 fps use Thunderbolt / Mini DisplayPort.
