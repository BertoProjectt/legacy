# Apps for macOS 12 Monterey: which version works in 2026

🇪🇸 [Versión en español](README.md)

> **Status: 📚 reference.** The last version of **Claude Code, Claude Desktop, Chrome, Firefox, VS Code and Spotify** that runs on **macOS 12 Monterey**, without upgrading the OS. It comes from each vendor's official notes ([sources](../README.en.md#sources)); whatever is untested on Monterey is labelled.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · tested only on Catalina, not on Monterey |
| System | macOS 12 Monterey |
| Reviewed | December 2026 |

## The Monterey table

| App | Last version on macOS 12 Monterey |
|---|---|
| **Claude Code** (official needs macOS 13) | ❔ Untested: 2.1.112 from npm, then adapt the Catalina script ([see](../claude-code/README.en.md)) |
| **Claude Desktop** (official needs macOS 13) | ❔ Untested: the Catalina port (Electron 32) should start ([see](../claude-desktop/README.en.md)) |
| **Google Chrome** | 150 ([see](../navegadores/README.en.md)) |
| **Firefox** | Current |
| **VS Code** | Current (needs macOS 12.0) ([see](../vscode/README.en.md)) |
| **Spotify** | 1.2.x (1.2.38 and later need 11; 1.3 needs 13). Exact version unverified |
| **Electron** (for your own apps) | 33 or later |
| **Node.js** (official binaries) | 22 |

Monterey is very close to what Claude Desktop needs: its engine, Electron 45, already supports macOS 12. What ties it to macOS 13 is the native Swift add-on (`@ant/claude-swift`), the same one the Catalina port replaces with JavaScript. Chrome dropped Monterey with 151 (July 2026), so more apps will follow.

## Claude on Monterey

- **In the browser:** [claude.ai](https://claude.ai) works in current Firefox or Chrome 150.
- **Claude Code and Claude Desktop:** the official ones need macOS 13. What's tested is Catalina; for Monterey, install the first Claude Code that starts and paste [the prompt that adapts the guides to your system](../adaptar/README.en.md).

## Check what any app needs

```bash
sw_vers -productVersion
/usr/libexec/PlistBuddy -c 'Print LSMinimumSystemVersion' "/Applications/App.app/Contents/Info.plist"
```

If `LSMinimumSystemVersion` is higher than 12, look for an older version of the app (and block its updates). The full method is in [the all-versions table](../README.en.md).

## FAQ

**Which browser should I use on Monterey?**
Current Firefox, which still supports Monterey. Chrome stopped at 150.

**What is the last VS Code for Monterey?**
The current one (December 2026) still supports macOS 12.

**Does Claude Code work on Monterey?**
We haven't tested it on Monterey. The Catalina method should work: install 2.1.112 from npm and ask Claude Code to adapt the script to your system with this site's prompt.

**Do I have to upgrade macOS?**
No. This site never recommends it: the apps are adapted to the system you have.

[← All macOS versions](../README.en.md)
