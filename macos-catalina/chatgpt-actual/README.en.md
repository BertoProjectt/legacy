# ChatGPT on macOS Catalina: the current app (26.12) on an old Mac

[Versión en español](README.md) · Just want Codex in the terminal? See [Codex on Catalina](../codex/README.en.md)

> **Status: ✅ the current app works on Catalina, without computer use.** The official one needs macOS 14, says OpenAI. On Catalina you adapt it on your own Mac with two scripts, in about 10 minutes plus the download (760 MB).

## ChatGPT on each macOS

| macOS | ChatGPT app | What to use |
|---|---|---|
| macOS 10.12 Sierra to 10.14 Mojave | Won't open | [chatgpt.com](https://chatgpt.com) in [Firefox 115 ESR](../../mac-antiguo/navegadores/README.en.md) |
| **macOS 10.15 Catalina** | **✅ The current one (26.12), adapted** | [The two scripts in this guide](#install) or chatgpt.com in current Firefox |
| macOS 11 Big Sur / 12 Monterey | The official one won't open | chatgpt.com in current Firefox |
| macOS 13 Ventura | The Intel installer accepts 13.0, but OpenAI asks for macOS 14 | [Official download](https://chatgpt.com/download/), unsupported, or the web |
| macOS 14 or later | Official | [Official download](https://chatgpt.com/download/) |

**In short:** to chat with ChatGPT, [chatgpt.com](https://chatgpt.com) in an [up-to-date browser](../../mac-antiguo/navegadores/README.en.md) is enough, with nothing to install. The app gives you its own window in the Dock, notifications and Codex.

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

## Install

You need about 3 GB free and Apple's Command Line Tools. If you don't have them, open **Terminal**, paste this and accept the window that appears:

```bash
xcode-select --install
```

**1. Download the scripts and build the app.** It takes about 6 minutes, plus a 760 MB download: it downloads ChatGPT from OpenAI, checks its signature and adapts it.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/chatgpt-actual
bash build.sh
```

**2. Install it.** When it says `Listo` (done), paste this in the same window. ChatGPT goes to Applications:

```bash
bash install.sh
```

**3. Open it** from Applications and sign in. If you already use [Codex in the terminal](../codex/README.en.md), it reuses that session (`~/.codex`) and opens signed in.

To read the scripts before running them, see them [on GitHub](https://github.com/BertoProjectt/legacy/tree/main/macos-catalina/chatgpt-actual).

## If something fails

| What you see | What to do |
|---|---|
| `xcrun: error: invalid active developer path` | The Command Line Tools are missing: `xcode-select --install` |
| `fatal: destination path 'legacy' already exists` | You already have the scripts. Update them with `cd ~/legacy && git pull` (if you downloaded them to another folder, go there) and continue with `cd macos-catalina/chatgpt-actual` |
| `build.sh: No such file or directory` | You aren't in the folder: repeat the `cd` line from step 1 |
| The download stops, or `URL inesperada` (unexpected address) | Download the [official Intel zip](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-x64-26.1218.51550.zip) yourself and give it to the script: `bash build.sh ~/Downloads/ChatGPT-darwin-x64-26.1218.51550.zip` |
| `Firma no válida` (invalid signature) or `No es de OpenAI` (not from OpenAI) | The file is incomplete or isn't the original. Delete it and download it again |
| `GPU process isn't usable` | That copy is missing the sandbox fix. Run `build.sh` and `install.sh` again |

## Why the official app won't open on Catalina

The ChatGPT app isn't native anymore: since late 2026 it's the same app as Codex, built on OpenAI's Chromium engine. The core is like Chrome and can be adapted. Its native helpers can't:

- **Computer use** (`Codex Computer Use`, `sky.node`) and the small `Hyperdrive`, `Skydive` and `Spot` windows need macOS 26 and are built with SwiftUI and modern Swift. Catalina's Swift runtime is 5.1, with no Swift Concurrency, and bridge dylibs can't fix that.
- Three other small Swift helpers: keyboard shortcuts, the audio spectrum and Launch Services.

`build.sh` removes those pieces. The rest works, but the GPU sandbox uses two rules that 10.15 doesn't know, as in Chrome. Without the fix, the app quits with `GPU process isn't usable`.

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
mv "$HOME/Library/Application Support/Codex" ~/.Trash/
```

The second line is optional: it removes the app's data. Your terminal Codex isn't touched.

## FAQ

**Can I use the ChatGPT app on macOS Catalina?**
Yes. The official app won't open on Catalina, but the scripts in this folder adapt it on your Mac. On a 2013 MacBook Pro with macOS 10.15.7 it launches, signs in and runs smoothly. It only loses computer use and two native extras.

**Can I use ChatGPT on an old Mac without installing anything?**
Yes. Open chatgpt.com in a browser that is still up to date: current Firefox from Catalina on, or Firefox 115 ESR on Sierra, High Sierra and Mojave.

**Which macOS does the ChatGPT app need?**
OpenAI asks for macOS 14. The Intel installer declares macOS 13.0 as its minimum, so on Catalina, Big Sur and Monterey the official app won't open.

**Will ChatGPT stop working on Intel Macs?**
Official support for the app on Intel ends on January 15, 2027, but OpenAI says it doesn't plan to disable what is already installed. The web version doesn't change. Details in [ChatGPT on Intel Macs](../../mac-antiguo/chatgpt-intel/README.en.md).

**Is it safe?**
The script downloads the app from OpenAI's server and checks its signature before changing anything. Everything happens on your Mac and the system isn't touched. The adapted app loses OpenAI's signature and doesn't update itself.

**What about Microsoft Teams?**
It can't be adapted this way. Current Teams is native SwiftUI and Swift 6, and it's missing about 200 symbols from the Swift runtime and SwiftUI that don't exist on 10.15. Use it in the browser with [current Chrome](../chrome-actual/README.en.md) or [current Brave](../brave-actual/README.en.md).

**Why is computer use missing?**
Because it's built with SwiftUI for macOS 26 and uses Swift Concurrency, which Catalina's Swift runtime doesn't have.

## Sources

- [OpenAI: requirements for the ChatGPT macOS app](https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app)
- [OpenAI: End of Intel Mac support](https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex)
- Minimum of the Intel installer: `LSMinimumSystemVersion` 13.0, read inside ChatGPT 26.1218

More for your Mac: [Codex on Catalina](../codex/README.en.md) · [Claude Desktop](../claude-desktop/README.en.md) · [current Chrome](../chrome-actual/README.en.md) · [every Catalina app](../README.en.md) · [ChatGPT, Gemini and Claude on other macOS versions](../../mac-antiguo/ia/README.en.md).
