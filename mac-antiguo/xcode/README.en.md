# Xcode and Command Line Tools on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ Command Line Tools 12.4 tested on Catalina · 📚 the rest, per Apple.** The last Xcode and its **Command Line Tools** for each macOS, from High Sierra to Monterey.

## Last Xcode version for each macOS

| macOS | Last Xcode (and its Command Line Tools) | What that Xcode needs | The next one doesn't |
|---|---|---|---|
| macOS 10.13 High Sierra | **Xcode 10.1** | macOS 10.13.6 | Xcode 10.2 needs 10.14.3 |
| macOS 10.14 Mojave | **Xcode 11.3.1** | macOS 10.14.4 | Xcode 11.4 needs 10.15.2 |
| **macOS 10.15 Catalina** | **Xcode 12.4** (✅ Command Line Tools 12.4 tested) | macOS 10.15.4 | Xcode 12.5 needs macOS 11 |
| macOS 11 Big Sur | **Xcode 13.2.1** | macOS 11.3 | Xcode 13.3 needs macOS 12 |
| macOS 12 Monterey | **Xcode 14.2** | macOS 12.5 | Xcode 14.3 needs macOS 13 |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

Mind your exact system version: Xcode 12.4 needs **10.15.4**, so on 10.15.0–10.15.3 you need an older one.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Xcode** is the last that installs on each macOS, from **High Sierra** to **Monterey**, according to Apple's official release notes. The **Command Line Tools** (clang, git, make, Swift) of the same version are what Homebrew, MacPorts, Node native modules or pip need when they compile.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Command Line Tools 12.4 on Catalina (we use them in these guides) |
| Source | [Xcode release notes](https://developer.apple.com/documentation/xcode-release-notes) ("requires a Mac running macOS…") and [Apple's Xcode requirements](https://developer.apple.com/support/xcode/), read in December 2026 |
| Security | Download only from Apple (developer.apple.com, with a free Apple ID) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · Command Line Tools 12.4 · December 2026 |

</details>

## What Catalina gets with Command Line Tools 12.4

Checked on our Mac with 10.15.7:

```bash
xcode-select -p                                        # /Library/Developer/CommandLineTools
pkgutil --pkg-info=com.apple.pkg.CLTools_Executables   # version: 12.4.0.0.1.1610135815
clang --version                                        # Apple clang version 12.0.0 (clang-1200.0.32.29)
swift --version                                        # Apple Swift version 5.3.2
ls /Library/Developer/CommandLineTools/SDKs            # MacOSX10.15.sdk  MacOSX11.1.sdk
```

That's enough to build MacPorts, Node native modules and the Swift scripts in these guides (for example, the one that measures a [DisplayLink monitor's](../../macos-catalina/displaylink/README.en.md) refresh rate). You don't need the full Xcode, which takes many gigabytes.

## How to install the right version

1. Try `xcode-select --install` in Terminal first.
2. If it doesn't offer a version for your system, sign in with your Apple ID at [developer.apple.com/download/all](https://developer.apple.com/download/all/) and look for **Command Line Tools for Xcode** with the number from the table (for example, 12.4 for Catalina). It's an Apple `.dmg` with a signed installer.
3. Check the installed version with `pkgutil --pkg-info=com.apple.pkg.CLTools_Executables`.

## FAQ

**What is the last Xcode for macOS Catalina?**
Xcode 12.4, which needs macOS 10.15.4. Xcode 12.5 already needs macOS 11 Big Sur. On our Mac with 10.15.7 we use its Command Line Tools 12.4: clang 12.0.0 and Swift 5.3.2.

**What is the last Xcode for Mojave?**
Xcode 11.3.1, which needs macOS 10.14.4. Xcode 11.4 already needs Catalina 10.15.2.

**What is the last Xcode for High Sierra?**
Xcode 10.1, which needs macOS 10.13.6. Xcode 10.2 already needs 10.14.3.

**What is the last Xcode for Big Sur and for Monterey?**
Xcode 13.2.1 on Big Sur (needs 11.3) and Xcode 14.2 on Monterey (needs 12.5).

**Do I need the full Xcode for Homebrew, MacPorts or Node?**
No. The Command Line Tools of the same version are enough: they bring clang, git, make and Swift and take far less space.

## Sources

- Apple release notes: Xcode 10.1 (needs 10.13.6), 10.2 (10.14.3), 11.3.1 (10.14.4), 11.4 (10.15.2), 12.4 (10.15.4), 12.5 (macOS 11), 13.2.1 (11.3), 13.3 (macOS 12), 14.2 (12.5) and 14.3 (macOS 13)
- Checked here: Command Line Tools 12.4 on macOS 10.15.7

[← Modern apps on an old Mac](../README.en.md)
