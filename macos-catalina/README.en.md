# macOS 10.15 Catalina · modern apps without upgrading macOS

[Versión en español](README.md)

> **Status: ✅ tested on a real 2013 Mac.** Pick your app: every guide has the commands and how to undo them.

[On another macOS? Pick yours](../mac-antiguo/que-funciona/README.en.md) · [Download macOS Catalina](descargar-catalina/README.en.md)

> **Do you use iMessage or FaceTime?** Apple released [10.15.8](descargar-catalina/README.en.md#install-10158-before-the-end-of-january-2027) to keep them working after January 2027. You stay on Catalina.

<details class="ficha" markdown="1">
<summary>How it was tested</summary>

Guides tested on a **late-2013 MacBook Pro** (MacBookPro11,1: dual-core Intel Core i5-4278U at 2.6 GHz, 8 GB, Intel Iris, **no T2 chip / no Secure Enclave**) running **macOS 10.15.7 Catalina** (19H2026), November–December 2026. Officially this Mac can go up to Big Sur, but this repo's rule is **never upgrade the OS** (not even with OpenCore Legacy Patcher): patch the apps, find older versions, or fill in the missing APIs.

Everything in this repository, website included, was made from this very Mac, with the ported Claude Code and Claude Desktop.

</details>

## Apps

| App | Status | Version that works |
|---|---|---|
| **[Claude Code](claude-code/README.en.md)** (CLI) | ✅ | 2.1.112, which updates itself to the current native build (2.1.355) with bridge dylibs · plan B: patched to 2.1.280 |
| **[Claude Desktop](claude-desktop/README.en.md)** | ✅ | Official app 19.56994.1 ported to Electron 32 |
| **[VS Code](vscode/README.en.md)** + Claude Code extension | ✅ | VS Code 1.94.2 / 1.97.2 Intel + extension 1.0.31 |
| **[Current VS Code](vscode-actual/README.en.md)** (1.151, needs macOS 12) | ✅ | Official VS Code 1.151.0 adapted on your Mac with bridge dylibs + native Claude Code 2.x extension |
| **[Current Google Chrome](chrome-actual/README.en.md)** (159, needs macOS 13) | ✅ | Official Chrome 159 adapted on your Mac with bridge dylibs and a fixed sandbox; YouTube works, no GPU |
| **[Current Discord](discord-actual/README.en.md)** (0.0.421, needs macOS 13) | ✅ | Official Discord adapted on your Mac with bridge dylibs; a launcher adapts the voice modules it downloads |
| **[Current Obsidian](obsidian-actual/README.en.md)** (1.15, needs macOS 12) | ✅ | Official Obsidian adapted on your Mac with bridge dylibs; opens vaults and saves notes |
| **[Current Signal](signal-actual/README.en.md)** (8.38, needs macOS 13) | ✅ | Official Signal adapted on your Mac with bridge dylibs and a one-line patch; shows the QR code to link |
| **[Current Notion](notion-actual/README.en.md)** (7.48, needs macOS 13) | ✅ | Official Notion app adapted on your Mac with bridge dylibs and a launcher; opens the sign-in screen |
| **[Current Brave](brave-actual/README.en.md)** (1.101, needs macOS 13) | ✅ | Official Brave adapted on your Mac with the current-Chrome method; own profile, video and 60 fps, no GPU |
| **[Current Postman](postman-actual/README.en.md)** (12.41, needs macOS 12) | ✅ | Official Postman adapted on your Mac with bridge dylibs; sends requests even without an account |
| **[ChatGPT for Mac](chatgpt-actual/README.en.md)** (26.12, needs macOS 13) | ✅ | The official app (now the same as Codex) adapted on your Mac; Codex session, no computer use. Teams can't be done: it's SwiftUI |
| **[Current Claude Desktop](claude-desktop-actual/README.en.md)** (19.39, needs macOS 13) | ✅ | The app with its original Electron 45, adapted with bridge dylibs, next to the usual one; no computer use |
| **[DeepSeek](deepseek/README.en.md)** (no Mac chat app) | ✅ | The official chat (chat.deepseek.com) in an app of its own with Electron 32 and DeepSeek's original icon |
| **[GitHub](github/README.en.md)** (`gh` CLI and GitHub Desktop) | ✅ | `gh` 2.107.0 with a bridge + GitHub Desktop 3.4.16 |
| **[WhatsApp](whatsapp/README.en.md)** | ✅ | Official WhatsApp Web in an app built on Electron 32.3.3 (the official app needs macOS 12.1) |
| **[Spotify](spotify/README.en.md)** | ✅ | 1.2.37.701 (new icon optional) |
| **[ffmpeg](ffmpeg/README.en.md)** | ✅ | 9.0.2 via MacPorts |
| **[Codex CLI](codex/README.en.md)** (OpenAI) | ✅ | codex-cli 0.175.0 with npm |
| **[Automatic subtitles](subtitulos-vosk/README.en.md)** | ✅ | Vosk (no Whisper) |
| **[graphify + uv + Python 3.12](uv-python-graphify/README.en.md)** | ✅ | uv 0.13.10 · graphify 0.9.127 |
| **[Claude Code skills](skills-claude-code/README.en.md)** | ✅ | 53 global skills |
| **[PhoneBox](phonebox/README.en.md)** (Android phone as a desk panel) | ✅ | 0.10.20 with a bridge dylib (`kern.memorystatus_level`) |
| **[Control from your phone](control-desde-movil/README.en.md)** | ⚠️ | Remote Control yes; "Devices" no (no Secure Enclave) |
| **[Lid closed, no sleep](tapa-cerrada/README.en.md)** while Claude works | ✅ | Claude Code hooks + `pmset disablesleep`, 30 min margin after it finishes, heat, battery and 10 h limits |
| **[DisplayLink monitor](displaylink/README.en.md)** | ⚠️ | 60 Hz, stutters under CPU load |
| **[Echo Dot / Alexa](echo-dot-alexa/README.en.md)** | ✅ | Spotify Connect or Bluetooth |
| **[Big Sur-style icons](iconos-apps/README.en.md)** | ✅ (reverted) | Reversible custom icon |
| **[Gather (Gather Town)](gather/README.en.md)** | ❌ | 1.18.0 opens but can't join 2.0 spaces → use the web app |
| **[Network, DNS & TLS](red-y-dns/README.en.md)** | — | Problems and fixes |

### Other apps that work as-is on this Mac

| App | Version | Minimum macOS |
|---|---|---|
| Google Chrome | 128.0.6613.138 | 10.15 |
| Firefox | 161.0 | 10.15 |
| CapCut | 9.9.0 | 10.14 |
| LibreOffice | 7.6.2.1 | 10.15 |
| Adobe Acrobat Reader | 24.003.20180 | 10.15 |
| VLC | 3.0.8 | 10.7.5 |
| The Unarchiver | 4.3.9 | 10.13 |
| CleanMyMac X | 4.6.15 | 10.10 |
| AutoFirma | 1.7.0 | 10.8 |
| DisplayLink Manager | 1.4.0 | 10.15 ([other macOS](../mac-antiguo/displaylink/README.en.md)) |
| Command Line Tools (Xcode) | 12.4 | 10.15.4 ([other macOS](../mac-antiguo/xcode/README.en.md)) |
| LibreOffice | 25.8.7 | 10.15 ([other macOS](../mac-antiguo/libreoffice/README.en.md)) |
| Zoom Workplace | 7.2.5 | 10.15 ([other macOS](../mac-antiguo/zoom/README.en.md)) |
| Telegram Desktop | 7.5.3 | 10.13 ([other macOS](../mac-antiguo/telegram/README.en.md)) |
| Discord | 0.0.336 | 10.15 ([other macOS](../mac-antiguo/discord/README.en.md)) |
| Android File Transfer | 1.0.12 | 10.7 |
| DURecorder | 1.0.3 | 10.13 |
| Adobe Photoshop CC 2019 | — | — |

Check any app's minimum:

```bash
/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

## Recurring techniques

1. **See what it really requires.** `Info.plist` (`LSMinimumSystemVersion`) and the binary (`otool -l … | grep -A3 LC_BUILD_VERSION` → `minos`; `otool -L` → linked frameworks). Linking `UniformTypeIdentifiers` or `AVFAudio` means macOS 11+.
2. **Find the last compatible version.** There almost always is one: VS Code 1.94.2, Spotify 1.2.37.701, Claude Code 2.1.112, Gather 1.18.0, Electron 32.3.3… Best sources: GitHub releases, `update.code.visualstudio.com/<version>/…`, Homebrew's API (`formulae.brew.sh/api/cask/<app>.json`) and the **Internet Archive** (`web.archive.org/web/<timestamp>id_/<url>` returns the original file). Per-macOS tables: [Electron](../mac-antiguo/electron/README.en.md), [Xcode](../mac-antiguo/xcode/README.en.md), [Node](../mac-antiguo/node/README.en.md), [DisplayLink](../mac-antiguo/displaylink/README.en.md).
3. **Verify the signature**: `codesign -dvv App.app` (developer team) and `codesign --verify --strict` on each component.
4. **Block auto-updates**, each app in its own way: `update.mode: none` (VS Code), `DISABLE_AUTOUPDATER=1` (Claude Code), removing `SUFeedURL` (Claude Desktop), `chflags uchg` on the updater's download folder (Spotify).
5. **Few missing symbols → bridge dylibs.** A dylib that **re-exports** the system library and adds what's missing + `install_name_tool -change` + ad-hoc signing. That's how the native Claude Code for macOS 13 runs (37 symbols were missing). See [claude-desktop/compat](https://github.com/BertoProjectt/legacy/tree/main/macos-catalina/claude-desktop/compat).
6. **Electron/JS app → swap the engine.** The app's code on an older Electron, transpiled with `esbuild-wasm`, with polyfills for newer APIs.
7. **Stable signing.** An ad-hoc signature changes on every build and macOS loses permissions and keychain access. A local self-signed code-signing identity avoids that.
8. **Tools that do work on Catalina:** MacPorts (not Homebrew), `uv` for modern Python, Xcode Command Line Tools (clang 12, swift), nvm for Node.
9. **Don't:** disable SIP, bypass security controls (such as the Secure Enclave key) or install binaries from untrusted sources.

## General requirements

```bash
xcode-select --install          # clang, swift, git 2.24
sw_vers; uname -m               # 10.15.7, x86_64
```

## FAQ

**Where do I download macOS Catalina?**
From Apple's App Store, free: the installer is 10.15.7. Links, compatible Macs, USB and errors in [download macOS Catalina](descargar-catalina/README.en.md).

**Can I still use macOS Catalina in 2026?**
Yes. Apple no longer ships security patches for Catalina, but many apps still work: Firefox, Zoom, Telegram and LibreOffice open as they are, and others (Claude Code, Claude Desktop, VS Code, Chrome, Discord) work once adapted. Use a browser that still gets patches: see [browsers on an old Mac](../mac-antiguo/navegadores/README.en.md).

**Which apps work on macOS 10.15.7?**
The ones in the tables above, tested on a 2013 MacBook Pro. With no changes at all, for example, Zoom 7.2.5, Telegram 7.5.3 and LibreOffice 25.8.7. Spotify works with 1.2.37.701, VS Code with 1.97.2 and Discord with 0.0.336.

**What do I do if an app says it needs macOS 11, 12 or 13?**
There are two ways: install the last version that supports Catalina, or adapt the current one on your own Mac. Both are in the guides on this page, with the exact commands. The [table of apps per macOS](../mac-antiguo/que-funciona/README.en.md) shows the last version of each one.

**Why does Homebrew fail on Catalina?**
Homebrew no longer supports Catalina and often has to compile packages from source, which fails. On this Mac we use MacPorts for tools such as ffmpeg and uv for Python 3.12: see [ffmpeg without Homebrew](ffmpeg/README.en.md) and [Python with uv](uv-python-graphify/README.en.md).

**Do I have to change the Mac's security settings?**
No. No guide disables SIP or Gatekeeper. Adapted apps are signed on your own Mac, and the scripts that adapt them first check the signature or checksum of the original app.
