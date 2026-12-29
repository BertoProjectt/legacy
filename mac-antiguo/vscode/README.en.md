# Last VS Code version for each old macOS (with Claude Code)

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** The last VS Code for your macOS, how to get it from Microsoft and **which Claude Code extension to use**.

> **Want current VS Code on Catalina?** With bridge dylibs you can run 1.151 with the Claude Code 2.x extension: [current VS Code on Catalina](../../macos-catalina/vscode-actual/README.en.md), tested.

## Last VS Code version for each macOS

| macOS | Last VS Code | Source |
|---|---|---|
| **10.11 El Capitan / 10.12 Sierra** | **1.77.3** · [Intel](https://update.code.visualstudio.com/1.77.3/darwin/stable) (March 2023) | Last one on Electron 19 ([see](../sierra/README.en.md)) |
| **10.13 High Sierra / 10.14 Mojave** | **1.85.2** · [Intel](https://update.code.visualstudio.com/1.85.2/darwin/stable) (November 2023) | [1.85 release notes](https://code.visualstudio.com/updates/v1_85) |
| **10.15 Catalina** | **1.97.2** · [Intel](https://update.code.visualstudio.com/1.97.2/darwin/stable), or **1.94.2** universal | ✅ Tested: [Catalina guide](../../macos-catalina/vscode/README.en.md) |
| **11 Big Sur** | **1.106.3** · [Intel](https://update.code.visualstudio.com/1.106.3/darwin/stable) · [M1](https://update.code.visualstudio.com/1.106.3/darwin-arm64/stable) | [VS Code FAQ](https://code.visualstudio.com/docs/supporting/faq) |
| **12 Monterey** | **1.151.1** · [Intel](https://update.code.visualstudio.com/1.151.1/darwin/stable) · [M1](https://update.code.visualstudio.com/1.151.1/darwin-arm64/stable) (December 2026) still installs, unsupported by Microsoft | The app declares macOS 12.0 as its minimum, but [Microsoft](https://code.visualstudio.com/updates/v1_151) no longer supports macOS 13 and 14, or anything older |
| **13 Ventura / 14 Sonoma** | **1.150** is the last supported one | [VS Code FAQ](https://code.visualstudio.com/docs/supporting/faq) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

If you install a newer one, opening it shows:

```
You have macOS 10.15.7. The application requires macOS 12.0 or later.
```

or, from Terminal, `dyld: Library not loaded: /System/Library/Frameworks/AVFAudio.framework/...`.

Each VS Code ships an Electron, and each Electron stops working on some macOS: the full table is in [Electron for each macOS](../electron/README.en.md).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The last **Visual Studio Code** that opens on **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, how to download it from Microsoft, how to block updates and which **Claude Code** extension to use.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Catalina tested ([guide](../../macos-catalina/vscode/README.en.md)) |
| Source | Official old Microsoft releases (`update.code.visualstudio.com`), signed |
| Security | An old VS Code gets no security patches: be careful with untrusted extensions and projects |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · VS Code 1.94.2 and 1.97.2 · December 2026 |

</details>

## Download a specific version (official)

Microsoft keeps every release at `update.code.visualstudio.com/<version>/<platform>/stable`. `darwin` is Intel, `darwin-universal` is universal:

```bash
VERSION=1.94.2
cd "$(mktemp -d)"
curl -fL -o vscode.zip "https://update.code.visualstudio.com/$VERSION/darwin-universal/stable"
unzip -q vscode.zip
/usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' "Visual Studio Code.app/Contents/Info.plist"
codesign -dvv "Visual Studio Code.app" 2>&1 | grep -E 'Authority=Developer ID|TeamIdentifier'
```

Check that `LSMinimumSystemVersion` isn't above your macOS and that the signature is Microsoft's before moving it to Applications. For the exact last patch number of a release (for example the last 1.85.x or 1.106.x), see its [release notes](https://code.visualstudio.com/updates).

> On Catalina, the **universal** 1.97.2 asked for macOS 12.0; the **Intel** build (`darwin`) opened. If in doubt, use 1.94.2.

**With the browser:** the links in the table above download the `.zip` from Microsoft. Open it and move **Visual Studio Code** to **Applications**. To check a file, use `shasum -a 256` and compare it with these codes, taken from Homebrew's history:

| Version | SHA-256 |
|---|---|
| 1.77.3 (Intel) | `7c866c3dc24f3e1a7b511249f43d60e331ab290f632677bca993dab80b604388` |
| 1.85.2 (Intel) | `330cdfd8ff41a703c0ad09d7c523cfdeeddaf56b1220ebe61d7d22ff4e40e1b3` |
| 1.97.2 (Intel) | `cfe48cf7bce34830cb7a20ee7b5e8fbe575fe95a47ef49f62dce8ccf3087dd89` |
| 1.106.3 (Intel) | `c41872149a205f3a3be3e5d3a8f04920407a0762531e607f78dc93f4d4813cda` |
| 1.151.1 (Intel) | `fefeda8bc56185c816290a444ec71713c9e3f4d1c32c609ba05a5dd73f57d1af` |

## Block updates

Otherwise VS Code updates itself into a version that won't open. In `~/Library/Application Support/Code/User/settings.json`:

```json
{
  "update.mode": "none",
  "extensions.autoUpdate": false,
  "extensions.autoCheckUpdates": false
}
```

## Claude Code in an old VS Code

The `anthropic.claude-code` 2.x extension ships the native Claude Code binary built for macOS 13, so on any older macOS the panel dies with `Claude Code process terminated by signal SIGABRT`. On Catalina, **1.0.31** works: the last one without a native binary, which uses the `claude` in your terminal. You also have to stop the CLI from reinstalling 2.x on its own. All the steps: [VS Code on Catalina](../../macos-catalina/vscode/README.en.md) and [Claude Code on an old Mac](../claude-code/README.en.md).

**On an old Windows PC?** See the [last VS Code, Node.js and Python for Windows 7 and 8.1](../../windows-antiguo/programar/README.en.md).

## FAQ

**What is the last VS Code for macOS Catalina?**
1.97.2 Intel (`darwin`) or 1.94.2 universal. Both declare `LSMinimumSystemVersion` 10.15. If you want the current one, VS Code 1.151 can be adapted on Catalina with bridge dylibs: [current VS Code on Catalina](../../macos-catalina/vscode-actual/README.en.md), tested with the Claude Code 2.x extension.

**What is the last VS Code for Mojave or High Sierra?**
1.85. From 1.86 on it needs macOS 10.15.

**What is the last VS Code for Big Sur?**
1.106. From 1.107 on it no longer updates on Big Sur.

**Does the Claude Code extension work in an old VS Code?**
On Catalina, 1.0.31 does. See [the guide](../../macos-catalina/vscode/README.en.md).

**What about Cursor or Zed on an old Mac?**
Cursor needs macOS 12. Zed 1.26.2 accepts macOS 10.15.7 or later. See [Cursor and Zed on an old Mac](../cursor-zed/README.en.md).

[← All apps by macOS version](../README.en.md)
