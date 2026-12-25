# Claude Desktop (official app) on macOS 10.15 Catalina — Electron 32 port

[Versión en español](README.md) · Another macOS version? See [Claude Desktop on Big Sur, Monterey, Mojave…](../../mac-antiguo/claude-desktop/README.en.md)
> **Status: ✅ works.** The official app with the Code tab, browser and computer use, **without upgrading macOS**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

**Want the current version 19 with its original Electron?** See [current Claude Desktop](../claude-desktop-actual/README.en.md): it runs on 10.15 with bridge dylibs, next to this one, without computer use.

The official Claude app for Mac — internal browser, Code tab, notifications, computer use and the menu-bar usage meter — rebuilt to run on macOS 10.15 Catalina **without upgrading macOS**.

**Updated on December 22, 2026 to 19.56994.1.** Checked on macOS 10.15.7 while signed in: it opens without the outdated-version notice, the Code tab answers with Opus 5.6 on Claude Code 2.1.355, and computer use opens Calculator, works out 12 + 30 with clicks and reads 42 off the screen. Accessibility and Screen Recording permissions carry over. What changed: [bug #10](../../bugs/README.en.md#10-claude-desktop-19-keychain-code-tab-and-mouse-fail-because-claude-native-doesnt-load).

| Fact sheet | |
|---|---|
| Status | ✅ Works |
| Difficulty | Rebuild · Electron 32 + polyfills |
| Source | Official app you download yourself; rebuilt on your Mac. Not redistributed. |
| Security | Electron 32 no longer gets security patches. Local ad-hoc signature. Use it with trusted accounts and sites. |
| Official app | Requires macOS 13 (Electron 45 + Swift addon `@ant/claude-swift`) |
| Port | Same app code on **Electron 32.3.3** (the last that runs on 10.15; [Electron for each macOS](../../mac-antiguo/electron/README.en.md)) |
| Code | This folder: `setup.sh`, `build.sh`, `update.sh`, `inject.js`, `shims/`, `compat/`, `icon/`, `signing/`, `tools/` |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 · Claude Desktop **19.56994.1** (2026-12-22; 18.57950.1 before that) · native Claude Code **2.1.355** with Opus 5.6 in the Code tab |

</details>

## Which option should I pick?

| Option | What you get | Cost | When to use it |
|---|---|---|---|
| **This port** (recommended if you want the app) | The real app: its own window, built-in browser, Code tab, computer use, notifications and usage menu | `setup.sh`, a few minutes and ~3 GB. Electron 32 no longer gets security patches | If you want the desktop app |
| **claude.ai in current Firefox** | Chat, Projects and files, with every model | Nothing | If you only want to chat; the safest option |
| **[Claude Code](../claude-code/README.en.md)** | Claude in the terminal and in VS Code, for coding | One script | If you code |

You don't need to upgrade macOS. Full comparison in [Claude on an old Mac](../../mac-antiguo/claude/README.en.md).

## What the port does

| Piece | Problem on Catalina | Fix |
|---|---|---|
| Electron 45 | Needs macOS 13+ | App runs on **Electron 32.3.3** |
| Modern JS | Syntax/APIs missing in Chrome 128 / Node 20 | Whole `app.asar` (999 files on 18.x; esbuild gets a bigger `--stack-size`) transpiled with **esbuild-wasm** (native esbuild won't run on 10.15) to `chrome128`/`node20.18` |
| Node 22+ APIs | `tls.getCACertificates`, `URL.parse`, zstd, `fs.glob` | Polyfills in `shims/node-shim.js` (zstd via `fzstd`) |
| Electron 33–45 APIs | `app.configureWebAuthn`, `session.registerPreloadScript`, `contextBridge.executeInMainWorld`, `net.WebSocket`, `clipboard.read()`/`ClipboardItem`, `View.setBorderRadius` | `shims/preload-shim.js`, `shims/main-shim.js`, patches in `inject.js` |
| `@ant/claude-swift` addon | Built for macOS 13 | Replaced by `shims/claude-swift.js`: notifications via `Electron.Notification`, computer use via a custom helper (`compat/cuhelper.m`) + `claude-native` for mouse/keyboard |
| Computer use | Blocked below macOS 14 | `isMacosBelowComputerUseFloor` patched to `false` |
| Native Claude Code (Code tab) | macOS 13 binary: missing libc++, libSystem, ICU symbols | Bridge dylibs `compat/` + automatic `install_name_tool` |
| Signing | Ad-hoc signature changes every build: keychain prompts, broken network, lost permissions | Stable local identity **"Claude Port Local Signing"** |
| Updates | Auto-updater would install a version that won't run | Disabled (no `SUFeedURL`); update with `update.sh` |
| `node:sqlite` | Used by browser cookie import | Polyfill over `/usr/bin/sqlite3` |
| Menu-bar menu | `trayUsage.popUp` is native Swift | Electron menu with 5-hour and weekly bars + "Resets in…" |
| Icon | New Liquid Glass icon lives in `Assets.car` | `icon/ext.m` renders it to `.icns` from the official package (`icon/flat.m` = flat fallback) |

## Requirements

- Xcode **Command Line Tools** (`xcode-select --install`)
- **Node.js 22.12 or later** (with nvm: `nvm install 22`; on Node 18 or 20 the `@electron/asar` tool fails)
- ~3 GB free

## Install

```bash
git clone https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/claude-desktop
./setup.sh
```

`setup.sh`: (1) `npm ci` in `tools/` (`@electron/asar`, `esbuild-wasm`, `fzstd`); (2) downloads **Electron 32.3.3** (`electron-v32.3.3-darwin-x64.zip`) into `e32/`; (3) creates the self-signed code-signing identity "Claude Port Local Signing" (`signing/cs.cnf`) in the *login* keychain — with OpenSSL 3.x the `.p12` is exported with *legacy* algorithms, otherwise `security import` fails with "MAC verification failed"; (4) runs `update.sh --force`, which gets the latest official app URL from `formulae.brew.sh/api/cask/claude.json` (the direct download returned 403), ports it with `build.sh` and installs `/Applications/Claude.app`.

`build.sh`: extracts `app.asar` → transpiles `.vite/` and `node_modules/` (`tools/transpile.js`) → injects shims and patches (`inject.js` must print `{ fixBinHook: 1 } { wsFix: 1 } { cuFix: 1 }`, otherwise the build stops) → repacks keeping *unpacked* files and the original exec bits → assembles the bundle (Electron 32 renamed to Claude, bundle IDs `com.anthropic.claudefordesktop*`, original `Info.plist` with `LSMinimumSystemVersion` 10.15 and no `SUFeedURL`) → builds bridge dylibs and `cuhelper` into `Contents/Frameworks/cc-compat` and sets the icon → signs.

## First launch

1. Open Claude and sign in.
2. Prompt *"Claude wants to use your confidential information stored in 'Claude Safe Storage'"*: enter your password and click **Always Allow** (otherwise the network fails with `net::ERR_FAILED`).
3. **Notifications**: System Preferences → Notifications → Claude.
4. **Computer use**: Security & Privacy → Privacy → **Accessibility** and **Screen Recording** → add `/Applications/Claude.app` (on 10.15 an app only appears in Screen Recording after it tries to capture; the port tries at launch). Restart Claude.
5. **Internal browser**: navigation, page reading, clicks, forms, screenshots, console, network. Screenshots and `read_page` need the browser pane **visible**.
6. **Import Firefox/Chrome sessions**: works (Chrome asks for "Chrome Safe Storage").
7. **Menu-bar icon**: shows 5-hour and weekly limits.

## Update

```bash
cd legacy/macos-catalina/claude-desktop
git pull
./update.sh       # --force to rebuild the same version
```

Permissions survive updates (stable signature). The keychain authorizes by *cdhash*, so `update.sh` asks for your login password to add the new build (`security set-generic-password-partition-list`). If something breaks, check `~/Library/Logs/Claude/main.log` for `is not a function`, `Insufficient number of arguments`, `patch not applied` or `Sentry caught`. For debugging, `main-shim.js` loads `~/.claude-port-debug.js` if present (Claude refuses `--remote-debugging-port`).

## Uninstall

```bash
rm -rf /Applications/Claude.app
security delete-identity -c "Claude Port Local Signing"   # optional
```

## Problems we hit

| Symptom | Cause | Fix |
|---|---|---|
| Official download returns 403 | Direct link blocks non-browser clients | URL from Homebrew's API |
| Official app crashes on launch | Electron 45 + Swift addon for macOS 13 | This port |
| `esbuild` won't start | Native binary for newer macOS | `esbuild-wasm` |
| Code tab: `dyld: Symbol not found: __ZTVNSt3__115basic_stringbuf…` | macOS 13 binary | Bridge dylibs + `install_name_tool` |
| Whole main-process network fails with `net::ERR_FAILED`, 20–60 s freezes | "Claude Safe Storage" keychain prompt at launch; partition list keyed by *cdhash* | `update.sh` adds the new cdhash; otherwise **Always Allow** and restart |
| Browser / "Connect to your computer" loops: "transport flag flipped to net — reconnecting" (`u.net.WebSocket is not a constructor`) | No `net.WebSocket` in Electron 32 (since 18.5x the app no longer ships the `ws` fallback) | `main-shim.js` adds a WHATWG-compatible `net.WebSocket` built on the app's own `ws` package, with session cookies when requested |
| Cookie import: `ERR_SQLITE_UNAVAILABLE` | No `node:sqlite` in Node 20 | Polyfill over `/usr/bin/sqlite3` |
| Chrome import: "keychain binding unavailable" | Missing `keychain.deriveBrowserSafeStorageKey` | `security find-generic-password` + PBKDF2 (`saltysalt`, 1003, 16 bytes) |
| `TypeError: Cannot create proxy with a non-object` | claude-swift replacement had no `vm` | `vm` stub |
| Computer use "requires macOS 14" | Version floor | `isMacosBelowComputerUseFloor` → `false` |
| Computer use: Claude opens apps and types, but **screenshots fail** (`Command failed: …/cuhelper shot …`) ([bug #8](../../bugs/README.en.md#8-computer-use-screenshots-always-fail)) | `cuhelper` hung when it asked for the screen size first (`CGDisplayBounds`) | Window list first, 10 s watchdog, and the shim passes the rectangle (2026-12-16) |
| Computer use: Claude sees the screen but **clicks fail** (`apps.restMayClickAt is not a function`, 18.57) ([bug #9](../../bugs/README.en.md#9-computer-use-clicks-fail-with-restmayclickat-is-not-a-function)) | New `claude-swift` addon function (Dwell guard) | `claude-swift.js` adds it, returning `false` (2026-12-16) |
| Browser pane closes when switching mobile/desktop view | No `View.setBorderRadius` | Polyfill |
| `[ClipboardGuard] snapshot failed — Insufficient number of arguments` | Electron 45 clipboard API | Polyfill |
| `example.com` shows `chrome-error` | ISP DNS | 1.1.1.1 / 8.8.8.8 ([`../red-y-dns`](../red-y-dns/README.en.md)) |
| Thread browser: "Claude isn't fully set up…" / "Claude couldn't finish setting up on your computer"; phone Remote Control offline ([bug #6](../../bugs/README.en.md#6-the-thread-browser-and-remote-control-say-claude-isnt-set-up)) | Device registration signs with a key kept in the keychain under an access group that needs Anthropic's entitlement (`OSStatus -34018` with the local signature), and this Mac has no Secure Enclave | `main-shim.js`: if `claude-native` can't create the key, a software P-256 key is used (`0600` file in `~/Library/Application Support/Claude/cc-port-device-keys/`). It reports `isHardwareBacked: false`, as the app does on PCs without a TPM: no hardware is faked |
| "Approve Claude on this computer" keeps coming back after clicking Approve; `main.log` shows `oauth: /authorize not sent: the sessionKey cookie changed or went mid-flow`, `approval_needed` and `/api/account failed (net::ERR_BLOCKED_BY_CLIENT)` ([issue #4](https://github.com/BertoProjectt/legacy/issues/4)) | The app pins those requests to the `sessionKey` cookie with an `x-desktop-session-pin` header and cancels them if it can't see that cookie in `webRequest.onBeforeSendHeaders`. Electron 32 doesn't expose the `Cookie` header in that hook (the network stack adds it later), so they were always cancelled | `main-shim.js` fills in `Cookie` from the session's cookies for those requests before handing them to the app's hook (2026-12-19). Update with `update.sh --force` and restart Claude. To skip it on a Mac: create `~/Library/Application Support/Claude/cc-port-no-pin-fix` |
| Code-tab terminal: "Could not start the shell" (`posix_spawn failed: Permission denied`) | asar pack loses `+x` on `node-pty/spawn-helper` | `build.sh` copies exec bits |
| Grey skeleton on launch | On Electron 32 + 10.15 an on-screen web view can stop getting frames (`requestAnimationFrame` stalls) | `main-shim.js` watches foreground views and, if they don't paint, toggles visibility → re-attaches → restarts the renderer |
| Built-in browser, menus or previews turn **black** ([bug #1](../../bugs/README.en.md#1-black-panels-menus-and-previews), with screenshots) | With a menu on top, the app hides the view and shows a picture of the page in a `<canvas>`. The GPU-accelerated 2D canvas (Intel Iris + 10.15) sometimes composites black even though its content is fine | `app.commandLine.appendSwitch("disable-accelerated-2d-canvas")` in `main-shim.js`: the canvas is drawn in software |
| Long dialogs and menus with a **black** body ([bug #4](../../bugs/README.en.md#4-black-dialogs-and-menus-gradient-masks)) | The GPU composites layers with a gradient `mask-image` (scroll fade) as black | `main-shim.js` removes those masks from the stylesheets; `url()` icon masks are kept |
| In full screen the title bar covers Claude's bar ([bug #5](../../bugs/README.en.md#5-in-full-screen-the-title-bar-covers-claudes-top-bar)) | Electron makes the title bar opaque in full screen and it shows grey on 10.15 | A custom "full screen" (window filling the screen, traffic lights kept) was tried, but the green button ended up in another Space and you couldn't leave it. **Since 2026-12-09 the normal macOS full screen is used** (traffic lights like any app) |
| Code tab: "This version of macOS isn't supported" (Claude Code 2.1.337: `dyld: Symbol not found: __ZTTNSt3__119basic_ostringstream…`) | The new binary uses `basic_ostringstream<char>` and `std::atomic::wait/notify` from macOS 11+ libc++ | `compat/cxx.cpp` adds them (explicit instantiation and a counter-based wait) |
| 19.x: `inject.js` stops with `tray usage patch not applied` | The minified code now uses names containing `$` (`p$u`) and the patch only allowed `\w` | `inject.js` allows `[\w$]+` in that patch (2026-12-22) |
| 19.x: `Failed to load Claude Native Error: dlopen(…claude-native-binding.node): Library not loaded: …/UniformTypeIdentifiers`, followed by `ERR_SAFE_FS_ROOT` ([bug #10](../../bugs/README.en.md#10-claude-desktop-19-keychain-code-tab-and-mouse-fail-because-claude-native-doesnt-load)) | `claude-native` now links a macOS 11 framework | `compat/uti.m` → `libutiCompat.dylib` (a `UTType` class on top of CoreServices) + `install_name_tool` in `build.sh` |
| 19.x: `safeStorage unavailable on macOS at startup` and macOS never shows the keychain prompt (`suppressing keychain prompt for invalidly signed client` in the `securityd` log) | A `.node` that was modified and not re-signed invalidates the whole process when it loads; `codesign --verify` on the app misses it. `codesign -v <pid>` doesn't: `code identity has been invalidated` | `build.sh` signs `claude-native` on its own before the app |
| 19.x: `getVisible is not a function`, `removeDeliveredPushes`, `isLimitedToChosenApps` | New Electron and `claude-swift` functions | Added in `main-shim.js` and `claude-swift.js` |
| Slow right after installing | Usually another program is using the CPU (indexers, builds). The port does use the GPU for window compositing, video and WebGL; only 2D canvas runs in software (bug #1) | Sort Activity Monitor by % CPU and let the rest finish |
| Code tab stuck on an old version: `Cannot perform %TypedArray%.prototype.set on a detached ArrayBuffer` while unpacking | The app frees (`buffer.transfer(0)`) each chunk once written and `fzstd` kept references to its input | `node-shim.js` copies each chunk before handing it to `fzstd` |
| 18.x: `Maximum call stack size exceeded` while transpiling ([bug #2](../../bugs/README.en.md#2-claude-desktop-18-wont-transpile-maximum-call-stack-size-exceeded)) | 8 MB deeply nested files overflow esbuild-wasm's stack | `--stack-size=56000` for the child process + `ulimit -s 65520` |
| 18.x: `RegExp.escape`, `isDestroyed`, `app.isActive`, `setSharedTextureReceiver` ([bug #3](../../bugs/README.en.md#3-claude-desktop-18-fails-on-launch-apis-missing-in-electron-32)) | Node 22–24 and Electron 39–45 APIs | Polyfills in `node-shim.js`, `main-shim.js` and `preload-shim.js` |

## Not working (yet)

- Global quick-dictation shortcut (macOS 14+). Chat dictation works.
- Local VM / Cowork (Virtualization.framework, macOS 13+).
- "Devices" list in regular chat (needs Secure Enclave); with the 2026-12-09 software key the computer now registers, but that list is untested.
- **Thread browser turning black** with a menu or notice on top: it came back in 18.5x and is being investigated (the [bug #1](../../bugs/README.en.md#1-black-panels-menus-and-previews) fix is still in place).
- `read_page` / screenshots with the browser pane hidden.

## FAQ

**Can the Claude desktop app run on macOS Catalina?**
Not the official build, which needs macOS 13 (Electron 45 and a Swift addon). This port rebuilds the same app code on Electron 32.3.3, the last Electron that runs on 10.15, from the official app you download yourself. Tested with Claude Desktop 19.56994.1 in December 2026.

**What doesn't work in the Catalina port?**
The local VM and Cowork (they need Virtualization.framework from macOS 13), the Devices list in regular chat (Secure Enclave) and page reading or screenshots while the browser pane is hidden. Everything else, including the Code tab and computer use, works.

**Is it safe?**
The app code is Anthropic's own and is not redistributed: it is rebuilt on your Mac. Electron 32 no longer gets security patches and the signature is local and ad-hoc, so use it with trusted accounts and sites.

**How do I install Claude Desktop on an old Mac with Catalina?**
Install the Xcode Command Line Tools and Node.js 22.12 or later, then run `setup.sh` from this folder as explained in [Install](#install): it downloads the official app and rebuilds it on your Mac.

**Does Claude Desktop run on Mojave, High Sierra, Big Sur or Monterey?**
Not on Mojave or High Sierra: Electron 32 won't start and it would need Electron 26. We haven't tested Big Sur or Monterey. On all of them you can use claude.ai in Firefox (115 ESR on Mojave and High Sierra). More in [Claude Desktop on an old Mac](../../mac-antiguo/claude-desktop/README.en.md).

**Can I use Claude on an old Mac without the app?**
Yes. claude.ai works in the browser, with the same models and Projects. Only the app gives you the built-in browser, computer use and the Code tab.
