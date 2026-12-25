# Current Brave (1.101) on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works, without GPU acceleration.** Today's Brave on Catalina, **next to yours** and without touching it.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Current Brave needs **macOS 13 Ventura**. These scripts download the official Brave and adapt it **on your Mac** with the same method as [current Chrome](../chrome-actual/README.en.md): bridge dylibs, two sandbox rules fixed for 10.15, and a launcher. You get **"Brave Actual"** next to your usual Brave, with its own profile and keychain key, and no updater.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Fact sheet | |
|---|---|
| Status | ✅ Brave 1.101.66 (Chromium 159) opens websites, plays VP9 video and animates at 60 fps · ⚠️ no GPU: everything is drawn in software |
| Difficulty | Medium: two scripts. Builds bridge dylibs, patches the binary and signs locally (needs the Command Line Tools) |
| Source | Official Intel `.dmg` from `updates-cdn.bravesoftware.com`. The Brave Software signature (`KL8N8XSYF4`) is checked before anything is changed. No binaries are redistributed |
| Security | The sandbox **stays on** (two rules are fixed for 10.15). Loses Brave's signature. **No automatic updates**: for security fixes, run `build.sh` again. SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

Current Brave needs macOS 13. It's Chromium 159, like Chrome, so it has the same three obstacles:

1. The binary is missing macOS 11–14 functions. Brave also uses one that Chrome doesn't: macOS 14's `-[NSMenuItem allowsAutomaticKeyEquivalentLocalization]`; without it, Brave quits while building its menu.
2. Its sandbox uses two operations the 10.15 kernel doesn't know.
3. On Catalina, Chromium thinks the window is covered and freezes animations and video.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 3 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/brave-actual
bash build.sh                 # about 5 minutes -> dist/Brave Actual.app
bash install.sh               # -> /Applications/Brave Actual.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh compat/launcher.c` (press `q` to quit).

## What `build.sh` does

1. It finds the latest Intel version, downloads it and checks the Brave Software signature (`KL8N8XSYF4`).
2. It removes the updater (`BraveUpdater.app`) and the update keys in `Info.plist`.
3. It patches strings in the framework without changing its size:
   - `Brave-Browser` → `BraveActual`: its own profile in `~/Library/Application Support/BraveSoftware/BraveActual`.
   - `Brave Safe Storage` → `BrAct Safe Storage`: its own keychain key, so your Brave's key isn't touched.
   - `iokit-open-service` and `iokit-open-user-client` → `iokit-open`: the sandbox rules 10.15 understands.
4. It calls `tools/port.sh`: 20 bridge dylibs (`compat/`, with `NSMenuItem` added in `appkit.m`), relinking, `minos` 10.15 and local signing.
5. It builds `compat/launcher.c`: "Brave Actual" opens Brave with `--disable-features=MacWebContentsOcclusion`.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Launches from Applications and opens websites | ✅ |
| Animations at 60 fps | ✅ |
| VP9 video (Wikimedia) | ✅ |
| Your usual Brave and its profile | ✅ not touched |
| Keychain prompts at launch | ✅ none |
| Brave Shields, wallet, VPN, Leo | ❔ untested |
| GPU acceleration | ❌ everything is drawn in software |
| Automatic updates | 🚫 removed; run `build.sh` and `install.sh` again |

## Uninstall

```bash
mv "/Applications/Brave Actual.app" ~/.Trash/
mv "$HOME/Library/Application Support/BraveSoftware/BraveActual" ~/.Trash/   # optional: its profile
```

## FAQ

**Can I use current Brave on macOS Catalina?**
Yes. The official Brave needs macOS 13, but the scripts in this folder adapt it on your Mac with bridge dylibs. We tested it on a 2013 MacBook Pro with macOS 10.15.7: it opens websites, plays video and animates at 60 fps, without GPU acceleration.

**Does it touch my usual Brave?**
No. "Brave Actual" uses a different profile (`BraveSoftware/BraveActual`), a different keychain key and a different identifier, so both can be installed side by side.

**Is it safe?**
It uses the official Brave, with its signature checked, and the sandbox stays on. What it loses is Brave's signature and automatic updates. For security fixes, run `build.sh` again from time to time.
