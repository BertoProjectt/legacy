# VirtualBox, Parallels, VMware and UTM on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** For running **Windows or Linux inside your Mac**. Today's need macOS 13, but there are earlier versions.

## Last version for each macOS

| macOS | VirtualBox | Parallels Desktop | VMware Fusion | UTM |
|---|---|---|---|---|
| macOS 10.13 High Sierra | 6.1 | 17 | No data | ❌ No |
| macOS 10.14 Mojave | 6.1 | **[18.3.2](https://download.parallels.com/desktop/v18/18.3.2-53621/ParallelsDesktop-18.3.2-53621.dmg)** | No data | ❌ No |
| **macOS 10.15 Catalina** | **7.0** · [7.0.10a](https://download.virtualbox.org/virtualbox/7.0.10/VirtualBox-7.0.10a-158379-OSX.dmg) (the one Homebrew served) | **[18.3.2](https://download.parallels.com/desktop/v18/18.3.2-53621/ParallelsDesktop-18.3.2-53621.dmg)** | **12.1.2** | ❌ No |
| macOS 11 Big Sur | **7.1** | **[18.3.2](https://download.parallels.com/desktop/v18/18.3.2-53621/ParallelsDesktop-18.3.2-53621.dmg)** | **12.2** | **[4.7.5](https://github.com/utmapp/UTM/releases/download/v4.7.5/UTM.dmg)** (needs 11.3) · [3.2.4](https://github.com/utmapp/UTM/releases/download/v3.2.4/UTM.dmg) |
| macOS 12 Monterey | **7.1** | **[20.4.1](https://download.parallels.com/desktop/v20/20.4.1-55996/ParallelsDesktop-20.4.1-55996.dmg)** | **13.5.2** | Current ([5.0.9](https://github.com/utmapp/UTM/releases/download/v5.0.9-2/UTM.dmg)) |
| macOS 13 Ventura | Current (7.2) | **[26.4.1](https://download.parallels.com/desktop/v26/26.4.1-57516/ParallelsDesktop-26.4.1-57516.dmg)** | **13.6.4** | Current |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on an Intel Mac with Catalina, Parallels 18 (paid) or VirtualBox 7.0 (free). On Big Sur or Monterey, UTM and VirtualBox 7.1 are free.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

A virtual machine lets you run **Windows, Linux or another macOS inside your Mac**. Today's programs need macOS 13 or later, but all of them have a version for earlier systems.

| Fact sheet | |
|---|---|
| Status | 📚 VirtualBox's official guides, VMware's documentation, UTM's files and Homebrew's history; we haven't installed them |
| Price | VirtualBox and UTM: free · VMware Fusion: free from 13.5.2; version 12 needs a licence · Parallels: paid |
| Works on | Mostly Intel Macs; on Apple Silicon, UTM and Parallels |
| Reviewed | December 25, 2026 |

</details>

## Which one to pick

- **VirtualBox**: free, from Oracle. Good with Linux. With Windows, graphics are slow.
- **Parallels Desktop**: the easiest and fastest for Windows. **Your licence decides**: a one-time licence works with its own version; a subscription lets you install earlier versions.
- **VMware Fusion**: free since 2024, for work too (13.5.2 and later). You download it from Broadcom's site with an account.
- **UTM**: free and open source. Needs Big Sur or later.

## Which Windows to put inside

On an Intel Mac, **Windows 10** is the lightest choice. Windows 11 asks for a TPM chip: Parallels and VMware emulate it, and so does VirtualBox since version 7. This site lists [which apps still run on Windows 10](../../windows-antiguo/README.en.md).

On a Mac with an Apple chip, only ARM systems work.

## Install VirtualBox on Catalina, Big Sur or Monterey

1. Download the version on your row. Earlier ones are in [VirtualBox's old builds](https://www.virtualbox.org/wiki/Download_Old_Builds).
2. Open the `.dmg` and run the installer.
3. If macOS says it blocked software from **Oracle America, Inc.**, go to **System Preferences → Security & Privacy → General** and click **Allow**.
4. Restart the Mac.
5. Decline the new-version notice: 7.2 needs macOS 13.

## Memory: the real limit

The virtual machine shares memory with your Mac. With 8 GB, give it 3 or 4 and close the browser while you use it. With 4 GB it isn't worth it.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| VirtualBox 7.0.10a | `f3f25870bc7988c35f77eb370402623a1facf7405128fe86f0583fa07a5fff1b` |
| Parallels 18.3.2 | `98f113662088fe2eb1277fa8ba8b8329a570ac0c4ae5cafa2fa035ea812022a9` |
| Parallels 20.4.1 | `084c8ff1864f2f38d50008ce694ab0438225ce4f726c0b534d950665b491aca4` |
| Parallels 26.4.1 | `f32a4ff2bf5d522392a9d28c133b0c768dd09b757634f33f301c7cb21d243b1f` |
| UTM 3.2.4 | `7a351f2fa507a8cbac55f6a094694e0cab457ca6cdc336752e6464712ce27aca` |
| UTM 4.7.5 | `a8435c93cfb5f8bbfeea4b134cfad1ac66b67632b75e438c63b1a8ae043bef0e` |
| UTM 5.0.9 | `1a76ddcf61ab424a5ae1d1b68a16a9b2e84b748716afce905ee77740d8e86127` |

## FAQ

**What is the last VirtualBox version for macOS Catalina?**
The 7.0 branch. The official VirtualBox 7.1 guide starts at macOS 11 Big Sur.

**Which VirtualBox works on Monterey or Big Sur?**
7.1. Its guide lists macOS 11 and 12 on Intel Macs; the 7.2 guide starts at macOS 13.

**Which Parallels works on macOS Catalina?**
Parallels Desktop 18. Version 19 needs macOS 12 Monterey.

**Which Parallels works on Monterey?**
Parallels Desktop 20. Version 26 needs macOS 13 and version 27 needs macOS 14.

**Is VMware Fusion free?**
Yes, since 2024. On Monterey use 13.5.2 and on Ventura 13.6.4.

**Can I run a modern Mac app inside a virtual machine?**
In theory yes, with a newer macOS inside, but it is slow because there is no graphics acceleration. Finding the version that opens on your system usually works better.

## Sources

- [VirtualBox 7.1 guide: host systems](https://docs.oracle.com/en/virtualization/virtualbox/7.1/user/Introduction.html) (macOS 11 to 14 on Intel), [the 7.0 one](https://docs.oracle.com/en/virtualization/virtualbox/7.0/user/Introduction.html) (from 10.15) and [the 7.2 one](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/installation.html) (from 13)
- [Parallels](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/p/parallels.rb) and [VirtualBox](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/v/virtualbox.rb) history in Homebrew
- [UTM releases on GitHub](https://github.com/utmapp/UTM/releases): minimum read from each file
- [VMware Fusion Pro 13 documentation](https://techdocs.broadcom.com/content/dam/broadcom/techdocs/us/en/pdf/vmware/desktop-hypervisors/fusion/vmware-fusion-pro-13.pdf) and [VMware Fusion on Wikipedia](https://en.wikipedia.org/wiki/VMware_Fusion)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
