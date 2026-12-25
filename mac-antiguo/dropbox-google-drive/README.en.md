# Dropbox and Google Drive on an old Mac: what works on each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Dropbox still works from **macOS 10.13**. Google Drive for desktop needs **macOS 13**.

## Dropbox and Google Drive on each macOS

| macOS | Dropbox (app) | Google Drive for desktop (app) |
|---|---|---|
| OS X 10.11 El Capitan | ❌ Since October 17, 2022 | ❌ |
| macOS 10.12 Sierra | ❌ No longer supported | ❌ |
| macOS 10.13 High Sierra / 10.14 Mojave | ✅ Simplified app | ❌ Unsupported since 2022–2023 |
| **macOS 10.15 Catalina** | ✅ Simplified app | ❌ The last one was 91.0 (May 2024) |
| macOS 11 Big Sur | ✅ Full app | ❌ Needs 12.1 since autumn 2025 |
| macOS 12 Monterey | ✅ Full app | ❌ Needs 13 since mid-2026 |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** if you want a folder that syncs by itself on a Mac with Monterey or older, **Dropbox is the one that still works**. Google Drive is down to the browser.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

What happens with the **Dropbox** and **Google Drive** apps on **High Sierra, Mojave, Catalina, Big Sur and Monterey**: Dropbox carries on from macOS 10.13 with a simplified app; Google Drive for desktop now needs **macOS 13**.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Dropbox Help and Google Drive release notes |
| Dropbox minimum | macOS 11 (full app) · 10.13 (simplified app) |
| Google Drive minimum | macOS 13 Ventura |
| Reviewed | December 2026 |

</details>

## Dropbox on High Sierra, Mojave and Catalina

Since October 2025 Dropbox replaces the full app there with a **simplified version**. Dropbox staff said in its community that **syncing and sharing files keeps working** on those systems and that there was no plan to remove it.

1. Download the app from [dropbox.com/install](https://www.dropbox.com/install) and sign in. On these systems the one that runs is the simplified app.
2. The disk must be formatted as **APFS** or **Mac OS Extended (HFS+)**, which is normal on a Mac.
3. The **Dropbox** folder appears in your home folder and syncs by itself.

## Google Drive without the app

We found no official download for old versions of Drive for desktop, and the ones already installed warn that they're unsupported. You can do almost everything in the browser:

1. Go to [drive.google.com](https://drive.google.com) in [an up-to-date browser for your macOS](../navegadores/README.en.md). On Catalina, Big Sur and Monterey, current Firefox does it.
2. To **upload whole folders**, drag them onto the window.
3. To **download a folder**, right-click → **Download**: it arrives as a `.zip`.

**If your Drive app still opens:** make sure it has finished uploading your changes before you quit or uninstall it. Anything that is only in its local folder and not uploaded can be lost.

## Before removing either one

Compare a few recent files between your Mac and the website. If they match, you can uninstall the app: your files stay in the cloud.

## FAQ

**Does Dropbox work on macOS Catalina?**
Yes, with the simplified app. Dropbox ended the full app on macOS 10.13, 10.14 and 10.15 in October 2025, but says syncing continues.

**Does Google Drive for desktop work on macOS Catalina?**
Not in a supported way. Version 91.0 (May 2024) was the last for macOS 10.15.7. Use drive.google.com in the browser.

**What about Google Drive on Monterey?**
Google needs macOS 13 since mid-2026. On Monterey you have the website.

**Which cloud can I sync on Mojave or High Sierra?**
Dropbox, with its simplified app, per its requirements page.

**Do I lose my files if the app stops working?**
No, files already uploaded stay in the cloud. Just check that nothing is still waiting to upload.

## Sources

- [Dropbox: system requirements](https://help.dropbox.com/installs/system-requirements)
- [Dropbox: the simplified desktop app](https://help.dropbox.com/installs/simplified-desktop-application)
- [Dropbox: my computer is no longer supported](https://help.dropbox.com/installs/computer-os-not-supported)
- [Google Drive for desktop: release notes](https://support.google.com/a/answer/7577057)
- [Google Drive: system requirements](https://support.google.com/drive/answer/2375082)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
