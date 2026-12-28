# GitHub Desktop and `gh` on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** Which **GitHub Desktop** and which **`gh`** run on your macOS, and how to install them.

## Last GitHub Desktop version for each macOS

| macOS | Last GitHub Desktop | Its Electron | Last `gh` that starts as is | Status |
|---|---|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **3.1.7** | 19 | ❔ Untested | Desktop 3.1.8 moved to Electron 22, and [Electron 20 and later need 10.13](../electron/README.en.md) |
| macOS 10.13 High Sierra / 10.14 Mojave | **3.3.13** | 26 | ❔ Untested | From the source code: Electron 28 (Desktop 3.3.14) no longer runs there |
| **macOS 10.15 Catalina** | **3.4.16** | 32 | **2.82.x** (the latest, 2.107, with a bridge) | ✅ Tested: [guide and scripts](../../macos-catalina/github/README.en.md) |
| macOS 11 Big Sur | **3.5.2** | 36 | **2.82.x** (`minos 11.0`) | From the source code: Electron 38 (Desktop 3.5.3) dropped macOS 11 |
| macOS 12 Monterey | **3.6.7** | 42 | **2.100.0** (`minos 12.0`) | From the source code: from 3.6.7 the app stops updating below macOS 13 |
| macOS 13 or later | Current (4.x) | 44 | Current | GitHub Desktop 4.0.0 needs macOS 13 |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on a Mac older than macOS 13 you can still use GitHub Desktop, as long as you download the last version for your system instead of the one the website offers.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **GitHub Desktop** and which **GitHub CLI (`gh`)** run on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, why the download on GitHub's site says it needs macOS 13, and how to install the right version without upgrading macOS.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Catalina tested ([guide with scripts](../../macos-catalina/github/README.en.md)) |
| Source | Official GitHub Desktop builds (signed and notarized by GitHub) and official `gh` binaries |
| How we know | The Electron version of every GitHub Desktop release (`package.json` of each `release-x.y.z` tag in [desktop/desktop](https://github.com/desktop/desktop)) and the `minos` of every `gh` binary |
| Security | An old GitHub Desktop gets no fixes. Signing in and pushing keep working because they use GitHub's normal API |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · GitHub Desktop 3.4.16 and `gh` 2.107.0 · December 2026 |

</details>

## Why the GitHub Desktop download fails on an old Mac

- [desktop.github.com](https://desktop.github.com) **only offers the current version** (4.x), built on Electron 44, which needs **macOS 13** (`LSMinimumSystemVersion 13.0`). On an older Mac the app won't open.
- GitHub Desktop is an **Electron** app. Each time GitHub moves it to a newer Electron, it drops the macOS versions that Chromium dropped. That's why the table follows the Electron column.
- GitHub keeps **the old builds** on its download server, signed and notarized. You only need the right link.

## How to install the right version

1. **On Catalina**: use the [Catalina guide](../../macos-catalina/github/README.en.md). It downloads GitHub Desktop 3.4.16, checks GitHub's signature and installs the latest `gh` with a small bridge.
2. **On another macOS**: same steps, another version. The official links follow the pattern `desktop.githubusercontent.com/releases/<version>-<first 8 characters of the tag's commit>/GitHubDesktop-x64.zip`:

   | Version | Official link (Intel) |
   |---|---|
   | 3.1.7 (El Capitan, Sierra) | [`3.1.7-97eef004`](https://desktop.githubusercontent.com/releases/3.1.7-97eef004/GitHubDesktop-x64.zip) |
   | 3.3.13 (High Sierra, Mojave) | [`3.3.13-1b0804db`](https://desktop.githubusercontent.com/releases/3.3.13-1b0804db/GitHubDesktop-x64.zip) |
   | 3.4.16 (Catalina) ✅ | [`3.4.16-ba997388`](https://desktop.githubusercontent.com/releases/3.4.16-ba997388/GitHubDesktop-x64.zip) |
   | 3.5.2 (Big Sur) | [`3.5.2-14087268`](https://desktop.githubusercontent.com/releases/3.5.2-14087268/GitHubDesktop-x64.zip) |
   | 3.6.7 (Monterey) | [`3.6.7-dbc92f97`](https://desktop.githubusercontent.com/releases/3.6.7-dbc92f97/GitHubDesktop-x64.zip) |

   We downloaded and checked the Catalina one; the others are built the same way from the official tags. Before opening any of them, check GitHub's signature:

   ```bash
   VERSION=3.3.13-1b0804db      # pick yours from the table
   cd ~/Downloads
   curl -fL -o GHD.zip "https://desktop.githubusercontent.com/releases/$VERSION/GitHubDesktop-x64.zip"
   ditto -x -k GHD.zip GHD
   codesign --verify --deep --strict "GHD/GitHub Desktop.app" && echo signature-ok
   spctl -a -vv "GHD/GitHub Desktop.app"     # must say: GitHub (VEKTX9H2N7)
   mv "GHD/GitHub Desktop.app" /Applications/
   ```

   If `curl` says `404`, that build isn't on the server: take the previous version from the same Electron row (for example 3.3.12 instead of 3.3.13) and look up its commit with `git ls-remote --tags https://github.com/desktop/desktop.git release-3.3.12`.
3. **`gh` (GitHub CLI)**: download `gh_<version>_macOS_amd64.zip` from [cli/cli releases](https://github.com/cli/cli/releases) at the version in the table. On Catalina you can have the latest with the [bridge script](../../macos-catalina/github/README.en.md).
4. **With Claude Code**: paste the [prompt to adapt the guides](../adaptar/README.en.md) and ask it to adapt the GitHub guide to your system.

**Updates:** GitHub Desktop itself stops updating when the next version doesn't support your macOS (on Catalina its log says *"Next available update only supports macOS 11.0 and later"*), so it won't break itself.

## `gh` versions and what they need

| `gh` version | Go | `minos` | Runs on |
|---|---|---|---|
| 2.55.0 – 2.65.0 | 1.22 | 10.13 | Catalina ✅ (Go 1.22 officially needs 10.15) |
| 2.70.0 – 2.82.x | 1.23 – 1.24 | 11.0 | Big Sur. Catalina ✅ in practice (tested) |
| 2.83.0 – 2.100.0 | 1.25 | 12.0 | Monterey. On Catalina: `_SecTrustCopyCertificateChain` ❌ |
| 2.107.0 | 1.25+ | 13.0 | macOS 13. On Catalina ✅ with the bridge |

## FAQ

**What is the last GitHub Desktop for my Mac?**
It depends on your macOS: 3.1.7 on El Capitan and Sierra, 3.3.13 on High Sierra and Mojave, 3.4.16 on Catalina, 3.5.2 on Big Sur and 3.6.7 on Monterey. From macOS 13 the current version works.

**Why does GitHub Desktop say it needs macOS 13?**
Because the website only offers the current version, built on Electron 44, which needs macOS 13. Older versions are still on GitHub's download server, signed and notarized; the links are in the table above.

**Is an old GitHub Desktop safe to use?**
It is GitHub's original build, signed and notarized (check it with spctl as shown above). It no longer gets fixes, but cloning, committing, pushing and signing in work through GitHub's normal API.

**Does the GitHub CLI (gh) work on an old Mac?**
Yes. Up to 2.82.x it starts on Catalina and Big Sur, and up to 2.100.0 on Monterey. On Catalina the latest also works with the small bridge from the Catalina guide.

**Will GitHub Desktop update itself to a version that does not open?**
No. GitHub Desktop checks your macOS and stops updating when the next version doesn't support it.

## Sources

- [GitHub Desktop release notes](https://desktop.github.com/release-notes/) and the tags of [desktop/desktop](https://github.com/desktop/desktop/tags): the Electron version is in each tag's `package.json`
- [Electron 38: macOS 11 dropped](https://www.electronjs.org/blog/electron-38-0) · [Electron 27: macOS 10.13 and 10.14 dropped](https://www.electronjs.org/blog/electron-27-0) · [Electron 22: macOS 10.11 and 10.12 dropped](https://www.electronjs.org/blog/electron-22-0)
- [cli/cli releases](https://github.com/cli/cli/releases) and the `go.mod` of each tag
- Checked here: GitHub Desktop 3.4.16 and `gh` 2.82 / 2.107 on macOS 10.15.7

[← Modern apps on an old Mac](../README.en.md)
