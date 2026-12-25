# Current Notion (7.48) on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works (tested up to sign-in).** Today's official Notion, which needs macOS 13, **adapted on your Mac**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The Notion desktop app needs **macOS 13 Ventura**. These scripts download the official Notion and adapt it **on your Mac** with bridge dylibs, the same kit as [current Signal](../signal-actual/README.en.md), plus a setting that keeps the window from staying blank. You get **"Notion"** in Applications.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Fact sheet | |
|---|---|
| Status | ✅ Notion 7.48.0 · Electron 45.3 · Chromium 156 · opens and shows the sign-in screen at 60 fps · ❔ pages and offline mode untested · ⚠️ no GPU |
| Difficulty | Medium: two scripts. Builds bridge dylibs and signs locally (needs the Command Line Tools) |
| Source | Official `.dmg` from `notion.so`. The Notion Labs signature (`LBQJ96FQ8D`) is checked before anything is changed. No binaries are redistributed |
| Security | Loses Notion's signature. SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

The current Notion desktop app needs macOS 13. On Catalina you can use Notion in the browser, but not the app. There are three obstacles:

1. Its Electron 45 is missing macOS 11–13 functions.
2. Some binaries have no room left in their header for a signature after relinking.
3. On Catalina, Chromium thinks the window is covered ("occlusion"): the page isn't drawn and the app looks frozen.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 2 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/notion-actual
bash build.sh                 # about 4 minutes -> dist/Notion.app
bash install.sh               # -> /Applications/Notion.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh tools/port.sh` (press `q` to quit).

Open **Notion** from Applications and click **Continue in browser** to sign in. When you're done, the browser sends you back to the app.

## What `build.sh` does

1. It downloads the latest `.dmg` from `notion.so/desktop/mac-universal/download` and checks the Notion Labs signature (`LBQJ96FQ8D`).
2. It calls `tools/port.sh`, this repo's generic adapter for Electron apps:
   - It keeps only the Intel part.
   - It removes the signatures; when `codesign` can't, `tools/unsign.py` does it.
   - It builds 20 bridge dylibs (`compat/`) and relinks with `install_name_tool`. If that leaves no room in the header for a signature, `tools/relink.py` undoes the change and uses short names.
   - It lowers `minos` to 10.15, changes the id to `notion.id.actual` and signs locally.
3. **Fixed arguments** (`PORT_FLAGS`): the AppKit bridge adds `--disable-features=MacWebContentsOcclusion` at startup (`compat/args.c`), the same fix as in [current Chrome](../chrome-actual/README.en.md). It used to be a launcher, but with it macOS did not recognise the running app and the `notion://` link the browser uses to send you back after signing in was lost.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Launches from Applications | ✅ |
| Sign-in screen, at 60 fps | ✅ |
| Notion's native module (`mac_utils.node`) | ✅ no load errors |
| Keychain prompts at launch | ✅ none |
| Receiving the `notion://` link from the browser after sign-in | ✅ fixed: before, the app kept loading and went back |
| Pages and offline mode with your account | ❔ untested |
| GPU acceleration | ❌ everything is drawn in software |
| Automatic updates | 🚫 the new version would arrive unadapted. To update, run `build.sh` and `install.sh` again |

## Uninstall

```bash
mv "/Applications/Notion.app" ~/.Trash/
# Optional: session and cache (your pages live in Notion's cloud)
mv "$HOME/Library/Application Support/Notion" ~/.Trash/
```

## FAQ

**Can I use the Notion app on macOS Catalina?**
Yes. The official Notion app needs macOS 13, but the scripts in this folder adapt it on your Mac with bridge dylibs. We tested it on a 2013 MacBook Pro with macOS 10.15.7: it opens and shows the sign-in screen at 60 fps.

**Isn't that the same as Notion in the browser?**
Almost. The app adds its own window, keyboard shortcuts, notifications and offline mode. If you only want to edit pages, Notion in the browser also works on Catalina.

**Why the extra argument?**
On Catalina, Chromium thinks the window is covered and stops drawing the page. The AppKit bridge opens Notion with `--disable-features=MacWebContentsOcclusion`, which turns that detection off. It is not a launcher script any more: with one, the sign-in link from the browser never reached the app.

**How do I update?**
Run `build.sh` and `install.sh` again: they always download the latest Notion.
