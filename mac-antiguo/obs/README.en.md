# OBS Studio on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Current OBS needs **macOS 13**. Here is the last one for yours, from El Capitan up.

## Last OBS Studio version for each macOS

| macOS | Last OBS Studio | Why |
|---|---|---|
| OS X 10.11 El Capitan | **21.1.1** | OBS lists 24 for Sierra, not El Capitan |
| macOS 10.12 Sierra | **24.0.6** | Later ones need 10.13 |
| macOS 10.13 High Sierra | **27.2.4** · [Download](https://cdn-fastly.obsproject.com/downloads/obs-mac-27.2.4.dmg) | OBS 28 moved to Qt 6, which dropped 10.13 and 10.14 |
| macOS 10.14 Mojave | **27.2.4** · [Download](https://cdn-fastly.obsproject.com/downloads/obs-mac-27.2.4.dmg) | Same as High Sierra |
| **macOS 10.15 Catalina** | **29.0.2** · [Intel](https://cdn-fastly.obsproject.com/downloads/obs-studio-29.0.2-macos-x86_64.dmg) | The one OBS lists for Catalina |
| macOS 11 Big Sur | **31.0.4** · [Intel](https://cdn-fastly.obsproject.com/downloads/OBS-Studio-31.0.4-macOS-Intel.dmg) · [M1](https://cdn-fastly.obsproject.com/downloads/OBS-Studio-31.0.4-macOS-Apple.dmg) | OBS 31.1 needs macOS 12 |
| macOS 12 Monterey | **32.1.2** · [Intel](https://cdn-fastly.obsproject.com/downloads/obs-studio-32.1.2-macos-intel.dmg) · [M1/M2](https://cdn-fastly.obsproject.com/downloads/obs-studio-32.1.2-macos-apple.dmg) | OBS 32.2 won't open on Monterey |
| macOS 13 or later | Current (33.0.3) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, OBS 29.0.2; on Mojave and High Sierra, OBS 27.2.4. OBS no longer supports those versions, but they are still official downloads.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **OBS Studio** runs on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, per OBS's own table. The current one (33.0.3) needs macOS 13.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | OBS's official "macOS Versions" table and the project's downloads |
| Price | Free, open source |
| Reviewed | December 2026 |

</details>

## How to install it

1. Open [OBS's version table](https://obsproject.com/kb/macos-versions) and pick the version for your macOS (or find it in the [project's releases](https://github.com/obsproject/obs-studio/releases)).
2. Download the macOS `.dmg`. Since OBS 28 there are two: on an Intel Mac, the one marked `x86_64` or *Intel*; on an M1 or later, the *Apple Silicon* or `arm64` one.
3. Open the `.dmg` and drag **OBS** to **Applications**.
4. The first time, allow it in **System Preferences → Security & Privacy → Privacy**: **Screen Recording** (Catalina and later), **Camera** and **Microphone** (Mojave and later). Then quit OBS and open it again.
5. If OBS offers to update itself, say no: the new version wouldn't open on your macOS.

## Recording the Mac's sound

Before macOS 13, the system doesn't let OBS record the Mac's own audio: only the microphone. You need a virtual audio device, as OBS's help explains. If you only record the screen and your voice, you need nothing else.

## If it stutters

- In **Settings → Output**, pick Apple's hardware encoder (**VideoToolbox**) if it's there: it takes work off the processor.
- In **Settings → Video**, lower the output resolution to 1280×720 at 30 fps.
- Plugins for OBS 28 or later don't load in OBS 27: get the plugin version made for yours.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code, taken from Homebrew's history:

| Version | SHA-256 |
|---|---|
| OBS 27.2.4 | `9aeed92816f23fdb4819eb1b0c989c158aaab246e0bd024933429614b06435f2` |
| OBS 29.0.2 (Intel) | `9d49e6bf4eafa7ca885043888b1292dba70a6958240a7fe9fbf144716f77c14e` |
| OBS 31.0.4 (Intel) | `f54615c30de01644a5b6217f97d4d98e1eb01fa13d778bf33a847acf4f33a132` |
| OBS 31.0.4 (M1) | `34a1b984cd3af81245f8cae884bca04ce99cb2d7e673b2c572cbe90eb7f5b817` |
| OBS 32.1.2 (Intel) | `f7febee4c52e97930ffa9d8bcae79ee4c60c411827688cfbe36bc53edc51616e` |
| OBS 32.1.2 (M1, M2) | `2aeb3aaa99544fefd557f10ac6550e73df71540dd57528b2a1e6f39a55ebacfb` |

**On an old Windows PC?** See the [last OBS and other apps for Windows 7 and 8.1](../../windows-antiguo/README.en.md).

## FAQ

**OBS updated itself to 32.2 and won't open on Monterey. What do I do?**
Install 32.1.2 over it with the link in the table, and say no to updates. OBS explains that 32.2 uses a Qt version that no longer supports macOS 12.

**What is the last OBS version for macOS Catalina?**
OBS Studio 29.0.2, per OBS's official macOS version table.

**Which OBS works on Mojave or High Sierra?**
OBS Studio 27.2.4. OBS 28 moved to Qt 6, which no longer supports macOS 10.13 or 10.14.

**Which OBS should I install on macOS Big Sur or Monterey?**
OBS 31.0.4 on Big Sur and 32.1.2 on Monterey. 32.2 and later need macOS 13.

**Why doesn't OBS record my Mac's sound?**
Because before macOS 13 the system doesn't offer OBS the computer's audio. You need a virtual audio device.

**Do I have to upgrade macOS to use OBS?**
No. Install the last version OBS lists for your macOS and decline the update.

## Sources

- Homebrew history: [OBS](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/o/obs.rb)
- [OBS: macOS Versions](https://obsproject.com/kb/macos-versions)
- [OBS: download page](https://obsproject.com/download)
- [OBS Studio releases](https://github.com/obsproject/obs-studio/releases)
- [OBS 28.0: why macOS 10.13 and 10.14 were dropped](https://obsproject.com/forum/threads/obs-studio-28-0-release-candidate.158248/)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
