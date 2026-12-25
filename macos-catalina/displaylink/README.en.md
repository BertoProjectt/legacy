# DisplayLink USB monitor on macOS 10.15 Catalina — real refresh rate and lag

[Versión en español](README.md)

> **Status: ⚠️ works, with some stutter.** A USB monitor at **1920×1080 and 60 Hz** with DisplayLink Manager 1.4.0.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

ASUS MB169B+ over USB 3 with DisplayLink Manager 1.4.0: 1920×1080 at 60 Hz, but the cursor feels like "24 fps" when the CPU is busy.

| Fact sheet | |
|---|---|
| Status | ⚠️ Works, with stutter |
| Difficulty | Easy |
| Source | Official DisplayLink Manager 1.4.0 driver |
| Security | Needs Screen Recording permission, as on any Mac. |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

On another macOS? See [the DisplayLink driver for each macOS](../../mac-antiguo/displaylink/README.en.md), with the SHA-256 of every official installer.

> **If you need the lid closed:** the official 1.4 notes say Intel Macs get no lid-closed (clamshell) mode. For that, the support note that comes with these drivers recommends the classic **DisplayLink 5.2.5** driver on Catalina (not tested by us).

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

## FAQ

**Which DisplayLink driver works on macOS Catalina?**
DisplayLink Manager 1.4.0 (120), which needs macOS 10.15. It's the one we tested on a 2013 MacBook Pro with 10.15.7 and an ASUS MB169B+ USB monitor.

**Why does a DisplayLink monitor stutter on an old Mac?**
DisplayLink compresses the picture with the CPU and sends it over USB. With a 2013 dual-core processor, when the CPU is busy the cursor and motion feel jumpy, even though the monitor runs at 60 Hz.

**How do I see the real refresh rate of a DisplayLink monitor?**
system_profiler doesn't list it. Use the small Swift script in this guide, which asks CoreGraphics for each display's resolution and Hz.

**Does it work with the laptop lid closed?**
Not with DisplayLink Manager 1.4: its notes say Intel Macs get no lid-closed mode. The classic 5.2.5 driver had it.
