# Transmission and qBittorrent on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** The current ones need **macOS 12** and **13**. Both have an earlier version that opens on yours.

## Last version for each macOS

| macOS | Transmission | qBittorrent |
|---|---|---|
| OS X 10.11 / macOS 10.12 | **[3.00](https://github.com/transmission/transmission/releases/download/3.00/Transmission-3.00.dmg)** | No data |
| macOS 10.13 High Sierra | **[4.0.6](https://github.com/transmission/transmission/releases/download/4.0.6/Transmission-4.0.6.dmg)** | **[4.3.2](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-4.3.2/)** |
| macOS 10.14 Mojave | **[4.0.6](https://github.com/transmission/transmission/releases/download/4.0.6/Transmission-4.0.6.dmg)** | **[4.3.9](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-4.3.9/)** |
| **macOS 10.15 Catalina** | **[4.0.6](https://github.com/transmission/transmission/releases/download/4.0.6/Transmission-4.0.6.dmg)** | **[4.6.7](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-4.6.7/)** |
| macOS 11 Big Sur | **[4.1.3](https://github.com/transmission/transmission/releases/download/4.1.3/Transmission-4.1.3.dmg)** | **[5.0.5](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-5.0.5/)** |
| macOS 12 Monterey | Current ([4.1.5](https://github.com/transmission/transmission/releases/download/4.1.5/Transmission-4.1.5.dmg)) | **[5.0.5](https://sourceforge.net/projects/qbittorrent/files/qbittorrent-mac/qbittorrent-5.0.5/)** |
| macOS 13 Ventura | Current | Current (5.2.3) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on an old Mac, start with Transmission: it is lighter, made for the Mac, and its 4.0.6 release goes back to High Sierra.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The current Transmission needs **macOS 12 Monterey** and the current qBittorrent needs **macOS 13 Ventura**. Both have an earlier version that opens on your system, back to El Capitan.

| Fact sheet | |
|---|---|
| Status | 📚 Minimums read from Transmission's files; qBittorrent's come from Homebrew's history |
| Source | Transmission on GitHub · qBittorrent on SourceForge, its official download |
| License | Both are free, open source and ad-free |
| Reviewed | December 25, 2026 |

</details>

## Install Transmission

1. Download the `.dmg` on your row and drag **Transmission** to **Applications**.
2. Open it. If macOS warns that it comes from the internet, click **Open**.
3. In **Preferences → General**, untick automatic update checks.

## Install qBittorrent

qBittorrent's Mac app **isn't signed with an Apple certificate**, so macOS warns that it can't check who made it. That is normal for this program. So, before opening it:

1. Download it only from SourceForge, the site its official page links to.
2. Compare its SHA-256 with the table below.
3. The first time, right-click the app → **Open** → **Open**. You don't need to turn off any Mac protection.

Beware of sites that pretend to be the official one. The real one is **qbittorrent.org**.

## What it is for

A torrent is a way to download large files shared by many computers. Ubuntu and LibreOffice, for example, are distributed that way. Only download what you have the right to have.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| Transmission 3.00 | `f9984b6ba51a02bb8f880c538b28e2c7d6a3b7a22257a166cc3e1d55a133ab34` |
| Transmission 4.0.6 | `e69857f152e0c2f5384cc603586c3dff2c30c93e674263346a702863e7277c1a` |
| Transmission 4.1.3 | `d622736c19990262f2ab12183e1acaa5b0dad5777ddc7db0a187c06e035a7e1a` |
| Transmission 4.1.5 | `84c012b4660c33a1b511f7e8cfce45192e7131f399ff4744de348ad922e50782` |
| qBittorrent 4.3.2 | `dd38e80710978430694c430276a6b7749ef3533cbd0271075bc9eada484ea36b` |
| qBittorrent 4.3.9 | `c43323a625a937383da68e50a99d823d56e6843580dc8550dd4942683467c3ed` |
| qBittorrent 4.6.7 | `0b1051af73562fc3f7c0c71abd27c3433ad238fbca0c4612f554db35be3eba6e` |
| qBittorrent 5.0.5 | `7285e98b5ef4b9a227247dcd933f1a556bfc1ff10901fc7aedb0c4b7ad082814` |

## FAQ

**What is the last Transmission version for macOS Catalina?**
4.0.6, which accepts macOS 10.13 or later. Transmission 4.1 needs macOS 11 Big Sur.

**What is the last qBittorrent version for macOS Catalina?**
4.6.7. The 5.x releases need macOS 11.

**Which torrent client works on High Sierra or Mojave?**
Transmission 4.0.6 on both. For qBittorrent, 4.3.2 on High Sierra and 4.3.9 on Mojave.

**Why does macOS say qBittorrent is from an unidentified developer?**
Because the project doesn't pay for Apple's certificate. Get it from its official site, compare the SHA-256, and open it with right-click → Open.

**What about uTorrent on a Mac?**
Classic uTorrent for Mac is 32-bit and won't open since Catalina. Transmission does the same job without ads.

## Sources

- [Transmission releases on GitHub](https://github.com/transmission/transmission/releases): minimum read from each file
- [qBittorrent history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/q/qbittorrent.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
