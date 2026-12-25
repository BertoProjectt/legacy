# GitHub (`gh` CLI and GitHub Desktop) on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works.** The latest **`gh`**, and **GitHub Desktop 3.4.16**, the last one Catalina accepts.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The **`gh` 2.107.0** CLI (the latest) with a small bridge, and **GitHub Desktop 3.4.16**, the last official release that accepts Catalina. With `gh` signed in, Claude Code can create repos, pull requests and issues from the Mac.

| Fact sheet | |
|---|---|
| Status | ✅ Works |
| Difficulty | `gh`: easy with the script (builds a bridge dylib and signs ad-hoc). GitHub Desktop: easy (old official release, unchanged) |
| Source | `gh`: official binary from [cli/cli](https://github.com/cli/cli/releases) (SHA-256 checked) + a 15-line bridge built on your Mac. GitHub Desktop: official GitHub zip, signed and notarized |
| Security | `gh` ends up ad-hoc signed (the bridge only adds one function). GitHub Desktop 3.4.16 comes signed and notarized by GitHub (`VEKTX9H2N7`) but no longer gets fixes; changing its icon re-signs it ad-hoc |
| Working versions | `gh` 2.107.0 with the bridge (without it: up to 2.82.x). GitHub Desktop 3.4.16 (Electron 32.1.2) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

**`gh`.** Since 2.83 the official binary is built for macOS 12 or later (`minos 12.0`; 2.107 says `minos 13.0`) and does not start:

```
dyld: Symbol not found: _SecTrustCopyCertificateChain
  Referenced from: .../gh (which was built for Mac OS X 13.0)
  Expected in: /System/Library/Frameworks/Security.framework/Versions/A/Security
Abort trap: 6
```

That is the only missing function: Go uses it to check the HTTPS certificate, and on Catalina the same thing can be done with `SecTrustGetCertificateCount` and `SecTrustGetCertificateAtIndex`.

| `gh` version | `minos` | On Catalina |
|---|---|---|
| 2.55.0 – 2.65.0 | 10.13 | ✅ starts |
| 2.70.0 – 2.82.x | 11.0 | ✅ starts (even though it says 11.0) |
| 2.83.0 – 2.100.0 | 12.0 | ❌ `_SecTrustCopyCertificateChain` |
| 2.107.0 | 13.0 | ❌ without bridge · ✅ with bridge |

**GitHub Desktop.** The current version (4.0.0, Electron 44) needs macOS 13 (`LSMinimumSystemVersion 13.0`). Electron 33 dropped Catalina, so the last usable one is the last on Electron 32:

| GitHub Desktop | Electron | On Catalina |
|---|---|---|
| 3.4.9 – 3.4.16 | 32.1.2 | ✅ (needs 10.15) |
| 3.4.17 – 3.4.20 | 34.0.1 | ❌ needs macOS 11 |
| 3.4.21 – 3.5.2 | 36.1.0 | ❌ (macOS 11, [other systems](../../mac-antiguo/github/README.en.md)) |
| 4.0.0 | 44.11.2 | ❌ needs macOS 13 |

## Step by step

### 1. `gh` CLI (latest version)

You need the Command Line Tools (`xcode-select --install` if you have no `clang`). Download and run [`instalar-gh.sh`](instalar-gh.sh):

```bash
curl -fsSLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/macos-catalina/github/instalar-gh.sh
bash instalar-gh.sh
```

What it does: downloads `gh_<version>_macOS_amd64.zip` from GitHub, checks its SHA-256 against `gh_<version>_checksums.txt`, builds `ghsec.dylib` (adds `SecTrustCopyCertificateChain` and re-exports all of `Security.framework`), uses `install_name_tool` to point `gh`'s `Security` reference at `@executable_path/../lib/ghsec.dylib`, signs both ad-hoc and installs into `~/.local/opt/gh` with a link at `~/.local/bin/gh`. An existing install is kept as `~/.local/opt/gh.bak.<date>`.

It should end with:

```
gh version 2.107.0 (2026-12-10)
```

To update `gh` later, run the same script again (don't use `brew` or the `.pkg`: they install the binary without the bridge).

### 2. Sign in with `gh`

```bash
gh auth login --web --git-protocol https --hostname github.com
```

It shows an 8-character code (already copied to the clipboard). Open https://github.com/login/device, paste the code and click **Authorize**. You have to do this yourself: Claude cannot type passwords or codes for you.

Check:

```bash
gh auth status        # ✓ Logged in to github.com account YOUR_USER (keyring)
gh api user --jq .login
```

`gh` stores the token in the macOS Keychain. So that `git push` over HTTPS uses it without asking for a password:

```bash
gh auth setup-git
```

Tested: `git credential fill` returns the user and `gh`'s token, and `gh repo view` reads the repository.

### 3. GitHub Desktop 3.4.16

It is the official zip; you just download this specific version instead of the latest:

```bash
cd ~/Downloads
curl -fL -o GitHubDesktop-3.4.16-x64.zip https://desktop.githubusercontent.com/releases/3.4.16-ba997388/GitHubDesktop-x64.zip
ditto -x -k GitHubDesktop-3.4.16-x64.zip GHD
codesign --verify --deep --strict "GHD/GitHub Desktop.app" && echo signature-ok
spctl -a -vv "GHD/GitHub Desktop.app"     # accepted · source=Notarized Developer ID · GitHub (VEKTX9H2N7)
mv "GHD/GitHub Desktop.app" /Applications/
open -a "GitHub Desktop"
```

The zip is 175 MB. In the app, click **Sign in to GitHub.com**: the browser opens, click **Authorize** and go back to the app.

**Current icon.** 3.4.16 ships the old icon. To give it the 4.x one (the official `.icns` from the GitHub Desktop repository) run [`icono-github-desktop.sh`](icono-github-desktop.sh). It keeps the old one in `~/GitHubDesktop-electron.icns.bak` and re-signs the app ad-hoc (like [Spotify](../spotify/)), so it no longer keeps GitHub's signature. If the Dock still shows the old one, quit and reopen the app. 4.0 also has a layered icon for macOS 26 that Catalina cannot draw.

**Updates:** no need to block them. The app itself turns them off on Catalina; its log (`~/Library/Application Support/GitHub Desktop/logs/`) shows:

```
error: [ui] Can't check for updates on macOS 10.15 or older. Next available update only supports macOS 11.0 and later
```

## Problems we hit

| Symptom | Cause | Fix |
|---|---|---|
| `dyld: Symbol not found: _SecTrustCopyCertificateChain` when running `gh` | `gh` 2.83 or later needs macOS 12/13 | `instalar-gh.sh` (bridge) or use `gh` 2.82.x |
| `brew install gh` | Homebrew is not on Catalina | Use the script |
| The GitHub Desktop site only offers 4.0.0, which says it needs macOS 13 | Electron 44 | Download 3.4.16 with the link above |
| `Error reporting opt in: Unexpected status: (403)` in the GitHub Desktop log | Stats ping rejected | Harmless, the app works |

## Revert

```bash
gh auth logout   # first, if you want to remove the token from the Keychain
rm ~/.local/bin/gh && mv ~/.local/opt/gh ~/.Trash/
mv "/Applications/GitHub Desktop.app" ~/.Trash/
```

## FAQ

**What is the last version of GitHub Desktop for macOS Catalina?**
GitHub Desktop 3.4.16, the last one on Electron 32. From 3.4.17 it needs macOS 11, and 4.0.0 needs macOS 13. It downloads from desktop.githubusercontent.com with the link in this guide and is signed and notarized by GitHub.

**Does the GitHub CLI (gh) work on Catalina?**
Yes. Up to 2.82.x it starts as is. From 2.83 it fails with "Symbol not found: _SecTrustCopyCertificateChain", and this guide's script installs the latest with a small bridge that adds that function.

**Will GitHub Desktop update itself to a version that does not open?**
No. On Catalina, 3.4.16 sees that the next version needs macOS 11 and does not look for updates.

**Why have gh signed in?**
So Claude Code (or another agent) can create repositories, pull requests and issues and merge from your Mac, with your account, without you copying tokens.

[← Back to macOS Catalina](../README.en.md)
