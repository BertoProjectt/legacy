# Current VS Code (1.151) on macOS 10.15 Catalina

[Versión en español](README.md) · Prefer an old, unpatched version? See [VS Code 1.94/1.97](../vscode/README.en.md)

> **Status: ✅ works.** Today's VS Code, **adapted on your Mac**, with the Claude Code 2.x extension.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Current VS Code needs **macOS 12 Monterey**, because its Electron 43 is built for macOS 12. These scripts download the official VS Code from Microsoft and adapt it to Catalina **on your Mac**: they lower its minimum version, add the system functions it is missing (bridge dylibs) and sign it locally. You get **"Visual Studio Code"** in Applications, replacing the old 1.97, with the **Claude Code 2.x extension** and its native binary working.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Fact sheet | |
|---|---|
| Status | ✅ VS Code 1.151.0 · Electron 43.8.13 · Chromium 150 · Claude Code extension 2.1.350 |
| Difficulty | Medium: two scripts. Builds bridge dylibs and signs locally (needs the Command Line Tools) |
| Source | Official VS Code from Microsoft (`update.code.visualstudio.com`). Microsoft's signature (Team ID `UBF8T346G9`) is checked before anything is changed. No binaries are redistributed |
| Security | Loses Microsoft's signature (it is signed on your Mac). No auto-update. SIP, Gatekeeper and the system are not touched: everything stays inside the app |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

From about 1.98, VS Code needs macOS 11, and recently macOS 12. On Catalina the official app does not even open: "You need macOS 12.0 or later". The **Claude Code 2.x extension** does not work either, because it ships a native binary built for macOS 13.

You don't need to upgrade macOS, though. The binary is only missing a few dozen functions that Apple added in macOS 11–14, such as `UTType`, `NSScreen.minimumRefreshInterval`, some VideoToolbox keys or `os_proc_available_memory`. Fill them in and everything else works as usual.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 2 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/vscode-actual
bash build.sh                 # about 2 minutes -> dist/Visual Studio Code.app
bash install.sh               # -> /Applications/Visual Studio Code.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh` (press `q` to quit).

`build.sh` downloads the latest stable VS Code. To repeat exactly the tested version, download the 1.151.0 zip first and pass it in: `bash build.sh VSCode-darwin.zip`.

Open **Visual Studio Code** from Applications. From the terminal there is also `~/.local/bin/code-actual`.

## What `build.sh` does

1. **Download and check**: it fetches the official zip and uses `codesign` to check that Microsoft signed it (`UBF8T346G9`). Otherwise it stops.
2. **Bridge dylibs** (`compat/`): it builds 17 small libraries. Each one re-exports the system library (`-Wl,-reexport_library`) and adds what is missing:
   - `sys.c`: `os_proc_available_memory`, `sysctl` for `hw.nperflevels`, `kern.memorystatus_level` (needed by the .NET in `vsce-sign`) and more.
   - `uti.m`: a full `UTType` on top of the CoreServices `UTType*` functions.
   - `appkit.m`: macOS 11–14 methods of `NSScreen`, `NSWindow`, `NSSavePanel`, `NSWorkspace` and `NSImage`.
   - `metal.m`, `vt.c`, `cv.c` and `coreaudio.m`: new classes and constants, which do nothing or report "not available".
   - `stub.h`: classes that don't exist on 10.15 are created empty, so the binary's `isa` references don't fail when it loads.
3. **Relinks** every Mach-O in the app with `install_name_tool` so it uses those dylibs (`@loader_path/...`), and **lowers `minos`** in `LC_BUILD_VERSION` to 10.15 (`tools/setminos.py`; the `vtool` in CLT 12 crashes on these binaries).
4. **Changes the identity** (`tools/product.py`): name "Code Actual", data folder `~/.vscode-actual`, id `com.microsoft.VSCodeActual`, protocol `vscode-actual://` and no `updateUrl`. That way it lives next to your normal VS Code and never updates itself.
5. **Signs** each Mach-O and then the app, with the local "Claude Port Local Signing" identity if you have it (see [Claude Desktop](../claude-desktop/README.en.md)) or ad hoc.

`install.sh` copies the app to `/Applications` (an existing copy goes to the Trash) and writes to `~/Library/Application Support/Code Actual/User/settings.json`:

- `"update.mode": "none"`, so it doesn't update.
- `"claudeCode.claudeProcessWrapper"`, pointing to `compat-exec.sh`: the first time the Claude Code extension's native binary starts, it is relinked against the same dylibs.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Window, menus, themes and command palette | ✅ |
| Open a folder, edit and save (`Cmd+S`) | ✅ |
| Integrated terminal (zsh/bash) | ✅ |
| Installing Marketplace extensions (`vsce-sign` checks the signature) | ✅ |
| **Claude Code 2.1.350** extension with its native binary | ✅ installs, activates and responds |
| Built-in Git | ✅ |
| GPU acceleration | ⚠️ partial; if you see glitches, launch with `--disable-gpu` |
| Auto-update | 🚫 off on purpose. To update, run `build.sh` and `install.sh` again |

## Problems we hit and how they were fixed

| Error | Cause | Fix |
|---|---|---|
| `dyld: Symbol not found: _os_proc_available_memory` | macOS 13 function | `compat/sys.c` |
| `-[NSScreen minimumRefreshInterval]: unrecognized selector` | macOS 12 method | Category in `compat/appkit.m` |
| Renderer `FATAL mac_util.mm:379` | `sysctl hw.perflevel0.*` doesn't exist on 10.15 | `sysctlbyname` emulated through the raw `__sysctlbyname` call |
| `Unable to find helper app` | `CFBundleName` had been changed | Keep `Code` in `Info.plist` |
| Extensions won't install (`vsce-sign` dies) | `vsce-sign` unsigned, and its .NET GC reads `kern.memorystatus_level` | Sign every Mach-O in `Resources` and emulate the `sysctl` |
| `codesign_allocate` fails | `codesign --remove-signature` breaks these binaries | Don't use it: sign over the top with `--force` |

## Uninstall

```bash
mv "/Applications/Visual Studio Code.app" ~/.Trash/
rm -f ~/.local/bin/code-actual
# Optional, also removes this copy's settings and extensions:
mv "$HOME/Library/Application Support/Code Actual" ~/.vscode-actual ~/.Trash/
```

Your normal `Visual Studio Code.app` was not touched.

## Another macOS?

On macOS 11 Big Sur fewer dylibs are needed. Follow [the adaptation guide](../../mac-antiguo/adaptar/README.en.md) and compare the missing symbols with `nm -u` against your SDK's `.tbd` files. On macOS 12 or later the official VS Code 1.151 installs as is, although Microsoft now only supports macOS 15 and later.

## FAQ

**Can I use the latest VS Code on macOS Catalina?**
Yes. The official VS Code 1.151 needs macOS 12, but the scripts in this folder adapt it on your Mac: they lower its minimum version, add the macOS 11–14 functions it is missing with bridge dylibs and sign it locally. We tested it on a 2013 MacBook Pro running macOS 10.15.7.

**Does the Claude Code 2.x extension work on Catalina?**
Yes. Its native binary needs macOS 13, so `install.sh` sets `claudeCode.claudeProcessWrapper` so it is relinked against the bridge dylibs when it starts. Tested with 2.1.350.

**Is it safe? Am I downloading a modified VS Code from the internet?**
Nothing modified is downloaded. The script fetches Microsoft's official zip, checks its signature and makes the changes on your Mac. It loses Microsoft's signature because it is re-signed locally, but SIP, Gatekeeper and the system are not touched.

**What about my usual VS Code?**
This one installs as "Visual Studio Code", the usual name, but with its own settings and extensions folder (`Code Actual`, `~/.vscode-actual`). If you already have the official VS Code (1.97, the last one for Catalina), `install.sh` warns you and leaves it alone: copy your settings (`~/Library/Application Support/Code/User`) and extensions over, then move the old one to the Trash.

**How do I update it?**
Run `bash build.sh` and `bash install.sh` again. Auto-update is off because the new version would arrive unpatched and would not open.
