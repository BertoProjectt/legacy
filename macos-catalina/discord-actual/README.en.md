# Current Discord (0.0.421) on macOS 10.15 Catalina

[Versión en español](README.md) · Prefer the last official Discord for Catalina without patches? That's 0.0.336: see [Discord on an old Mac](../../mac-antiguo/discord/README.en.md)

> **Status: ✅ works (tested up to sign-in).** Today's official Discord, which needs macOS 13, **adapted on your Mac**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Since 0.0.420 Discord needs **macOS 13 Ventura**. These scripts download the official Discord and adapt it **on your Mac** with the same bridge dylibs as [current Chrome](../chrome-actual/README.en.md), and add a launcher that adapts the native modules Discord downloads later (voice, notifications…). You get **"Discord"** in Applications.

| Fact sheet | |
|---|---|
| Status | ✅ Discord 0.0.421 · Electron 44.10 · Chromium 152 · launches, shows the login screen with a QR code and loads the voice and notification modules · ⚠️ no GPU · ⚠️ Krisp noise suppression untested |
| Difficulty | Medium: two scripts. Builds bridge dylibs and signs locally (needs the Command Line Tools) |
| Source | Discord's official full package (`stable.dl2.discordapp.net`, the same one its updater uses). The Discord, Inc. signature (`53Q6R32WPB`) is checked before anything is changed. No binaries are redistributed |
| Security | Loses Discord's signature. No app updates (modules still update). SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

- The last official Discord for Catalina is **0.0.336** (February 2025). It works, but Discord no longer supports that system.
- **Current Discord** needs macOS 13. What discord.com gives you today isn't even the whole app: it's a 17 MB launcher that downloads the rest.
- The full app is an Electron 44 built for macOS 13. When it starts, Discord also downloads **native modules** (`discord_voice`, `discord_utils`, `discord_intents`…) into `~/Library/Application Support/discord`, built for macOS 11–13.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 2 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/discord-actual
bash build.sh                 # about 3 minutes -> dist/Discord.app
bash install.sh               # -> /Applications/Discord.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh compat/fixdata.sh` (press `q` to quit).

Open **Discord** from Applications and sign in with your email, or with the QR code from the mobile app.

## What `build.sh` does

1. **Downloads** the full package of the current version (it asks `discord.com/api/updates/stable?platform=osx`). It checks the Discord, Inc. signature and copies only the Intel part.
2. **Bridge dylibs** (`compat/`): 20 libraries, the same as in [current Chrome](../chrome-actual/README.en.md) plus `sm.m`, which adds `SMAppService` (macOS 13, login items). `uti.m` also exports `UTTypeContact` and loads Intents.framework, because `discord_intents` looks those symbols up dynamically.
3. **Relinks** every Mach-O with `install_name_tool`, lowers `minos` to 10.15 and changes the id to `com.hnc.Discord.actual`.
4. **Launcher** (`compat/launcher.sh`): on every launch it runs `fixdata.sh` and then opens Discord. `fixdata.sh` goes through the modules Discord has downloaded:
   - It keeps only the x86_64 part of each one.
   - If a module is missing any function, it lowers its `minos`, relinks it against the app's dylibs and signs it.
   - It tags every file with the `com.legacy.catalina` attribute so it never touches it again.
   - Modules that need no changes keep Discord's signature.
5. **Signs** each Mach-O and then the app (local "Claude Port Local Signing" identity, or ad hoc).

`install.sh` copies the app to `/Applications` (an existing copy goes to the Trash) and sets `"SKIP_HOST_UPDATE": true` in `~/Library/Application Support/discord/settings.json`; otherwise Discord would "update" itself to an unadapted version that wouldn't open.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Launches from Applications and shows the login screen (email and QR) | ✅ |
| UI animations at 60 fps | ✅ |
| Native modules: voice, notifications, utils, intents, erlpack, zstd, cloudsync, game_utils, spellcheck | ✅ load |
| Keychain prompts at launch | ✅ none |
| Orange "macOS is outdated" banner | ✅ removed: `compat/osrelease.py` makes the core module tell the web app the system is macOS 13 (only for that banner). The launcher reapplies it whenever Discord updates its modules |
| Chat with a real account | ✅ validated by hand: signed in, servers and messages |
| **Krisp** noise suppression | ⚠️ Krisp checks its own signature (`KRISP_INIT_ERROR_UNSIGNED` if it's touched). `fixdata.sh` now leaves it untouched, but we couldn't confirm it |
| GPU acceleration | ❌ same as current Chrome: everything is drawn in software |
| App updates | 🚫 off on purpose; to update, run `build.sh` and `install.sh` again |

## Problems we hit and how they were fixed

| Error | Cause | Fix |
|---|---|---|
| `SIN PUENTE: …/ServiceManagement` while relinking | Electron 44 uses `SMAppService` (macOS 13) | `compat/sm.m` |
| `discord_intents setup failed … Symbol not found: _UTTypeContact` | The module looks up `UTType*` and `INPerson` dynamically | `UTTypeContact` in `uti.m` and the dylib linked against Intents.framework |
| `Failed to setup Krisp module, error code: -3` / `KRISP_INIT_ERROR_UNSIGNED` | Krisp had been re-signed | `fixdata.sh` only signs the modules it relinks |
| `task_policy_set TASK_CATEGORY_POLICY: (os/kern) invalid argument` | macOS 11+ process policy | Just a warning: harmless |

## Uninstall

```bash
mv "/Applications/Discord.app" ~/.Trash/
# Optional, also removes your session and the downloaded modules:
mv "$HOME/Library/Application Support/discord" ~/.Trash/
```

## Another macOS?

On macOS 11 and 12 the last official Discord is 0.0.402 and 0.0.419 (see [Discord on an old Mac](../../mac-antiguo/discord/README.en.md)). To get the current one, use the same method with fewer dylibs: follow [the adaptation guide](../../mac-antiguo/adaptar/README.en.md).

## FAQ

**Can I use current Discord on macOS Catalina?**
Yes. The last official one for Catalina is 0.0.336, but the scripts in this folder adapt current Discord (0.0.421, which needs macOS 13) on your Mac with bridge dylibs, and a launcher adapts the modules Discord downloads later. We tested it on a 2013 MacBook Pro with macOS 10.15.7 up to the login screen.

**Do voice calls work?**
Discord's voice module (`discord_voice`) loads and the voice engine starts. We haven't tested a real call with an account. Krisp noise suppression may not be available.

**Is it safe?**
The script downloads Discord's official package, checks that Discord, Inc. signed it and adapts it on your Mac. It loses Discord's signature and doesn't update itself, but SIP, Gatekeeper and the system are not touched.

**Why doesn't it update itself?**
Because the new version would arrive unadapted and wouldn't open on Catalina. To update, run `build.sh` and `install.sh` again. Discord's internal modules do update, and the launcher adapts them at startup.
