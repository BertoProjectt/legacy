# Current Postman (12.41) on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works.** Today's official Postman, **adapted on your Mac**. It works even without an account.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Current Postman needs **macOS 12 Monterey**. These scripts download the official Postman and adapt it **on your Mac** with bridge dylibs, the same kit as [current Notion](../notion-actual/README.en.md). You get **"Postman"** in Applications, and you can send requests with it even without an account.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Fact sheet | |
|---|---|
| Status | ✅ Postman 12.41.2 · Electron 38.8 · opens, works without an account (lightweight client) and sends HTTP requests · ⚠️ no GPU |
| Difficulty | Medium: two scripts. Builds bridge dylibs and signs locally (needs the Command Line Tools) |
| Source | Official Intel zip from `dl.pstmn.io`. The Postman, Inc. signature (`H7H8Q7M5CK`) is checked before anything is changed. No binaries are redistributed |
| Security | Loses Postman's signature. No automatic updates. SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

The Postman you download today needs macOS 12. On Catalina there are two obstacles:

1. Its Electron is missing macOS 11–12 functions. One of them is an Objective-C method, `-[NSScreen minimumRefreshInterval]`; without it the app quits at launch with `unrecognized selector`. Because it isn't a symbol, the linker can't spot it, so `tools/relink.py` now always adds the AppKit bridge, which supplies those methods, to every binary that uses AppKit.
2. On Catalina, Chromium thinks the window is covered and doesn't draw it.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 2 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/postman-actual
bash build.sh                 # about 4 minutes -> dist/Postman.app
bash install.sh               # -> /Applications/Postman.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh tools/port.sh` (press `q` to quit).

Open **Postman** from Applications. Sign in, or click **Continue without an account → Open Lightweight API Client** to use it without an account.

## What `build.sh` does

1. It downloads the latest Intel zip (`dl.pstmn.io/download/latest/osx_64`) and checks Postman's signature (`H7H8Q7M5CK`).
2. It calls `tools/port.sh`, this repo's generic adapter for Electron apps:
   - It keeps only the Intel part and removes the signatures (`tools/unsign.py` when `codesign` can't).
   - It builds 20 bridge dylibs (`compat/`), relinks and lowers `minos` to 10.15.
   - It changes the id to `com.postmanlabs.mac.actual` and signs locally.
3. **Fixed arguments** (`PORT_FLAGS`): the AppKit bridge opens Postman with `--disable-features=MacWebContentsOcclusion` (`compat/args.c`), with no launcher.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Launches from Applications, at 60 fps | ✅ |
| Lightweight client without an account | ✅ |
| Sending a GET to `postman-echo.com` and seeing the response (200 OK) | ✅ |
| Signing in, collections, workspaces, Postbot | ❔ untested: we didn't sign in |
| GPU acceleration | ❌ everything is drawn in software |
| Automatic updates | 🚫 the new version would arrive unadapted. To update, run `build.sh` and `install.sh` again |

## Uninstall

```bash
mv "/Applications/Postman.app" ~/.Trash/
# Optional: settings and history on this computer
mv "$HOME/Library/Application Support/Postman" ~/.Trash/
```

## FAQ

**Can I use Postman on macOS Catalina?**
Yes. The official Postman needs macOS 12, but the scripts in this folder adapt it on your Mac with bridge dylibs. We tested it on a 2013 MacBook Pro with macOS 10.15.7: it opens, works without an account and sends HTTP requests.

**Do I need a Postman account?**
No. Without an account you can use the Lightweight API Client to send requests and see the responses. Collections and workspaces do need an account.

**Why did it quit right after opening?**
Because Postman calls `-[NSScreen minimumRefreshInterval]`, which doesn't exist before macOS 12. The AppKit bridge (`compat/appkit.m`) adds it, and `tools/relink.py` loads it into every binary that uses AppKit.

**How do I update?**
Run `build.sh` and `install.sh` again: they always download the latest Postman.
