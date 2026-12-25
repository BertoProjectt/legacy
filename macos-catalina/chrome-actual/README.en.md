# Current Google Chrome (159) on macOS 10.15 Catalina

[Versión en español](README.md) · Just want the last official Chrome without patches? That's 128: see [Chrome and Firefox on an old Mac](../../mac-antiguo/navegadores/README.en.md)

> **Status: ✅ works, without GPU acceleration.** Today's Chrome on Catalina, **next to yours** and without touching it.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Google stopped shipping Chrome for Catalina at version 128 ([official download](../../mac-antiguo/navegadores/README.en.md#download-chrome-128-138-150-or-116-from-google)), and current Chrome needs **macOS 13 Ventura**. These scripts download Google's official Chrome and adapt it **on your Mac**: they lower the minimum version, add the macOS 11–14 functions it is missing (bridge dylibs), fix the sandbox for 10.15 and sign it locally. You get **"Google Chrome Actual"** next to your usual Chrome, with its own profile and no updater.

| Fact sheet | |
|---|---|
| Status | ✅ Chrome 159.0.8154.108 opens websites, keeps you signed in and plays video (YouTube included) · ⚠️ no GPU: everything is drawn in software |
| Difficulty | Medium: two scripts. Builds bridge dylibs, patches the binary and signs locally (needs the Command Line Tools) |
| Source | Official `googlechrome.dmg` from `dl.google.com`. Google's signature (Team ID `EQHXZ8M8AV`) is checked before anything is changed. No binaries are redistributed |
| Security | Chrome's sandbox **stays on** (two rules are fixed for 10.15). It loses Google's signature. **It doesn't update itself**: to get security fixes, run `build.sh` again. SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

- **Chrome 128** was the last version for macOS 10.15. It works, but it no longer gets security fixes and more and more websites treat it as outdated.
- **Current Chrome** needs macOS 13. With the official installer on Catalina, Finder says it "can't be opened" and the terminal shows `dyld: Symbol not found`.

The binary is missing just under a hundred macOS 11–14 functions (CoreText, CoreMIDI, VideoToolbox, AppKit, Metal, new `sysctl`s…). Its sandbox also uses two operations the 10.15 kernel doesn't know.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 3 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/chrome-actual
bash build.sh                 # about 5 minutes -> dist/Google Chrome Actual.app
bash install.sh               # -> /Applications/Google Chrome Actual.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh` (press `q` to quit).

Open **Google Chrome Actual** from Applications. The first time, macOS may ask whether it can store the "ChrAct Safe Storage" key in the keychain: that's the key Chrome uses to encrypt its passwords and cookies. Click **Always Allow**.

Your normal Chrome and its profile are not touched. This one uses `~/Library/Application Support/ChromeActual`.

## What `build.sh` does

1. **Checks** with `codesign` that the `.dmg` comes from Google (`EQHXZ8M8AV`) and copies only the Intel part (`ditto --arch x86_64`).
2. **Removes the updater** (`GoogleUpdater.app` and `LaunchServices`); otherwise it would "update" itself to an unpatched version that doesn't open.
3. **Profile, keychain and sandbox** (`tools/patchstr.py`, swapping same-length strings in the binary):
   - `Google/Chrome` → `ChromeActual`: its own profile.
   - `Chrome Safe Storage` → `ChrAct Safe Storage`: its own keychain key.
   - In the GPU sandbox's SBPL profile, `iokit-open-service` and `iokit-open-user-client` (macOS 11+ operations) become `iokit-open`. Without this the GPU process dies with `unbound variable iokit-open-service`.
4. **Bridge dylibs** (`compat/`): 19 libraries that re-export the system ones and add what is missing, for example:
   - `ct.c`: `CTFontCopyVariationAxesInternal`.
   - `midi.c`: the MIDI 2.0 API.
   - `laui.m`: `LAAuthenticationView`.
   - `sys.c`: `task_create_identity_token` and the `hw.perflevel*`, `kern.memorystatus_level`… `sysctl`s.
   - `appkit.m` and `metal.m`: macOS 11–14 methods.
5. **Relinks** every Mach-O with `install_name_tool` and lowers `minos` to 10.15 (`tools/setminos.py`, `tools/relink.py`).
6. **Launcher** (`compat/launcher.c`): a tiny executable that starts Chrome with `--disable-features=MacWebContentsOcclusion`. On 10.15, Chrome 159's occlusion detector thinks the window is covered and freezes `requestAnimationFrame` and video (YouTube stayed on the loading spinner).
7. **Signs** each Mach-O and then the app (local "Claude Port Local Signing" identity, or ad hoc).

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Opening websites (Wikipedia, Google, GitHub…) with the sandbox on | ✅ |
| `chrome://version` shows "macOS 10.15.7" | ✅ |
| Staying signed in: cookies and `localStorage` survive closing and reopening | ✅ |
| MP4/H.264, WebM/VP9 and AV1 video, including over MSE | ✅ |
| **YouTube** | ✅ plays (test: 25 s straight, no stalls) |
| GPU acceleration (WebGL, WebGPU, hardware video) | ❌ Chrome 159's ANGLE/Metal doesn't start on 10.15's Metal (`GLDisplayEGL::Initialize failed`). Everything runs in software: smooth, but uses more CPU |
| Auto-update | 🚫 removed on purpose |

## Problems we hit and how they were fixed

| Error | Cause | Fix |
|---|---|---|
| `dyld: Symbol not found: _CTFontCopyVariationAxesInternal` | macOS 13 function | `compat/ct.c` |
| Hangs at launch | An emulated `sysctl` called `dlopen` inside an initializer | Raw `__sysctlbyname` and `__sysctl` calls |
| `unbound variable iokit-open-service` and the GPU process dies | macOS 11+ SBPL rule | Changed to `iokit-open` in the binary |
| Keychain prompts that won't go away | The test Chrome asked for the normal Chrome's key | Its own "ChrAct Safe Storage" key; tests run with `--use-mock-keychain` |
| YouTube and animations frozen (`requestAnimationFrame` at 0 fps) | False positive in the occlusion detector | Launcher with `--disable-features=MacWebContentsOcclusion` |
| `Requested GL implementation (gl=egl-angle,angle=opengl) not found` | Chrome 159 no longer ships ANGLE on OpenGL | No fix: it stays in software |

## Uninstall

```bash
mv "/Applications/Google Chrome Actual.app" ~/.Trash/
# Optional, also removes its profile:
mv "$HOME/Library/Application Support/ChromeActual" ~/.Trash/
```

You can delete the "ChrAct Safe Storage" key in Keychain Access.

## Another macOS?

On macOS 11 and 12 fewer dylibs are needed, and probably not the sandbox change either. Follow [the adaptation guide](../../mac-antiguo/adaptar/README.en.md). On macOS 13 or later the official Chrome installs as is.

## FAQ

**Can I run the latest Chrome on macOS Catalina?**
Yes. The last official Chrome for Catalina is 128, but the scripts in this folder adapt current Chrome (159), which needs macOS 13, on your Mac: they lower its minimum version, add the missing functions with bridge dylibs, fix the sandbox and sign it locally. Tested on a 2013 MacBook Pro with macOS 10.15.7.

**Does YouTube work?**
Yes, it plays normally, although video is decoded in software and uses more CPU than in Chrome 128, which does use the GPU.

**Is it safe?**
The Chrome used is Google's official build, with its signature checked before it is changed, and the sandbox stays on. What it loses is Google's signature and auto-update. To get security fixes, run `build.sh` again when a new version comes out.

**Will I lose my usual Chrome or its data?**
No. It installs separately as "Google Chrome Actual", with its own profile and its own keychain key.

**Why doesn't it use the graphics card?**
Chrome 159's graphics engine (ANGLE on Metal) needs Metal features Catalina doesn't have, and Google has already removed the OpenGL engine. Chrome detects the failure and draws everything in software.
