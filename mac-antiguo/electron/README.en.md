# Electron on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ Electron 32 tested on Catalina · 📚 the rest, per the vendor.** The last Electron that starts on each macOS. It tells you which VS Code, Slack or Discord runs on your Mac.

> **A current Electron app that needs macOS 12 or 13?** On Catalina we adapted the official ones with bridge dylibs: [Discord](../../macos-catalina/discord-actual/README.en.md), [Obsidian](../../macos-catalina/obsidian-actual/README.en.md), [Signal](../../macos-catalina/signal-actual/README.en.md), [Notion](../../macos-catalina/notion-actual/README.en.md), [Postman](../../macos-catalina/postman-actual/README.en.md) and [VS Code](../../macos-catalina/vscode-actual/README.en.md), all tested.

## Last Electron version for each macOS

| macOS | Last Electron that runs | From which version it doesn't |
|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **Electron 19** | Electron 20 needs 10.13 |
| macOS 10.13 High Sierra / 10.14 Mojave | **Electron 26** | Electron 27 needs 10.15 |
| **macOS 10.15 Catalina** | **Electron 32** (✅ 32.3.3 tested) | Electron 33 needs macOS 11 |
| macOS 11 Big Sur | **Electron 37** | Electron 38 needs macOS 12 |
| macOS 12 Monterey | **Electron 43** | Electron 44 needs macOS 13 |
| macOS 13 Ventura or later | Current | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

Each time Chromium drops a system, Electron drops it in its next major version. Older versions keep running on that system.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Electron** version is the last that runs on each macOS, from **El Capitan** to **Monterey**, according to Electron's official notes. Use it to know which version of an Electron app (VS Code, GitHub Desktop, Claude Desktop, Slack, Discord…) runs on your Mac, or which Electron to use for your own app.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Electron 32.3.3 tested on Catalina (it's what our [Claude Desktop port](../../macos-catalina/claude-desktop/README.en.md) uses) |
| Source | [Electron's breaking changes](https://github.com/electron/electron/blob/main/docs/breaking-changes.md) ("Removed: macOS … support"), read in December 2026 |
| Security | Old Electron versions no longer get security patches. Use them with trusted accounts and sites |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## What it means for your apps

An Electron app runs on your Mac if its version uses an Electron from the table or older. Examples we've already checked:

| App | Last version by Electron |
|---|---|
| [VS Code](../vscode/README.en.md) | 1.77 is the last on Electron 19 (Sierra and El Capitan); 1.97.2 the last for Catalina ([guide](../../macos-catalina/vscode/README.en.md)) |
| [GitHub Desktop](../github/README.en.md) | 3.1.7 (Electron 19), 3.3.13 (Electron 26), 3.4.16 (Electron 32, Catalina), 3.5.2 (Electron 36, Big Sur), 3.6.7 (Electron 42, Monterey) |
| [Claude Desktop](../claude-desktop/README.en.md) | The official app uses Electron 45 and needs macOS 13. Our port moves it to Electron 32.3.3 and it runs on Catalina ([guide](../../macos-catalina/claude-desktop/README.en.md)) |

If you open an app with an Electron that's too new, it fails at launch with a `dyld` error naming the `Electron Framework`. For example, the current VS Code on Catalina:

```
dyld: Library not loaded: /System/Library/Frameworks/AVFAudio.framework/Versions/A/AVFAudio
  Referenced from: /Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework
```

## How to see which Electron an app ships

The number is in the `Info.plist` of the app's Electron framework:

```bash
defaults read "/Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Resources/Info.plist" CFBundleVersion
```

If the app is open source, each version's `package.json` also says it (the `electron` field). That's how we built the GitHub Desktop table.

## If you're building your own app

- Use the newest Electron for your system from the table.
- Download it from [Electron's official releases on GitHub](https://github.com/electron/electron/releases) (for example `electron-v32.3.3-darwin-x64.zip` for Catalina).
- If your code uses features from a newer Electron, you'll need to replace them. The [Claude Desktop port](../../macos-catalina/claude-desktop/README.en.md) lists the ones we had to fill in to go from Electron 45 to 32.

## FAQ

**What is the last Electron version for macOS Catalina?**
Electron 32. From Electron 33 it needs macOS 11 Big Sur. We tested Electron 32.3.3 on a 2013 MacBook Pro with 10.15.7.

**What is the last Electron for Mojave or High Sierra?**
Electron 26. From Electron 27 it needs macOS 10.15.

**What is the last Electron for Big Sur and for Monterey?**
Electron 37 on Big Sur, because Electron 38 needs macOS 12. Electron 43 on Monterey, because Electron 44 needs macOS 13.

**What is the last Electron for Sierra or El Capitan?**
Electron 19. From Electron 20 it needs macOS 10.13 High Sierra.

**How do I know if an Electron app will run on my Mac?**
Check which Electron that version ships, with this page's command or in its package.json, and compare it with the table. If it's newer than your system's last one, look for an older version of the app.

## Sources

- [Electron: breaking changes](https://github.com/electron/electron/blob/main/docs/breaking-changes.md): sections "Removed: macOS 10.11 / 10.12 support" (20.0), "macOS 10.13 / 10.14" (27.0), "macOS 10.15" (33.0), "macOS 11" (38.0) and "macOS 12" (44.0)
- Checked here: Electron 32.3.3 on macOS 10.15.7 (Claude Desktop port)

[← Modern apps on an old Mac](../README.en.md)
