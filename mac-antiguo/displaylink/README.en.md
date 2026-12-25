# DisplayLink on an old Mac: the driver for each macOS (10.6 to 26)

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** The official driver for your USB monitor or dock, from **Snow Leopard** to **macOS 26**.

## The DisplayLink driver on each macOS

| macOS | Driver that installs | Download | Systems the installer accepts | In practice |
|---|---|---|---|---|
| 10.6.8 Snow Leopard / 10.7 Lion | **DisplayLink 2.2** (2.2.55481) | [Download 2.2](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-22?filetype=exe) | 10.6.8 and later | ❔ Not tested |
| 10.8 Mountain Lion / 10.9 Mavericks | **DisplayLink 2.6.0** (75598) | [Download 2.6](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-26?filetype=exe) | 10.8 and later (10.8.3 on 10.8) | ❔ Not tested |
| 10.10 Yosemite | **DisplayLink 3.1.1** (or 2.6.0) | [Download 3.1.1](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-311?filetype=exe) · [Download 2.6](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-26?filetype=exe) | 3.1.1: 10.10 to 10.12, per its notes · 2.6.0: 10.8 and later | ❔ Not tested. DisplayLink says 3.1 was the last for Yosemite |
| 10.11 El Capitan / 10.12 Sierra / 10.13 High Sierra | **DisplayLink 4.3.1** | [Download 4.3.1](https://www.synaptics.com/products/displaylink-usb-graphics-software-mac-os-x-and-macos-431?filetype=exe) | 10.11 to 10.13 (not 10.10 or 10.14) | ❔ Not tested. DisplayLink says 4.3 was the last for 10.13 |
| 10.14 Mojave | **DisplayLink 5.2.6** (or 5.2.5) | [Download 5.2.6](https://www.synaptics.com/products/displaylink-graphics/downloads/macos-5.2.6?filetype=exe) | 10.14 and later | ❔ Not tested |
| **10.15 Catalina** | **DisplayLink Manager 1.4.0** | 1.4: [StarTech](https://www.startech.com/en-us/products/usb32dp4k) · [Download 1.5](https://www.synaptics.com/products/displaylink-manager-graphics-connectivity-15?filetype=exe) | 10.15 and later | ✅ **Tested**: 1920×1080 at 60 Hz, with stutter when the CPU is busy ([guide](../../macos-catalina/displaylink/README.en.md)) |
| 10.15 Catalina with the lid closed | **DisplayLink 5.2.5** | [Download 5.2.6](https://www.synaptics.com/products/displaylink-graphics/downloads/macos-5.2.6?filetype=exe) | 10.14 and later | ❔ Not tested. The 1.4 notes say there's no clamshell mode on Intel; the classic 5.2.5 driver had it and DisplayLink tested it on 10.15.4 |
| 11 Big Sur / 12.0–12.2 Monterey | **DisplayLink Manager 1.9.0** | [Download 1.9](https://www.synaptics.com/products/displaylink-graphics/downloads/macos-connectivity-1.9?filetype=exe) | 11.0 and later | ❔ Not tested. Its notes say 11, 12 and 13 |
| 12.3–13.4 | **DisplayLink Manager 1.11.0** | [Download 1.11](https://www.synaptics.com/products/displaylink-manager-graphics-connectivity-111?filetype=exe) | 12.3 and later | ❔ Not tested |
| 13.5 Ventura, 14 Sonoma, 15 Sequoia and 26 Tahoe | **DisplayLink Manager 14.2.0** | [Download 14.2](https://www.synaptics.com/products/displaylink-manager-graphics-connectivity-142?filetype=exe) | 12.3 and later | ❔ Not tested. Its notes say 13, 14, 15 and 26 |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, install **DisplayLink Manager 1.4.0**. It's the one we use. On 10.11 to 10.13 the right one is **4.3.1**, and on Mojave **5.2.6**. Recent DisplayLink installers need macOS 12.3 or later, so an old Mac needs the one for its system.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which official **DisplayLink** driver (USB monitors, docks and adapters) installs on each macOS, from **Snow Leopard 10.6.8** to **macOS 26 Tahoe**. The data comes from the official installers themselves, unmodified: the systems each one accepts, its version, its signature and its SHA-256, so you can check your copy is the real one.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ DisplayLink Manager 1.4.0 tested on Catalina ([guide](../../macos-catalina/displaylink/README.en.md)) |
| Source | Official DisplayLink Corp installers. Checked in December 2026 with `pkgutil --check-signature` and by reading each installer's minimum and maximum system |
| Security | All are signed by **Developer ID Installer: DisplayLink Corp (73YQY62QM3)** and macOS accepts the signature. Don't install one that fails that check |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · ASUS MB169B+ USB monitor · December 2026 |

</details>

## The official files and their checksums

Check your copy before installing it:

```bash
shasum -a 256 "file.pkg"                    # must match the table
pkgutil --check-signature "file.pkg"        # Developer ID Installer: DisplayLink Corp (73YQY62QM3)
```

For `.dmg` files, open the image and check the `.pkg` inside with `pkgutil --check-signature`.

| Version | File | Size (bytes) | SHA-256 | Signed |
|---|---|---|---|---|
| 2.2 | `DisplayLink_Mac_2.2.dmg` | 6204639 | `5c9a97a476b5ff27811491eebb653a03c96f899562b67566c24100d8593b1daa` | 2014-05-16 |
| 2.6.0 | `DisplayLink Installer 75598.dmg` | 4843438 | `e92c345243acb8fc9fb0e269f77b814d1614bee364706b04bf335e950a7b4ad1` | 2016-09-12 |
| 4.3.1 | `DisplayLink USB Graphics Software for Mac OS X and macOS 4.3.1.dmg` | 9441436 | `d5cd6787d6c4ca6a2425984bcbab607e618e9803335455e24196e14e35657b97` | 2018-09-27 |
| 5.2.5 | `DisplayLink USB Graphics Software for macOS 5.2.5.dmg` | 11995759 | `aa061f65ffb613c5138b88051f56da12825cfe217fa6ae589f7d5125981f76b7` | 2020-07-30 |
| 5.2.6 | `DisplayLink USB Graphics Software for macOS5.2.6-EXE.dmg` | 12769613 | `9f1854cd5720105d6d45c91172419c503358543e4a23d7113387aedf16a39cbb` | 2021-05-12 |
| Manager 1.4.0 | `DisplayLink Manager Graphics Connectivity 1.4.pkg` | 7340699 | `7839fe5200ecb8f83c714a3195d54dffd2eb2969ee443f2cbc386ff28aeb93fc` | 2021-05-24 |
| Manager 1.9.0 | `DisplayLink Manager Graphics Connectivity1.9-EXE.pkg` | 6760428 | `cd7f7c7c313b0699bfa187f7112a45e5c5441264447b381569839318676208aa` | 2023-07-10 |
| Manager 1.11.0 | `DisplayLink Manager Graphics Connectivity1.11-EXE.pkg` | 7423542 | `e154588f340aefe887d10e3566703ac381592eefc0175b7f1a53569fcc315a3f` | 2024-10-08 |
| Manager 14.2.0 | `DisplayLinkManager-14.2.0-34.pkg` | 7774688 | `6db5e08ae8661be5de9e0f292da9433dc20b6efbcc0222d7f87697a65ce00ac6` | 2025-11-13 |

The **Download** links in the first table open DisplayLink's official page for that exact version: accept the licence there and the file downloads. We don't host copies, because the DisplayLink licence doesn't allow redistributing them. All versions are on [DisplayLink's official macOS page](https://www.synaptics.com/products/displaylink-graphics/downloads/macos).

- **2.6 and 14.2** come as a `.zip`, so its checksum is not the one in this table: compare the file inside.
- **1.4** is no longer on DisplayLink's site. It's inside `(displaylink) mac usb display adapter.zip` (77.5 MB), under Drivers on [StarTech's USB32DP4K adapter page](https://www.startech.com/en-us/products/usb32dp4k), one folder per macOS. Checked in December 2026.
- **5.2.5** isn't in StarTech's current list, which shows 5.2.6 for 10.14. An earlier copy of that package had it in the `OS 10.14` folder, under `Previous Driver Version`.
- **1.5 (September 2021)** is on the official site and its notes include Catalina 10.15. We haven't tested it.

## What the official notes say

- **Manager 1.4 (May 2021):** for 10.15 and 11. It opens with the warning *"this is not production quality build"*. On 10.15 there's no screen rotation, and Intel Macs get no lid-closed mode.
- **5.2.5 (July 2020):** tested by DisplayLink on 10.14.6 and 10.15.4. It says 4.3 was the last for 10.13 and 3.1 the last for 10.10.
- **Manager 1.9 (July 2023):** for macOS 11, 12 and 13.
- **Manager 14.2.0 (November 2025):** for macOS 13, 14, 15 and 26 Tahoe.
- Every DisplayLink Manager needs the **Screen Recording** permission in System Preferences › Security & Privacy.

## FAQ

**Which DisplayLink driver works on macOS Catalina?**
DisplayLink Manager 1.4.0, which needs macOS 10.15. We tested it on a 2013 MacBook Pro with 10.15.7 and a USB monitor: 1920×1080 at 60 Hz, with cursor stutter when the CPU is busy.

**What is the last DisplayLink driver for High Sierra, Sierra or El Capitan?**
DisplayLink 4.3.1. Its installer accepts 10.11 to 10.13, and DisplayLink says 4.3 was the last for 10.13.

**What is the last DisplayLink driver for Mojave?**
DisplayLink 5.2.6, which needs macOS 10.14. The previous version, 5.2.5, also works.

**Why won't the DisplayLink installer from the website install on my old Mac?**
Because recent installers, such as DisplayLink Manager 14.2.0, need macOS 12.3 or later. An old Mac needs the driver for its system, from the table above.

**Where can I download old DisplayLink drivers for Mac?**
From DisplayLink's official site, which still keeps 2.2, 2.6, 3.1.1, 4.3.1, 5.2.6 and Manager 1.5, 1.9 and 1.11. The table above links to each one. 1.4 comes in StarTech's Mac driver package.

**How do I know my old DisplayLink installer is genuine?**
Check that its SHA-256 matches this page and that pkgutil --check-signature says Developer ID Installer: DisplayLink Corp (73YQY62QM3).

[← Modern apps on an old Mac](../README.en.md)
