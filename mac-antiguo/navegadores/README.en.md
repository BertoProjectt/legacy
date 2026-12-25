# Chrome for Catalina, Mojave and other old Macs: last version for each macOS

[Versión en español](README.md)

> **Status: 📚 reference.** The last **Google Chrome** and **Firefox** version that runs on **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, and which one to use on each to keep getting security patches. Data from Google's and Mozilla's official notes (linked below); Chrome 128 and current Firefox checked on Catalina.

> **Want current Chrome on Catalina?** With bridge dylibs you can run Chrome 159: [current Chrome on Catalina](../../macos-catalina/chrome-actual/README.en.md), tested with YouTube.

## Last Chrome and Firefox for each macOS

| macOS | Last Chrome | Firefox | Recommendation |
|---|---|---|---|
| **10.11 El Capitan** | 103 | 78.15 ESR (no patches since 2021) | **Firefox 78.15 ESR**, with care ([see](../sierra/README.en.md)) |
| **10.12 Sierra** | 103 | 115 ESR | **Firefox 115 ESR** |
| **10.13 High Sierra** | 116.0.5845.187 | 115 ESR | **Firefox 115 ESR** |
| **10.14 Mojave** | 116.0.5845.187 | 115 ESR | **Firefox 115 ESR** |
| **10.15 Catalina** | 128 (128.0.6613.138) | Current (162) | **Current Firefox** |
| **11 Big Sur** | 138 | Current | **Current Firefox** |
| **12 Monterey** | 150 | Current | **Current Firefox** (or Chrome 150 while it lasts) |
| 13 Ventura or later | Current | Current | Your choice |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**Also for your macOS:** [Safari](../safari/README.en.md) · [WhatsApp](../whatsapp/README.en.md) · [Office](../office/README.en.md) · [Discord](../discord/README.en.md) · [Zoom](../zoom/README.en.md) · [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md) · [Photoshop](../photoshop/README.en.md) · [Microsoft Teams](../teams/README.en.md) · [Slack](../slack/README.en.md) · [Steam](../steam/README.en.md) · [Minecraft](../minecraft/README.en.md) · [OBS Studio](../obs/README.en.md) · [VLC](../vlc/README.en.md) · [Notion](../notion/README.en.md) · [1Password and Bitwarden](../1password-bitwarden/README.en.md) · [Dropbox and Google Drive](../dropbox-google-drive/README.en.md) · [all the others](../README.en.md).

**In short: on an old Mac, use Firefox.** Mozilla still ships Firefox for macOS 10.15 or later, and for 10.12–10.14 it keeps **Firefox 115 ESR** with security patches **until March 2027**. Chrome, on the other hand, freezes at the last version that supported your macOS and stops getting patches.

| Fact sheet | |
|---|---|
| Status | 📚 Reference |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · Chrome 128.0.6613.138 and Firefox 161 · December 2026 |
| Reviewed | December 2026 |

## Google Chrome

When Chrome drops your macOS, it stays on the last compatible version and shows a notice that you need a newer macOS to get future updates. **It still opens**, but it no longer gets security fixes.

- **10.13 and 10.14 → Chrome 116.** The last one was 116.0.5845.187 (September 2023). 117 needs macOS 10.15.
- **10.15 → Chrome 128.** M128 was Chromium's last release for Catalina. It's the one on our test Mac.
- **11 Big Sur → Chrome 138.**
- **12 Monterey → Chrome 150.** 151 dropped it (July 2026).

Google doesn't offer downloads of old Chrome versions. **Don't install Chrome from unofficial download sites**: if you already have it, it stays on the last compatible version; if not, use Firefox.

To check your version: **Chrome menu → About Google Chrome**, or in Terminal:

```bash
/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "/Applications/Google Chrome.app/Contents/Info.plist"
```

## Firefox

- **10.15 Catalina, 11 Big Sur, 12 Monterey:** **current Firefox** (162 in December 2026) needs macOS 10.15 or later. Download it from [firefox.com](https://www.firefox.com).
- **10.12 Sierra, 10.13 High Sierra, 10.14 Mojave:** **Firefox 115 ESR**. Mozilla offers it automatically when you download from those systems and patches it until March 2027.

## Safari, Edge, Brave, Opera and Vivaldi on each macOS

| macOS | [Safari](../safari/README.en.md) | [Edge](../edge/README.en.md) | [Brave](../brave/README.en.md) | [Opera](../opera-vivaldi/README.en.md) | [Vivaldi](../opera-vivaldi/README.en.md) |
|---|---|---|---|---|---|
| 10.13 High Sierra | 13.1.2 | 116 | 1.57.64 | 102 | 6.2 |
| 10.14 Mojave | 14.1.2 | 116 | 1.57.64 | 102 | 6.2 |
| **10.15 Catalina** | 15.6.1 | 128 | 1.69.168 · [1.101 adapted](../../macos-catalina/brave-actual/README.en.md) ✅ | 114 | 6.9 |
| 11 Big Sur | 16.6.1 | 138 | 1.80.125 | 122 | 7.5 |
| 12 Monterey | 17.6 | 150 | 1.92.144 | 134 | 8.1 |
| 13 Ventura | 18.6 | Current | Current | Current | Current |

All of them except Safari are Chromium inside, so they drop your macOS along with Chrome. Safari comes with the OS and can't be updated on its own: if sites fail in it, see [what to do about Safari on an old Mac](../safari/README.en.md).

## What about Chromium-based apps?

Claude Desktop, VS Code, Spotify, Slack, Discord and WhatsApp use Chromium/Electron inside, so they drop your macOS at the same time as Chrome. See the [apps by macOS version table](../README.en.md), [Claude Desktop](../claude-desktop/README.en.md) and [VS Code](../vscode/README.en.md).

## FAQ

**What is the last Chrome version for Catalina?**
The last official one is Chrome 128 (128.0.6613.138); from 129 on it needs macOS 11. If you want current Chrome (159), you can adapt it on your Mac with [this guide](../../macos-catalina/chrome-actual/README.en.md), tested with YouTube.

**What is the last Chrome version for Mojave or High Sierra?**
Chrome 116.0.5845.187. From 117 on it needs macOS 10.15.

**What is the last Chrome version for Big Sur? And for Monterey?**
Big Sur: Chrome 138. Monterey: Chrome 150.

**Which browser is safest on an old Mac?**
Firefox: the current one on 10.15 or later, and Firefox 115 ESR (patched until March 2027) on 10.12–10.14.

**What is the last Microsoft Edge for Monterey or Big Sur?**
Edge 150 on Monterey and Edge 138 on Big Sur. The official installers are on the [Edge page](../edge/README.en.md).

**What is the last Brave version for Catalina?**
The official one is 1.69.168. You can also adapt the current one with [the Brave on Catalina guide](../../macos-catalina/brave-actual/README.en.md).

**How long will Chrome work on macOS Ventura?**
Google hasn't given a date. In December 2026 the current version still asks for macOS 13, so on Ventura it updates as usual.

**Does claude.ai work on an old Mac?**
Yes, in any of these browsers. For the desktop app, see [Claude Desktop on an old Mac](../claude-desktop/README.en.md).

**Can I still download Chrome 128 for Catalina (or Chrome 138 for Big Sur)?**
Not from Google: it only offers the current Chrome, which won't install on an old macOS. If Chrome is already installed it stays on the last version for your system. If it isn't, install current Firefox (Catalina, Big Sur, Monterey) or Firefox 115 ESR (Sierra to Mojave) from firefox.com. Avoid unofficial Chrome download sites.

**Chrome says I need a newer macOS to get updates. Does it still work?**
Yes. Chrome keeps opening on the last version for your system (128 on Catalina, 138 on Big Sur, 150 on Monterey, 116 on High Sierra and Mojave), but it no longer gets security fixes. For daily browsing on an old Mac, Firefox is the safer choice.

## Sources

- Chrome 116.0.5845.187, the last for 10.13/10.14 — [TidBITS](https://talk.tidbits.com/t/final-google-chrome-for-macos-10-13-and-10-14/24382)
- M128, the last for 10.15 — [Chromium embedder-dev](https://groups.google.com/a/chromium.org/g/embedder-dev/c/7krCQcXLq1Y)
- Chrome 138, the last for Big Sur — [MacRumors](https://www.macrumors.com/2025/07/16/google-chrome-138-last-version-support-mac-big-sur/)
- Chrome 150, the last for Monterey — [PiunikaWeb](https://piunikaweb.com/2026/07/01/chrome-151-rolling-out-end-of-support-macos-monterey/) · [9to5Google](https://9to5google.com/2026/01/23/google-chrome-ending-support-for-macos-monterey-in-july-2026/)
- Chrome requirements — [Google](https://support.google.com/chrome/a/answer/7100626)
- Firefox 115 ESR for 10.12–10.14 — [Mozilla](https://support.mozilla.org/kb/firefox-users-macos-1012-1013-1014-moving-to-extended-support)
- Firefox requirements (macOS 10.15 or later) — [firefox.com](https://www.firefox.com/firefox/system-requirements)
- Safari 15.6.1 for Catalina and Big Sur — [MacRumors](https://www.macrumors.com/2022/08/18/safari-security-update-macos-big-sur-catalina/)

[← All apps by macOS version](../README.en.md)
