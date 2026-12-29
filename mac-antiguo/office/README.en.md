# Microsoft Office on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ Catalina installer checked · 📚 the rest, per the vendor.** The last Word, Excel and PowerPoint for each macOS, with **Microsoft's official installer**.

## Last Microsoft Office version for each macOS

| macOS | Last Office version | Released | First version that no longer installs |
|---|---|---|---|
| macOS 10.12 Sierra | **16.30** (19101301) | October 2019 | 16.31 needs 10.13 |
| macOS 10.13 High Sierra | **16.43** (20110804) | November 2020 | 16.44 needs 10.14 |
| macOS 10.14 Mojave | **16.54** (21101001) | October 2021 | 16.55 needs 10.15 |
| **macOS 10.15 Catalina** | **16.66** (22100900) ✅ installer checked | October 2022 | 16.67 needs macOS 11 |
| macOS 11 Big Sur | **16.77** (23091003) | September 2023 | 16.78 needs macOS 12 |
| macOS 12 Monterey | **16.89.1** (24091630); 16.88 per Microsoft | September 2024 | 16.90 needs macOS 13 |
| macOS 13 Ventura | **16.101** (25091314) | September 2025 | 16.102 needs macOS 14 |

Word, Excel, PowerPoint, Outlook and OneNote always share the same number: Microsoft ships them together. The Sierra, High Sierra and Mojave rows come from Wikipedia and TidBITS, because Microsoft's support page no longer mentions systems older than Big Sur; their installers are still on Microsoft's server, but we haven't tested them on those systems. On Monterey, Microsoft's page names 16.88 as the last one, but it later released 16.89.1, which still installs there and is the one Homebrew serves for macOS 12. Below we link the 16.88 installer, which is the one we checked on its server.

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Microsoft Office** version (Word, Excel, PowerPoint, Outlook and OneNote, for Microsoft 365, Office 2021 or Office 2019) is the last one that installs on **macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey and 13 Ventura**, and where to download its official Microsoft installer without upgrading macOS.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ 16.66 installer for Catalina downloaded and checked on a Mac running 10.15.7 (Microsoft signature, notarized, requires 10.15) |
| Source | Microsoft support page "Upgrade macOS to continue receiving Microsoft 365 and Office for Mac updates" and the [Office for Mac update history](https://learn.microsoft.com/en-us/officeupdates/update-history-office-for-mac), read in December 2026 |
| Download | Microsoft's official server: `officecdn.microsoft.com` |
| License | Your usual one (Microsoft 365, Office 2021 or Office 2019): the installer has no license in it |
| Security | Old versions get no patches: be careful with documents and attachments from unknown senders |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## Why the office.com download won't install

Microsoft's website and the App Store always give you the current Office, which needs one of the three latest macOS versions. On an older Mac the installer says it needs a newer macOS, and Microsoft AutoUpdate stops offering updates. In Microsoft's words, your Office apps **keep working**, but they no longer get updates, security updates included.

So the fix isn't upgrading macOS: it's installing the last version Microsoft released for your system, which is still on its server.

## How to download the version for your macOS

1. Copy the link for your system. They all start with `https://officecdn.microsoft.com/pr/C1297A47-86C4-4C1F-97FA-950631F94777/MacAutoupdate/` and end in:

   | macOS | File |
   |---|---|
   | Sierra | `Microsoft_Office_16.30.19101301_Installer.pkg` (1.58 GB) |
   | High Sierra | `Microsoft_Office_16.43.20110804_Installer.pkg` (1.59 GB) |
   | Mojave | `Microsoft_Office_16.54.21101001_Installer.pkg` (1.86 GB) |
   | Catalina ✅ | `Microsoft_Office_16.66.22100900_Installer.pkg` (2.09 GB) |
   | Big Sur | `Microsoft_365_and_Office_16.77.23091003_Installer.pkg` (2.23 GB) |
   | Monterey | `Microsoft_365_and_Office_16.88.24081116_Installer.pkg` (2.57 GB) |
   | Ventura | `Microsoft_365_and_Office_16.101.25091314_Installer.pkg` (2.62 GB) |

   It's the full package (Word, Excel, PowerPoint, Outlook, OneNote and OneDrive), without Teams. For Catalina, for example:
   ```bash
   cd ~/Downloads
   curl -L -C - -O https://officecdn.microsoft.com/pr/C1297A47-86C4-4C1F-97FA-950631F94777/MacAutoupdate/Microsoft_Office_16.66.22100900_Installer.pkg
   ```
   `-C -` lets you resume the download if it drops (it's 2 GB).

2. Before installing, check it's Microsoft's original:
   ```bash
   pkgutil --check-signature Microsoft_Office_16.66.22100900_Installer.pkg
   spctl --assess --type install -vv Microsoft_Office_16.66.22100900_Installer.pkg
   shasum -a 256 Microsoft_Office_16.66.22100900_Installer.pkg
   ```
   It must say **Developer ID Installer: Microsoft Corporation (UBF8T346G9)**, `accepted` and `source=Notarized Developer ID`. The Catalina package's SHA-256 is `a877f4b2ee6816fc335ce6068d3253e44966da90b75f0a6e1f3734edec13dc98`.

3. Double-click the `.pkg` and follow the installer. When you open Word, sign in with the Microsoft account that holds your license.

4. **Don't expect Microsoft AutoUpdate to move you to a newer version:** it won't offer one on your system, and if you ever saw one, it wouldn't open.

**What we saw on Catalina with 16.66:** the official link is still live (2,089,740,834 bytes), the package requires `os-version min="10.15"`, ships Word, Excel, PowerPoint, OneNote and Outlook 16.66, OneDrive 22.181 and AutoUpdate 4.52, and is universal (Intel and Apple Silicon). Microsoft's certificate expired in May 2023, but the package carries a trusted timestamp from 9 October 2022, so macOS still accepts it as notarized.

**On an old Windows PC?** See [Office and LibreOffice on Windows 7, 8.1 and 10](../../windows-antiguo/README.en.md).

## FAQ

**What is the last version of Office for macOS Catalina?**
16.66 (build 22100900), from October 2022. From 16.67 on, Word, Excel and PowerPoint need macOS 11 Big Sur. We checked its official installer on a Mac running macOS 10.15.7: Microsoft signature, notarized, requires 10.15.

**What is the last Office version for Mojave or High Sierra?**
16.54 on Mojave (October 2021) and 16.43 on High Sierra (November 2020). On Sierra, 16.30. We haven't tested them on those systems.

**And for Big Sur, Monterey or Ventura?**
16.77 on Big Sur, 16.89.1 on Monterey (Microsoft names 16.88) and 16.101 on Ventura.

**Does Microsoft 365 work on an old Mac?**
Yes, with the version that matches your macOS. According to Microsoft, Office apps keep working even when your system no longer gets Office updates; what you lose is new updates, security ones included.

**Where can I safely download an old version of Office for Mac?**
From Microsoft's official server, officecdn.microsoft.com, with the file names on this page. Check the signature with pkgutil: it must be Microsoft Corporation (UBF8T346G9).

**Does the old installer include a license?**
No. It's the same installer for Microsoft 365, Office 2021 and Office 2019: when you open Word you sign in with your Microsoft account and it uses your license.

**What if I don't have an Office license?**
LibreOffice opens and saves Word, Excel and PowerPoint documents, and also has a version for each macOS: see [the last LibreOffice for your Mac](../libreoffice/README.en.md) (25.8.7, tested on Catalina).

## Sources

- Microsoft, "Upgrade macOS to continue receiving Microsoft 365 and Office for Mac updates" (support.microsoft.com): 16.101 last for Ventura, 16.88 for Monterey; earlier versions of the same page: 16.66 last for Catalina
- [Office for Mac update history](https://learn.microsoft.com/en-us/officeupdates/update-history-office-for-mac) and [release notes](https://learn.microsoft.com/en-us/officeupdates/release-notes-office-for-mac): builds, dates, full-package links and "A minimum of macOS Monterey is required to install versions 16.78 or later"
- Last versions for Mojave, High Sierra and Sierra: [Wikipedia (Office 2019)](https://en.wikipedia.org/wiki/Office_2019) and [TidBITS (Office 16.54)](https://tidbits.com/watchlist/microsoft-office-2019-16-54/)
- Checked here: the 16.66 installer downloaded in full on macOS 10.15.7 (`pkgutil`, `spctl`, SHA-256 and `Distribution`), December 2026
