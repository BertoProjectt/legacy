# Blender on an old Mac: the last version for each macOS and for Intel

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** **Blender 4.5 LTS** is the last one for Intel Macs. Here is which one opens on your macOS.

## Last Blender version for each macOS

| macOS | Last Blender on an Intel Mac | Notes |
|---|---|---|
| OS X 10.11 El Capitan | **2.79b** | 2.83 LTS needs 10.12 |
| macOS 10.12 Sierra | **2.83 LTS** |  |
| macOS 10.13 High Sierra | **3.4.1** · [Intel](https://download.blender.org/release/Blender3.4/blender-3.4.1-macos-x64.dmg) | Or 3.3 LTS, with more fixes |
| macOS 10.14 Mojave | **3.4.1** · [Intel](https://download.blender.org/release/Blender3.4/blender-3.4.1-macos-x64.dmg) | Same as High Sierra |
| **macOS 10.15 Catalina** | **3.6 LTS** · [official folder](https://download.blender.org/release/Blender3.6/) | 4.1 and later need 11.2 |
| macOS 11 Big Sur (11.2) | **4.5 LTS** · [Intel](https://download.blender.org/release/Blender4.5/blender-4.5.18-macos-x64.dmg) | On an M1 Mac: 5.2 LTS |
| macOS 12 Monterey | **4.5 LTS** · [Intel](https://download.blender.org/release/Blender4.5/blender-4.5.18-macos-x64.dmg) | On an M1 or M2 Mac: 5.2 LTS |
| macOS 13 or later | **4.5 LTS** · [Intel](https://download.blender.org/release/Blender4.5/blender-4.5.18-macos-x64.dmg) | On Apple silicon: the current one (5.3.1) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Blender 3.6 LTS. On Big Sur or Monterey with Intel, Blender 4.5 LTS. Mind the graphics too: on a 2015 or older Mac, read the next section.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Blender** runs on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, and why **Blender 4.5 LTS is the last one for any Intel Mac**.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Blender's official requirements, current and older versions |
| Intel Macs | Up to Blender 4.5 LTS: 5.0 and later are Apple silicon only |
| Reviewed | December 2026 |

</details>

## Your graphics card matters too

- **Blender 4.0** dropped old Intel graphics: on Macs with integrated graphics it needs Skylake (roughly, 2016 and later). If yours is older and Blender 4 says *Platform Unsupported* or won't open, use **Blender 3.6 LTS**, even on Big Sur or Monterey.
- **Blender 4.3** removed Cycles GPU rendering with AMD and Intel graphics on Mac: from there, Cycles runs on the processor. 4.2 LTS is the last one that has it.

## How to install it

1. Go to [download.blender.org/release](https://download.blender.org/release/), which keeps every version ever made.
2. Open your version's folder (for example, `Blender3.6`) and download the newest `.dmg` ending in `macos-x64` for Intel, or `macos-arm64` for Apple silicon.
3. Open the `.dmg` and drag **Blender** to **Applications**.
4. If the Mac says it can't open it, right-click → **Open**.

You can keep several versions side by side: rename each one, for example `Blender 3.6`.

## Opening files from a newer Blender

A `.blend` saved in a newer version can lose things in an older one. If you work with other people, agree on a version or exchange models as **glTF**, **FBX** or **OBJ**.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code, taken from Homebrew's history:

| Version | SHA-256 |
|---|---|
| Blender 3.4.1 (Intel) | `f820d363b74694f2a7a4deca8780ae0dbdce3f312e02cc8234c199ce30bd6c9e` |
| Blender 4.5.18 (Intel) | `3a63826aa6611f00cfbd1dd6d5861af3c59559a45a7c233c53777b10924dee35` |

## FAQ

**What is the last Blender version for macOS Catalina?**
Blender 3.6 LTS. Blender 4.1 and later need macOS 11.2.

**What is the last Blender for an Intel Mac?**
Blender 4.5 LTS. From Blender 5.0 on there is only a version for Apple silicon Macs.

**Which Blender works on Mojave or High Sierra?**
Blender 3.4, or 3.3 LTS if you prefer a version with more fixes.

**Why won't Blender 4 open on my 2015 Mac?**
Because Blender 4.0 dropped old Intel graphics. Use Blender 3.6 LTS.

**Where can I download old versions of Blender?**
At download.blender.org/release, Blender's official archive, which keeps every version.

## Sources

- Homebrew history: [Blender](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/b/blender.rb)
- [Blender: requirements, current and older versions](https://www.blender.org/download/requirements/)
- [Blender: compatibility changes by version](https://developer.blender.org/docs/release_notes/compatibility/)
- [Blender: removal of macOS Intel builds in 5.0](https://forum.blender.org/t/deprecation-and-removal-of-macos-intel-builds-in-blender-5-0/38835)
- [All Blender versions](https://download.blender.org/release/)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
