# Photoshop on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Current Photoshop needs **macOS 14**. Here is the last one yours supports, per Adobe.

## Last Photoshop version for each macOS

| macOS | Last Photoshop | What Adobe said |
|---|---|---|
| macOS 10.13 High Sierra | **21** (Photoshop 2020) | 22 needs Mojave |
| macOS 10.14 Mojave | **22** (Photoshop 2021) | 23 needs Catalina |
| **macOS 10.15 Catalina** | **23** (Photoshop 2022) | 24 needs Big Sur |
| macOS 11 Big Sur | **25** (Photoshop 2024) | 26 can't be installed on Big Sur |
| macOS 12 Monterey | **25** (Photoshop 2024) | 26 (2025) supported it at first, but it's no longer on its list |
| macOS 13 Ventura | **26** (Photoshop 2025) | 27 lists macOS 14, 15 and 26 |
| macOS 14 or later | Current (28) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Photoshop 2022 (23.x); on Mojave, Photoshop 2021 (22.x); on Big Sur, Photoshop 2024 (25.x). The hard part is getting it: Adobe only lets you install the current version and the one before, and both need macOS 14. **If you already have it installed, don't update it or delete it.**

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Adobe Photoshop** supports **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, per the requirements Adobe published with each version. The current one (28) needs macOS 14.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Adobe's requirements pages, the current one and each year's |
| Price | Paid subscription |
| Reviewed | December 2026 |

</details>

## If you already have Photoshop installed

1. Check your version: **Photoshop → About Photoshop**. Or in Terminal, changing the year to yours:

   ```bash
   /usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' "/Applications/Adobe Photoshop 2022/Adobe Photoshop 2022.app/Contents/Info.plist"
   ```

2. In the **Creative Cloud** app, open its preferences and turn off automatic app updates.
3. If you ever update by hand, choose to keep the previous version.
4. Back up the Mac with Time Machine: if you lose that installation, Adobe may not let you install it again.

## If you don't have it installed

Adobe says only "the current and prior versions" can be installed from Creative Cloud. In December 2026 those are 28 and 27, and neither supports macOS 12 or earlier. The Creative Cloud app itself also needs macOS 12.

**Don't download Photoshop from "old version" websites.** They aren't Adobe's, the files are often modified and many carry malware. We don't link to any.

## Watch out for Camera Raw

Photoshop and Camera Raw update separately. Adobe warned that **Camera Raw 17 doesn't support macOS 12**, even if Photoshop itself opened. If you have a new camera and your RAW photos won't open, this is usually why.

## FAQ

**What is the last Photoshop version for macOS Catalina?**
Photoshop 2022 (23.x). Photoshop 2023 (24.x) needs macOS 11 Big Sur, per Adobe's requirements.

**Which Photoshop works on Mojave or High Sierra?**
On Mojave, Photoshop 2021 (22.x). On High Sierra, Photoshop 2020 (21.x).

**Which Photoshop should I install on Big Sur or Monterey?**
The last one Adobe listed for both is Photoshop 2024 (25.x). Version 26 can't be installed on Big Sur, and Adobe stopped listing Monterey for it.

**Can I still download Photoshop 2022 from Creative Cloud?**
Adobe states it only offers the current version and the one before. If you didn't already have it installed, it normally won't show up.

**Why won't Creative Cloud install on my Mac?**
Because the Creative Cloud app needs macOS 12 Monterey or later.

**Is there a free alternative to Photoshop on an old Mac?**
GIMP 2.10.38 opens back to High Sierra, and the current Krita accepts Catalina. The downloads are in [GIMP, Inkscape and Krita on an old Mac](../gimp-inkscape-krita/README.en.md).

## Sources

- [Adobe: Photoshop requirements (current)](https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/adobe-photoshop-on-desktop-technical-requirements.html)
- [Adobe: Photoshop versions you can install](https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/photoshop-supported-versions.html)
- [Adobe: Creative Cloud app requirements](https://helpx.adobe.com/download-install/apps/system-requirements/creative-cloud-desktop-app-system-requirements.html)
- Archived copies of Adobe's page for each year: [2020](https://web.archive.org/web/20200528164850/https://helpx.adobe.com/photoshop/system-requirements.html) · [2021](https://web.archive.org/web/20210531211609/https://helpx.adobe.com/photoshop/system-requirements.html) · [2022](https://web.archive.org/web/20250402234643/https://helpx.adobe.com/photoshop/system-requirements/2022.html) · [2023](https://web.archive.org/web/20230708092144/https://helpx.adobe.com/photoshop/system-requirements.html) · [2024](https://web.archive.org/web/20250401072305/https://helpx.adobe.com/photoshop/system-requirements/2024.html) · [2025, in May](https://web.archive.org/web/20250531001447/https://helpx.adobe.com/photoshop/system-requirements.html) · [2025, latest](https://web.archive.org/web/20260211031319/https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/adobe-photoshop-on-desktop-technical-requirements.html)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
