# OBS Studio on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 reference, not tested on a Mac.** Which **OBS Studio** runs on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, per OBS's own table. The current one (33.0.3) needs macOS 13.

## Last OBS Studio version for each macOS

| macOS | Last OBS Studio | Why |
|---|---|---|
| OS X 10.11 El Capitan | **21.1.1** | OBS lists 24 for Sierra, not El Capitan |
| macOS 10.12 Sierra | **24.0.6** | Later ones need 10.13 |
| macOS 10.13 High Sierra | **27.2.4** | OBS 28 moved to Qt 6, which dropped 10.13 and 10.14 |
| macOS 10.14 Mojave | **27.2.4** | Same as High Sierra |
| **macOS 10.15 Catalina** | **29.0.2** | The one OBS lists for Catalina |
| macOS 11 Big Sur | **31.0.4** | OBS 31.1 needs macOS 12 |
| macOS 12 Monterey | **32.1.2** | OBS 33 needs macOS 13 |
| macOS 13 or later | Current (33.0.3) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, OBS 29.0.2; on Mojave and High Sierra, OBS 27.2.4. OBS no longer supports those versions, but they are still official downloads.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | OBS's official "macOS Versions" table and the project's downloads |
| Price | Free, open source |
| Reviewed | December 2026 |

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

## FAQ

**What is the last OBS version for macOS Catalina?**
OBS Studio 29.0.2, per OBS's official macOS version table.

**Which OBS works on Mojave or High Sierra?**
OBS Studio 27.2.4. OBS 28 moved to Qt 6, which no longer supports macOS 10.13 or 10.14.

**Which OBS should I install on macOS Big Sur or Monterey?**
OBS 31.0.4 on Big Sur and 32.1.2 on Monterey. OBS 33 needs macOS 13.

**Why doesn't OBS record my Mac's sound?**
Because before macOS 13 the system doesn't offer OBS the computer's audio. You need a virtual audio device.

**Do I have to upgrade macOS to use OBS?**
No. Install the last version OBS lists for your macOS and decline the update.

## Sources

- [OBS: macOS Versions](https://obsproject.com/kb/macos-versions)
- [OBS: download page](https://obsproject.com/download)
- [OBS Studio releases](https://github.com/obsproject/obs-studio/releases)
- [OBS 28.0: why macOS 10.13 and 10.14 were dropped](https://obsproject.com/forum/threads/obs-studio-28-0-release-candidate.158248/)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
