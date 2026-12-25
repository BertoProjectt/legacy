# Current Obsidian (1.15) on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works.** Today's official Obsidian, **adapted on your Mac**. It opens your usual vaults.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Current Obsidian needs **macOS 12 Monterey**, because its Electron 43 is built for macOS 12. These scripts download the official Obsidian and adapt it **on your Mac** with bridge dylibs, the same kit as [current Discord](../discord-actual/README.en.md). You get **"Obsidian"** in Applications, and it opens your usual vaults.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Fact sheet | |
|---|---|
| Status | ✅ Obsidian 1.15.1 · Electron 43.8.9 · Chromium 150 · opens vaults, edits and saves notes · ⚠️ no Finder preview (QuickLook) · ⚠️ no GPU |
| Difficulty | Medium: two scripts. Builds bridge dylibs and signs locally (needs the Command Line Tools) |
| Source | Official `.dmg` from [Obsidian's GitHub](https://github.com/obsidianmd/obsidian-releases/releases). The Dynalist Inc. signature (`6JSW4SJWN9`) is checked before anything is changed. No binaries are redistributed |
| Security | Loses Obsidian's signature. Obsidian's own (signed) in-app updates stay on. SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

The Obsidian you download today needs macOS 12. On Catalina, Finder says the app "is not supported on this version of macOS". The Electron 43 inside it is missing a few dozen macOS 11–13 functions, the same ones as [current VS Code](../vscode-actual/README.en.md).

## Install

You need the Command Line Tools (`xcode-select --install`) and about 2 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/obsidian-actual
bash build.sh                 # about 3 minutes -> dist/Obsidian.app
bash install.sh               # -> /Applications/Obsidian.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh tools/port.sh` (press `q` to quit).

Open **Obsidian** from Applications and pick your vault. If you already used Obsidian on another Mac, your vault is a normal folder: open it with "Open folder as vault".

## Sync the vault with GitHub (like on your phone)

If your vault lives in a GitHub repository (for example, you use it on your phone with Obsidian Git), the Mac can sync it on its own:

1. Clone it into a normal folder: `git clone https://github.com/<user>/<repo>.git ~/Documents/<Vault>` (after `gh auth login`, git uses your `gh` session).
2. In Obsidian: "Open folder as vault" → that folder.
3. Settings → Community plugins → enable **Git** (Obsidian Git, by Vinzent03).
4. In its settings: *Auto commit-and-sync interval* = 5, *Auto pull interval* = 5 and *Pull on startup* on.

Obsidian then pulls your phone's changes when it opens, and commits and pushes yours every 5 minutes. Tested on 10.15.7 with Obsidian Git 2.45: a note created on the Mac reached GitHub, and so did its deletion.

## What `build.sh` does

1. It asks GitHub for the latest version, downloads the `.dmg` and checks the Dynalist Inc. signature (`6JSW4SJWN9`).
2. It removes the QuickLook preview (`ObsidianQuickLook.appex`): it's written in Swift and needs macOS 11's `libswiftos`.
3. It calls `tools/port.sh`, this repo's generic adapter for Electron apps:
   - It keeps only the Intel part.
   - It builds 20 bridge dylibs (`compat/`) that re-export the system libraries and add what is missing.
   - It relinks every Mach-O with `install_name_tool` and lowers `minos` to 10.15.
   - It changes the id to `md.obsidian.actual` and signs locally.

**What about updates?** Obsidian only updates itself from the inside: it downloads an `obsidian-X.asar` with the new JavaScript, checks its hash and RSA signature, and stores it in `~/Library/Application Support/obsidian`. That doesn't touch the adapted app, so there's no need to block it. When Obsidian asks for a "manual reinstall" (new Electron), run `build.sh` and `install.sh` again.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Launches from Applications and shows the vault picker | ✅ |
| Opening a vault, viewing and editing notes | ✅ |
| Creating a note and saving it to disk | ✅ |
| UI at 60 fps | ✅ |
| Note previews in Finder (QuickLook) | ❌ removed |
| GPU acceleration | ❌ everything is drawn in software, as in [current Chrome](../chrome-actual/README.en.md) |
| Sync (Obsidian Sync), community plugins | ❔ untested |

## Uninstall

```bash
mv "/Applications/Obsidian.app" ~/.Trash/
# Optional: app settings (your vaults are separate folders and are not touched)
mv "$HOME/Library/Application Support/obsidian" ~/.Trash/
```

## FAQ

**Can I use current Obsidian on macOS Catalina?**
Yes. The official Obsidian 1.15 needs macOS 12, but the scripts in this folder adapt it on your Mac with bridge dylibs. We tested it on a 2013 MacBook Pro with macOS 10.15.7: it opens vaults, edits and saves notes.

**Will it update itself and stop opening?**
No. Obsidian only updates its JavaScript, which lives apart from the adapted app. When a new Electron comes out, Obsidian will ask you to reinstall: then run `build.sh` and `install.sh` again.

**Are my notes at any risk?**
No. Notes are Markdown files in your vault folder, and the adapted app reads and writes them just like the official one. As always, back up your vault before switching versions.

**Is it safe?**
It uses the official Obsidian, with its signature checked before it is changed. It loses Obsidian's signature because it is re-signed on your Mac, but SIP, Gatekeeper and the system are not touched.
