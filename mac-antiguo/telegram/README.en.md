# Telegram on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ Telegram 7.5.3 tested on Catalina · 📚 the rest, per the vendor.** Which Telegram opens on your Mac, from **Mountain Lion** up, with Telegram's own link.

## Last Telegram version for each macOS

| macOS | Last Telegram Desktop | Official download |
|---|---|---|
| OS X 10.6 Snow Leopard / 10.7 Lion | 1.8.15 (32-bit) | `updates.tdesktop.com/tmac32/tsetup32.1.8.15.dmg` |
| OS X 10.8 Mountain Lion / 10.9 Mavericks | 1.8.15 | `updates.tdesktop.com/tmac/tsetup.1.8.15.dmg` |
| OS X 10.10 Yosemite / 10.11 El Capitan | 2.4.4 | `updates.tdesktop.com/tosx/tsetup-osx.2.4.4.dmg` |
| macOS 10.12 Sierra | 4.9.9 | `td.telegram.org/tmac/tsetup.4.9.9.dmg` |
| macOS 10.13 High Sierra / 10.14 Mojave | **Current** (7.5.3) | [telegram.org/dl/desktop/mac](https://telegram.org/dl/desktop/mac) |
| **macOS 10.15 Catalina** | **Current (7.5.3)** ✅ tested | [telegram.org/dl/desktop/mac](https://telegram.org/dl/desktop/mac) |
| macOS 11 Big Sur / 12 Monterey | Current | [telegram.org/dl/desktop/mac](https://telegram.org/dl/desktop/mac) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** from High Sierra on, the normal Telegram from telegram.org works (it needs macOS 10.13, `LSMinimumSystemVersion 10.13`). On Sierra and older, Telegram itself keeps the last version for your system on its servers; the links above are the ones on its [version history](https://telegram.org/desktop/changelog). Those old versions get no updates; we only tested the current one, on Catalina.

**The other official client, *Telegram for macOS*** (the native app from [macos.telegram.org](https://macos.telegram.org)): version 13.5.0 also needs macOS 10.13 (`LSMinimumSystemVersion 10.13`), signed by TELEGRAM MESSENGER LLP (6N38VWS5BX) and notarized. We read its data but tested Telegram Desktop.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Telegram Desktop** runs on every old Mac, from **OS X 10.8 Mountain Lion to macOS 12 Monterey**, with Telegram's own download links for old versions, and how to fix the *"can't start from here… App Translocation"* message.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ 7.5.3 tested on Catalina: installs, opens and shows *Start Messaging* |
| Source | [Telegram Desktop version history](https://telegram.org/desktop/changelog) (official links to old versions) and the app's own `Info.plist` |
| Signature | Developer ID Application: Telegram FZ-LLC (C67CF9S4VU), notarized, universal (Intel and Apple Silicon) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## How to install it on Catalina (and any macOS 10.13 or later)

1. Download it from [telegram.org/dl/desktop/mac](https://telegram.org/dl/desktop/mac) (in December 2026 that's `td-setup-mac-7.5.3.dmg`, 194 MB).
2. Open the `.dmg` and **drag Telegram to the Applications folder** in the window that appears.
3. Open **Telegram from Applications** (not from the disk image window). The first time, macOS asks *"Telegram is an app downloaded from the Internet. Are you sure you want to open it?"*: click **Open**.
4. You'll see *Telegram Desktop — Start Messaging*. Sign in with your phone as usual.

Optional, check that it's Telegram's:
```bash
codesign -dv --verbose=2 /Applications/Telegram.app 2>&1 | grep -E 'Authority=Developer|TeamIdentifier'
spctl -a -vv /Applications/Telegram.app
```
It must say **Developer ID Application: Telegram FZ-LLC (C67CF9S4VU)**, `accepted` and `source=Notarized Developer ID`.

## "Telegram Desktop can't start from here" (App Translocation)

If Telegram shows *"can't start from here… read-only temporary location (App Translocation)… Please reinstall the app"* with only a **Quit** button, macOS is running it from a hidden copy because it wasn't moved by you. **Fix:** quit, drag Telegram from the disk image to Applications with Finder, eject the disk image and open it from Applications, accepting the *Open* prompt. We got that message when the app was copied by a script; installing it by hand as above, it opened normally.

## FAQ

**Does Telegram work on macOS Catalina?**
Yes. The current Telegram Desktop (7.5.3 in December 2026) supports macOS 10.13 and later. We installed and opened it on a 2013 MacBook Pro with Catalina.

**What is the last Telegram for macOS Sierra?**
Telegram Desktop 4.9.9. Telegram links it on its own version history: td.telegram.org/tmac/tsetup.4.9.9.dmg.

**And for El Capitan or Yosemite?**
Telegram Desktop 2.4.4 (updates.tdesktop.com/tosx/tsetup-osx.2.4.4.dmg). For 10.8 and 10.9, version 1.8.15.

**Why does Telegram say "can't start from here"?**
Because macOS is running it from a temporary read-only copy (App Translocation). Drag Telegram to Applications with Finder and open it from there.

**Do I need to upgrade macOS to use Telegram?**
No. From High Sierra on the current version works, and for older systems Telegram keeps the last compatible version.

## Sources

- [Telegram Desktop version history](https://telegram.org/desktop/changelog): current releases need macOS 10.13 or later, plus the official links to v4.9.9 (10.12), v2.4.4 (10.10–10.11) and v1.8.15 (10.6–10.9)
- Checked here: `telegram.org/dl/desktop/mac` → `td.telegram.org/mac/td-setup-mac-7.5.3.dmg`, SHA-256 `b8a20a21bb48ec9d67aada4435dbe420e540dcbfd5745dae6987ba61cee8fc65`, `LSMinimumSystemVersion 10.13`, opened on macOS 10.15.7 in December 2026
