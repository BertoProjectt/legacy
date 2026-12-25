# Zoom on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ Zoom 7.2.5 tested on Catalina · 📚 the rest, per the vendor.** Current Zoom works on **Catalina**. On Mojave and earlier the app can no longer join meetings.

## Last Zoom version for each macOS

| macOS | Last Zoom app | Can it join meetings today? |
|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | Zoom dropped them in November 2024 | ❌ No: the app is too old |
| macOS 10.13 High Sierra / 10.14 Mojave | **6.7.6** (February 2026) | ❌ No: Zoom requires app 7.1.5 or later since August 2026 |
| **macOS 10.15 Catalina** | **Current (7.2.5)** ✅ tested | ✅ Yes |
| macOS 11 Big Sur | Current | ✅ Yes |
| macOS 12 Monterey | Current | ✅ Yes |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Big Sur and Monterey, install the normal Zoom from zoom.us: it still supports them. On Mojave or older, the app no longer gets into meetings; join from the browser with Zoom's own web client (the *Join from your browser* link in the invitation).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Zoom Workplace** (the Zoom app for meetings) runs on **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, why on Mojave and earlier the app can no longer join meetings, and how to install it on Catalina from Zoom's own installer.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ 7.2.5 (90525) tested on Catalina: installs, opens and shows *Sign in / Join a meeting* |
| Source | Zoom's official installer (`zoom.us/client/latest/Zoom.pkg`) and Zoom's release notes |
| Signature | Developer ID Installer and Application: Zoom Communications, Inc. (BJ4HAAB9B3), notarized |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## Why it matters which version you have

- **Zoom 7.0** (March 2026) raised the minimum to **macOS 10.15 Catalina**. Zoom 6.7.6 was the last release for High Sierra and Mojave.
- Zoom also sets a **minimum app version** every few months. Since August 2026 it is **7.1.5**: an older app (like 6.7.6) is sent to update or to the web client before it can join. That's why on Mojave the app is no longer enough, even though it opens.
- On Catalina the current app is still built for 10.15 (`LSMinimumSystemVersion 10.15`), so you get updates and meetings work.

## How to install it on Catalina

1. Download Zoom's official installer: `https://zoom.us/client/latest/Zoom.pkg` (or from [zoom.us/download](https://zoom.us/download)).
2. Optional, before installing, check that it's Zoom's:
   ```bash
   spctl -a -vv -t install ~/Downloads/Zoom.pkg
   ```
   It must say `accepted`, `source=Notarized Developer ID` and **Developer ID Installer: Zoom Communications, Inc. (BJ4HAAB9B3)**.
3. Open the `.pkg`, click **Continue** and **Install**, and type your Mac's password. Zoom asks for it because it installs a helper for audio and screen sharing.
4. Open **zoom.us** from Applications. You'll see *The installation was successful* and the *Sign in / Join a meeting* screen.

**What we saw on Catalina:** Zoom Workplace 7.2.5 (90525), `LSMinimumSystemVersion 10.15`, Intel build, valid signature and notarization. It opened without errors or "needs a newer macOS" warnings and stayed running.

**To uninstall it:** in the menu bar, **zoom.us › Uninstall Zoom** (it asks for your password).

## FAQ

**Does Zoom still work on macOS Catalina?**
Yes. The current Zoom Workplace (7.2.5 in December 2026) still supports macOS 10.15. We installed and opened it on a 2013 MacBook Pro with Catalina.

**What is the last Zoom version for Mojave or High Sierra?**
Zoom Workplace 6.7.6 (February 2026). From 7.0 on, Zoom needs macOS 10.15. But since August 2026 Zoom requires app 7.1.5 or later to join meetings, so on Mojave and High Sierra use the web client from the invitation link.

**Why does Zoom say I have to update to join a meeting?**
Because Zoom raises the minimum app version every few months. If your macOS can't install that version, join with *Join from your browser*.

**Does Zoom ask for my password when installing?**
Yes, Zoom's .pkg installer asks for your Mac's password because it installs a system helper. It's Zoom's own installer, signed and notarized.

**Do I need to upgrade macOS to use Zoom on Catalina?**
No. Zoom still supports Catalina, so the normal download from zoom.us installs and works.

## Sources

- Zoom's official installer: `zoom.us/client/latest/Zoom.pkg` → `cdn.zoom.us/prod/7.2.5.90525/Zoom.pkg` (`Distribution` requires macOS 10.15), checked here in December 2026
- [TidBITS: Zoom Workplace 6.7.6](https://talk.tidbits.com/t/zoom-workplace-6-7-6/32896), the final release for macOS 10.13 and 10.14, from Zoom's release notes
- [UW–Madison: Zoom minimum version 7.1.5 from August 21, 2026](https://kb.wisc.edu/news/real-estate-news/zoom.us/kb.wisc.edu/helpdesk/news.php?id=14281)
- [UC Riverside: Zoom drops macOS 10.12 and older (November 2024)](https://lists.ucr.edu/pipermail/tech-bulletin/2024-October/000198.html)
