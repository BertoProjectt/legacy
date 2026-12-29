# VLC and HandBrake on an old Mac: which version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Good news: **current VLC** still works from **Mac OS X 10.7.5** up.

## VLC and HandBrake on each macOS

| macOS | VLC (watch video) | HandBrake (convert video) |
|---|---|---|
| Mac OS X 10.5 Leopard | **2.0.10** (PowerPC or 32-bit Intel) | — |
| Mac OS X 10.6 Snow Leopard | **2.2.8** | — |
| 10.7.5 Lion to 10.10 Yosemite | **Current (3.0.x)** | — |
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **Current (3.0.x)** | **1.4.2** |
| macOS 10.13 High Sierra / 10.14 Mojave | **Current (3.0.x)** | **Current (1.12.0)** |
| **macOS 10.15 Catalina** | **Current (3.0.x)** | **Current (1.12.0)** |
| macOS 11 Big Sur / 12 Monterey | **Current (3.0.x)** | **Current (1.12.0)** |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** from High Sierra on, download the normal version of both. HandBrake already marks macOS 10.13 as *deprecated*, so a future version will ask for more.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Good news: **current VLC** still runs from **Mac OS X 10.7.5**, and **current HandBrake** from **macOS 10.13**. Here is the version of each for **Snow Leopard, El Capitan, Sierra, High Sierra, Mojave, Catalina, Big Sur and Monterey**.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | VideoLAN's and HandBrake's pages |
| Price | Free, open source |
| Reviewed | December 2026 |

</details>

## Install VLC

1. Download it only from [videolan.org](https://www.videolan.org/vlc/download-macosx.html). Many sites imitate VLC.
2. On an Intel Mac pick **Intel 64bit** (or *Universal*).
3. Open the `.dmg` and drag **VLC** to **Applications**.

## If a video stutters

Old Macs can't decode newer formats in hardware: with **HEVC (H.265)**, **AV1** or **4K** video the processor does all the work.

- In VLC's preferences, under **Input/Codecs**, check that hardware decoding isn't turned off.
- If it still stutters, convert the file with HandBrake to **H.264 1080p**: pick the **Fast 1080p30** preset and click **Start**. It will then play smoothly, in QuickTime too.

## Install HandBrake

1. Download it from [handbrake.fr](https://handbrake.fr/downloads.php), the only official site.
2. Open the `.dmg` and drag **HandBrake** to **Applications**.
3. On El Capitan or Sierra you need **1.4.2**: HandBrake's documentation gives it as the last one compatible with 10.11, and it's in their release archive.

Prefer the Terminal? See [how to install ffmpeg without Homebrew](../ffmpeg/README.en.md).

**On an old Windows PC?** See [VLC and other apps for Windows 7 and 8.1](../../windows-antiguo/README.en.md).

## FAQ

**Does VLC work on macOS Catalina?**
Yes. Current VLC needs Mac OS X 10.7.5 or later, so Catalina installs the normal download.

**Which VLC works on High Sierra or Mojave?**
The current one, from the 3.0 branch. You don't need to look for an old version.

**Which VLC version do I need on Snow Leopard?**
VLC 2.2.8, per VideoLAN's page. On Leopard, 2.0.10.

**Does HandBrake work on macOS Catalina, Mojave or High Sierra?**
Yes. Current HandBrake supports macOS 10.13 and later. On Sierra and El Capitan the last one is 1.4.2.

**Why do 4K or HEVC videos stutter on my Mac?**
Because your graphics chip can't decode them and the processor does all the work. Convert them to H.264 1080p with HandBrake.

## Sources

- [VideoLAN: VLC for Mac OS X, with the versions for older systems](https://www.videolan.org/vlc/download-macosx.html)
- [HandBrake: system requirements](https://handbrake.fr/docs/en/latest/technical/system-requirements.html)
- [HandBrake: downloads](https://handbrake.fr/downloads.php)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
