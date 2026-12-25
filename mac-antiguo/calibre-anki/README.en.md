# calibre and Anki on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** calibre now needs **macOS 15** and Anki, **macOS 13**. Earlier versions are still on their official sites.

## Last calibre and Anki for each macOS

| macOS | calibre | Anki (Intel Macs) |
|---|---|---|
| macOS 10.13 High Sierra | **[3.48.0](https://download.calibre-ebook.com/3.48.0/calibre-3.48.0.dmg)** | **[24.11 qt5](https://github.com/ankitects/anki/releases/download/24.11/anki-24.11-mac-intel-qt5.dmg)** (10.13.4 or later) |
| macOS 10.14 Mojave | **[5.44.0](https://download.calibre-ebook.com/5.44.0/calibre-5.44.0.dmg)** | **[24.11 qt5](https://github.com/ankitects/anki/releases/download/24.11/anki-24.11-mac-intel-qt5.dmg)** |
| **macOS 10.15 Catalina** | **[6.11.0](https://download.calibre-ebook.com/6.11.0/calibre-6.11.0.dmg)** | **[24.11 qt5](https://github.com/ankitects/anki/releases/download/24.11/anki-24.11-mac-intel-qt5.dmg)** |
| macOS 11 Big Sur | **[6.29.0](https://download.calibre-ebook.com/6.29.0/calibre-6.29.0.dmg)** | **[25.02.7](https://github.com/ankitects/anki/releases/download/25.02.7/anki-25.02.7-mac-intel-qt6.dmg)** |
| macOS 12 Monterey | **[6.29.0](https://download.calibre-ebook.com/6.29.0/calibre-6.29.0.dmg)** | **[26.05](https://github.com/ankitects/anki/releases/download/26.05/anki-26.05-mac-intel.dmg)** |
| macOS 13 Ventura | **[9.6.0](https://download.calibre-ebook.com/9.6.0/calibre-9.6.0.dmg)** | Current (26.11) |
| macOS 14 Sonoma | [9.20.0](https://download.calibre-ebook.com/9.20.0/calibre-9.20.0.dmg) | Current |
| macOS 15 or later | Current (9.21.0) | Current |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** download the version on your row. Your library and your decks are stored apart from the program.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Calibre now needs **macOS 15** and Anki needs **macOS 13**, but earlier versions are still on their official servers and are just as good for reading and studying.

| Fact sheet | |
|---|---|
| Status | 📚 Reference; we haven't installed them on those systems |
| Source | `download.calibre-ebook.com` and Anki's releases on GitHub |
| License | Both are free and open source |
| Reviewed | December 25, 2026 |

</details>

## calibre: install an earlier version

1. Copy your **Calibre Library** folder (usually in your home folder).
2. Download the `.dmg` on your row and drag **calibre** to **Applications**.
3. Open it and choose your library folder.
4. In **Preferences → Behavior**, untick the new-version notice.

If a much newer calibre opened your library before, the old one may not read it. That is why the copy matters.

**Very recent Kindle or Kobo readers** may not show up in calibre 3 or 5. In that case convert the book in calibre and move it by cable or with "Send to Kindle" email.

## Anki: which file to download

GitHub has several files per version:

- `mac-intel-qt5`: for Intel Macs on High Sierra, Mojave or Catalina. The last one is **24.11**.
- `mac-intel-qt6`, or just `mac-intel` in newer ones: for Intel Macs on Big Sur or later.
- `mac-apple`: for Macs with an Apple chip.

Decks are compatible and sync with AnkiWeb. If a deck asks for a new version, update the deck on another device and sync again. Add-ons do depend on the version: some new ones won't load in 24.11.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| calibre 3.48.0 | `68829cd902b8e0b2b7d5cf7be132df37bcc274a1e5720b4605d2dd95f3a29168` |
| calibre 5.44.0 | `89d7772ba1b95d219b34e285353340a174a013e06b4d8ad370433b3b98c94ad4` |
| calibre 6.11.0 | `d7c40f3f35ba9043c13303632526f135b2c4086471a5c09ceb8b397c55c076fa` |
| calibre 6.29.0 | `2f76428ae19617875c5725cd892751a80eb2acdda76e06cd19c2f21a63966998` |
| calibre 9.6.0 | `1e20b1a9859eae7411f4ff4fd7f7c64524ca16339d969aeb828b791673d03d4c` |
| Anki 24.11 (Intel, qt5) | `4d44b763ea114e2aae61aaaa8171fd54a9095a06cd8e84a863675b1bbc75a24a` |
| Anki 25.02.7 (Intel) | `0d7eb9781596e44c0a833df71c6948706b97c4e89e8bdb315707de33c33c6052` |
| Anki 26.05 (Intel) | `2ff4d72a1d1c993a29eff44e03d602e1dc81cfd8801518695ee3516d1df0c189` |

## FAQ

**What is the last calibre version for macOS Catalina?**
6.11.0. calibre 6.12 needs macOS 11 Big Sur.

**What is the last calibre version for Monterey or Big Sur?**
6.29.0. calibre 7 needs macOS 13.

**What is the last calibre version for Ventura?**
9.6.0. calibre 9.7 needs macOS 14.

**Does Anki work on macOS Catalina, Mojave or High Sierra?**
Yes: Anki 24.11 in its qt5 build accepts macOS 10.13.4 or later on Intel Macs.

**Do I lose my decks if I install an older Anki?**
No, but first use File → Export with the full collection option, so you have a copy.

## Sources

- [calibre history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/c/calibre.rb): version, file and SHA-256 for each macOS
- [Anki releases on GitHub](https://github.com/ankitects/anki/releases): minimum read from each file

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
