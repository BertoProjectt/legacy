# TeamViewer on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Today's TeamViewer needs **macOS 14**. Here is the last one for yours, with the official file.

## Last TeamViewer version for each macOS

| macOS | Last version | Official download |
|---|---|---|
| macOS 10.13 High Sierra | **15.2** | No verified link |
| macOS 10.14 Mojave | **15.42** | [15.42.4 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.42.4/TeamViewer.pkg) |
| **macOS 10.15 Catalina** | **15.47** | [15.42.4 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.42.4/TeamViewer.pkg), the one Homebrew served |
| macOS 11 Big Sur | **15.71.4** | [15.71.4 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.71.4/TeamViewer.pkg) |
| macOS 12 Monterey | **15.71.4** | [15.71.4 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.71.4/TeamViewer.pkg) |
| macOS 13 Ventura | **15.82.6** | [15.82.6 (.pkg)](https://dl.teamviewer.com/download/version_15x/update/15.82.6/TeamViewer.pkg) |
| macOS 14 Sonoma or later | Current (15.85.6) | [teamviewer.com](https://www.teamviewer.com/en/download/mac-os/) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** download the file on your row, turn off automatic updates, and use the same version 15 on both computers.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Today's TeamViewer (15.85) needs **macOS 14 Sonoma**. TeamViewer publishes the last version for each earlier system: here they are, from **High Sierra to Ventura**, with the official file.

| Fact sheet | |
|---|---|
| Status | 📚 Versions per TeamViewer and Homebrew's history; we haven't installed them |
| Source | Official server: `dl.teamviewer.com` |
| Works on | Intel and Apple Silicon Macs |
| Current minimum | macOS 14 Sonoma |
| Reviewed | December 25, 2026 |

</details>

## Install it

1. Download the `.pkg` on your row and open it.
2. Follow the installer. It will ask for your Mac's password.
3. In TeamViewer's settings, set automatic updates to **do not install**. Otherwise it may try to move to a version your system can't open.

## Permissions macOS asks for

To **control another computer** you need nothing else. To **let someone control your Mac**, since Mojave you have to allow it by hand in **System Preferences → Security & Privacy → Privacy**:

- **Accessibility**, so they can move the mouse and type.
- **Screen Recording** (since Catalina), so they see more than the desktop background.

Tick TeamViewer on both lists and open the app again.

## Can an old version connect to a new one?

TeamViewer keeps version 15 releases talking to each other, with one rule: whoever controls must have a version equal to or newer than the controlled computer. If you get a version warning, try the other way round or install the same version on both.

## Be careful with anyone who asks you to install it

TeamViewer is a serious program, but also a favourite of phone scammers. Microsoft, Apple and your bank never call to ask you to install it. Give your ID and password only to someone you know.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| 15.42.4 | `3357bc366cd0295dd100b790d6af6216d349d34451ea18ba08692a51eadd6cf7` |
| 15.71.4 | `194147bcb5a23452f974e73e0b9570b9395d9c46190f7dc8fcd867aaae9cef06` |
| 15.82.6 | `9acd5a6cefe859e81f85001b1b90279e02495f3829ced8df1a3b9d37f3d5bcf1` |

## FAQ

**What is the last TeamViewer version for macOS Catalina?**
15.47, according to TeamViewer. Homebrew served 15.42.4, which is the one we link because we know its SHA-256.

**What is the last TeamViewer version for Monterey and Big Sur?**
15.71.4 on both.

**Does TeamViewer work on High Sierra?**
The last one for macOS 10.13 is 15.2. It is very old and may not connect to new versions.

**Which macOS does the current TeamViewer need?**
macOS 14 Sonoma. On Ventura the last one is 15.82.6.

**Why does the other person only see my desktop background?**
The Screen Recording permission is missing. Allow it in Security & Privacy and open TeamViewer again.

## Sources

- TeamViewer, "Supported operating systems" (support page): last version for each macOS, read in December 2026
- [TeamViewer history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/t/teamviewer.rb): files and SHA-256

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
