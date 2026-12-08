# Apps for macOS 10.14 Mojave: which version works in 2026

🇪🇸 [Versión en español](README.md)

> **Status: 📚 reference.** The last version of **Claude Code, Claude Desktop, Chrome, Firefox, VS Code and Spotify** that runs on **macOS 10.14 Mojave**, without upgrading the OS. It comes from each vendor's official notes ([sources](../README.en.md#sources)); whatever is untested on Mojave is labelled.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · tested only on Catalina, not on Mojave |
| System | macOS 10.14 Mojave |
| Reviewed | December 2026 |

## The Mojave table

| App | Last version on macOS 10.14 Mojave |
|---|---|
| **Claude Code** (official needs macOS 13) | ❔ Untested and hard: 2.1.112 needs Node 18, whose official binaries need 10.15 ([see](../claude-code/README.en.md)) |
| **Claude Desktop** (official needs macOS 13) | ❌ No port: Electron 32 needs 10.15. Use claude.ai in Firefox 115 ESR ([see](../claude-desktop/README.en.md)) |
| **Google Chrome** | 116.0.5845.187 ([see](../navegadores/README.en.md)) |
| **Firefox** | 115 ESR (patches until March 2027) |
| **VS Code** | 1.85 ([see](../vscode/README.en.md)) |
| **Spotify** | No data (1.2.37.701 needs 10.15) |
| **Electron** (for your own apps) | 26 |
| **Node.js** (official binaries) | 16 |

Mojave is the last macOS that opens 32-bit apps; Catalina no longer does. If you rely on an old 32-bit app, that is a good reason to stay on Mojave.

## Claude on Mojave

- **In the browser:** [claude.ai](https://claude.ai) works in Firefox 115 ESR.
- **Claude Code and Claude Desktop:** the official ones need macOS 13. What's tested is Catalina; for Mojave, install the first Claude Code that starts and paste [the prompt that adapts the guides to your system](../adaptar/README.en.md).

## Check what any app needs

```bash
sw_vers -productVersion
/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

If `LSMinimumSystemVersion` is higher than 10.14, look for an older version of the app (and block its updates). The full method is in [the all-versions table](../README.en.md).

## FAQ

**Which browser should I use on Mojave?**
Firefox 115 ESR, which gets security patches until March 2027. Chrome stopped at 116.0.5845.187.

**What is the last VS Code for Mojave?**
1.85.

**Does Claude Code work on Mojave?**
We haven't tested it. The problem starts with Node.js: 2.1.112 needs Node 18, whose official binaries need 10.15.

**Do I have to upgrade macOS?**
No. This site never recommends it: the apps are adapted to the system you have.

[← All macOS versions](../README.en.md)
