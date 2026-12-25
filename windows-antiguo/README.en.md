# Last version of every app for Windows 7, 8.1 and 10

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a PC.** The last version of every app for **Windows 7, 8.1 and 10**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which version of **Chrome, Firefox, Spotify, VS Code, Discord, Zoom, Office, Python, Node.js and Claude** is the last one for **Windows 7, Windows 8.1 and Windows 10**, from each vendor's official requirements. We haven't run these versions on a Windows PC, and we say so where a source isn't official.

| Facts | |
|---|---|
| Status | 📚 Reference · ❔ untested on a real PC |
| Origin | Each vendor's requirements and release notes, checked on 21 December 2026 |
| Security | An unpatched app is riskier the more it touches the internet: on Windows 7 and 8.1, browse with Firefox 115 ESR, which still gets patches |
| Systems | Windows 7 SP1, Windows 8.1 and Windows 10 (22H2) |

</details>

## The table

| App | Windows 7 | Windows 8.1 | Windows 10 |
|---|---|---|---|
| **Firefox** | **115 ESR**, patched until March 2027 | **115 ESR**, patched until March 2027 | ✅ Current |
| **Chrome** | 109 · [official download](navegadores/README.en.md#download-chrome-109-from-google) | 109 · [official download](navegadores/README.en.md#download-chrome-109-from-google) | ✅ Current |
| **Edge** | 109 | 109 | ✅ Current |
| **Opera** | 95 | 95 | ✅ Current |
| **Claude (web)** | In Firefox 115 ESR | In Firefox 115 ESR | ✅ |
| **Claude Desktop** | ❌ Needs Windows 10 | ❌ Needs Windows 10 | ✅ Current |
| **Claude Code** | ❌ | ❌ | ✅ From Windows 10 1809 |
| **Spotify** | 1.2.5.1006 (reported by users) | No confirmed version | ✅ Current, 64-bit only |
| **Discord** | ❌ Unsupported since March 2024: use it in the browser | ❌ Same | ✅ Current |
| **Telegram Desktop** | ✅ Current (7.5.3) | ✅ Current (7.5.3) | ✅ Current |
| **Zoom** | 5.17.11, now below the minimum version for joining meetings | 5.17.11, same | ✅ Current |
| **Steam** | ❌ Since 1 January 2024 | ❌ Since 1 January 2024 | ✅ Current |
| **LibreOffice** | 25.2.7 | 25.2.7 | ✅ Current |
| **Microsoft 365** | Version 2002, no patches since January 2023 | Unsupported since January 2023 | Check with Microsoft |
| **VS Code** | 1.70.3 | 1.79.2 | ✅ Current (64-bit) |
| **Node.js** | 13.14.0 | 16.20.2 | 26 |
| **Python** | 3.8.10 | 3.12 | ✅ Current |
| **Git** | 2.46.2 | 2.55.0(5) | ✅ Current |

**In short:** on Windows 7 and 8.1, the change that matters most is the browser. **Firefox 115 ESR** is the one still getting patches, and many services whose app no longer installs work from there. On Windows 10 almost everything is still current.

## Pick by what you want to do

- [Browsers on Windows 7, 8.1 and 10](navegadores/README.en.md): which ones still get patches.
- [Claude and ChatGPT on old Windows](claude/README.en.md): web, app and Claude Code, with Opus 5.6 and Sonnet 5.6.
- [Coding on old Windows](programar/README.en.md): VS Code, Node.js, Python, Git and Electron.

On a Mac instead? See [modern apps on an old Mac](../mac-antiguo/README.en.md).

## Windows 10 in 2026

Regular Windows 10 support ended in October 2025. Home users can get Extended Security Updates (**ESU**), and Microsoft stretched that program to **12 October 2027**. You need Windows 10 **22H2** and have to enroll from Windows Update. In the European Economic Area, signing in with a Microsoft account is enough; elsewhere you can also back up your settings or redeem 1,000 Rewards points.

Google says Chrome's end on Windows 10 has no date yet. Node.js is already preparing the move: its next major version, 27, is in testing and its development docs ask for Windows 11.

## Why so many apps stopped at once

Many desktop apps (VS Code, Discord, Spotify, Steam) carry **Chromium** inside. Chromium 109, from January 2023, was the last one for Windows 7, 8 and 8.1. As each app moved to a later version, it stopped opening on those systems. The same happens on the Mac with [each Electron version](../mac-antiguo/electron/README.en.md).

## Before you install an old version

1. Download it from the program's **official site**. "Old version" sites often add their own installers.
2. Check whether your Windows is **32 or 64-bit** (`Windows + Pause`). VS Code dropped 32-bit after 1.83.
3. In the installer's Properties → **Digital Signatures** you should see the vendor's name.
4. Turn off automatic updates if the app updates itself to a version that no longer opens.

## FAQ

**Which browser can I use on Windows 7 in 2026?**
Firefox 115 ESR. Mozilla keeps patching it on Windows 7, 8 and 8.1 until March 2027. Chrome and Edge stopped at 109 and get no patches.

**What is the last Spotify version for Windows 7?**
Users on Spotify's forum name 1.2.5.1006, but Spotify publishes no official list. Today it needs 64-bit Windows 10 or Windows 11.

**Does Discord work on Windows 7?**
The app has been unsupported since 15 March 2024. Discord says you can keep using it in the browser if yours meets its requirements.

**Does Zoom work on Windows 7 or 8.1?**
The last app was 5.17.11. Since August 2026 Zoom asks for 7.1.5 or later to join meetings, so that one no longer does the job. The alternative is joining from the browser with the invitation link.

**How long does Windows 10 get updates?**
With the consumer ESU program, until 12 October 2027. Without it, updates stopped in October 2025.

**Did you test these versions?**
No. The Mac guides on this site are tested on a real Mac, but this section comes from official requirements. If you try one on your PC, tell us on GitHub and we'll add it.

## Sources

- Firefox: [Mozilla support for Windows 7, 8 and 8.1](https://support.mozilla.org/en-US/kb/firefox-users-windows-7-8-and-81-moving-extended-support)
- Chrome: [system requirements](https://support.google.com/chrome/a/answer/7100626?hl=en) · Edge: [lifecycle](https://learn.microsoft.com/lifecycle/products/microsoft-edge) · Opera: [Opera 95](https://blogs.opera.com/desktop/2023/02/opera-95-stable/)
- Spotify: [supported devices](https://support.spotify.com/us/article/supported-devices-for-spotify/) and [forum thread about Windows 7](https://community.spotify.com/t5/Desktop-Windows/Is-this-the-end-of-support-for-Windows-7/td-p/5520429) (users)
- Discord: [end of support for Windows 7, 8 and 8.1](https://support.discord.com/hc/en-us/articles/20470973046295/) · Telegram: [supported systems](https://github.com/telegramdesktop/tdesktop#supported-systems)
- Zoom: [Kansas State University notice](https://www.k-state.edu/news/it/articles/2024/04/zoom-desktop-app-will-no-longer-support-windows-7-and-windows-8-8-1.html) and [current minimum version](../mac-antiguo/zoom/README.en.md)
- Steam: [PC Gamer, quoting Valve](https://pcgamer.com/pour-one-out-for-the-late-great-windows-7-steam-has-finally-stopped-supporting-windows-7-8-and-81)
- LibreOffice: [requirements in the 25.2 source](https://github.com/LibreOffice/core/blob/libreoffice-25-2/README.md) · Microsoft 365: [end of support on Windows 7](https://learn.microsoft.com/deployoffice/endofsupport/windows-7-support)
- Windows 10 ESU: [BleepingComputer](https://bleepingcomputer.com/news/microsoft/microsoft-quietly-extends-free-windows-10-esu-support-to-october-2027) and [Help Net Security](https://www.helpnetsecurity.com/2026/06/26/microsoft-windows-10-free-security-updates-esu-program/)
- VS Code, Node.js, Python and Git: in [Coding on old Windows](programar/README.en.md)
