# Big Sur-style app icons on macOS Catalina

🇪🇸 [Versión en español](README.md)

> **Status: ✅ works, but was reverted** (the originals were preferred). Gives third-party apps a Big Sur "squircle" icon without modifying the app.

| Fact sheet | |
|---|---|
| Status | ✅ Works (reverted) |
| Difficulty | Easy |
| Source | Only the icon changes; the app is untouched |
| Security | None, and reversible. |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

To swap an app's icon for its **newest official one** (as done for [Spotify](../spotify/README.en.md) and [Claude Desktop](../claude-desktop/README.en.md)), replace the `.icns` inside the bundle and re-sign. This page is for when **no** modern official icon exists.

- **Apple apps** (53, plus Safari): **no** — read-only system volume protected by **SIP**. Disabling SIP (`csrutil disable` from Recovery) isn't recommended.
- **Third-party apps**: yes, as a reversible custom icon; root-owned apps need an admin password.

```bash
mkdir -p src new
src() { a="$1"; ic=$(defaults read "/Applications/$a.app/Contents/Info" CFBundleIconFile); ic="${ic%.icns}.icns"; sips -s format png -Z 1024 "/Applications/$a.app/Contents/Resources/$ic" --out "src/$a.png" >/dev/null; }
for a in "Android File Transfer" AutoFirma DURecorder "DisplayLink Manager" VLC; do src "$a"; done
P=/usr/bin/python        # Catalina's Python 2 ships PyObjC (AppKit)
$P mkicon.py "src/VLC.png" "new/VLC.png" inset 0.72
$P mkicon.py "src/DURecorder.png" "new/DURecorder.png" fill 1
$P seticon.py "new/VLC.png" "/Applications/VLC.app"
killall Dock; killall Finder
# undo:
$P unseticon.py "/Applications/VLC.app"
```

Notes: JXA ([`mkicon.js`](mkicon.js)) fails building `NSMakeRect`/`NSZeroRect`, hence Python; on Catalina use `NSCompositeSourceOver` instead of `NSCompositingOperationSourceOver`. Manual undo: select app → `⌘I` → click the small icon → Delete.
