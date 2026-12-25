# Claude Desktop with its original Electron (19.39) on macOS 10.15 Catalina

[Versión en español](README.md) · Looking for the full rebuild on Electron 32? See [Claude Desktop on Catalina](../claude-desktop/README.en.md)

> **Status: ✅ starts and loads claude.ai, without computer use.** Version 19 with its original engine, **next to your usual Claude**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Claude Desktop needs **macOS 13 Ventura**. This folder takes a different path from [the usual guide](../claude-desktop/README.en.md): instead of moving the app's code to Electron 32, it keeps the app **as it is, with its Electron 45 (Chromium 156)**, and adapts it with bridge dylibs, like [current Chrome](../chrome-actual/README.en.md). You get **"Claude Actual"** next to your usual Claude, with its own data folder.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Fact sheet | |
|---|---|
| Status | ✅ Claude 19.39161.4 launches from Applications, opens its window and loads claude.ai · ❌ no computer use or native Swift extras · ❔ signed-in use untested |
| Difference from [claude-desktop](../claude-desktop/README.en.md) | That one moves the app to Electron 32, which no longer gets security fixes, and keeps computer use. This one keeps the original Electron 45, which still gets fixes, but loses what's built in Swift |
| Difficulty | Medium: two scripts. Builds bridge dylibs and signs locally (needs the Command Line Tools) |
| Source | Official zip from `downloads.claude.ai`. Anthropic's signature (`Q6L2SF6YDW`) is checked before anything is changed. No binaries are redistributed |
| Security | Loses Anthropic's signature. No automatic updates (the updater is removed). SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

Claude Desktop 19 is Electron 45 and needs macOS 13. This repo's kit can adapt the Electron core. What it can't adapt are the native modules built in modern Swift:

- `@ant/claude-swift` (`swift_addon.node`, `computer_use.node`, `usernet.node`): computer use and other native extras.
- `Claude iOS Sim.app`, the iOS simulator in the Code tab.

They use the Swift 5.5+ runtime and `UniformTypeIdentifiers`, which don't exist on 10.15. `build.sh` removes them. The app already handles starting without them: it logs it and carries on.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 2 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/claude-desktop-actual
bash build.sh                 # about 5 minutes -> dist/Claude Actual.app
bash install.sh               # -> /Applications/Claude Actual.app (Claude.app isn't touched)
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh` (press `q` to quit).

Open **Claude Actual** and sign in. If you already use your usual Claude, macOS may ask once whether "Claude Actual" can use the "Claude Safe Storage" keychain key. It's your Claude's key, and the choice is yours.

## What `build.sh` does

1. It finds the latest version, downloads it from `downloads.claude.ai` and checks Anthropic's signature (`Q6L2SF6YDW`).
2. It removes `@ant/claude-swift` and the iOS simulator (`PORT_REMOVE`).
3. It calls `tools/port.sh`, which keeps only the Intel part and then:
   - builds the bridge dylibs and relinks;
   - lowers `minos` to 10.15;
   - changes the id to `com.anthropic.claudefordesktop.actual`;
   - removes the `ShipIt` updater, because a new version would arrive unadapted and the app would stop opening;
   - signs locally.
4. **Launcher** (`PORT_FLAGS`): "Claude Actual" opens the app with two options:
   - `--disable-features=MacWebContentsOcclusion`;
   - its own data folder, `~/Library/Application Support/Claude Actual`, so it doesn't share a profile with your usual Claude and both can be open at the same time.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Launches from Applications and opens its window | ✅ |
| Loads claude.ai (sign-in screen) | ✅ |
| Runs alongside your usual Claude | ✅ |
| Signing in, chats, Code tab, MCP | ❔ untested: we didn't sign in |
| Computer use and native Swift extras | ❌ removed |
| iOS simulator | ❌ removed |
| Automatic updates | 🚫 removed; run `build.sh` and `install.sh` again |

## Uninstall

```bash
mv "/Applications/Claude Actual.app" ~/.Trash/
mv "$HOME/Library/Application Support/Claude Actual" ~/.Trash/   # optional: its data
```

## FAQ

**Which one should I use, this or [claude-desktop](../claude-desktop/README.en.md)?**
If you use computer use, the usual one. If you'd rather have the original Electron with up-to-date security fixes, this one. You can have both.

**Does it touch my usual Claude?**
No. It has a different name, a different identifier and a different data folder. `install.sh` only replaces "Claude Actual.app".

**Why doesn't it update itself?**
Because the official update would arrive unadapted and wouldn't open on Catalina. To update, run `build.sh` and `install.sh` again.
