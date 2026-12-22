# macOS 10.15 Catalina · modern apps without upgrading macOS

🇪🇸 [Versión en español](README.md)

Guides tested on a **late-2013 MacBook Pro** (MacBookPro11,1: dual-core Intel Core i5-4278U at 2.6 GHz, 8 GB, Intel Iris, **no T2 chip / no Secure Enclave**) running **macOS 10.15.7 Catalina** (19H2026), November–December 2026. Officially this Mac can go up to Big Sur, but this repo's rule is **never upgrade the OS** (not even with OpenCore Legacy Patcher): patch the apps, find older versions, or fill in the missing APIs.

> Everything in this repository, website included, was made from this very Mac, with the ported Claude Code and Claude Desktop.

> On another macOS version (High Sierra, Mojave, Big Sur, Monterey)? See [what runs on your Mac: pick your macOS](../mac-antiguo/que-funciona/README.en.md).

## Apps

| App | Status | Version that works | Guide |
|---|---|---|---|
| **Claude Code** (CLI) | ✅ | 2.1.112, which updates itself to the current native build (2.1.355) with bridge dylibs · plan B: patched to 2.1.280 | [claude-code](claude-code/README.en.md) |
| **Claude Desktop** | ✅ | Official app 19.56994.1 ported to Electron 32 | [claude-desktop](claude-desktop/README.en.md) |
| **VS Code** + Claude Code extension | ✅ | VS Code 1.94.2 / 1.97.2 Intel + extension 1.0.31 | [vscode](vscode/README.en.md) |
| **Current VS Code** (1.151, needs macOS 12) | ✅ validated | Official VS Code 1.151.0 adapted on your Mac with bridge dylibs + native Claude Code 2.x extension | [vscode-actual](vscode-actual/README.en.md) |
| **Current Google Chrome** (159, needs macOS 13) | ✅ | Official Chrome 159 adapted on your Mac with bridge dylibs and a fixed sandbox; YouTube works, no GPU | [chrome-actual](chrome-actual/README.en.md) |
| **Current Discord** (0.0.421, needs macOS 13) | ✅ | Official Discord adapted on your Mac with bridge dylibs; a launcher adapts the voice modules it downloads | [discord-actual](discord-actual/README.en.md) |
| **Current Obsidian** (1.15, needs macOS 12) | ✅ validated | Official Obsidian adapted on your Mac with bridge dylibs; opens vaults and saves notes | [obsidian-actual](obsidian-actual/README.en.md) |
| **Current Signal** (8.38, needs macOS 13) | ✅ validated | Official Signal adapted on your Mac with bridge dylibs and a one-line patch; shows the QR code to link | [signal-actual](signal-actual/README.en.md) |
| **Current Notion** (7.48, needs macOS 13) | ✅ validated | Official Notion app adapted on your Mac with bridge dylibs and a launcher; opens the sign-in screen | [notion-actual](notion-actual/README.en.md) |
| **Current Brave** (1.101, needs macOS 13) | ✅ validated | Official Brave adapted on your Mac with the current-Chrome method; own profile, video and 60 fps, no GPU | [brave-actual](brave-actual/README.en.md) |
| **Current Postman** (12.41, needs macOS 12) | ✅ validated | Official Postman adapted on your Mac with bridge dylibs; sends requests even without an account | [postman-actual](postman-actual/README.en.md) |
| **ChatGPT for Mac** (26.12, needs macOS 13) | ✅ validated | The official app (now the same as Codex) adapted on your Mac; Codex session, no computer use. Teams can't be done: it's SwiftUI | [chatgpt-actual](chatgpt-actual/README.en.md) |
| **Current Claude Desktop** (19.39, needs macOS 13) | ✅ validated | The app with its original Electron 45, adapted with bridge dylibs, next to the usual one; no computer use | [claude-desktop-actual](claude-desktop-actual/README.en.md) |
| **DeepSeek** (no Mac chat app) | ✅ validated | The official chat (chat.deepseek.com) in an app of its own with Electron 32 and DeepSeek's original icon | [deepseek](deepseek/README.en.md) |
| **GitHub** (`gh` CLI and GitHub Desktop) | ✅ | `gh` 2.107.0 with a bridge + GitHub Desktop 3.4.16 | [github](github/README.en.md) |
| **WhatsApp** | ✅ | Official WhatsApp Web in an app built on Electron 32.3.3 (the official app needs macOS 11) | [whatsapp](whatsapp/README.en.md) |
| **Spotify** | ✅ | 1.2.37.701 + new icon | [spotify](spotify/README.en.md) |
| **ffmpeg** | ✅ | 9.0.2 via MacPorts | [ffmpeg](ffmpeg/README.en.md) |
| **Codex CLI** (OpenAI) | ✅ | codex-cli 0.175.0 with npm | [codex](codex/README.en.md) |
| **Automatic subtitles** | ✅ | Vosk (no Whisper) | [subtitulos-vosk](subtitulos-vosk/README.en.md) |
| **graphify + uv + Python 3.12** | ✅ | uv 0.13.10 · graphify 0.9.127 | [uv-python-graphify](uv-python-graphify/README.en.md) |
| **Claude Code skills** | ✅ | 53 global skills | [skills-claude-code](skills-claude-code/README.en.md) |
| **PhoneBox** (Android phone as a desk panel) | ✅ | 0.10.20 with a bridge dylib (`kern.memorystatus_level`) | [phonebox](phonebox/README.en.md) |
| **Control from your phone** | ⚠️ | Remote Control yes; "Devices" no (no Secure Enclave) | [control-desde-movil](control-desde-movil/README.en.md) |
| **Lid closed, no sleep** while Claude works | ✅ | Claude Code hooks + `pmset disablesleep`, 30 min margin after it finishes, heat, battery and 10 h limits | [tapa-cerrada](tapa-cerrada/README.en.md) |
| **DisplayLink monitor** | ⚠️ | 60 Hz, stutters under CPU load | [displaylink](displaylink/README.en.md) |
| **Echo Dot / Alexa** | ✅ | Spotify Connect or Bluetooth | [echo-dot-alexa](echo-dot-alexa/README.en.md) |
| **Big Sur-style icons** | ✅ (reverted) | Reversible custom icon | [iconos-apps](iconos-apps/README.en.md) |
| **Gather (Gather Town)** | ❌ | 1.18.0 opens but can't join 2.0 spaces → use the web app | [gather](gather/README.en.md) |
| **Network, DNS & TLS** | — | Problems and fixes | [red-y-dns](red-y-dns/README.en.md) |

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
