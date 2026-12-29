# macOS Catalina download (10.15.7): full installer, DMG, ISO and USB

[Versión en español](README.md)

> **You can download macOS Catalina free from Apple**, in the App Store or with one Terminal command. The full installer is **10.15.7** (8.75 GB). Apple's links and sizes as of December 29, 2026.

## How to download Catalina, depending on your Mac

| Your Mac now runs | How to download Catalina | What you get |
|---|---|---|
| **OS X 10.9 Mavericks** to **macOS 10.14 Mojave** | **[Open Catalina in the App Store](https://apps.apple.com/us/app/macos-catalina/id1466841314?mt=12)** and click Get | 10.15.7 installer |
| **macOS 10.15 Catalina** (to reinstall or make a USB) | [One Terminal command](#download-the-installer-from-terminal) | 10.15.7 installer, 8.75 GB |
| **macOS 11 Big Sur or later**, on a compatible Intel Mac | [Terminal](#download-the-installer-from-terminal) or the App Store, then [a USB](#make-a-bootable-catalina-usb) | 10.15.7 installer: it won't open on top of a newer macOS |
| **Won't start up**, or the disk is empty | [Internet Recovery](#if-the-mac-wont-start-up) or a USB made on another Mac | Whatever macOS Apple picks, or Catalina with the USB |
| **Catalina 10.15.7**, and you just want to be up to date | System Preferences → **Software Update** | [10.15.8](#install-10158-before-the-end-of-january-2027), 1.69 GB |
| **Apple silicon** (M1 or later) | Not possible | Its first system is macOS 11 |

Download it only from Apple. [What about the DMG, ISO and PKG?](#is-there-a-macos-catalina-dmg-iso-or-pkg)

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

This guide is for **reinstalling Catalina**, going back to it or keeping a USB in a drawer. If you only want one app to work, you may not need to change your system: check [the last version of each app for your macOS](../../mac-antiguo/que-funciona/README.en.md) first.

| Fact sheet | |
|---|---|
| Difficulty | Easy (App Store) / Medium (USB) |
| Source | Official: App Store and Apple's servers |
| Installer version | 10.15.7, build 19H15 (November 2020), the newest one Apple offers |
| Last Catalina version | 10.15.8, build 19H2036 (February 2, 2026), as an update only |
| Free space | At least 12.5 GB from OS X 10.11.5, per Apple, and 4 GB of memory |
| Security | Apple no longer fixes security flaws in Catalina: use [a browser that still gets patches](../../mac-antiguo/navegadores/README.en.md) |
| Data | Apple's support pages and update catalog, as of December 29, 2026 |

</details>

## Macs compatible with Catalina

| Mac | From | To |
|---|---|---|
| **MacBook Pro** | Mid 2012 | 2020, Intel |
| **MacBook Air** | Mid 2012 | 2020, Intel |
| **MacBook** (12-inch) | Early 2015 | 2017 |
| **iMac** | Late 2012 | 2020 |
| **iMac Pro** | 2017 | 2017 |
| **Mac mini** | Late 2012 | 2018 |
| **Mac Pro** | Late 2013 | 2019 |

Check yours in the Apple menu → **About This Mac**. The model-by-model list is on [Apple's page](https://support.apple.com/en-us/102765).

If your Mac shipped with a system newer than Catalina, it may not work either, even if it's Intel.

## Before you install

1. **Back up** your files with Time Machine or to another disk.
2. **Look for 32-bit apps.** Catalina no longer opens them. On Mojave or earlier: Apple menu → About This Mac → System Report → Software → **Legacy Software**.
3. **Free up at least 12.5 GB**, plus another 9 GB if you want to keep the installer.

## Install Catalina from High Sierra, Mojave or an earlier macOS

1. Open [Catalina in the App Store](https://apps.apple.com/us/app/macos-catalina/id1466841314?mt=12) and click Get. If Software Update opens, accept the download.
2. When **Install macOS Catalina** opens, click Continue and pick your disk. If you also want a USB, quit it and [make the USB before installing](#make-a-bootable-catalina-usb).
3. Keep the Mac plugged in with the lid open. It restarts several times.
4. When it's done, [install 10.15.8](#install-10158-before-the-end-of-january-2027).

You can go straight to Catalina from OS X 10.9 Mavericks or later, without installing the versions in between.

## Download the installer from Terminal

This works if the Mac already runs Catalina or a later macOS:

```bash
softwareupdate --fetch-full-installer --full-installer-version 10.15.7
```

When it finishes, **Install macOS Catalina** is in your Applications folder. Two things about Catalina:

- Always type the version number. Without it, according to its own help, the command downloads the installer of the newest macOS.
- Apple suggests listing the available versions with `softwareupdate --list-full-installers`, but Catalina doesn't have that option (`unrecognized option`). It works from Big Sur on.

## Is there a macOS Catalina DMG, ISO or PKG?

Apple doesn't offer the full installer in any of those formats. What it does have as `.dmg` files are **updates**, which only work if the Mac already runs Catalina:

| What you're looking for | Does Apple offer it? | What it's for |
|---|---|---|
| Full installer | Yes, as an app: [App Store](https://apps.apple.com/us/app/macos-catalina/id1466841314?mt=12) or [Terminal](#download-the-installer-from-terminal), 8.75 GB | Install, reinstall or make a USB |
| 10.15.7 Combo DMG | Yes: [Apple's page](https://support.apple.com/en-us/106405), 4.82 GB | Go from any 10.15 to 10.15.7 |
| 10.15.7 DMG | Yes: [Apple's page](https://support.apple.com/en-us/106386), 2.86 GB | Go from 10.15.6 to 10.15.7 |
| Security Update 2022-005 DMG | Yes: [Apple's page](https://support.apple.com/en-us/106403), 1.63 GB | July 2022 patches |
| Catalina ISO | No | The ones on other sites aren't Apple's. To start up a Mac, [make the USB](#make-a-bootable-catalina-usb) |
| Catalina PKG | Not as a separate download | The installer fetches its own packages |

## Make a bootable Catalina USB

You need a **16 GB** USB drive, the installer in Applications and a compatible Mac on **Mojave or later**, which is what Apple asks for. **The USB is erased completely.**

1. If the installer opens by itself after downloading, quit it.
2. Plug in the USB and rename it **MyVolume** in the Finder.
3. Paste this command into Terminal. It asks for your password, which isn't shown as you type, and then for a **Y** to erase the USB:

```bash
sudo "/Applications/Install macOS Catalina.app/Contents/Resources/createinstallmedia" --volume /Volumes/MyVolume
```

When it says it's done, eject the USB. To use it:

1. Shut down the Mac, plug in the USB and turn it on while holding the **Option (⌥)** key.
2. Pick **Install macOS Catalina**, then "Install macOS".
3. Keep the Mac online: the installer needs the internet to get the firmware for your model.

On a Mac with a T2 chip (2018 to 2020), if it won't start from the USB, Apple asks you to allow external boot in Startup Security Utility. That's a security setting: put it back when you finish.

## Go back to Catalina from Big Sur, Monterey or Ventura

The installer won't open on top of a newer macOS. You have to erase the disk:

1. Save your files to another disk. **The next steps erase everything on the Mac.**
2. Make the USB above and start up from it.
3. Open **Disk Utility**, erase the internal disk as **APFS** and close the window.
4. Choose "Install macOS". When it finishes, copy your files back.

A Time Machine backup made on a newer macOS may not restore fully on Catalina: keep a separate copy of what matters.

## If the Mac won't start up

On an Intel Mac, turn it on while holding one of these:

| Keys | What it installs, per Apple |
|---|---|
| **⌘ R** | The current version of the last macOS it had |
| **⇧ ⌥ ⌘ R** | The macOS the Mac came with, or the closest one still available |
| **⌥ ⌘ R** | Usually, the latest macOS compatible with your Mac |

If none of them gives you Catalina, make the USB on another compatible Mac.

## Factory reset a Mac with Catalina

For selling it or starting over. **It erases everything on the Mac**, so back up first. On an Intel Mac:

1. Sign out of iCloud: System Preferences → Apple ID → Overview → Sign Out.
2. Restart while holding **⌘ R** to enter Recovery.
3. Open **Disk Utility**, select **Macintosh HD** and click Erase or Erase Volume Group, with the **APFS** format. [Apple's page](https://support.apple.com/en-us/102639) has the steps with pictures.
4. Quit Disk Utility and choose **Reinstall macOS**.

Catalina doesn't have the "Erase All Content and Settings" button: it arrived with Monterey.

## Install 10.15.8 before the end of January 2027

The installer leaves the Mac on 10.15.7. Apple later released **10.15.8**, which renews a certificate so **iMessage, FaceTime and device activation** keep working ["after January 2027"](https://support.apple.com/en-us/101184).

It doesn't change your system: you stay on Catalina. It's in System Preferences → **Software Update**, takes 1.69 GB and restarts the Mac. Don't click "Upgrade Now" if what it offers is another macOS: the Catalina one is called **macOS Catalina Security Update 2026-001**.

The guides on this site were made on 10.15.7.

## Every Catalina installer Apple still keeps

These are the full Catalina installers listed in Apple's update catalog on December 29, 2026, with the date they were posted. The newest is build 19H15. Which versions Terminal offers you depends on your Mac.

| Version | Date | Size |
|---|---|---|
| **10.15.7** (19H15) | Nov 11, 2020 | 8.75 GB |
| 10.15.7 (19H4) | Oct 27, 2020 | 8.75 GB |
| 10.15.7 (19H2) | Sep 24, 2020 | 8.75 GB |
| 10.15.6 (19G2021) | Aug 12, 2020 | 8.75 GB |
| 10.15.6 (19G2006) | Aug 6, 2020 | 8.75 GB |
| 10.15.5 (19F2200) | Jun 15, 2020 | 8.74 GB |
| 10.15.4 (19E2269) | May 4, 2020 | 8.75 GB |
| 10.15.3 (19D2064) | Mar 23, 2020 | 8.69 GB |

## Errors when downloading or installing Catalina

| Message | Why it appears | What to do |
|---|---|---|
| `Update not found` | Apple doesn't offer Catalina for that Mac model | Check [the compatible Macs](#macs-compatible-with-catalina) and download it from one of them |
| `The requested version of macOS is not available` | The Mac isn't compatible with Catalina | Same |
| The App Store opens Software Update and nothing downloads | Going through there is normal: you have to accept the download | Accept it. If it fails, open the link in **Safari** |
| `This copy of the Install macOS Catalina application is damaged` | Incomplete download, an old copy whose certificate expired in October 2019, or a wrong date on the Mac | Fix the date, delete the installer and download it again from Apple |
| `The recovery server could not be contacted` | No internet, or the Mac's clock is wrong | Get online and, in Recovery → Utilities → Terminal, type `sntp -sS time.apple.com` |
| `This copy … is too old to be opened on this version of macOS` | You're on a newer macOS | [Start up from the USB](#go-back-to-catalina-from-big-sur-monterey-or-ventura) |
| The installer is only about 20 MB | It's just the download starter, not the full installer | Use the Terminal command, which gets all 8.75 GB |
| `createinstallmedia: command not found` | The installer isn't in Applications, or has another name | Move it to Applications and keep its name |

## Download another old macOS

Links from Apple's page. The size is that of the full installer on its servers.

| System | Official download | Size |
|---|---|---|
| macOS 13 Ventura (13.7.8) | [App Store](https://apps.apple.com/us/app/macos-ventura/id1638787999?mt=12) | 12.2 GB |
| macOS 12 Monterey (12.7.6) | [App Store](https://apps.apple.com/us/app/macos-monterey/id1576738294?mt=12) | 12.4 GB |
| macOS 11 Big Sur (11.7.11) | [App Store](https://apps.apple.com/us/app/macos-big-sur/id1526878132?mt=12) | 12.4 GB |
| **macOS 10.15 Catalina** (10.15.7) | [App Store](https://apps.apple.com/us/app/macos-catalina/id1466841314?mt=12) | 8.75 GB |
| macOS 10.14 Mojave (10.14.6) | [App Store](https://apps.apple.com/us/app/macos-mojave/id1398502828?mt=12) | 6.5 GB |
| macOS 10.13 High Sierra (10.13.6) | [App Store](https://apps.apple.com/us/app/macos-high-sierra/id1246284741?mt=12) | 5.7 GB |
| macOS 10.12 Sierra (10.12.6) | [Download .dmg](http://updates-http.cdn-apple.com/2019/cert/061-39476-20191023-48f365f4-0015-4c41-9f44-39d3d2aca067/InstallOS.dmg) | 5.0 GB |
| OS X 10.11 El Capitan (10.11.6) | [Download .dmg](http://updates-http.cdn-apple.com/2019/cert/061-41424-20191024-218af9ec-cf50-4516-9011-228c78eda3d2/InstallMacOSX.dmg) | 6.2 GB |
| OS X 10.10 Yosemite (10.10.5) | [Download .dmg](http://updates-http.cdn-apple.com/2019/cert/061-41343-20191023-02465f92-3ab5-4c92-bfe2-b725447a070d/InstallMacOSX.dmg) | 5.7 GB |

## Now, your apps

Once Catalina is on, many apps say they need macOS 12 or 13. These guides get them running: [Spotify](../spotify/README.en.md), [current Chrome](../chrome-actual/README.en.md), [Claude Desktop](../claude-desktop/README.en.md), [Claude Code](../claude-code/README.en.md) and [all the others](../README.en.md).

## FAQ

**Can I still download macOS Catalina in 2026?**
Yes. Apple still offers it free in the App Store, version 10.15.7. That was the case on December 29, 2026. The Mac you download it from has to be compatible with Catalina.

**Is there an official macOS Catalina DMG or ISO?**
Not of the full installer. Apple provides the installer as an app, from the App Store or Terminal. Apple's Catalina DMG files are updates. Full installers as a DMG only exist for Sierra, El Capitan, Yosemite, Mountain Lion and Lion. The ISO files on other sites aren't Apple's.

**How big is macOS Catalina?**
The full 10.15.7 installer is 8.75 GB. The App Store says 4.9 GB, but its files on Apple's servers add up to 8.75. To install it, Apple asks for 12.5 GB of free space if you come from OS X 10.11.5 or later.

**What is the last version of macOS Catalina?**
10.15.8 (19H2036), from February 2, 2026. It has no full installer: you install 10.15.7 and then update from Software Update.

**How do I download Catalina without the App Store?**
With Terminal, if the Mac already runs Catalina or a later macOS: softwareupdate --fetch-full-installer --full-installer-version 10.15.7. On High Sierra or Mojave, Apple only offers it through the App Store.

**Can I upgrade directly from High Sierra to Catalina?**
Yes, if the Mac is compatible. Apple lets you move to Catalina from OS X 10.9 Mavericks or later, without installing Mojave first.

**Can I install Catalina on an unsupported Mac?**
Apple doesn't allow it, and we don't recommend the patchers that force it. First check which apps run on the macOS you already have: there is almost always a version that opens.

**Is macOS Catalina still usable in 2026?**
Yes, for most things. Apple no longer fixes its security flaws, but current Firefox works and so do many modern apps, with the guides on this site.

**When was macOS Catalina released, and how much does it cost?**
It came out on October 7, 2019 and it's free. If a site charges you to download it, it isn't Apple.

**Can I download Catalina or make the USB on Windows?**
Apple has no download or tool for Windows. The safest way is to make the USB on a compatible Mac, even a borrowed one.

**Can I install Catalina on an M1 Mac?**
No. Macs with Apple silicon start at macOS 11 Big Sur.

**Will I lose my files when I install Catalina?**
If you move up from an earlier macOS or reinstall on top, they shouldn't be erased, but back up first. If you go back from Big Sur or later, yes: you have to erase the disk.

## Sources

- Apple: [download and install macOS](https://support.apple.com/en-us/102662), [Macs compatible with Catalina](https://support.apple.com/en-us/102765), [Catalina requirements](https://support.apple.com/en-us/118458), [create a bootable installer](https://support.apple.com/en-us/101578), [erase an Intel Mac](https://support.apple.com/en-us/102639), [Catalina downloads](https://support.apple.com/en-us/docs/mac/pp145), [reinstall from Recovery](https://support.apple.com/en-us/102655), [if an error occurs while installing](https://support.apple.com/en-us/102531) and [what's new in 10.15.8](https://support.apple.com/en-us/101184)
- Read on a Mac with 10.15.7: the `softwareupdate` options, the 10.15.8 offer and its size, and Apple's update catalog (versions, builds and sizes)
- [TidBITS: old installers with an expired certificate](https://tidbits.com/2019/10/28/redownload-archived-macos-installers-to-address-expired-certificates/)
- [Apple Community: the wrong clock in Recovery](https://discussions.apple.com/thread/255072678)

[← macOS Catalina](../README.en.md)
