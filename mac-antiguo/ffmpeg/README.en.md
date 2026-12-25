# ffmpeg on an old Mac without Homebrew: every macOS from El Capitan to Monterey

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** If `brew install ffmpeg` fails, use **MacPorts**: it has an installer for every old macOS.

## ffmpeg on each macOS

| macOS | Homebrew | ffmpeg with MacPorts | MacPorts installer |
|---|---|---|---|
| OS X 10.11 El Capitan | ❌ Not supported | ✅ Builds (MacPorts servers, Dec 2026) | `MacPorts-2.12.7-10.11-ElCapitan.pkg` |
| macOS 10.12 Sierra | ❌ | ✅ Builds | `MacPorts-2.12.7-10.12-Sierra.pkg` |
| macOS 10.13 High Sierra | ❌ | ✅ Builds | `MacPorts-2.12.7-10.13-HighSierra.pkg` |
| macOS 10.14 Mojave | ❌ | ✅ Builds | `MacPorts-2.12.7-10.14-Mojave.pkg` |
| **macOS 10.15 Catalina** | ❌ | ✅ **Tested** (ffmpeg 9.0.2) | `MacPorts-2.12.7-10.15-Catalina.pkg` |
| macOS 11 Big Sur | ⚠️ Tier 3 (few ready-made packages) | ✅ Builds | `MacPorts-2.12.7-11-BigSur.pkg` |
| macOS 12 Monterey | ⚠️ Tier 3 | ✅ Builds | `MacPorts-2.12.7-12-Monterey.pkg` |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on any old Mac, install MacPorts for your macOS and run `sudo port install ffmpeg`. Don't fight Homebrew on these systems ([why](../python-homebrew/README.en.md)).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

How to install **ffmpeg** on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey** when `brew install ffmpeg` doesn't work. The answer is the same on all of them: **MacPorts**, which still has an installer for each system and builds ffmpeg for each one.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Catalina tested ([guide](../../macos-catalina/ffmpeg/README.en.md)) |
| Source | Official MacPorts installer and ffmpeg port, built from ffmpeg's source |
| How we know | MacPorts 2.12.7 ships one `.pkg` per macOS, and MacPorts' build servers built ffmpeg 9.1 on 10.11, 10.12, 10.13, 10.14, 10.15, 11 and 12 in December 2026 |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · MacPorts 2.12.7 · ffmpeg 9.0.2 · December 2026 |

</details>

## Install ffmpeg without Homebrew

1. **Command Line Tools** (if you don't have them): `xcode-select --install` ([which version for your macOS](../xcode/README.en.md)).
2. **MacPorts** for your system. The installers are on [macports.org/install.php](https://www.macports.org/install.php) and on [GitHub](https://github.com/macports/macports-base/releases/tag/v2.12.7). From Terminal, for example on Mojave:
   ```bash
   cd ~/Downloads
   curl -fLO https://github.com/macports/macports-base/releases/download/v2.12.7/MacPorts-2.12.7-10.14-Mojave.pkg
   pkgutil --check-signature MacPorts-2.12.7-10.14-Mojave.pkg     # must say "signed by a developer certificate issued by Apple"
   sudo installer -pkg MacPorts-2.12.7-10.14-Mojave.pkg -target /
   ```
   Change `10.14-Mojave` to your system using the table.
3. **ffmpeg**, in a new Terminal window:
   ```bash
   sudo port selfupdate
   sudo port install ffmpeg
   ffmpeg -version | head -1
   ```
   When MacPorts' servers have already built it for your system it downloads it ready-made; if not, it builds it on your Mac (it takes a while). On Catalina `/opt/local` ended up at **1.1 GB**, because ffmpeg pulls in about 435 dependencies.

## Why the usual ways fail on an old Mac

| Way | What happens |
|---|---|
| `brew install ffmpeg` | Homebrew doesn't support 10.15 or older; on Big Sur and Monterey (Intel) it's tier 3 and usually builds everything from source |
| Static builds from the web | The current ones are built for macOS 12 or later: on Catalina, `dyld: Symbol not found` (tested) |
| evermeet.cx | Its download API was removed (`410`), and its mirror needs TLS 1.3, which Catalina's `curl` doesn't have (tested) |

## FAQ

**How do I install ffmpeg on a Mac without Homebrew?**
With MacPorts: install the MacPorts package for your macOS from macports.org and run sudo port install ffmpeg. It works from OS X 10.11 El Capitan to the current macOS.

**Does ffmpeg work on macOS Catalina, Mojave or High Sierra?**
Yes, through MacPorts. We tested ffmpeg 9.0.2 on Catalina, and MacPorts' build servers built ffmpeg 9.1 for 10.11 to 12 in December 2026.

**Why does brew install ffmpeg fail on my old Mac?**
Homebrew doesn't support macOS 10.15 or older, and on Intel Macs with Big Sur or Monterey it only offers tier 3 support, with almost no ready-made packages.

**Why does a downloaded ffmpeg say "dyld: Symbol not found"?**
Because current static builds are made for macOS 12 or later. Use MacPorts, which builds ffmpeg for your system.

**Do I need Xcode to install ffmpeg with MacPorts?**
Not the full Xcode: your system's Command Line Tools are enough (12.4 on Catalina). See [Xcode for each macOS](../xcode/README.en.md).

## Sources

- [MacPorts installers by macOS](https://www.macports.org/install.php) · [MacPorts 2.12.7 on GitHub](https://github.com/macports/macports-base/releases/tag/v2.12.7)
- [ffmpeg port in MacPorts](https://ports.macports.org/port/ffmpeg/) (9.1; build results of each build server, December 2026)
- [Homebrew support tiers](https://docs.brew.sh/Support-Tiers)
- Tested here: MacPorts 2.12.7 and ffmpeg 9.0.2 on macOS 10.15.7 ([Catalina guide](../../macos-catalina/ffmpeg/README.en.md))

[← Modern apps on an old Mac](../README.en.md)
