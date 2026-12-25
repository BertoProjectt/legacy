# Audacity on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Audacity 4 needs **macOS 13**. On older systems the last one is **Audacity 3.7.9**.

## Last Audacity version for each macOS

| macOS | Last Audacity | Which file to download |
|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | The **Intel-only** `.dmg` (`x86_64`) |
| macOS 10.13 High Sierra / 10.14 Mojave | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | The **Intel-only** `.dmg` (`x86_64`) |
| **macOS 10.15 Catalina** | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | Universal or Intel |
| macOS 11 Big Sur | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | Universal, or the one for your processor |
| macOS 12 Monterey | **3.7.9** · [Intel](https://github.com/audacity/audacity/releases/download/Audacity-3.7.9/audacity-macOS-3.7.9-x86_64.dmg) | Universal, or the one for your processor |
| macOS 13 or later | Current (4.0.2) | The one on the main page |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** Audacity 3.7.9 for any Mac on macOS 12 or older. On **Mojave or older, pick the Intel `.dmg`**: the universal one doesn't run there, and it's the most common reason Audacity "doesn't work".

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

**Audacity 4** needs **macOS 13**. For **OS X 10.11 El Capitan, Sierra, High Sierra, Mojave, Catalina, Big Sur and Monterey** the last one is **Audacity 3.7.9**, and there is a catch with the download that stops it from opening for many people.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Audacity's macOS download page |
| Price | Free, open source |
| Reviewed | December 2026 |

</details>

## How to install it

1. Go to [Audacity's older versions page](https://www.audacityteam.org/download/older-versions/) and find **3.7.9** (the main page offers Audacity 4, which is no use to you).
2. Download the `.dmg` the table gives for your macOS.
3. Open the `.dmg` and drag **Audacity** to **Applications**.
4. The first time you record, accept the **microphone** permission (Mojave and later).
5. If it offers Audacity 4, say no. You can turn the notice off in Audacity's preferences, in the updates section.

## Opening and exporting M4A and other formats

MP3, WAV, FLAC and OGG work with nothing extra. To export M4A (AAC) or open formats like WMA, Audacity uses the **FFmpeg** library: [its manual](https://www.audacityteam.org/manual/installing-ffmpeg/) explains how to add it. On Catalina you can also [install ffmpeg without Homebrew](../ffmpeg/README.en.md) and convert the file to WAV before opening it.

## Projects across versions

Audacity 3 saves a single `.aup3` file. Audacity 2 can't open it. If someone sends you an Audacity 4 project that won't open, ask for the tracks as WAV.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code, taken from Homebrew's history:

| Version | SHA-256 |
|---|---|
| Audacity 3.7.9 (Intel) | `142f3900bea5d49a73e66cce06e156b8e5387643e1b718806e85286753d6294f` |
| Audacity 3.7.9 (M1) | `fafeb7fa963d3e2ba05ee7aba5290c966362ac5f5feca86eb8b1f61c7819d499` |

## FAQ

**What is the last Audacity version for macOS Catalina?**
Audacity 3.7.9. Audacity 4 needs macOS 13 Ventura or later.

**Why won't Audacity open on Mojave or High Sierra?**
Most likely you downloaded the universal .dmg, which doesn't run on macOS 10.14 or earlier. Download the Intel-only one.

**Does Audacity 4 work on macOS Big Sur or Monterey?**
No. Audacity 4 needs macOS 13. On Big Sur and Monterey the last one is 3.7.9.

**Is it safe to use Audacity 3.7.9?**
It's an official release from September 2026, downloaded from audacityteam.org. Avoid sites that offer Audacity with their own installer.

**Do I have to upgrade macOS to use Audacity?**
No. Audacity 3.7.9 works from OS X 10.11 on, per its download page.

## Sources

- Homebrew history: [Audacity](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/a/audacity.rb)
- [Audacity: download for macOS](https://www.audacityteam.org/download/mac/)
- [Audacity: older versions](https://www.audacityteam.org/download/older-versions/)
- [Audacity 3.7.9 release notes](https://www.audacityteam.org/changelog/3.7.9/)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
