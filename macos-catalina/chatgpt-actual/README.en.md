# ChatGPT for Mac (current app, 26.12) on macOS 10.15 Catalina

[Versión en español](README.md) · Just want Codex in the terminal? See [Codex on Catalina](../codex/README.en.md)

> **Status: ✅ works, without computer use.** The official ChatGPT app, which needs macOS 13, **adapted on your Mac**.

> **On an Intel Mac?** OpenAI ends support for ChatGPT and Codex on Intel on January 15, 2027. What keeps working and what to save now: [ChatGPT on Intel Macs](../../mac-antiguo/chatgpt-intel/README.en.md).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The ChatGPT desktop app (now the same app as Codex) needs **macOS 13 Ventura**. These scripts download OpenAI's official app and adapt it **on your Mac** with bridge dylibs, like [current Chrome](../chrome-actual/README.en.md). You get **"ChatGPT"** in Applications, already signed in if you use Codex.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Fact sheet | |
|---|---|
| Status | ✅ ChatGPT 26.1215 (Chromium 159) launches, signs in and draws at 60 fps · ⚠️ no GPU · ❌ no computer use, no global shortcut and no animated Dock icon |
| Difficulty | Medium: two scripts. Builds bridge dylibs, patches the sandbox and signs locally (needs the Command Line Tools) |
| Source | Official Intel zip from `persistent.oaistatic.com`. OpenAI's signature (`2DC432GLL2`) is checked before anything is changed. No binaries are redistributed |
| Security | The sandbox **stays on** (two rules are fixed for 10.15). Loses OpenAI's signature. No automatic updates. SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

The ChatGPT app isn't native anymore: since late 2026 it's the same app as Codex, built on OpenAI's Chromium engine. The core is like Chrome and can be adapted. Its native helpers can't:

- **Computer use** (`Codex Computer Use`, `sky.node`) and the small `Hyperdrive`, `Skydive` and `Spot` windows need macOS 26 and are built with SwiftUI and modern Swift. Catalina's Swift runtime is 5.1, with no Swift Concurrency, and bridge dylibs can't fix that.
- Three other small Swift helpers: keyboard shortcuts, the audio spectrum and Launch Services.

`build.sh` removes those pieces. The rest works, but the GPU sandbox uses two rules that 10.15 doesn't know, as in Chrome. Without the fix, the app quits with `GPU process isn't usable`.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 3 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/chatgpt-actual
bash build.sh                 # about 6 minutes -> dist/ChatGPT.app
bash install.sh               # -> /Applications/ChatGPT.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh` (press `q` to quit).

If you already use [Codex in the terminal](../codex/README.en.md), the app reuses that session (`~/.codex`) and opens signed in.

## What `build.sh` does

1. It finds the latest Intel version, downloads it and checks OpenAI's signature (`2DC432GLL2`).
2. It patches the GPU sandbox in `Codex Framework` without changing its size: `iokit-open-service` and `iokit-open-user-client` → `iokit-open`.
3. It removes the helpers that can't run on 10.15 (`PORT_REMOVE`, listed in the script).
4. It calls `tools/port.sh`: bridge dylibs, relinking, `minos` 10.15, id `com.openai.codex.actual` and local signing.
5. Fixed arguments (`PORT_FLAGS`): the AppKit bridge adds `--disable-features=MacWebContentsOcclusion` at startup (`compat/args.c`), with no launcher, so macOS recognises the running app.
6. Signs the real executable with the app id: otherwise macOS does not let it send notifications.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Launches from Applications, at 60 fps | ✅ |
| Signed in (reuses the Codex session) | ✅ |
| The app's welcome screen | ✅ |
| Using the app with your account | ✅ tested by hand |
| Window buttons (close, minimise, zoom) in the right place | ✅ fixed in the AppKit bridge |
| Notifications while the app is open | ✅ the first time macOS asks: click "Allow" |
| Push notifications with the app closed | ❌ they need OpenAI's Apple entitlement, which an adapted app doesn't have |
| Computer use | ❌ removed: needs macOS 26 |
| Global quick-chat shortcut and animated Dock icon | ❌ removed |
| GPU acceleration | ❌ everything is drawn in software |
| Automatic updates | 🚫 run `build.sh` and `install.sh` again |

## Uninstall

```bash
mv "/Applications/ChatGPT.app" ~/.Trash/
mv "$HOME/Library/Application Support/Codex" ~/.Trash/   # optional: app data (your terminal Codex isn't touched)
```

## FAQ

**Can I use the ChatGPT app on macOS Catalina?**
Yes. The official app needs macOS 13, but the scripts in this folder adapt it on your Mac. We tested it on a 2013 MacBook Pro with macOS 10.15.7: it launches, signs in and runs smoothly. It only loses computer use and two native extras.

**What about Microsoft Teams?**
It can't be adapted this way. Current Teams is native SwiftUI and Swift 6, and it's missing about 200 symbols from the Swift runtime and SwiftUI that don't exist on 10.15. Use it in the browser with [current Chrome](../chrome-actual/README.en.md) or [current Brave](../brave-actual/README.en.md).

**Why is computer use missing?**
Because it's built with SwiftUI for macOS 26 and uses Swift Concurrency, which Catalina's Swift runtime doesn't have.
