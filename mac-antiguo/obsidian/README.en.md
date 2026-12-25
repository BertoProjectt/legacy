# Obsidian on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor · ✅ the current one, adapted, on Catalina.** Today's Obsidian needs **macOS 13**. Install the last one for your macOS: **it updates itself from inside**.

## Last Obsidian installer for each macOS

| macOS | Last installer | Official download |
|---|---|---|
| OS X 10.11 / macOS 10.12 | **1.1.8** | [Obsidian-1.1.8-universal.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.1.8/Obsidian-1.1.8-universal.dmg) |
| macOS 10.13 / 10.14 | **1.5.3** | [Obsidian-1.5.3-universal.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.5.3/Obsidian-1.5.3-universal.dmg) |
| **macOS 10.15 Catalina** | **1.7.7** · or [1.15 adapted](../../macos-catalina/obsidian-actual/README.en.md) ✅ | [Obsidian-1.7.7.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.7.7/Obsidian-1.7.7.dmg) |
| macOS 11 Big Sur | **1.10.6** | [Obsidian-1.10.6.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.10.6/Obsidian-1.10.6.dmg) |
| macOS 12 Monterey | **1.15.1** | [Obsidian-1.15.1.dmg](https://github.com/obsidianmd/obsidian-releases/releases/download/v1.15.1/Obsidian-1.15.1.dmg) |
| macOS 13 Ventura or later | Current (1.16.2) | [obsidian.md](https://obsidian.md/download) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** download the installer in your row, open it, and let Obsidian update itself inside. Your notes are plain files: they are not lost and their format doesn't change.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Today's Obsidian (1.16.2) needs **macOS 13 Ventura**. Here is the last installer each macOS accepts, from El Capitan to Monterey, plus a detail that helps a lot: even with an old installer, **the app updates itself inside**.

| Fact sheet | |
|---|---|
| Status | 📚 We opened each installer and read which macOS it needs; we have not used them on those systems · ✅ 1.15 adapted, tested on Catalina |
| Source | Official Obsidian downloads on GitHub |
| Works on | Intel and Apple silicon Macs |
| Current minimum | macOS 13 Ventura |
| Reviewed | December 25, 2026 |

</details>

## Why Obsidian has two versions

Under **Settings → General** you will see two numbers:

- **The app version** brings the new features. It downloads by itself.
- **The installer version** is the shell (Electron, a Chrome inside). It only changes when you download another `.dmg`, and it decides **which macOS you need**.

So a Mac on Mojave can have the 1.5.3 installer with a newer app inside it. On the Obsidian forum there are High Sierra and Mojave users working that way. There is a limit: some features and plugins need a newer installer, and Obsidian tells you when that happens.

## Install it

1. Download the `.dmg` in your row.
2. If you already have a newer copy that won't open, move it to the Trash. **Don't delete your vault**, which is the folder with your notes.
3. Open the `.dmg` and drag **Obsidian** to **Applications**.
4. When it opens, choose **Open folder as vault** and point to your notes folder.

If you see a notice about a new installer, don't download it: the new one needs macOS 13.

## On Catalina, the current version

The 1.7.7 installer is the simple option. If you want the newer Electron, this site has a [guide to adapt current Obsidian to Catalina](../../macos-catalina/obsidian-actual/README.en.md), tested on a 2013 MacBook Pro.

## Joplin and Logseq, if you use them

We ran the same check on two other note apps:

| macOS | Joplin | Logseq |
|---|---|---|
| 10.11 / 10.12 | [2.11.11](https://github.com/laurent22/joplin/releases/tag/v2.11.11) | No data |
| 10.13 / 10.14 | [2.14.22](https://github.com/laurent22/joplin/releases/tag/v2.14.22) | [0.10.1](https://github.com/logseq/logseq/releases/tag/0.10.1) |
| 10.15 Catalina | [3.2.13](https://github.com/laurent22/joplin/releases/tag/v3.2.13) | [0.10.9](https://github.com/logseq/logseq/releases/tag/0.10.9) |
| 11 Big Sur | [3.4.10](https://github.com/laurent22/joplin/releases/tag/v3.4.10) | [0.10.14](https://github.com/logseq/logseq/releases/tag/0.10.14) |
| 12 Monterey | Current (3.7.27) | Current (2.0.4) |

For Joplin there may be an in-between release slightly newer than the one in the table.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| 1.1.8 universal | `7aaf3124260098a3cce006584946cf1425e49571efa85ddc717de8c33cc5ec10` |
| 1.5.3 universal | `0178f3430671c91688f26314d84b0d2b47d17174bb50d34158f5de2738289a56` |
| 1.7.7 | `bf360c4c7d7268ac70d40c0939755dcef2b2413902326c7b34f3cfffdf7180c4` |
| 1.10.6 | `a7fbd87353d7802933a13e3d90f55c39114c419ac48d459a356bdab73c128a8a` |
| 1.15.1 | `e05c7e3e2262b14c965bb246dcb74a30fc9098bd669e42957c4d9f788d04fdf4` |

## FAQ

**What is the last Obsidian version for macOS Monterey?**
The 1.15.1 installer. From 1.16.2 it needs macOS 13 Ventura.

**What is the last Obsidian version for macOS Big Sur?**
The 1.10.6 installer. 1.11.4 already needs macOS 12.

**Does Obsidian work on macOS Catalina?**
Yes. The last official installer is 1.7.7, and we also adapted and tested version 1.15 on Catalina.

**Does Obsidian work on Mojave or High Sierra?**
The 1.5.3 installer accepts macOS 10.13 and 10.14. The app inside keeps updating itself, although some features may ask for a newer installer.

**Do I lose my notes if I install an earlier version?**
No. Notes are text files in a folder on your Mac. Still, back up that folder before you change versions.

## Sources

- Official installers: [Obsidian releases on GitHub](https://github.com/obsidianmd/obsidian-releases/releases). Each minimum is the `LSMinimumSystemVersion` field in its `Info.plist`, read on December 25, 2026.
- [Obsidian: update Obsidian (app and installer versions)](https://obsidian.md/help/updates)
- [Obsidian forum: which version runs on 10.13.6](https://forum.obsidian.md/t/what-version-of-obsidian-is-compatible-with-osx-10-13-6/79426)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
