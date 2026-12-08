# Apps for macOS 11 Big Sur: which version works in 2026

🇪🇸 [Versión en español](README.md)

> **Status: 📚 reference.** The last version of **Claude Code, Claude Desktop, Chrome, Firefox, VS Code and Spotify** that runs on **macOS 11 Big Sur**, without upgrading the OS. It comes from each vendor's official notes ([sources](../README.en.md#sources)); whatever is untested on Big Sur is labelled.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · tested only on Catalina, not on Big Sur |
| System | macOS 11 Big Sur |
| Reviewed | December 2026 |

## The Big Sur table

| App | Last version on macOS 11 Big Sur |
|---|---|
| **Claude Code** (official needs macOS 13) | ❔ Untested: 2.1.112 from npm, then adapt the Catalina script ([see](../claude-code/README.en.md)) |
| **Claude Desktop** (official needs macOS 13) | ❔ Untested: the Catalina port (Electron 32) should start ([see](../claude-desktop/README.en.md)) |
| **Google Chrome** | 138 ([see](../navegadores/README.en.md)) |
| **Firefox** | Current |
| **VS Code** | 1.106 ([see](../vscode/README.en.md)) |
| **Spotify** | 1.2.x (1.2.38 and later need 11; 1.3 needs 13). Exact version unverified |
| **Electron** (for your own apps) | 33 or later |
| **Node.js** (official binaries) | 22 |

Big Sur is the first macOS for Apple silicon Macs (M1). The Catalina script is Intel-only (`x86_64`): on an M1 Mac it has to be adapted to the `darwin-arm64` binary, and the [prompt](../adaptar/README.en.md) asks Claude Code to do that.

## Claude on Big Sur

- **In the browser:** [claude.ai](https://claude.ai) works in current Firefox or Chrome 138.
- **Claude Code and Claude Desktop:** the official ones need macOS 13. What's tested is Catalina; for Big Sur, install the first Claude Code that starts and paste [the prompt that adapts the guides to your system](../adaptar/README.en.md).

## Check what any app needs

```bash
sw_vers -productVersion
/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

If `LSMinimumSystemVersion` is higher than 11, look for an older version of the app (and block its updates). The full method is in [the all-versions table](../README.en.md).

## FAQ

**Which browser should I use on Big Sur?**
Current Firefox, which still supports Big Sur. Chrome stopped at 138.

**What is the last VS Code for Big Sur?**
1.106.

**Does Claude Code work on Big Sur?**
We haven't tested it on Big Sur. The Catalina method should work: install 2.1.112 from npm and ask Claude Code to adapt the script to your system with this site's prompt.

**Do I have to upgrade macOS?**
No. This site never recommends it: the apps are adapted to the system you have.

[← All macOS versions](../README.en.md)
