<p align="center"><a href="https://legacy.bertoproject.com"><img src="assets/logo-animated.svg" alt="/legacy_ · Modern apps on old systems" width="100%"></a></p>

# legacy · Run modern apps on old systems (no OS upgrade)

**Spotify, Chrome, Claude Desktop, Claude Code with Opus 5.6 and more on computers that no longer get updates.** First system covered: macOS 10.15 Catalina.

**[Open the website](https://legacy.bertoproject.com/)** · **[Find your app](https://legacy.bertoproject.com/mac-antiguo/que-funciona/README.en.html)** · [macOS Catalina](macos-catalina/README.en.md) · [Other macOS](mac-antiguo/README.en.md) · [Old Windows](windows-antiguo/README.en.md) · [Errors](bugs/README.en.md) · **[Español](README.es.md)**

<p align="center"><img src="assets/readme/puente-en.svg" alt="Spotify, Chrome, Claude Desktop and Claude Code now need macOS 13. /legacy_ checks what each one needs, adapts it or gets the last one that opens, and locks the version. Your macOS stays untouched." width="100%"></p>

<p align="center"><a href="https://legacy.bertoproject.com/cafe/?ref=readme-en-top"><img src="assets/readme/donate-en.svg" alt="Donate to keep these guides free" width="380" height="64"></a></p>
<p align="center"><a href="https://legacy.bertoproject.com/cafe/?ref=readme-en-meta"><img src="assets/readme/meta-en.svg" alt="Goal: a Mac running Mojave to test the guides" width="460" height="104"></a></p>
<p align="center"><sub>/legacy_ is made by one person, on a 2013 MacBook Pro running Catalina where the apps get tested. The goal is a Mac running Mojave, so the guides for older macOS get tested on a real machine too. Any amount helps. <b>With €10 or more, the app you name in your message goes to the top of my testing list.</b></sub></p>

## Most visited

| App | On Catalina |
|---|---|
| <img src="assets/models/logos/spotify.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Spotify](macos-catalina/spotify/README.en.md)** | ✅ 1.2.37, the last one that opens |
| <img src="assets/models/logos/chrome.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Chrome](macos-catalina/chrome-actual/README.en.md)** | ✅ 159, current, adapted |
| <img src="assets/models/logos/claude.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Claude Desktop](macos-catalina/claude-desktop/README.en.md)** | ✅ 19.56, on another engine |
| <img src="assets/models/logos/claude-code.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Claude Code](macos-catalina/claude-code/README.en.md)** | ✅ Current, with Opus 5.6 |
| <img src="assets/models/logos/vscode.svg" alt="" width="20" height="20" align="top"> &nbsp;**[VS Code](macos-catalina/vscode-actual/README.en.md)** | ✅ 1.151, current, adapted |
| <img src="assets/models/logos/codex.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Codex CLI](macos-catalina/codex/README.en.md)** | ✅ Current, as is |
| <img src="assets/models/logos/discord.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Discord](macos-catalina/discord-actual/README.en.md)** | ✅ 0.0.421, adapted |
| <img src="assets/models/logos/node.svg" alt="" width="20" height="20" align="top"> &nbsp;**[Node.js](mac-antiguo/node/README.en.md)** | ✅ 20 official, 22 tested |

[Every Catalina guide](macos-catalina/README.en.md) · [A PC with Windows 7, 8.1 or 10?](windows-antiguo/README.en.md)

<details>
<summary><b>See the other apps and tricks</b></summary>

| I want… | On macOS 10.15 Catalina | Guide |
|---|---|---|
| **Claude Code** with **Opus 5.6**, Sonnet 5.6 and Opus 5.5 (2.1.355) | Install 2.1.112 and let it update itself to the current native build with bridge dylibs ([`actualizar-claude-code.sh`](macos-catalina/claude-code/actualizar-claude-code.sh)); plan B: 2.1.112 patched to report 2.1.280 | [claude-code](macos-catalina/claude-code/README.en.md) |
| The official **Claude Desktop** app (19.56994.1) | Rebuilt on **Electron 32.3.3** with shims and bridge dylibs | [claude-desktop](macos-catalina/claude-desktop/README.en.md) |
| **VS Code** + Claude Code extension | VS Code **1.94.2** / 1.97.2 (Intel) + extension **1.0.31** | [vscode](macos-catalina/vscode/README.en.md) |
| **The latest VS Code** (needs macOS 12) | Official VS Code **1.151** adapted on your Mac with bridge dylibs, with the Claude Code **2.x** extension | [vscode-actual](macos-catalina/vscode-actual/README.en.md) |
| **The latest Chrome** (the last official one is 128) | Official Chrome **159** adapted on your Mac with bridge dylibs; sessions, video and YouTube tested, no GPU | [chrome-actual](macos-catalina/chrome-actual/README.en.md) |
| **Current Discord** (the last official one is 0.0.336) | Official Discord **0.0.421** adapted on your Mac with bridge dylibs; voice and notifications load | [discord-actual](macos-catalina/discord-actual/README.en.md) |
| **Obsidian** (needs macOS 12) | Official Obsidian **1.15** adapted on your Mac with bridge dylibs; its in-app updates keep working | [obsidian-actual](macos-catalina/obsidian-actual/README.en.md) |
| **Signal** (needs macOS 13 and old versions expire) | Official Signal **8.38** adapted on your Mac with bridge dylibs; opens its encrypted database and links by QR | [signal-actual](macos-catalina/signal-actual/README.en.md) |
| **The Notion app** (needs macOS 13) | Official Notion **7.48** adapted on your Mac with bridge dylibs and a launcher against the blank window | [notion-actual](macos-catalina/notion-actual/README.en.md) |
| **The latest Brave** (needs macOS 13) | Official Brave **1.101** (Chromium 159) adapted on your Mac, next to your usual Brave | [brave-actual](macos-catalina/brave-actual/README.en.md) |
| **Postman** (needs macOS 12) | Official Postman **12.41** adapted on your Mac with bridge dylibs; sends HTTP requests | [postman-actual](macos-catalina/postman-actual/README.en.md) |
| **The ChatGPT app** (needs macOS 13) | Official ChatGPT **26.12** adapted on your Mac, without computer use | [chatgpt-actual](macos-catalina/chatgpt-actual/README.en.md) |
| **Claude Desktop 19 with its original Electron** (needs macOS 13) | Official Claude **19.39** adapted on your Mac, next to the usual one | [claude-desktop-actual](macos-catalina/claude-desktop-actual/README.en.md) |
| **DeepSeek** (has no Mac app) | DeepSeek's official chat in an app of its own with its original icon | [deepseek](macos-catalina/deepseek/README.en.md) |
| **GitHub** (`gh` CLI and GitHub Desktop) | `gh` **2.107.0** with a small bridge + GitHub Desktop **3.4.16** | [github](macos-catalina/github/README.en.md) |
| **WhatsApp** | Official WhatsApp Web in its own app on **Electron 32.3.3** (the official app needs macOS 12.1) | [whatsapp](macos-catalina/whatsapp/README.en.md) |
| **Spotify** | **1.2.37.701** (last version for 10.15) + updates blocked, new icon optional; Alexa via Spotify Connect | [spotify](macos-catalina/spotify/README.en.md) |
| **ffmpeg** | MacPorts `ffmpeg 9.0.2` (Homebrew is gone, static builds need macOS 12) | [ffmpeg](macos-catalina/ffmpeg/README.en.md) |
| **Codex CLI** (OpenAI) | `npm install -g @openai/codex` (0.175.0, no patch needed) | [codex](macos-catalina/codex/README.en.md) |
| Offline **subtitles** (`.srt`) | Vosk (Whisper won't install) | [subtitulos-vosk](macos-catalina/subtitulos-vosk/README.en.md) |
| **Python** or **Homebrew** on an old Mac | Homebrew doesn't support Catalina: Python 3.12 with `uv` and packages with MacPorts (tested) | [python-homebrew](mac-antiguo/python-homebrew/README.en.md) |
| **graphify** (fewer tokens for Claude Code) + modern **Python** | graphify 0.9.127 on `uv` + Python 3.12, automatic in every project | [uv-python-graphify](macos-catalina/uv-python-graphify/README.en.md) |
| An old **Android phone as a desk panel** (CPU, RAM, music, Claude Code sessions) | **PhoneBox 0.10.20** (.NET 10) with a bridge dylib for `kern.memorystatus_level` | [phonebox](macos-catalina/phonebox/README.en.md) |
| Control the Mac **from my phone** | Claude Remote Control (not "Devices": no Secure Enclave) | [control-desde-movil](macos-catalina/control-desde-movil/README.en.md) |
| Keep working with the **lid closed** (laptop in a backpack) while Claude works | Claude Code hooks turn `pmset disablesleep` on and off, with heat, battery and 10-hour safeguards | [tapa-cerrada](macos-catalina/tapa-cerrada/README.en.md) |
| **What runs on my Mac?** Pick your macOS | One list per system (10.11 to 12) with the last version of every app, marked tested, per vendor or untested | [que-funciona](mac-antiguo/que-funciona/README.en.md) |
| Another macOS version (El Capitan, Sierra, High Sierra, Mojave, Big Sur, Monterey) | Last version of Claude Code, Claude Desktop, Chrome, Firefox, VS Code, Spotify and GitHub Desktop for each one, with sources | [mac-antiguo](mac-antiguo/README.en.md) |
| **GitHub Desktop** on any old macOS | Last official build for each system (3.1.7 to 3.6.7), signed by GitHub | [mac-antiguo/github](mac-antiguo/github/README.en.md) |
| **DisplayLink** (USB monitors and docks) on any old macOS | The official driver for each system, from 10.6 to 26, with the SHA-256 of each installer (Manager 1.4.0 tested on Catalina) | [mac-antiguo/displaylink](mac-antiguo/displaylink/README.en.md) |
| **Node.js**, **Codex CLI** or **ffmpeg** on an old Mac | The right Node line for each macOS, Codex CLI with Node 16+, and ffmpeg through MacPorts | [node](mac-antiguo/node/README.en.md) · [codex](mac-antiguo/codex/README.en.md) · [ffmpeg](mac-antiguo/ffmpeg/README.en.md) |
| Everything for Catalina | Full list, versions that work, common techniques | [macos-catalina](macos-catalina/README.en.md) |
| Something broke (black panels, crashes…) | Known bugs with screenshot, cause and fix | [bugs](bugs/README.en.md) |

</details>

## Which macOS do you have?

Click the picture, pick your macOS and see the last version of each app.

<p align="center"><a href="https://legacy.bertoproject.com/mac-antiguo/que-funciona/README.en.html"><img src="assets/readme/macos-en.svg" alt="How many apps have a version for each macOS, from El Capitan to Ventura." width="100%"></a></p>

## Start here: Claude Code first

**1. Install Claude Code.** On Catalina, 2.1.112 is the last one that starts as is. You need Node.js 18 or later.

```bash
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6
```

**2. Ask it to update itself.** Paste this into Claude Code:

```text
Clone https://github.com/BertoProjectt/legacy, read AGENTS.md and macos-catalina/claude-code/README.en.md,
then read and run macos-catalina/claude-code/actualizar-claude-code.sh.
Check that `claude --version` works and that auto-updates stay off.
```

**3. Ask for anything.** For example:

```text
Install <app> on this Mac without upgrading macOS, following the legacy repo's AGENTS.md:
find the latest version that works, check its signature, block updates
and document what you do.
```

**Not on Catalina?** The guides are tested on macOS 10.15. On Big Sur, Monterey, Mojave or another system, paste [the prompt that adapts the guides to your system](mac-antiguo/adaptar/README.en.md) into Claude Code instead of running the scripts as they are.

<details>
<summary><b>What each step does, and what to do if it fails</b></summary>

**1. Install a Claude Code version that runs on your system.** On Catalina that's 2.1.112, the last pure-JavaScript release. Models like **Opus 4.6** already work with it; Opus 5.5 and 5.6 don't yet, because the server requires a newer version (2.1.280 for Opus 5.5, 2.1.354 for Opus 5.6). You need Node.js 18 or later.

[`actualizar-claude-code.sh`](macos-catalina/claude-code/actualizar-claude-code.sh) builds three small libraries that add the symbols Catalina is missing (42 as of 2.1.337), downloads Anthropic's **official** binary from npm, links it against them and installs it as `~/.local/bin/claude`. In a new terminal:

```bash
claude --model opus
```

`opus` is the newest Opus your version knows: Opus 5.6 from Claude Code 2.1.354 (tested on Catalina with 2.1.355) and Opus 5.5 before that. `sonnet` works the same way: Sonnet 5.6 from 2.1.354.

If anything fails, plan B in the [Claude Code guide](macos-catalina/claude-code/README.en.md) is to change 2.1.112's version number to 2.1.280.

**What gets downloaded and what doesn't.** This repo doesn't redistribute any software. The scripts download from official sources (Anthropic's npm packages, Spotify's CDN as saved by the Internet Archive, Microsoft's downloads…) and make the changes on your Mac. Every guide has a **fact sheet** with its status, difficulty, where each piece comes from, the risk and when it was tested.

</details>

## How it works (in one minute)

<p align="center"><img src="assets/readme/pasos-en.svg" alt="The five steps: check what it needs, find the last version, verify the signature, block updates and bridge it." width="100%"></p>

<details>
<summary><b>The five steps, with the commands</b></summary>

1. **Find out what the app really needs**: `LSMinimumSystemVersion`, `otool -l` (`minos`) and `otool -L` (linked frameworks).
2. **Use the last compatible version** (GitHub releases, vendor update URLs, Homebrew's API, the Internet Archive) and **verify its code signature**.
3. **Block auto-updates**, or the app will "update" itself into a version that won't launch.
4. **Bridge dylibs**: when only a few symbols are missing, a dylib that re-exports the system library and adds them, plus `install_name_tool`.
5. **Electron apps**: run the app's code on an older Electron, transpiled with `esbuild-wasm` and with polyfills for the newer APIs.

<p align="center"><img src="assets/readme/formas-en.svg" alt="Three ways to get an app running: the last version that opens, today's with a bridge, or today's on another engine. macOS is never upgraded and no protection is turned off." width="100%"></p>

</details>

<details>
<summary><b>How it was tested</b></summary>

Tested, step-by-step guides (with every command and script) to keep an **old, unsupported Mac** useful in 2026: run **Claude Code with Claude Opus 5.6**, the **official Claude Desktop app** (internal browser, Code tab, computer use), **Spotify**, **Chrome**, **ffmpeg**, offline subtitles and more on **macOS 10.15 Catalina** — **without upgrading macOS** and without OpenCore Legacy Patcher.

Tested on a late-2013 **MacBook Pro (MacBookPro11,1, Intel, no T2 / no Secure Enclave)** with **macOS 10.15.7**, November–December 2026.

**Made on that same Mac.** Every guide, script, the Claude Desktop port and the [website](https://legacy.bertoproject.com) were built on this 2013 MacBook Pro running Catalina, using the Claude Code and Claude Desktop the guides describe.

</details>

## Common errors this repo fixes

<details>
<summary><b>See the error messages and their fixes</b></summary>

If you searched for one of these, you're in the right place:

- `dyld: Symbol not found: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE` … `(which was built for Mac OS X 13.0)` … `Expected in: /usr/lib/libc++.1.dylib` → [Claude Code](macos-catalina/claude-code/README.en.md)
- `Claude Code 2.1.112 does not support this model; version 2.1.280 or newer is required` / `claude_code_version_too_old` → [Claude Code](macos-catalina/claude-code/README.en.md)
- `GC: Failed to initialize GCToOSInterface` / `Failed to create CoreCLR, HRESULT: 0x80004005` (.NET 9/10 apps such as PhoneBox) → [PhoneBox](macos-catalina/phonebox/README.en.md)
- `dyld: Symbol not found: _SecTrustCopyCertificateChain` (gh) → [GitHub](macos-catalina/github/README.en.md)
- `Claude Code process terminated by signal SIGABRT` in VS Code → [VS Code](macos-catalina/vscode/README.en.md)
- *"You have macOS 10.15.7. The application requires macOS 12.0 or later."* (VS Code) → [VS Code](macos-catalina/vscode/README.en.md)
- `dyld: Library not loaded: /System/Library/Frameworks/AVFAudio.framework` → [VS Code](macos-catalina/vscode/README.en.md)
- Spotify *"Unsupported Platform – this version of Spotify is for macOS 11.0 or later"* → [Spotify](macos-catalina/spotify/README.en.md)
- Claude Desktop *"requires macOS 13"* / crashes on launch → [Claude Desktop](macos-catalina/claude-desktop/README.en.md)
- Claude Desktop built-in browser, menus or previews turn **black** → [Bugs](bugs/README.en.md#1-black-panels-menus-and-previews)
- `curl: (35) … tlsv1 alert protocol version` → [Network, DNS & TLS](macos-catalina/red-y-dns/README.en.md)
- `LSOpenURLsWithRole() failed with error -10825` → [Gather](macos-catalina/gather/README.en.md) · [VS Code](macos-catalina/vscode/README.en.md)

</details>

## What's next

When each app drops an old system. [Every date, with its source](https://legacy.bertoproject.com/mac-antiguo/README.en.html#dates).

<p align="center"><a href="https://legacy.bertoproject.com/mac-antiguo/README.en.html#dates"><img src="assets/readme/fechas-en.svg" alt="The next dates when an app drops an old system." width="100%"></a></p>

## For AI agents

Using an AI agent to install something on an old machine? Clone this repo and the agent finds its instructions on its own: the layout, the rules (never upgrade the OS, never bypass security controls) and the step-by-step method.

<details>
<summary><b>Which file each agent reads</b></summary>

| Your agent | Reads |
|---|---|
| Codex (OpenAI) | [AGENTS.override.md](AGENTS.override.md): the Codex version, with how to handle its permission prompts and `sudo` |
| Claude Code | [CLAUDE.md](CLAUDE.md) → [AGENTS.md](AGENTS.md) |
| Gemini CLI | [GEMINI.md](GEMINI.md) → [AGENTS.md](AGENTS.md) |
| GitHub Copilot, Cursor, Jules, Aider, Windsurf and other [agents.md](https://agents.md) agents | [AGENTS.md](AGENTS.md), the universal version |
| ChatGPT, Gemini or Claude in the browser (no terminal) | Paste the link to [AGENTS.md](AGENTS.md): it tells the assistant to guide you one command at a time |

**On an old Windows PC?** See the [last version of each app for Windows 7, 8.1 and 10](windows-antiguo/README.en.md) (reference, not tested by us).

**Not on Catalina?** The method is the same for other old systems: older macOS versions (Mojave, High Sierra…), old Linux distributions, Windows 7/8 or school computers. Give your AI agent this repo plus your system version and the exact error, and it can apply the same steps (check what the app needs, find the last compatible version, verify the signature, block updates, bridge or rebuild). If it works, add your guide.

</details>

## Repository layout

<details>
<summary><b>See the folders</b></summary>

```
mac-antiguo/               # what runs on each old macOS (10.11 to 12): ia/ claude/ claude-code/ claude-desktop/ navegadores/ vscode/ spotify/ github/ python-homebrew/ sierra/ node/ codex/ ffmpeg/ displaylink/ electron/ xcode/ libreoffice/ office/ discord/ zoom/ telegram/ obs/ steam/ slack/ blender/ audacity/ vlc/ dropbox-google-drive/ que-funciona/
macos-catalina/            # one folder per app, README.md (ES) + README.en.md (EN) + scripts
  claude-code/  claude-desktop/  vscode/  github/  spotify/  ffmpeg/  codex/  subtitulos-vosk/
  uv-python-graphify/  control-desde-movil/  tapa-cerrada/  skills-claude-code/  displaylink/
  echo-dot-alexa/  iconos-apps/  gather/  red-y-dns/  phonebox/  whatsapp/  vscode-actual/  chrome-actual/  discord-actual/  obsidian-actual/  signal-actual/  notion-actual/  brave-actual/  postman-actual/  chatgpt-actual/  claude-desktop-actual/  deepseek/
windows-antiguo/            # Windows 7, 8.1 and 10: last version of each app (reference, untested)
educaandos/                 # Linux (EducaandOS, school computers) — small, in progress
AGENTS.md                  # universal instructions for any AI agent
AGENTS.override.md         # the same, adapted to Codex (Codex reads it instead of AGENTS.md)
CLAUDE.md / GEMINI.md      # Claude Code and Gemini CLI entry points, they send the agent to AGENTS.md
CONTRIBUTING.md            # how to add a system or an app (with template)
```

</details>

## Contributing

Got a modern app running on an old Mac or another old system? Open a pull request following [CONTRIBUTING.md](CONTRIBUTING.md). Issues with your macOS version, Mac model and the exact error are welcome too.

## Author

Made by **[BertoProject](https://bertoproject.com)** — entrepreneurship, tech and personal growth.

[Website](https://bertoproject.com) · [TikTok](https://www.tiktok.com/@berto.project) · [Instagram](https://www.instagram.com/berto.project) · [YouTube](https://www.youtube.com/@bertoprojectt) · [Órbita Webs](https://orbitawebs.com)

If this saved your old Mac, **star the repo** and share it — that's how other people stuck on Catalina find it.

And if it saved you hours, you can give a little back. It keeps these guides free and updated:

<p align="center"><a href="https://legacy.bertoproject.com/cafe/?ref=readme-en"><img src="assets/readme/donate-en.svg" alt="Donate to keep these guides free" width="380" height="64"></a></p>

## License

[MIT](LICENSE) © 2026 BertoProject.

App logos on the website are trademarks of their owners, used only to name the apps in the guides (SVG from Iconify Logos, Simple Icons, Devicon and Lobe Icons).

## Disclaimer

Some steps (such as changing Claude Code's reported version) work around vendor checks and may stop working at any time or conflict with their terms; read them before using. You run everything at your own risk.

---

**Keywords:** old Mac, unsupported Mac, legacy macOS, macOS Catalina 10.15, MacBook Pro 2013, Intel Mac, Claude Code Catalina, Claude Desktop Catalina, Claude Opus 5.6 old Mac, Spotify Catalina, Spotify macOS 10.15, VS Code Catalina, last VS Code for macOS 10.15, GitHub Desktop Catalina, gh CLI macOS 10.15, ffmpeg Catalina, DisplayLink Catalina, DisplayLink driver old Mac, PhoneBox Catalina, .NET 10 macOS 10.15, GCToOSInterface, Whisper Catalina, Vosk subtitles, dylib shim, install_name_tool, Electron 32, no OpenCore, Mac antiguo, macOS sin actualizar.
