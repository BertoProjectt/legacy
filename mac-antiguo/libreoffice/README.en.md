# LibreOffice on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ 25.8.7 works on Catalina · 📚 the rest, per its source code.** LibreOffice's website only offers the current version, which needs macOS 11. **Download the one for your macOS here**, free and from the official archive.

## Last LibreOffice version for each macOS

| macOS | Last LibreOffice | Official download (Intel) | Why |
|---|---|---|---|
| OS X 10.11 El Capitan | **7.2.7** | [Download](https://downloadarchive.documentfoundation.org/libreoffice/old/7.2.7.2/mac/x86_64/LibreOffice_7.2.7.2_MacOS_x86-64.dmg) (285 MB) | 7.3 needs macOS 10.12 |
| macOS 10.12 Sierra | **7.3.7** | [Download](https://downloadarchive.documentfoundation.org/libreoffice/old/7.3.7.2/mac/x86_64/LibreOffice_7.3.7.2_MacOS_x86-64.dmg) (288 MB) | 7.4 needs macOS 10.13 |
| macOS 10.13 High Sierra | **7.4.7** | [Download](https://downloadarchive.documentfoundation.org/libreoffice/old/7.4.7.2/mac/x86_64/LibreOffice_7.4.7.2_MacOS_x86-64.dmg) (308 MB) | 7.5 needs macOS 10.14 |
| macOS 10.14 Mojave | **7.5.9** | [Download](https://downloadarchive.documentfoundation.org/libreoffice/old/7.5.9.2/mac/x86_64/LibreOffice_7.5.9.2_MacOS_x86-64.dmg) (317 MB) | 7.6 needs macOS 10.15 |
| **macOS 10.15 Catalina** | **25.8.7** | [Download](https://downloadarchive.documentfoundation.org/libreoffice/old/25.8.7.3/mac/x86_64/LibreOffice_25.8.7.3_MacOS_x86-64.dmg) (311 MB) | 26.2 needs macOS 11 |
| macOS 11 Big Sur or later | Current (26.8.4) | [libreoffice.org](https://www.libreoffice.org/download/) | — |

**In short:** on Catalina, LibreOffice 25.8.7; on Mojave, 7.5.9; on High Sierra, 7.4.7. They open and save Word, Excel and PowerPoint documents.

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**Have a Microsoft Office license?** See [the last Office (Word, Excel, PowerPoint) for your macOS](../office/README.en.md).

<details class="ficha" markdown="1">
<summary>More apps for your macOS</summary>

[Browsers](../navegadores/README.en.md) · [Spotify](../spotify/README.en.md) · [Safari](../safari/README.en.md) · [WhatsApp](../whatsapp/README.en.md) · [Office](../office/README.en.md) · [Discord](../discord/README.en.md) · [Zoom](../zoom/README.en.md) · [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md) · [Photoshop](../photoshop/README.en.md) · [Microsoft Teams](../teams/README.en.md) · [Slack](../slack/README.en.md) · [Steam](../steam/README.en.md) · [Minecraft](../minecraft/README.en.md) · [OBS Studio](../obs/README.en.md) · [VLC](../vlc/README.en.md) · [Notion](../notion/README.en.md) · [1Password and Bitwarden](../1password-bitwarden/README.en.md) · [Dropbox and Google Drive](../dropbox-google-drive/README.en.md) · [all the others](../README.en.md).

</details>

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **LibreOffice** version (Writer, Calc, Impress) is the last one that runs on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, taken from LibreOffice's official source code, and how to download it from the official archive without upgrading macOS.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ 25.8.7.3 tested on Catalina (opens, creates and exports to PDF) |
| Source | `configure.ac` in each branch of [LibreOffice/core](https://github.com/LibreOffice/core) (the minimum macOS it is built for), read in December 2026 |
| Download | The Document Foundation's official archive: `downloadarchive.documentfoundation.org/libreoffice/old/` |
| Security | Old versions get no patches: be careful with documents from unknown senders |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## Why the download from the website won't open

The LibreOffice website always offers the current version. Since **26.2** (February 2026), LibreOffice for Mac needs **macOS 11 Big Sur**; before that, each release raised the minimum: 7.3 dropped El Capitan, 7.4 Sierra, 7.5 High Sierra and 7.6 Mojave. On an older Mac, the new app won't open or macOS says it needs a newer system.

## Install LibreOffice on your Mac

1. Download the `.dmg` for your macOS with the link in the table. It comes from The Document Foundation's official archive, which keeps every version.
2. Open it and drag **LibreOffice** to **Applications**. If you had an older version, it is replaced and your settings are kept.
3. Open LibreOffice. The first launch takes about a minute.
4. If you want it in another language, open [your version's folder](https://downloadarchive.documentfoundation.org/libreoffice/old/), go to `mac/x86_64/` and download the `langpack` for your language. The app and the language pack must be the same version.
5. If LibreOffice tells you there is a new version, don't install it: it needs a newer macOS.

## Check that the download is the right one

Before opening the file, paste this in Terminal:

```bash
shasum -a 256 ~/Downloads/LibreOffice_*.dmg
```

It must print the code for your version, the one LibreOffice publishes next to each download:

| Version | SHA-256 |
|---|---|
| 7.2.7.2 | `9e6215ff612885aa610bb90248d75dc1299b0e45fa80ced862380999381bc16e` |
| 7.3.7.2 | `a239af496b737655032196d0029d57e7bfdf0bddafa73af596bbfba590fec18a` |
| 7.4.7.2 | `c8ae0cbaa043b30718a4ac0ca93369e887fe6a46bb3618cea054bffaafd8b8e2` |
| 7.5.9.2 | `1589115224a9741c046c0052fad2f9afded06b11aaaf9db62e112ab6783b1aab` |
| 25.8.7.3 | `110439f207b5e420d7c8e441180c8374431761d549a1c14b584045ac56cd71c5` |

You can also check the signature, with the `.dmg` open:

```bash
codesign -dv --verbose=2 /Volumes/LibreOffice/LibreOffice.app 2>&1 | grep -E 'Authority=Developer|TeamIdentifier'
spctl -a -vv -t exec /Volumes/LibreOffice/LibreOffice.app
```

It must say **Developer ID Application: The Document Foundation (7P5S3ZLCN7)** and `accepted`, `source=Notarized Developer ID`.

**What we saw on Catalina with 25.8.7.3:** `LSMinimumSystemVersion` 10.15.0, valid signature and notarization, the interface opens without errors and it converts documents to PDF. The first launch takes about a minute while it creates the profile; later ones are normal.

## FAQ

**What is the last LibreOffice version for Catalina?**
25.8.7 (25.8.7.3). From 26.2 on, LibreOffice needs macOS 11 Big Sur. We tested it on a 2013 MacBook Pro with macOS 10.15.7.

**What is the last LibreOffice for Mojave or High Sierra?**
7.5.9 on Mojave and 7.4.7 on High Sierra, according to LibreOffice's source code. Both download from the official archive with the links in the table.

**And for El Capitan or Sierra?**
7.2.7 on El Capitan and 7.3.7 on Sierra. Both are on The Document Foundation's official archive.

**Where can I safely download an old LibreOffice version?**
From the official archive, downloadarchive.documentfoundation.org/libreoffice/old/. Check the signature with codesign: it must be The Document Foundation's (7P5S3ZLCN7).

**Does LibreOffice open Word and Excel files?**
Yes. It opens and saves Word (.docx), Excel (.xlsx) and PowerPoint (.pptx) documents. It is free and needs no account.

**Which LibreOffice do I download on Big Sur, Monterey or Ventura?**
The current one, from libreoffice.org. Version 26.8 needs macOS 11 or later.

**Is it safe to use an old LibreOffice?**
For your own documents, yes. Old versions get no security patches, so be careful with documents from people you don't know.

## Sources

- [LibreOffice/core configure.ac](https://github.com/LibreOffice/core/blob/libreoffice-25-8/configure.ac): default `with_macosx_version_min_required` in each branch (10.10 in 7.2, 10.12 in 7.3, 10.13 in 7.4, 10.14 in 7.5, 10.15 from 7.6 to 25.8, 11.0 from 26.2)
- LibreOffice/core release tags for the last build of each series (7.2.7.2, 7.3.7.2, 7.4.7.2, 7.5.9.2, 25.8.7.3)
- Checked here: LibreOffice 25.8.7.3 on macOS 10.15.7 (signature, notarization, `LSMinimumSystemVersion`, launch and PDF export), December 2026
