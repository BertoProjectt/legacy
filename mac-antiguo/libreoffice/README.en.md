# LibreOffice on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ LibreOffice 25.8.7 tested on Catalina · 📚 the rest, per its source code.** The last LibreOffice for each macOS, from **El Capitan** up, with its official download.

## Last LibreOffice version for each macOS

| macOS | Last LibreOffice | First version that no longer runs |
|---|---|---|
| OS X 10.11 El Capitan | **7.2.7** | 7.3 needs 10.12 |
| macOS 10.12 Sierra | **7.3.7** | 7.4 needs 10.13 |
| macOS 10.13 High Sierra | **7.4.7** | 7.5 needs 10.14 |
| macOS 10.14 Mojave | **7.5.9** | 7.6 needs 10.15 |
| **macOS 10.15 Catalina** | **25.8.7** ✅ tested | 26.2 needs macOS 11 |
| macOS 11 Big Sur | Current (26.8) | — |
| macOS 12 Monterey | Current (26.8) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**Have a Microsoft Office license?** See [the last Office (Word, Excel, PowerPoint) for your macOS](../office/README.en.md).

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

## How to download the version for your macOS

Every old version is still on The Document Foundation's official archive, signed and notarized:

1. Go to `https://downloadarchive.documentfoundation.org/libreoffice/old/` and open your version's folder:

   | macOS | Folder |
   |---|---|
   | El Capitan | `7.2.7.2/mac/x86_64/` |
   | Sierra | `7.3.7.2/mac/x86_64/` |
   | High Sierra | `7.4.7.2/mac/x86_64/` |
   | Mojave | `7.5.9.2/mac/x86_64/` |
   | Catalina ✅ | `25.8.7.3/mac/x86_64/` (file `LibreOffice_25.8.7.3_MacOS_x86-64.dmg`, 311 MB) |

2. Download the `.dmg` (not the `langpack` or `helppack`; those are optional, for the interface language and offline help).
3. Before installing, check the signature:
   ```bash
   codesign -dv --verbose=2 /Volumes/LibreOffice/LibreOffice.app 2>&1 | grep -E 'Authority=Developer|TeamIdentifier'
   spctl -a -vv -t exec /Volumes/LibreOffice/LibreOffice.app
   ```
   It must say **Developer ID Application: The Document Foundation (7P5S3ZLCN7)** and `accepted`, `source=Notarized Developer ID`.
4. Drag LibreOffice to Applications as usual. If you had an older version, it is replaced and your settings are kept.

**What we saw on Catalina with 25.8.7.3:** `LSMinimumSystemVersion` 10.15.0, valid signature and notarization, the interface opens without errors and it converts documents to PDF. The first launch takes about a minute while it creates the profile; later ones are normal.

## FAQ

**What is the last LibreOffice version for Catalina?**
25.8.7 (25.8.7.3). From 26.2 on, LibreOffice needs macOS 11 Big Sur. We tested it on a 2013 MacBook Pro with macOS 10.15.7.

**What is the last LibreOffice for Mojave or High Sierra?**
7.5.9 on Mojave and 7.4.7 on High Sierra, according to LibreOffice's source code. We haven't tested them on those systems.

**And for El Capitan or Sierra?**
7.2.7 on El Capitan and 7.3.7 on Sierra. Both are on The Document Foundation's official archive.

**Where can I safely download an old LibreOffice version?**
From the official archive, downloadarchive.documentfoundation.org/libreoffice/old/. Check the signature with codesign: it must be The Document Foundation's (7P5S3ZLCN7).

**Is it safe to use an old LibreOffice?**
For your own documents, yes. Old versions get no security patches, so be careful with documents from people you don't know.

## Sources

- [LibreOffice/core configure.ac](https://github.com/LibreOffice/core/blob/libreoffice-25-8/configure.ac): default `with_macosx_version_min_required` in each branch (10.10 in 7.2, 10.12 in 7.3, 10.13 in 7.4, 10.14 in 7.5, 10.15 from 7.6 to 25.8, 11.0 from 26.2)
- LibreOffice/core release tags for the last build of each series (7.2.7.2, 7.3.7.2, 7.4.7.2, 7.5.9.2, 25.8.7.3)
- Checked here: LibreOffice 25.8.7.3 on macOS 10.15.7 (signature, notarization, `LSMinimumSystemVersion`, launch and PDF export), December 2026
