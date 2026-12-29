# Spotify on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** The current installer won't open on an old Mac. **Download the version for yours here.**

## Last Spotify version for each macOS

**From El Capitan to Catalina there is an official Spotify `.dmg`**: open it, drag Spotify to Applications and [block updates](#with-the-original-dmg-el-capitan-to-catalina). For Big Sur and Monterey, use the script.

| macOS | Last Spotify | How to get it | Status |
|---|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **1.1.89.862** | [**Download 1.1.89** (original `.dmg`)](https://web.archive.org/web/20230311034558id_/http://download.scdn.co/Spotify-10.11-12.dmg) or [script](#install-it-with-one-command-el-capitan-to-monterey) | Spotify's signature checked; needs OS X 10.11. Not tested on a Mac with these systems |
| macOS 10.13 High Sierra / 10.14 Mojave | **1.2.20.1218** | [**Download 1.2.20** (original `.dmg`)](https://web.archive.org/web/20240315193616id_/https://download.scdn.co/Spotify-10.13-14.dmg) (1.2.20.1216), [script](#install-it-with-one-command-el-capitan-to-monterey) or [original file](https://web.archive.org/web/20260131133647id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz) | 1.2.20.1218 per SpotX-Bash. The `.dmg`'s signature is checked; it needs 10.13 |
| **macOS 10.15 Catalina** | **1.2.37.701** | [**Download 1.2.37** (original `.dmg`)](https://web.archive.org/web/20240823123425id_/https://download.scdn.co/Spotify-10.15.dmg) or [guide and script](../../macos-catalina/spotify/README.en.md) | ✅ Version tested; the `.dmg`'s signature is checked |
| macOS 11 Big Sur | **1.2.66.447** | [Script](#install-it-with-one-command-el-capitan-to-monterey) or [original file](https://web.archive.org/web/20260131145810id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz) | Per SpotX-Bash. 1.2.38.720 already needs 11.0 (checked) |
| macOS 12 Monterey | **1.2.98.301** (the newest you can download is **1.2.83.461**) | [Script](#install-it-with-one-command-el-capitan-to-monterey) or original file: [Intel](https://web.archive.org/web/20260228112455id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.83.461.g4d9c3dae-802.tbz) · [M1 or later, 1.2.82.428](https://web.archive.org/web/20260131152802id_/https://upgrade.scdn.co/upgrade/client/osx-arm64/spotify-autoupdate-1.2.82.428.g0ac8be2b-1212.tbz) | 1.2.98.301 per SpotX-Bash. Both downloads need macOS 12.0 (checked) |
| macOS 13 or later | Current (1.3.x) | [spotify.com](https://www.spotify.com/download/mac/) | 1.3.11 needs macOS 13.0 (checked) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one. If you're reinstalling the Mac, here is [the installer for Catalina and other macOS](../../macos-catalina/descargar-catalina/README.en.md).

<details class="ficha" markdown="1">
<summary>More apps for your macOS</summary>

[Browsers](../navegadores/README.en.md) · [Safari](../safari/README.en.md) · [WhatsApp](../whatsapp/README.en.md) · [Office](../office/README.en.md) · [Discord](../discord/README.en.md) · [Zoom](../zoom/README.en.md) · [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md) · [Photoshop](../photoshop/README.en.md) · [Microsoft Teams](../teams/README.en.md) · [Slack](../slack/README.en.md) · [Steam](../steam/README.en.md) · [Minecraft](../minecraft/README.en.md) · [OBS Studio](../obs/README.en.md) · [VLC](../vlc/README.en.md) · [Notion](../notion/README.en.md) · [1Password and Bitwarden](../1password-bitwarden/README.en.md) · [Dropbox and Google Drive](../dropbox-google-drive/README.en.md) · [all the others](../README.en.md).

</details>

> **On Catalina? Not just Spotify:** the **current** versions of [Chrome (159)](../../macos-catalina/chrome-actual/README.en.md), [Discord](../../macos-catalina/discord-actual/README.en.md), [the ChatGPT app](../../macos-catalina/chatgpt-actual/README.en.md), [Claude Desktop](../../macos-catalina/claude-desktop/README.en.md), [WhatsApp](../../macos-catalina/whatsapp/README.en.md) and [VS Code](../../macos-catalina/vscode-actual/README.en.md) also run, adapted on your Mac without upgrading macOS. [See them all](../../macos-catalina/README.en.md).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Spotify** version works on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, why the current installer fails and how to install the right version without upgrading macOS.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Catalina tested ([guide with script](../../macos-catalina/spotify/README.en.md)) |
| Source | Old official Spotify releases (signed by Spotify), copied from its CDN by the Internet Archive |
| Security | An old version gets no patches, and Spotify may block very old versions from signing in |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · Spotify 1.2.37.701 · December 2026 |

</details>

## With the original .dmg (El Capitan to Catalina)

1. With Firefox, download the one for your macOS: [El Capitan and Sierra](https://web.archive.org/web/20230311034558id_/http://download.scdn.co/Spotify-10.11-12.dmg) · [High Sierra and Mojave](https://web.archive.org/web/20240315193616id_/https://download.scdn.co/Spotify-10.13-14.dmg) · [**Catalina**](https://web.archive.org/web/20240823123425id_/https://download.scdn.co/Spotify-10.15.dmg). The Internet Archive is slow: it can take 20 minutes.
2. If you already have Spotify, quit it and drag it to the Trash.
3. Open the `.dmg` and drag **Spotify** to **Applications**. Don't open it yet.
4. In **Terminal**, block updates. Otherwise Spotify updates itself to a version that no longer opens:

   ```bash
   U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
   mkdir -p "$U" && chflags uchg "$U"
   ```

5. Open Spotify.

These are the installers Spotify had on `download.scdn.co` for each system. They are gone from there, but the Internet Archive kept them. We downloaded them and they keep Spotify's full signature (team `2FNC3A47ZF`). To check that yours is genuine, `shasum -a 256` followed by the file must print:

| File | Version | SHA-256 |
|---|---|---|
| `Spotify-10.11-12.dmg` | 1.1.89.862 | `31a71c3da86d819955a12903f6404a47448a1ee711e7e42974a67eff6fb6b928` |
| `Spotify-10.13-14.dmg` | 1.2.20.1216 | `91fea9b90391c5d59647c3160cdefedf869528a5fed6d6701de59094540e50b1` |
| `Spotify-10.15.dmg` | 1.2.37.701 | `9c09ba57ea646e49a094e2982930ff02186dd54b273989e7a87b2187dc2e412b` |

## Install it with one command (El Capitan to Monterey)

On an Intel Mac, open **Terminal** and paste:

```bash
curl -fLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/mac-antiguo/spotify/instalar-spotify.sh
bash instalar-spotify.sh
```

[`instalar-spotify.sh`](instalar-spotify.sh) checks which macOS you have, downloads Spotify's original file from the Internet Archive, verifies Spotify's signature, installs it and blocks updates. If you already had Spotify, it goes to the Trash.

> ✅ **Tested on Catalina** on December 22, 2026: it downloads, installs and the signature checks out. ❔ Not tested on the other macOS versions. If you run it on El Capitan, Sierra, High Sierra, Mojave, Big Sur or Monterey, [tell us whether it worked](https://github.com/BertoProjectt/legacy/issues/new?template=pregunta.yml).

If the download fails in Terminal (it can happen on El Capitan and Sierra, which don't know the newer certificates), get the file from the table with Firefox and give it to the script: `bash instalar-spotify.sh ~/Downloads/Spotify-10.11-12.dmg`, with your file's name. The Internet Archive is slow: the download can take 20 minutes.

## Why the Spotify installer fails on an old Mac

- The official installer (`download.scdn.co/Spotify.dmg`) **always ships the current version**, which in December 2026 needs **macOS 13**. On an older Mac it says *"Unsupported Platform"* or the app won't open.
- Spotify **no longer serves old versions**: `upgrade.scdn.co` returns **403 Forbidden** for every `.tbz`.
- The official `Spotify-10.15.dmg` **is no longer on Spotify's site either** (it returns a 404 error). The genuine one is in the table above: don't trust the ones other sites offer.

## Install it by hand

1. **On Catalina**: use the [Catalina guide](../../macos-catalina/spotify/README.en.md). Its script downloads the original 1.2.37.701 from the Internet Archive, checks Spotify's signature, installs it (with the new icon only if you ask for it) and blocks updates.
2. **From El Capitan to Mojave**, the easiest way is [the original `.dmg`](#with-the-original-dmg-el-capitan-to-catalina).
3. **On High Sierra, Mojave, Big Sur or Monterey**: download the file for your macOS with Firefox. These are Spotify's official file names for Intel Macs (from [TBZify](https://github.com/jetfir3/TBZify)'s list):

   | macOS | File (`upgrade.scdn.co/upgrade/client/osx-x86_64/…`) | Copy in the Internet Archive (checked Dec 22, 2026) |
   |---|---|---|
   | High Sierra / Mojave | `spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz` | ✅ [Download the original](https://web.archive.org/web/20260131133647id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz) |
   | Catalina ✅ | `spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz` | ✅ [Download the original](https://web.archive.org/web/20260131143352id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz) |
   | Big Sur | `spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz` | ✅ [Download the original](https://web.archive.org/web/20260131145810id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.66.447.g4e37e896-538.tbz) |
   | Monterey, Intel | `spotify-autoupdate-1.2.83.461.g4d9c3dae-802.tbz` | ✅ [Download the original](https://web.archive.org/web/20260228112455id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.83.461.g4d9c3dae-802.tbz) |
   | Monterey, M1 or later | `spotify-autoupdate-1.2.82.428.g0ac8be2b-1212.tbz` (`osx-arm64` folder) | ✅ [Download the original](https://web.archive.org/web/20260131152802id_/https://upgrade.scdn.co/upgrade/client/osx-arm64/spotify-autoupdate-1.2.82.428.g0ac8be2b-1212.tbz) |

   If you already have Spotify, quit it and drag it to the Trash. Then open **Terminal** and paste this, with the `.tbz` in your Downloads folder:

   ```bash
   cd ~/Downloads
   mkdir Spotify.app
   tar -xpf spotify-autoupdate-*.tbz -C Spotify.app      # the file holds the inside of the app
   codesign -dv Spotify.app 2>&1 | grep TeamIdentifier   # must say 2FNC3A47ZF (Spotify)
   ```

   If it says `TeamIdentifier=2FNC3A47ZF`, the file is Spotify's. If it says anything else, stop and delete it. Then install the app and block updates:

   ```bash
   ditto Spotify.app /Applications/Spotify.app
   codesign --force --deep --sign - /Applications/Spotify.app   # the .tbz loses part of the signature
   U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
   mkdir -p "$U" && chflags uchg "$U"                    # to undo it: chflags nouchg "$U"
   open /Applications/Spotify.app
   ```

   Without the last block, Spotify updates itself to a version that won't open. These are the same steps we tested on Catalina; on the other systems they are untested.
4. **With Claude Code**: paste the [prompt to adapt the guides](../adaptar/README.en.md) and ask it to adapt the Spotify guide to your system.

**On an old Windows PC?** See the [last Spotify and other apps for Windows 7, 8.1 and 10](../../windows-antiguo/README.en.md).

## FAQ

**Why does Spotify say "Your operating system is out of date"?**
Spotify shows that notice when you open old versions. On Catalina, the [`quitar-aviso-sistema-spotify.sh`](../../macos-catalina/spotify/quitar-aviso-sistema-spotify.sh) script removes it without touching anything else ([how it works](../../macos-catalina/spotify/README.en.md#remove-the-your-operating-system-is-out-of-date-notice)). Other Spotify versions may have different code, and then the script changes nothing.

**What is the last Spotify version for my Mac?**
It depends on your macOS: 1.1.89.862 on El Capitan and Sierra, 1.2.20.1218 on High Sierra and Mojave, 1.2.37.701 on Catalina, 1.2.66.447 on Big Sur and 1.2.98.301 on Monterey. From macOS 13 the current version works.

**Why does Spotify say "Unsupported Platform" on my Mac?**
Because the installer on its site always ships the latest version, which needs macOS 13. You need the last version your system supports, from the table above.

**How do I install Spotify on Monterey, Big Sur, Mojave, High Sierra or Sierra?**
On Sierra, High Sierra and Mojave, with Spotify's original .dmg from the table: drag the app to Applications and block updates. On Big Sur and Monterey, with the instalar-spotify.sh script on this page, on an Intel Mac: it checks Spotify's signature and blocks updates. We tested it on Catalina, not yet on the other systems.

**Is there an official Spotify-10.15.dmg?**
Yes. Spotify had it on its server (download.scdn.co) and the Internet Archive saved a copy in August 2024. We downloaded and checked it: it contains 1.2.37.701, needs macOS 10.15 and keeps Spotify's full signature (team 2FNC3A47ZF). The link is in the table above; don't trust the ones other sites offer.

**What Spotify works on macOS Big Sur?**
Spotify 1.2.66.447. Version 1.2.38.720 is the first that needs macOS 11, and from 1.3 it needs macOS 13, so on Big Sur keep 1.2.66.447 and block updates.

**What Spotify works on macOS Monterey?**
The last one is 1.2.98.301, according to SpotX-Bash's list, but there is no archived copy. The newest you can download is 1.2.83.461 for Intel Macs (1.2.82.428 for M1 or later), Spotify's original; the links are in the table above. The 1.3 versions need macOS 13.

**What Spotify works on Mojave or High Sierra?**
Spotify 1.2.20.1218, according to SpotX-Bash's list. Catalina's 1.2.37.701 already asks for 10.15 (checked).

**Will it keep working?**
As long as Spotify doesn't block that version. It has cut very old versions before (May 2023). This page will say if it happens to any version in the table.

**How do I stop Spotify from updating itself on an old Mac?**
Lock its update folder so Spotify can't write the new version: run U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"; mkdir -p "$U" && chflags uchg "$U". To undo it, chflags nouchg "$U". It's step 5 of the [Catalina guide](../../macos-catalina/spotify/README.en.md).

**Where do I download Spotify 1.2.20.1218 for Mojave or High Sierra?**
Spotify no longer serves it, but the Internet Archive kept the original file, spotify-autoupdate-1.2.20.1218.g02aff7a4-247.tbz, which this page's script installs. Easier: the official Spotify-10.13-14.dmg, with 1.2.20.1216, installs by dragging the app to Applications. Both links are in the table above.

**Is there a download of Spotify 1.1.89.862 for El Capitan or Sierra?**
Yes. In March 2023 the Internet Archive saved Spotify's official installer for those systems, Spotify-10.11-12.dmg (link in the table above). We downloaded and checked it: it contains 1.1.89.862, needs OS X 10.11 and keeps Spotify's full signature (team 2FNC3A47ZF).

## Sources

- [SpotX-Bash FAQ: max version per macOS](https://github.com/SpotX-Official/SpotX-Bash/wiki/SpotX%E2%80%90Bash-FAQ)
- [Spotify desktop client version timeline (SpotX-Bash)](https://github.com/SpotX-Official/SpotX-Bash/wiki/Spotify-Desktop-Client-Version-Timeline)
- [TBZify](https://github.com/jetfir3/TBZify): official URLs for each version
- Checked here: `LSMinimumSystemVersion` of 1.1.89.862 (10.11.0), 1.2.37.701 (10.15.0), 1.2.38.720 (11.0.0), Intel 1.2.83.461 and Apple Silicon 1.2.82.428 (12.0) and 1.3.11.2657 (13.0)

Everything else that works on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
