# Chrome for Catalina, Mojave and other old Macs: last version for each macOS

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** The last Chrome and Firefox for your macOS, and **which one still gets security patches**.

> **Want current Chrome on Catalina?** With bridge dylibs you can run Chrome 159: [current Chrome on Catalina](../../macos-catalina/chrome-actual/README.en.md), tested with YouTube.

## Last Chrome and Firefox for each macOS

| macOS | Last Chrome, from Google | Firefox | Recommendation |
|---|---|---|---|
| **10.11 El Capitan** | 103.0.5060.134 · [Download](https://dl.google.com/release2/chrome/fnc67wptv5dybsdbrounkk36mu_103.0.5060.134/GoogleChrome-103.0.5060.134.dmg) | 78.15 ESR · [Download](https://releases.mozilla.org/pub/firefox/releases/78.15.0esr/mac/en-US/Firefox%2078.15.0esr.dmg) (no patches since 2021) | **Firefox 78.15 ESR**, with care ([see](../sierra/README.en.md)) |
| **10.12 Sierra** | 103.0.5060.134 · [Download](https://dl.google.com/release2/chrome/fnc67wptv5dybsdbrounkk36mu_103.0.5060.134/GoogleChrome-103.0.5060.134.dmg) | 115 ESR · [Download](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/mac/en-US/Firefox%20115.47.0esr.dmg) | **Firefox 115 ESR** |
| **10.13 High Sierra** | 116.0.5845.187 · [Download](https://dl.google.com/release2/chrome/acmm55cy3sg73rcub4rfcdfjjmza_116.0.5845.187/GoogleChrome-116.0.5845.187.dmg) | 115 ESR · [Download](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/mac/en-US/Firefox%20115.47.0esr.dmg) | **Firefox 115 ESR** |
| **10.14 Mojave** | 116.0.5845.187 · [Download](https://dl.google.com/release2/chrome/acmm55cy3sg73rcub4rfcdfjjmza_116.0.5845.187/GoogleChrome-116.0.5845.187.dmg) | 115 ESR · [Download](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/mac/en-US/Firefox%20115.47.0esr.dmg) | **Firefox 115 ESR** |
| **10.15 Catalina** | 128.0.6613.138 · [Download](https://dl.google.com/release2/chrome/gtm24cqmnwgcp7dtscvlmsbrwa_128.0.6613.138/GoogleChrome-128.0.6613.138.dmg) · ✅ [159 adapted](../../macos-catalina/chrome-actual/README.en.md) | Current (162) | **Current Firefox** |
| **11 Big Sur** | 138.0.7204.184 · [Download](https://dl.google.com/release2/chrome/acvbvqaeyyrjo6kygs27pc5y27ea_138.0.7204.184/GoogleChrome-138.0.7204.184.dmg) | Current | **Current Firefox** |
| **12 Monterey** | 150.0.7871.125 · [Download](https://dl.google.com/release2/chrome/kjpfr4hhda65lyoxi6u4o42bke_150.0.7871.125/GoogleChrome-150.0.7871.125.dmg) | Current | **Current Firefox** (or Chrome 150 while it lasts) |
| 13 Ventura or later | Current | Current | Your choice |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

<details class="ficha" markdown="1">
<summary>More apps for your macOS</summary>

[Safari](../safari/README.en.md) · [WhatsApp](../whatsapp/README.en.md) · [Office](../office/README.en.md) · [Discord](../discord/README.en.md) · [Zoom](../zoom/README.en.md) · [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md) · [Photoshop](../photoshop/README.en.md) · [Microsoft Teams](../teams/README.en.md) · [Slack](../slack/README.en.md) · [Steam](../steam/README.en.md) · [Minecraft](../minecraft/README.en.md) · [OBS Studio](../obs/README.en.md) · [VLC](../vlc/README.en.md) · [Notion](../notion/README.en.md) · [1Password and Bitwarden](../1password-bitwarden/README.en.md) · [Dropbox and Google Drive](../dropbox-google-drive/README.en.md) · [all the others](../README.en.md).

</details>

**In short: on an old Mac, use Firefox.** Mozilla still ships Firefox for macOS 10.15 or later, and for 10.12–10.14 it keeps **Firefox 115 ESR** with security patches **until March 2027**. Chrome, on the other hand, freezes at the last version that supported your macOS and stops getting patches.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The last **Google Chrome** and **Firefox** version that runs on **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, and which one to use on each to keep getting security patches. Data from Google's and Mozilla's official notes (linked below); Chrome 128 and current Firefox checked on Catalina.

| Fact sheet | |
|---|---|
| Status | 📚 Reference |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · Chrome 128.0.6613.138 and Firefox 161 · December 2026 |
| Reviewed | December 2026 |

</details>

## Google Chrome

When Chrome drops your macOS, it stays on the last compatible version and shows a notice that you need a newer macOS to get future updates. **It still opens**, but it no longer gets security fixes.

- **10.13 and 10.14 → Chrome 116.** The last one was 116.0.5845.187 (September 2023). 117 needs macOS 10.15.
- **10.15 → Chrome 128.** M128 was Chromium's last release for Catalina. It's the one on our test Mac.
- **11 Big Sur → Chrome 138.**
- **12 Monterey → Chrome 150.** 151 dropped it (July 2026).

### Download Chrome 128, 138, 150 or 116 from Google

Google's download page only shows current Chrome, which won't install on an old macOS. But its update server still hands out the last version for each system. These are the files it offers each macOS, asked on December 25, 2026:

| macOS | Official installer | SHA-256 given by Google |
|---|---|---|
| OS X 10.10 Yosemite | [GoogleChrome-87.0.4280.88.dmg](https://dl.google.com/release2/chrome/fTu1vgNsG3M-ZXoynxnQUA_87.0.4280.88/GoogleChrome-87.0.4280.88.dmg) | `bf1fe9c0809833f13e558029f6e01d5ec8c1761b405b3b19e3f1cd2cdc4aea1a` |
| 10.11 El Capitan, 10.12 Sierra | [GoogleChrome-103.0.5060.134.dmg](https://dl.google.com/release2/chrome/fnc67wptv5dybsdbrounkk36mu_103.0.5060.134/GoogleChrome-103.0.5060.134.dmg) | `cec46f072974f5eb82f660328d395cde5c3e6b2056e5ccba628a7af1c722123a` |
| 10.13 High Sierra, 10.14 Mojave | [GoogleChrome-116.0.5845.187.dmg](https://dl.google.com/release2/chrome/acmm55cy3sg73rcub4rfcdfjjmza_116.0.5845.187/GoogleChrome-116.0.5845.187.dmg) | `9c338299144c8eabe355e2cfb740dfd1f3d8fe42732f2e015e9901c0b9c499aa` |
| **10.15 Catalina** | [GoogleChrome-128.0.6613.138.dmg](https://dl.google.com/release2/chrome/gtm24cqmnwgcp7dtscvlmsbrwa_128.0.6613.138/GoogleChrome-128.0.6613.138.dmg) | `c1dea7dc078ac4a773fb95fd5f14e2d501f3981cb329180859c7378811e1b59b` |
| 11 Big Sur (Intel, M1) | [GoogleChrome-138.0.7204.184.dmg](https://dl.google.com/release2/chrome/acvbvqaeyyrjo6kygs27pc5y27ea_138.0.7204.184/GoogleChrome-138.0.7204.184.dmg) | `28cf5f2b9cda5cd09d55f09137d6f447122f1fb5710a59f8128f5880e11df0f6` |
| 12 Monterey (Intel, M1) | [GoogleChrome-150.0.7871.125.dmg](https://dl.google.com/release2/chrome/kjpfr4hhda65lyoxi6u4o42bke_150.0.7871.125/GoogleChrome-150.0.7871.125.dmg) | `ba531ef803fae5df550763bbbe12e7497f9d51f0bb5ea59de0668e1105c605a7` |

1. Download the file for your macOS and check it's the genuine one. If the result matches the table, it hasn't been modified:

```bash
shasum -a 256 ~/Downloads/GoogleChrome-*.dmg
```

2. Open the `.dmg` and drag **Google Chrome** to **Applications**.

We haven't installed these files: the links and the SHA-256 come from Google's reply. **These versions no longer get security patches**, so use them only for what Firefox can't do well. And don't install Chrome from unofficial download sites.

To check your version: **Chrome menu → About Google Chrome**, or in Terminal:

```bash
/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "/Applications/Google Chrome.app/Contents/Info.plist"
```

## Firefox

- **10.15 Catalina, 11 Big Sur, 12 Monterey:** **current Firefox** (162 in December 2026) needs macOS 10.15 or later. Download it from [firefox.com](https://www.firefox.com).
- **10.12 Sierra, 10.13 High Sierra, 10.14 Mojave:** **Firefox 115 ESR**. Mozilla offers it automatically when you download from those systems and patches it until March 2027. Direct download from Mozilla: [115.47.0 ESR](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/mac/en-US/Firefox%20115.47.0esr.dmg), the December 2026 one. It then updates itself.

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

**On an old Windows PC?** See [Chrome 109 and Firefox 115 for Windows 7 and 8.1](../../windows-antiguo/navegadores/README.en.md).

## FAQ

**What is the last Chrome version for Catalina?**
The last official one is Chrome 128 (128.0.6613.138); from 129 on it needs macOS 11. If you want current Chrome (159), you can adapt it on your Mac with [this guide](../../macos-catalina/chrome-actual/README.en.md), tested with YouTube.

**What is the last Chrome version for Mojave or High Sierra?**
Chrome 116.0.5845.187. From 117 on it needs macOS 10.15.

**What is the last Chrome version for Big Sur? And for Monterey?**
Big Sur: Chrome 138.0.7204.184. Monterey: Chrome 150.0.7871.125. Both can still be downloaded from Google's server, with the links on this page.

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
Yes, from Google's own server. Its download page only shows current Chrome, but its update service still hands out 128 for Catalina, 138 for Big Sur, 150 for Monterey and 116 for High Sierra and Mojave. The links and their SHA-256 are in the table above. They no longer get patches: Firefox is safer for daily browsing.

**Chrome says I need a newer macOS to get updates. Does it still work?**
Yes. Chrome keeps opening on the last version for your system (128 on Catalina, 138 on Big Sur, 150 on Monterey, 116 on High Sierra and Mojave), but it no longer gets security fixes. For daily browsing on an old Mac, Firefox is the safer choice.

## Sources

- Chrome 116.0.5845.187, the last for 10.13/10.14 — [TidBITS](https://talk.tidbits.com/t/final-google-chrome-for-macos-10-13-and-10-14/24382)
- Version, link and SHA-256 of each installer — Google's update service (`update.googleapis.com`), asked on December 25, 2026 with each macOS version
- M128, the last for 10.15 — [Chromium embedder-dev](https://groups.google.com/a/chromium.org/g/embedder-dev/c/7krCQcXLq1Y)
- Chrome 138, the last for Big Sur — [MacRumors](https://www.macrumors.com/2025/07/16/google-chrome-138-last-version-support-mac-big-sur/)
- Chrome 150, the last for Monterey — [PiunikaWeb](https://piunikaweb.com/2026/07/01/chrome-151-rolling-out-end-of-support-macos-monterey/) · [9to5Google](https://9to5google.com/2026/01/23/google-chrome-ending-support-for-macos-monterey-in-july-2026/)
- Chrome requirements — [Google](https://support.google.com/chrome/a/answer/7100626)
- Firefox 115 ESR for 10.12–10.14 — [Mozilla](https://support.mozilla.org/kb/firefox-users-macos-1012-1013-1014-moving-to-extended-support)
- Firefox requirements (macOS 10.15 or later) — [firefox.com](https://www.firefox.com/firefox/system-requirements)
- Safari 15.6.1 for Catalina and Big Sur — [MacRumors](https://www.macrumors.com/2022/08/18/safari-security-update-macos-big-sur-catalina/)

[← All apps by macOS version](../README.en.md)
