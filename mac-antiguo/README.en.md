# Modern apps on an old Mac: what works on each macOS version

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** The last version of every app for your macOS, from **High Sierra to Ventura**, without upgrading.

**Fastest way:** [pick your macOS and see only your apps](que-funciona/README.en.md).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which version of each app runs on **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey and 13 Ventura**, without upgrading the OS. Items marked ✅ are tested on a real Mac; the rest comes from each vendor's official notes (linked), and anything untested is labelled as such.

| Fact sheet | |
|---|---|
| Status | 📚 Reference (Catalina tested; the rest from official sources) |
| Systems | macOS 10.13, 10.14, 10.15, 11, 12 and 13 on Intel Macs |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |
| Reviewed | December 2026 |

</details>

## Which macOS do I have?

Apple menu → **About This Mac**, or in Terminal:

```bash
sw_vers -productVersion   # e.g. 10.15.7
uname -m                  # x86_64 = Intel, arm64 = Apple silicon
```

## Quick table: the last version that opens on each macOS

| App | 10.13 High Sierra / 10.14 Mojave | 10.15 Catalina | 11 Big Sur | 12 Monterey | 13 Ventura |
|---|---|---|---|---|---|
| **[Claude](claude/README.en.md)** (web) | ✅ Firefox 115 ESR | ✅ Current Firefox | ✅ | ✅ | In any current browser |
| **[ChatGPT and Gemini](ia/README.en.md)** (apps: macOS 14 and 15) | ❔ Web in Firefox 115 ESR | ✅ Web in current Firefox · ✅ ChatGPT app 26.12 adapted ([guide](../macos-catalina/chatgpt-actual/README.en.md)) | Web · app ❌ | Web · app ❌ | On the web · the app needs macOS 14 |
| **Claude Code** (official needs macOS 13) | ❔ Untested ([see](claude-code/README.en.md)) | ✅ Current native build with bridge dylibs ([guide](../macos-catalina/claude-code/README.en.md)) | ❔ Untested, the same method should apply ([see](claude-code/README.en.md)) | ❔ Untested ([see](claude-code/README.en.md)) | Current (official) |
| **Claude Desktop** (official needs macOS 13) | ❌ Electron 32 won't start: it would need Electron 26 | ✅ Ported to Electron 32.3.3 ([guide](../macos-catalina/claude-desktop/README.en.md)) (19.56) · 19.39 with its original Electron ([guide](../macos-catalina/claude-desktop-actual/README.en.md)) | ❔ Untested ([see](claude-desktop/README.en.md)) | ❔ Untested ([see](claude-desktop/README.en.md)) | Current (official) |
| **Google Chrome** | 116.0.5845.187 | 128 official · ✅ 159 adapted ([guide](../macos-catalina/chrome-actual/README.en.md)) | 138 | 150 | Current (159) |
| **Firefox** | 115 ESR (patches until March 2027) | Current (162, needs 10.15) ✅ | Current | Current | Current |
| **VS Code** | 1.85 | 1.97.2 Intel / 1.94.2 universal ✅ ([guide](../macos-catalina/vscode/README.en.md)) · ✅ 1.151 adapted ([guide](../macos-catalina/vscode-actual/README.en.md)) | 1.106 | 1.151 (unsupported by Microsoft) | 1.151 (unsupported by Microsoft) |
| **[Spotify](spotify/README.en.md)** | 1.2.20.1218 | 1.2.37.701 ✅ ([guide](../macos-catalina/spotify/README.en.md)) | 1.2.66.447 | 1.2.98.301 | Current (1.3) |
| **[Codex CLI](codex/README.en.md)** (OpenAI) | ❔ With Node 16, untested | ✅ As is ([guide](../macos-catalina/codex/README.en.md)) | ❔ Should work | ❔ Should work | ❔ Should work |
| **[GitHub Desktop](github/README.en.md)** | 3.3.13 | 3.4.16 ✅ ([guide](../macos-catalina/github/README.en.md)) | 3.5.2 | 3.6.7 | Current (4.0) |
| **[Electron](electron/README.en.md)** (for your own apps) | 26 | 32 | 37 | 43 | Current |
| **[Node.js](node/README.en.md)** (official binaries) | 16 | 20 (22 ✅ in practice) | 22 | 22 | Current (13.5 and later) |
| **[ffmpeg](ffmpeg/README.en.md)** (MacPorts) | ✅ Builds | ✅ Tested ([guide](../macos-catalina/ffmpeg/README.en.md)) | ✅ Builds | ✅ Builds | With MacPorts |
| **[DisplayLink](displaylink/README.en.md)** (USB monitors) | 4.3.1 on High Sierra · 5.2.6 on Mojave | Manager 1.4.0 ✅ ([guide](../macos-catalina/displaylink/README.en.md)) | Manager 1.9.0 | 1.9.0 (12.0–12.2) · 1.11.0 (12.3+) | Manager 14.2.0 (13.5 and later) |
| **[Xcode](xcode/README.en.md)** (and Command Line Tools) | 10.1 on High Sierra · 11.3.1 on Mojave | 12.4 ✅ (Command Line Tools tested) | 13.2.1 | 14.2 | 15.2 (needs 13.5) |
| **[LibreOffice](libreoffice/README.en.md)** | 7.4.7 on High Sierra · 7.5.9 on Mojave | 25.8.7 ✅ | Current (26.8) | Current (26.8) | Current (26.8) |
| **[Microsoft Office](office/README.en.md)** (Word, Excel, PowerPoint) | 16.43 on High Sierra · 16.54 on Mojave | 16.66 (installer checked) | 16.77 | 16.89.1 | 16.101 |
| **[Discord](discord/README.en.md)** (current needs macOS 13) | 0.0.297 | 0.0.336 official · ✅ 0.0.421 adapted ([guide](../macos-catalina/discord-actual/README.en.md)) | 0.0.402 | 0.0.419 | Current |
| **[Zoom](zoom/README.en.md)** | 6.7.6 (can no longer join meetings) | Current (7.2.5) ✅ | Current | Current | Current |
| **[Telegram](telegram/README.en.md)** | Current | Current (7.5.3) ✅ | Current | Current | Current |
| **[Photoshop](photoshop/README.en.md)** (current needs macOS 14) | 21 (2020) on High Sierra · 22 (2021) on Mojave | 23 (2022) | 25 (2024) | 25 (2024) | 26 (2025) |
| **[Microsoft Teams](teams/README.en.md)** (the app needs a recent macOS) | ❌ | In Firefox | In Firefox | In Firefox | On the web, in Firefox or Chrome |
| **[Minecraft Java](minecraft/README.en.md)** (current needs macOS 12) | ❌ | ❔ Launcher yes; game, no guarantee | ❔ Launcher yes; game, no guarantee | Current, with Vulkan 1.3 | Current, with a Vulkan 1.3 graphics card |
| **[Docker Desktop](docker/README.en.md)** (current needs macOS 14) | 2.3.0.5 on High Sierra · 4.11.1 on Mojave | 4.15.0 | 4.24.2 | 4.41.2 | 4.48.0 |
| **[OBS Studio](obs/README.en.md)** (current needs macOS 13) | 27.2.4 | 29.0.2 | 31.0.4 | 32.1.2 | Current (33.0) |
| **[Steam](steam/README.en.md)** | ❌ | ❌ Since February 2025 | ❌ Since October 2025 | Current | Current |
| **[Slack](slack/README.en.md)** (the app needs macOS 14) | ❌ | In Firefox | In Firefox | In Firefox or Chrome | On the web, in Firefox or Chrome |
| **[Blender](blender/README.en.md)** (Intel) | 3.4 | 3.6 LTS | 4.5 LTS | 4.5 LTS | 4.5 LTS (Intel) · 5.3 (Apple silicon) |
| **[Audacity](audacity/README.en.md)** | 3.7.9 (Intel `.dmg`) | 3.7.9 | 3.7.9 | 3.7.9 | Current (4.0) |
| **[VLC and HandBrake](vlc/README.en.md)** | Current | Current | Current | Current | Current |
| **[Dropbox and Google Drive](dropbox-google-drive/README.en.md)** | Simplified Dropbox · Drive on the web | Simplified Dropbox · Drive on the web | Dropbox · Drive on the web | Dropbox · Drive on the web | Dropbox · Drive (current) |
| **[Brave](brave/README.en.md)** | 1.57.64 | ✅ 1.101 adapted (the last official one is 1.69.168) | 1.80.125 | 1.92.144 | Current (1.101) |
| **[Microsoft Edge](edge/README.en.md)** | 116 | 128 | 138 | 150 | Current |
| **[Opera](opera-vivaldi/README.en.md)** | 102 | 114 | 122 | 134 | Current |
| **[Vivaldi](opera-vivaldi/README.en.md)** | 6.2 | 6.9 | 7.5 | 8.1 | Current |
| **[Bitwarden](1password-bitwarden/README.en.md)** | 2023.12.1 | 2024.12.1 | 2025.12.0 | 2026.11.0 | Current |
| **[1Password](1password-bitwarden/README.en.md)** | 1Password 7 | 8.10.60 | 8.10.60 | Current | Current |
| **[Safari](safari/README.en.md)** | 13.1.2 on High Sierra · 14.1.2 on Mojave | 15.6.1 | 16.6.1 | 17.6 | 18.6 |
| **[TeamViewer](teamviewer/README.en.md)** | 15.2 on High Sierra · 15.42 on Mojave | 15.47 | 15.71.4 | 15.71.4 | 15.82.6 |
| **[VirtualBox](virtualbox-parallels/README.en.md)** | 6.1 | 7.0 | 7.1 | 7.1 | Current (7.2) |
| **[Parallels Desktop](virtualbox-parallels/README.en.md)** | 17 on High Sierra · 18.3.2 on Mojave | 18.3.2 | 18.3.2 | 20.4.1 | 26.4.1 |
| **[calibre](calibre-anki/README.en.md)** | 3.48.0 on High Sierra · 5.44.0 on Mojave | 6.11.0 | 6.29.0 | 6.29.0 | 9.6.0 |
| **[Anki](calibre-anki/README.en.md)** | 24.11 (qt5) | 24.11 (qt5) | 25.02.7 | 26.05 | Current |
| **[Transmission](transmission-qbittorrent/README.en.md)** | 4.0.6 | 4.0.6 | 4.1.3 | Current | Current |
| **[qBittorrent](transmission-qbittorrent/README.en.md)** | 4.3.2 on High Sierra · 4.3.9 on Mojave | 4.6.7 | 5.0.5 | 5.0.5 | Current |
| **[NordVPN](vpn/README.en.md)** | No data | 8.24.2 | 9.3.1 | 10.8.1 | 10.8.1 |
| **[Proton VPN](vpn/README.en.md)** | No data | No data | 3.3.6 | 4.8.0 | 5.1.0 |
| **[Tailscale](vpn/README.en.md)** | 1.44.0 | 1.70.0 | 1.86.2 | 1.102.4 | Current |
| **[Cursor](cursor-zed/README.en.md)** | ❌ Needs macOS 11 | ❌ Needs macOS 11 | ❔ 2.4, unsupported | Current | Current |
| **[Zed](cursor-zed/README.en.md)** | ❌ Needs 10.15.7 | 1.26.2 | 1.26.2 | Current | Current |
| **[GIMP](gimp-inkscape-krita/README.en.md)** | 2.10.38 | 2.10.38 | Current | Current | Current |
| **[Inkscape](gimp-inkscape-krita/README.en.md)** | 1.4.2 | 1.4.2 | Current | Current | Current |
| **[Krita](gimp-inkscape-krita/README.en.md)** | 5.2.2 on High Sierra · 5.2.3 on Mojave | Current | Current | Current | Current |
| **[WhatsApp](whatsapp/README.en.md)** | ❔ Web in Firefox 115 ESR, untested | ✅ WhatsApp Web in its own app (Electron 32) | On the web, in current Firefox | Official app (needs 12.1) | Official app |
| **[Signal](signal/README.en.md)** | ❌ Old versions expire | ✅ 8.38 adapted | ❔ Untested; the Catalina method should work | ❔ Untested; the Catalina method should work | Current (8.39) |
| **[Notion (app)](notion/README.en.md)** | 2.3.2 | ✅ 7.48 adapted (the last official one is 3.18.0) | 6.4.0 | 7.37.1 | Current (7.48) |
| **[Obsidian](obsidian/README.en.md)** | 1.5.3 | ✅ 1.15 adapted (the last official one is 1.7.7) | 1.10.6 | 1.15.1 | Current (1.16) |
| **[Postman](postman-insomnia/README.en.md)** | No data | ✅ 12.41 adapted (the last official one is 11.63.0) | 12.34.0 | Current | Current (12.42) |
| **[Python and Homebrew](python-homebrew/README.en.md)** | Homebrew ❌ · Python via `uv` | Homebrew ❌ · ✅ `uv` + Python 3.12 and MacPorts | Homebrew tier 3 · `uv` | Homebrew tier 3 · `uv` | uv · Homebrew tier 3 |

**Not on Catalina?** Use [the prompt that makes Claude Code adapt the guides to your system](adaptar/README.en.md).

By system: [Sierra and El Capitan](sierra/README.en.md) · [High Sierra](high-sierra/README.en.md) · [Mojave](mojave/README.en.md) · [Big Sur](big-sur/README.en.md) · [Monterey](monterey/README.en.md) · [Ventura](ventura/README.en.md) · [Catalina](../macos-catalina/README.en.md). Need the installer? [Download macOS Catalina](../macos-catalina/descargar-catalina/README.en.md) and other macOS.

Details and sources: [ChatGPT, Gemini and Claude](ia/README.en.md) · [Claude: web, app and Code, which to pick](claude/README.en.md) · [browsers (Chrome and Firefox)](navegadores/README.en.md) · [VS Code](vscode/README.en.md) · [Claude Code](claude-code/README.en.md) · [Claude Desktop](claude-desktop/README.en.md) · [Python and Homebrew](python-homebrew/README.en.md) · [Spotify](spotify/README.en.md) · [GitHub Desktop and gh](github/README.en.md) · [Node.js](node/README.en.md) · [Codex CLI](codex/README.en.md) · [ChatGPT on Intel Macs after January 15](chatgpt-intel/README.en.md) · [ffmpeg without Homebrew](ffmpeg/README.en.md) · [DisplayLink](displaylink/README.en.md) · [Electron](electron/README.en.md) · [Xcode](xcode/README.en.md) · [LibreOffice](libreoffice/README.en.md) · [Microsoft Office](office/README.en.md) · [Discord](discord/README.en.md) · [Zoom](zoom/README.en.md) · [Telegram](telegram/README.en.md) · [Photoshop](photoshop/README.en.md) · [Microsoft Teams](teams/README.en.md) · [Minecraft Java](minecraft/README.en.md) · [Docker Desktop](docker/README.en.md) · [OBS Studio](obs/README.en.md) · [Steam](steam/README.en.md) · [Slack](slack/README.en.md) · [Blender](blender/README.en.md) · [Audacity](audacity/README.en.md) · [VLC and HandBrake](vlc/README.en.md) · [Dropbox and Google Drive](dropbox-google-drive/README.en.md) · [Obsidian](obsidian/README.en.md) · [1Password and Bitwarden](1password-bitwarden/README.en.md) · [Brave](brave/README.en.md) · [Microsoft Edge](edge/README.en.md) · [Opera and Vivaldi](opera-vivaldi/README.en.md) · [WhatsApp](whatsapp/README.en.md) · [Signal](signal/README.en.md) · [Notion](notion/README.en.md) · [TeamViewer](teamviewer/README.en.md) · [VirtualBox and Parallels](virtualbox-parallels/README.en.md) · [calibre and Anki](calibre-anki/README.en.md) · [Transmission and qBittorrent](transmission-qbittorrent/README.en.md) · [Safari](safari/README.en.md) · [Postman and Insomnia](postman-insomnia/README.en.md) · [Utilities for an old Mac](utilidades/README.en.md) · [VPN](vpn/README.en.md) · [Cursor and Zed](cursor-zed/README.en.md) · [GIMP, Inkscape and Krita](gimp-inkscape-krita/README.en.md).

> If your Mac **can** upgrade to a newer macOS, this site still won't tell you to: the point is to keep the system you have. It will tell you when an app has no reasonable fix on it, though.

## Why apps stop opening

Most modern Mac apps are **Electron** or **Chromium** inside (Claude Desktop, VS Code, Spotify, Slack, Discord, WhatsApp…). When Chromium drops a macOS version, all of them drop it at once:

| Chromium / Electron | Drops support for |
|---|---|
| Chrome 117 / Electron 27 | macOS 10.13 and 10.14 |
| Chrome 129 / Electron 33 | macOS 10.15 |
| Chrome 139 | macOS 11 |
| Chrome 151 | macOS 12 |

Non-Electron apps usually need a newer macOS because they link frameworks the old one lacks (`UniformTypeIdentifiers`, `AVFAudio`: macOS 11+) or because they are built with `minos 13.0`, like the Claude Code binary.

## The method (works on any version)

1. **Check what the app really needs**:
   ```bash
   /usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
   otool -l "/Applications/App.app/Contents/MacOS/App" | grep -A3 LC_BUILD_VERSION   # minos
   otool -L "/Applications/App.app/Contents/MacOS/App"                               # frameworks
   ```
2. **Find the last compatible version** (GitHub releases, vendor update URLs, Homebrew's API or the Internet Archive) and **verify the signature** with `codesign -dvv`.
3. **Block automatic updates**, or the app will "update" itself into a version that won't open.
4. **If a few symbols are missing, bridge dylibs**; if it's Electron, **the app's code on an older Electron**.

Full detail with real examples: [recurring techniques on Catalina](../macos-catalina/README.en.md). If you use an AI agent, give it [AGENTS.md](../AGENTS.md) or just [this prompt](adaptar/README.en.md): it follows this method for you.

## FAQ

**Can I use Claude on a Mac with Big Sur or Monterey?**
The [claude.ai](https://claude.ai) website works in any recent browser (Chrome 138 on Big Sur, 150 on Monterey, or current Firefox). The official desktop app and Claude Code need macOS 13; we got both running on Catalina without upgrading, and the same method should work on Big Sur and Monterey, but it is untested there. See [Claude Code](claude-code/README.en.md) and [Claude Desktop](claude-desktop/README.en.md).

**Which browser should I use on High Sierra or Mojave?**
Firefox 115 ESR, which gets security patches until March 2027. Chrome stopped at 116 in 2023 and gets no more patches. See [browsers](navegadores/README.en.md).

**Is it safe to use old versions?**
An old version gets no more security patches. Every guide has a fact sheet with its risk. Use them with trusted accounts and sites, and always verify the signature of what you download.

**Why won't an Electron app open on my old Mac?**
Because each Electron version stops working on some macOS: the last one is 19 on Sierra, 26 on High Sierra and Mojave, 32 on Catalina, 37 on Big Sur and 43 on Monterey. Look for a version of the app with an Electron your system supports. See [Electron](electron/README.en.md).

**Which Xcode or Command Line Tools should I install on an old Mac?**
The last one for your system according to Apple: 10.1 on High Sierra, 11.3.1 on Mojave, 12.4 on Catalina (tested), 13.2.1 on Big Sur and 14.2 on Monterey. For Homebrew, MacPorts or Node, its Command Line Tools are enough. See [Xcode](xcode/README.en.md).

**Which DisplayLink driver works on my old Mac?**
4.3.1 on El Capitan, Sierra and High Sierra, 5.2.6 on Mojave, DisplayLink Manager 1.4.0 on Catalina (tested) and 1.9.0 on Big Sur. See [DisplayLink](displaylink/README.en.md).

**What about OpenCore Legacy Patcher?**
This site doesn't use or recommend it: the goal is to leave the OS as it is and adapt the apps.

## Sources

- Claude Desktop: "macOS 13 (Ventura) or higher" — [Claude Help Center](https://support.claude.com/en/articles/10065433-install-claude-desktop)
- Claude Code: "macOS 13.0+" — [Claude Code docs](https://code.claude.com/docs/en/setup)
- Chrome 116 final for 10.13/10.14 — [TidBITS](https://talk.tidbits.com/t/final-google-chrome-for-macos-10-13-and-10-14/24382) · M128 last for 10.15 — [Chromium embedder-dev](https://groups.google.com/a/chromium.org/g/embedder-dev/c/7krCQcXLq1Y) · 138 last for Big Sur — [MacRumors](https://www.macrumors.com/2025/07/16/google-chrome-138-last-version-support-mac-big-sur/) · 150 last for Monterey — [PiunikaWeb](https://piunikaweb.com/2026/07/01/chrome-151-rolling-out-end-of-support-macos-monterey/)
- Firefox 115 ESR for 10.12–10.14 — [Mozilla](https://support.mozilla.org/kb/firefox-users-macos-1012-1013-1014-moving-to-extended-support) · current Firefox needs 10.15 — [Firefox system requirements](https://www.firefox.com/firefox/system-requirements)
- VS Code 1.85 last for 10.13/10.14 — [1.85 release notes](https://code.visualstudio.com/updates/v1_85) · 1.106 last for Big Sur — [VS Code FAQ](https://code.visualstudio.com/docs/supporting/faq)
- Electron 27 drops 10.13/10.14 — [Electron blog](https://www.electronjs.org/blog/electron-27-0) · Electron 33 drops 10.15 — [Electron blog](https://www.electronjs.org/blog/electron-33-0)
- Node.js 18: macOS ≥ 10.15 · Node.js 22: macOS ≥ 11 — Node.js [`BUILDING.md`](https://github.com/nodejs/node)
- Spotify: checked in the [Spotify guide](../macos-catalina/spotify/README.en.md) (`LSMinimumSystemVersion` of each version)
