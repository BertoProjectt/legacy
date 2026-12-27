# Bugs: issues we hit and how to fix them

Bugs found while running modern apps on old systems: what they look like, why they happen and how to fix them. Each one has a screenshot, the cause and the exact fix.

[Versión en español](README.md)

| # | Bug | App | System | Status |
|---|---|---|---|---|
| 1 | [Black panels, menus and previews](#1-black-panels-menus-and-previews) | Claude Desktop | macOS 10.15 · Intel Iris | Fixed (2026-12-05) |
| 2 | [Claude Desktop 18 won't transpile: "Maximum call stack size exceeded"](#2-claude-desktop-18-wont-transpile-maximum-call-stack-size-exceeded) | Claude Desktop | macOS 10.15 | Fixed (2026-12-05) |
| 3 | [Claude Desktop 18 fails on launch: APIs missing in Electron 32](#3-claude-desktop-18-fails-on-launch-apis-missing-in-electron-32) | Claude Desktop | macOS 10.15 | Fixed (2026-12-05) |
| 4 | [Black dialogs and menus (gradient masks)](#4-black-dialogs-and-menus-gradient-masks) | Claude Desktop | macOS 10.15 · Intel Iris | Fixed (2026-12-06) |
| 5 | [In full screen the title bar covers Claude's top bar](#5-in-full-screen-the-title-bar-covers-claudes-top-bar) | Claude Desktop | macOS 10.15 | Reverted (2026-12-09): native full screen |
| 6 | [The thread browser and Remote Control say Claude isn't set up](#6-the-thread-browser-and-remote-control-say-claude-isnt-set-up) | Claude Desktop | macOS 10.15 · no Secure Enclave | Fixed (2026-12-09) |
| 7 | [Code tab: "This version of macOS isn't supported" (Claude Code 2.1.337)](#7-code-tab-this-version-of-macos-isnt-supported-claude-code-21337) | Claude Desktop · Claude Code | macOS 10.15 | Fixed (2026-12-09) |
| 8 | [Computer use: screenshots always fail](#8-computer-use-screenshots-always-fail) | Claude Desktop | macOS 10.15 | Fixed (2026-12-16) |
| 9 | [Computer use: clicks fail with "restMayClickAt is not a function"](#9-computer-use-clicks-fail-with-restmayclickat-is-not-a-function) | Claude Desktop 18.57 | macOS 10.15 | Fixed (2026-12-16) |
| 10 | [Claude Desktop 19: keychain, Code tab and mouse fail because claude-native doesn't load](#10-claude-desktop-19-keychain-code-tab-and-mouse-fail-because-claude-native-doesnt-load) | Claude Desktop 19.56 | macOS 10.15 | Fixed (2026-12-22) |

Found another one? Open an [issue](https://github.com/BertoProjectt/legacy/issues/new?labels=bug) with a screenshot, your system, the app version and what the log says.

---

## 1. Black panels, menus and previews

**App:** Claude Desktop (Electron 32 port) · **System:** macOS 10.15.7 Catalina, MacBook Pro with Intel Iris · **Versions:** 6.28899.6 and 18.35363.2

### What it looks like

With the built-in browser open, as soon as a menu, tooltip or submenu covers part of the page, the whole panel turns **black**. It also happened in file previews and some dropdowns (such as the plugins one).

<img src="img/paneles-negros-antes.png" alt="Before: the built-in browser turns black under the model submenu" width="1000" height="812" loading="lazy">

### Why it happens

1. Built-in browser pages are a native view (`WebContentsView`) that always sits above Claude's UI. So a menu can be drawn on top, the app **hides the view** and shows a **picture of the page in a `<canvas>`** inside claude.ai instead.
2. Reading that canvas's pixels (`getImageData`) gave the right image, the full GitHub page. On screen it was black.
3. The bug is in compositing the **GPU-accelerated 2D canvas** on Intel Iris graphics under Catalina: the canvas content exists, but sometimes the compositor never presents it and you see black. It's intermittent (mostly the first time that picture appears).
4. The earlier watchdog in `main-shim.js` (detect views with no frames via `requestAnimationFrame` and restart them) never fired: the renderer was painting fine, the problem was one step later, on the GPU.

### How to fix it

One line at the top of [`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js), before the app is ready:

```js
app.commandLine.appendSwitch("disable-accelerated-2d-canvas");
```

The 2D canvas is then drawn in software and composited like the rest of the page, which always shows up. The cost is tiny: it only affects 2D `<canvas>` elements, not scrolling or video.

<img src="img/paneles-negros-despues.png" alt="After: the submenu sits on top and the page stays visible underneath" width="1000" height="812" loading="lazy">

To try it without rebuilding: quit Claude and run `open -a Claude --args --disable-accelerated-2d-canvas`.

This fixes the browser picture. Dialogs and menus that stayed black had a different cause: see [bug #4](#4-black-dialogs-and-menus-gradient-masks).

---

## 2. Claude Desktop 18 won't transpile: "Maximum call stack size exceeded"

**Symptom:** porting version 18.35363.2, `build.sh` printed hundreds of `FAIL … The service is no longer running` and then `fixBin anchor not found`.

**Cause:** the first real error was `RangeError: Maximum call stack size exceeded` inside esbuild-wasm. The app's new files (one is 8 MB) have such deeply nested expressions that the parser runs out of stack. esbuild-wasm spawns a child `node` process with the default stack; once it dies, every remaining file stays untranspiled and later patches can't find their code.

**Fix:** [`tools/transpile.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/tools/transpile.js) passes `--stack-size=56000` to esbuild's child process and [`build.sh`](../macos-catalina/claude-desktop/build.sh) raises the limit with `ulimit -s 65520`. Result: 999 of 999 files, no errors.

---

## 3. Claude Desktop 18 fails on launch: APIs missing in Electron 32

**Symptom:** in `~/Library/Logs/Claude/main.log`, under `Sentry caught`:

- `RegExp.escape is not a function`
- `BNr.get(...)?.isDestroyed is not a function`
- `u.app.isActive is not a function`
- `Cannot read properties of undefined (reading 'setSharedTextureReceiver')`

**Cause:** version 18 targets Electron 45 (Node 24, Chrome 156). Electron 32 (Node 20) lacks recent JavaScript features and some Electron APIs. The last one stopped the main window's preload halfway, so everything after it never loaded.

**Fix:**

| Missing | Filled in |
|---|---|
| `RegExp.escape`, `Promise.withResolvers`, `Promise.try`, `Error.isError`, `Map.groupBy`/`Object.groupBy`, `Array.fromAsync`, `Set` methods (`union`, `isSubsetOf`…), `Uint8Array` base64/hex | [`shims/node-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/node-shim.js) |
| `app.isActive()`, `WebFrameMain.isDestroyed()` | [`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js) |
| `sharedTexture` (only used by the simulator) | Stub in [`shims/preload-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/preload-shim.js) |

Clicking the menu bar icon also changed (it now opens the quick window, which needs macOS 14): [`inject.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/inject.js) recognizes the new code and the click still opens the usage menu.

---

## 4. Black dialogs and menus (gradient masks)

**App:** Claude Desktop 18.35363.2 · **System:** macOS 10.15.7, Intel Iris

### What it looks like

The "New project" dialog shows its title and buttons, but the whole inside is black. Same for long scrolling menus (plugins, instructions), which show black with a gradient at the bottom.

<img src="img/modal-negro-antes.png" alt="Before: the New project dialog with a black body" width="1000" height="624" loading="lazy">

### Why it happens

Those areas scroll and fade at the edges with `mask-image: linear-gradient(...)` (classes like `scroll-fade-y`). On Intel Iris under Catalina the GPU composites gradient-masked layers as black. Verified live: removing the mask makes the dialog appear instantly. It isn't the canvas (bug #1) or the graphics backend: `--use-angle=gl` is still black.

### How to fix it

[`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js) injects into every page, in an isolated world, a script that walks the stylesheets and sets `mask-image: none` only on rules whose mask is a gradient (`linear-gradient`, `radial-gradient` or the `--tw-mask-*`, `--fade`… variables). `url()` masks (icons) are left alone. A `MutationObserver` does the same for stylesheets loaded later. The only loss is the edge fade while scrolling.

<img src="img/modal-negro-despues.png" alt="After: the full dialog with name, description and context" width="1000" height="625" loading="lazy">

---

## 5. In full screen the title bar covers Claude's top bar

**App:** Claude Desktop (Electron 32 port) · **System:** macOS 10.15.7 with an auto-hiding menu bar

> **Update 2026-12-09: reverted.** With this mode the green button still sometimes opened native full screen in another Space, the port undid it and there was no way out (Chromium re-enables `fullscreenable` whenever size limits change). It has been removed: the traffic lights work like in any app (native full screen, with Electron's grey bar when the pointer goes to the top). The text below is kept as a record.


### What it looks like

With Claude in full screen, moving the pointer to the top makes macOS slide down the menu bar and a grey title bar reading "Claude". Both sit on top of Claude's own bar (sidebar toggle, back, forward…), the traffic lights are cut off and those buttons can't be clicked.

<img src="img/pantalla-completa-antes.png" alt="Before: menu bar and title bar covering Claude's top bar" width="1000" height="300" loading="lazy">

### Why it happens

In macOS's native full screen, Electron makes the title bar of frameless windows visible and opaque. On modern macOS that strip is transparent and the app shows through; on Catalina it's grey and covers the top ~46 px of the page.

### How to fix it

[`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js) changes what "full screen" means: the normal window fills the whole screen (`setBounds` to the display size). There's no grey title bar because it never enters native full screen, and the **traffic lights stay built in** next to "hide sidebar" and the Claude / Claude Code switch. With an auto-hiding menu bar it looks just like full screen.

- `setFullScreen()` and `isFullScreen()` use this mode, so View → Full Screen and ⌃⌘F keep working, and leaving restores the window size.
- Claude's web UI drops the traffic-light gap when it thinks it's full screen; `leave-full-screen` is emitted (also after every reload) so it keeps it.
- The green button no longer opens a separate desktop: it zooms (`setFullScreenable(false)`). If anything enters native full screen, it's left and replaced by this mode.

Two earlier attempts were dropped: moving the views down 46 px when the pointer reached the top (left a white block) and macOS simple full screen (removes the traffic lights).

<img src="img/pantalla-completa-despues.png" alt="After: the window fills the screen, traffic lights built in, no grey bar" width="1000" height="300" loading="lazy">

### Side effect it also fixes

Native full screen opens a separate desktop. After every rebuild macOS asks for keychain access on launch, and that dialog got stuck on the blank desktop: Claude looked frozen (white screen, log stopped at `Starting app`). With no separate desktop, the dialog shows in front. If it happens again: ⌃→ or Mission Control, find the "Claude Safe Storage" dialog and click **Always Allow**.

---

## 6. The thread browser and Remote Control say Claude isn't set up

**App:** Claude Desktop 18.5x (Electron 32 port) · **System:** macOS 10.15.7, 2013 MacBook Pro without Secure Enclave

### What it looks like

In the new threads, opening the browser shows "Claude isn't fully set up yet, so the thread's browser can't open. Quit Claude and reopen it" or "Claude couldn't finish setting up on your computer, so nothing changed". Restarting doesn't help. On the phone, Remote Control sessions show as offline.

### Why it happens

Two causes at once:

1. **Device registration.** The app registers the Mac with a key that `claude-native` creates in the keychain, inside an access group that needs Anthropic's entitlement. With the port's local signature the keychain answers `OSStatus -34018`, and this Mac has no Secure Enclave, so registration never completes (`[device-registry] enclave key unavailable` in `main.log`).
2. **`net.WebSocket`.** Since 18.5x the computer bridge always uses `electron.net.WebSocket`, which Electron 32 lacks; the `ws` fallback that `inject.js` used to force is gone.

### How it's fixed

[`shims/main-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/main-shim.js):

- Wraps `@ant/claude-native`: if `hardwareKeyGetOrCreate` fails, it creates a **software P-256 key** per tag (`0600` file in `~/Library/Application Support/Claude/cc-port-device-keys/`) and signs with it. It reports `isHardwareBacked: false`, the same "software_shim" mode the app uses on PCs without a TPM: no hardware is faked and no check is skipped.
- Adds a WHATWG-compatible `net.WebSocket` built on the app's own `ws` package, with session cookies when requested.

The log then shows `[remote-tools-device] device registered` and `connect frame sent: device_id keyed`.

Note: if the thread runs on **another computer** ("Running on pc6-11"), "Browser" is greyed out on this Mac. That's expected: the browser lives on the thread's computer.

---

## 7. Code tab: "This version of macOS isn't supported" (Claude Code 2.1.337)

**App:** Claude Desktop 18.5x, Code tab (native Claude Code 2.1.337) · **System:** macOS 10.15.7

### What it looks like

<img src="img/claude-code-macos-no-compatible.png" alt="The Code tab shows &quot;This version of macOS isn't supported. Update macOS to continue.&quot;" width="816" height="540" loading="lazy">

In `main.log`: `Claude Code process exited with code 134. dyld: Symbol not found: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE`. Before that, downloading the new version already failed with `Cannot perform %TypedArray%.prototype.set on a detached ArrayBuffer` and it stayed on 2.1.330.

### Why it happens

- The new binary uses `std::basic_ostringstream<char>` and `std::atomic::wait/notify` (`__libcpp_atomic_wait`, `__libcpp_atomic_monitor`, `__cxx_atomic_notify_all`), which Catalina's libc++ doesn't export.
- While unpacking the `.tar.zst`, the app frees each written chunk with `buffer.transfer(0)`. The zstd polyfill (`fzstd`) kept references to those chunks and later read freed memory.

### How it's fixed

- [`compat/cxx.cpp`](../macos-catalina/claude-desktop/compat/cxx.cpp) instantiates `basic_ostringstream`/`basic_istringstream` and defines the three wait functions with a per-address counter (waiters re-check the value, so a short wait is enough).
- [`shims/node-shim.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/node-shim.js) copies each chunk before handing it to `fzstd`.

Verified: `claude --version` → `2.1.337 (Claude Code)` and a `-p` prompt answers.

---

## 8. Computer use: screenshots always fail

**App:** Claude Desktop 18.5x (port on Electron 32), computer use · **System:** macOS 10.15.7

### What it looks like

Claude can open apps and type into them, but every screenshot fails with `Command failed: …/cc-compat/cuhelper shot <display> <width> <height> 0.75 <pid> <app>`. Turning the Accessibility and Screen Recording permissions off and on and restarting Claude changes nothing.

### Why it happens

The permissions are fine (the macOS log shows no denial). The bug is in `cuhelper`, the port's small screenshot program: its first call to the window server was `CGDisplayBounds` (asking for the screen size), and on Catalina that call, made first, waits forever inside SkyLight (`SLSInitialize → initDisplayState → _os_nospin_lock_lock_slow`). The app kills it after 15 s and reports the error. It happens the same way whether the app or the terminal launches it.

### How it's fixed

- [`compat/cuhelper.m`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/compat/cuhelper.m) first calls `CGMainDisplayID()`, which sets up the WindowServer connection without blocking; after that `CGDisplayBounds` and the window list work. (Asking for the window list first is not enough: tested, it hangs the same way.) It also has a watchdog: if macOS doesn't answer within 10 s it exits with a clear error (code 3) instead of hanging. Tested on a 2013 MacBook Pro with 10.15.7: the same command that used to hang returns the screenshot in under 1 s.
- [`shims/claude-swift.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/claude-swift.js) always passes the screen rectangle (Electron knows it), so `cuhelper` no longer has to ask for it.

To apply it, run `setup.sh` again (see [Update](../macos-catalina/claude-desktop/README.en.md#update)).

---

## 9. Computer use: clicks fail with "restMayClickAt is not a function"

**App:** Claude Desktop 18.57950 (port on Electron 32), computer use · **System:** macOS 10.15.7

### What it looks like

With screenshots fixed ([bug #8](#8-computer-use-screenshots-always-fail)), Claude can see the screen, but every click fails with `Tool "left_click" failed: (intermediate value).apps.restMayClickAt is not a function`.

### Why it happens

Since 18.57, before every pointer action the app asks the native `@ant/claude-swift` addon whether the Dwell accessibility feature (which clicks wherever the pointer rests) or an on-screen keyboard might be on. The port replaces that addon (it needs macOS 13) with `shims/claude-swift.js`, which didn't have that function yet.

### How it's fixed

[`shims/claude-swift.js`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/shims/claude-swift.js) adds `apps.restMayClickAt(x, y)`, returning `false`: what the original addon answers when no Dwell window or on-screen keyboard is up. The app still watches for the on-screen keyboard another way (`appUnderPoint`).

Verified on a 2013 MacBook Pro with 10.15.7: after rebuilding the app and restarting Claude, Claude opens Calculator, sees the screen and presses 7 (the display goes from 0 to 7).

To apply it, run `setup.sh` again (see [Update](../macos-catalina/claude-desktop/README.en.md#update)) and restart Claude. Note: wait until Claude has fully quit before replacing the app, or the old version keeps opening.

---

## 10. Claude Desktop 19: keychain, Code tab and mouse fail because claude-native doesn't load

**App:** Claude Desktop 19.56994.1 (port on Electron 32) · **System:** macOS 10.15.7

### What it looks like

The app opens, but `~/Library/Logs/Claude/main.log` shows:

```
Failed to load Claude Native Error: dlopen(…/claude-native-binding.node, 1): Library not loaded: /System/Library/Frameworks/UniformTypeIdentifiers.framework/Versions/A/UniformTypeIdentifiers
```

Without that module, computer use has no mouse or keyboard, and file operations fail with `ERR_SAFE_FS_ROOT`.

Linking it to a bridge dylib uncovered a second failure: `safeStorage unavailable on macOS at startup`. The app couldn't read its keys, and macOS never got to ask for the keychain password.

### Why it happens

- Since version 19, `claude-native` links the `UniformTypeIdentifiers` framework, which is macOS 11. It only uses the `UTType` class.
- `install_name_tool` breaks the signature of the file it changes, and `codesign --deep` doesn't re-sign what's inside `Contents/Resources`. The app passed `codesign --verify --deep --strict`, but macOS invalidated the whole process when that module loaded. Checking the running process shows it: `codesign -v <pid>` answers `code identity has been invalidated`, and `securityd` logs `suppressing keychain prompt for invalidly signed client`.

### How it's fixed

- [`compat/uti.m`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/claude-desktop/compat/uti.m) builds `UTType` on top of the CoreServices functions in 10.15, and adds `allowedContentTypes` to the open and save panels.
- [`build.sh`](../macos-catalina/claude-desktop/build.sh) links the module to that dylib, **signs it on its own** and checks both signatures at the end.

Verified on a 2013 MacBook Pro with 10.15.7: the process is valid, the keychain answers, the Code tab replies with Opus 5.6 (Claude Code 2.1.355), and computer use does a sum in Calculator with clicks and reads the result.

To apply it, `git pull` and `./update.sh --force` (see [Update](../macos-catalina/claude-desktop/README.en.md#update)).
