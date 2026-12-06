# Bugs: issues we hit and how to fix them

Bugs found while running modern apps on old systems: what they look like, why they happen and how to fix them. Each one has a screenshot, the cause and the exact fix.

[Versión en español](README.md)

| # | Bug | App | System | Status |
|---|---|---|---|---|
| 1 | [Black panels, menus and previews](#1-black-panels-menus-and-previews) | Claude Desktop | macOS 10.15 · Intel Iris | Fixed (2026-12-05) |
| 2 | [Claude Desktop 18 won't transpile: "Maximum call stack size exceeded"](#2-claude-desktop-18-wont-transpile-maximum-call-stack-size-exceeded) | Claude Desktop | macOS 10.15 | Fixed (2026-12-05) |
| 3 | [Claude Desktop 18 fails on launch: APIs missing in Electron 32](#3-claude-desktop-18-fails-on-launch-apis-missing-in-electron-32) | Claude Desktop | macOS 10.15 | Fixed (2026-12-05) |
| 4 | [Black dialogs and menus (gradient masks)](#4-black-dialogs-and-menus-gradient-masks) | Claude Desktop | macOS 10.15 · Intel Iris | Fixed (2026-12-06) |
| 5 | [In full screen the title bar covers Claude's top bar](#5-in-full-screen-the-title-bar-covers-claudes-top-bar) | Claude Desktop | macOS 10.15 | Fixed (2026-12-06) |

Found another one? Open an [issue](https://github.com/BertoProjectt/legacy/issues/new?labels=bug) with a screenshot, your system, the app version and what the log says.

---

## 1. Black panels, menus and previews

**App:** Claude Desktop (Electron 32 port) · **System:** macOS 10.15.7 Catalina, MacBook Pro with Intel Iris · **Versions:** 6.28899.6 and 18.35363.2

### What it looks like

With the built-in browser open, as soon as a menu, tooltip or submenu covers part of the page, the whole panel turns **black**. It also happened in file previews and some dropdowns (such as the plugins one).

![Before: the built-in browser turns black under the model submenu](img/paneles-negros-antes.png)

### Why it happens

1. Built-in browser pages are a native view (`WebContentsView`) that always sits above Claude's UI. So a menu can be drawn on top, the app **hides the view** and shows a **picture of the page in a `<canvas>`** inside claude.ai instead.
2. Reading that canvas's pixels (`getImageData`) gave the right image, the full GitHub page. On screen it was black.
3. The bug is in compositing the **GPU-accelerated 2D canvas** on Intel Iris graphics under Catalina: the canvas content exists, but sometimes the compositor never presents it and you see black. It's intermittent (mostly the first time that picture appears).
4. The earlier watchdog in `main-shim.js` (detect views with no frames via `requestAnimationFrame` and restart them) never fired: the renderer was painting fine, the problem was one step later, on the GPU.

### How to fix it

One line at the top of [`shims/main-shim.js`](../macos-catalina/claude-desktop/shims/main-shim.js), before the app is ready:

```js
app.commandLine.appendSwitch("disable-accelerated-2d-canvas");
```

The 2D canvas is then drawn in software and composited like the rest of the page, which always shows up. The cost is tiny: it only affects 2D `<canvas>` elements, not scrolling or video.

![After: the submenu sits on top and the page stays visible underneath](img/paneles-negros-despues.png)

To try it without rebuilding: quit Claude and run `open -a Claude --args --disable-accelerated-2d-canvas`.

This fixes the browser picture. Dialogs and menus that stayed black had a different cause: see [bug #4](#4-black-dialogs-and-menus-gradient-masks).

---

## 2. Claude Desktop 18 won't transpile: "Maximum call stack size exceeded"

**Symptom:** porting version 18.35363.2, `build.sh` printed hundreds of `FAIL … The service is no longer running` and then `fixBin anchor not found`.

**Cause:** the first real error was `RangeError: Maximum call stack size exceeded` inside esbuild-wasm. The app's new files (one is 8 MB) have such deeply nested expressions that the parser runs out of stack. esbuild-wasm spawns a child `node` process with the default stack; once it dies, every remaining file stays untranspiled and later patches can't find their code.

**Fix:** [`tools/transpile.js`](../macos-catalina/claude-desktop/tools/transpile.js) passes `--stack-size=56000` to esbuild's child process and [`build.sh`](../macos-catalina/claude-desktop/build.sh) raises the limit with `ulimit -s 65520`. Result: 999 of 999 files, no errors.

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
| `RegExp.escape`, `Promise.withResolvers`, `Promise.try`, `Error.isError`, `Map.groupBy`/`Object.groupBy`, `Array.fromAsync`, `Set` methods (`union`, `isSubsetOf`…), `Uint8Array` base64/hex | [`shims/node-shim.js`](../macos-catalina/claude-desktop/shims/node-shim.js) |
| `app.isActive()`, `WebFrameMain.isDestroyed()` | [`shims/main-shim.js`](../macos-catalina/claude-desktop/shims/main-shim.js) |
| `sharedTexture` (only used by the simulator) | Stub in [`shims/preload-shim.js`](../macos-catalina/claude-desktop/shims/preload-shim.js) |

Clicking the menu bar icon also changed (it now opens the quick window, which needs macOS 14): [`inject.js`](../macos-catalina/claude-desktop/inject.js) recognizes the new code and the click still opens the usage menu.

---

## 4. Black dialogs and menus (gradient masks)

**App:** Claude Desktop 18.35363.2 · **System:** macOS 10.15.7, Intel Iris

### What it looks like

The "New project" dialog shows its title and buttons, but the whole inside is black. Same for long scrolling menus (plugins, instructions), which show black with a gradient at the bottom.

![Before: the New project dialog with a black body](img/modal-negro-antes.png)

### Why it happens

Those areas scroll and fade at the edges with `mask-image: linear-gradient(...)` (classes like `scroll-fade-y`). On Intel Iris under Catalina the GPU composites gradient-masked layers as black. Verified live: removing the mask makes the dialog appear instantly. It isn't the canvas (bug #1) or the graphics backend: `--use-angle=gl` is still black.

### How to fix it

[`shims/main-shim.js`](../macos-catalina/claude-desktop/shims/main-shim.js) injects into every page, in an isolated world, a script that walks the stylesheets and sets `mask-image: none` only on rules whose mask is a gradient (`linear-gradient`, `radial-gradient` or the `--tw-mask-*`, `--fade`… variables). `url()` masks (icons) are left alone. A `MutationObserver` does the same for stylesheets loaded later. The only loss is the edge fade while scrolling.

![After: the full dialog with name, description and context](img/modal-negro-despues.png)

---

## 5. In full screen the title bar covers Claude's top bar

**App:** Claude Desktop (Electron 32 port) · **System:** macOS 10.15.7 with an auto-hiding menu bar

### What it looks like

With Claude in full screen, moving the pointer to the top makes macOS slide down the menu bar and a grey title bar reading "Claude". Both sit on top of Claude's own bar (sidebar toggle, back, forward…), the traffic lights are cut off and those buttons can't be clicked.

![Before: menu bar and title bar covering Claude's top bar](img/pantalla-completa-antes.png)

### Why it happens

In macOS's native full screen, Electron makes the title bar of frameless windows visible and opaque. On modern macOS that strip is transparent and the app shows through; on Catalina it's grey and covers the top ~46 px of the page.

### How to fix it

[`shims/main-shim.js`](../macos-catalina/claude-desktop/shims/main-shim.js) swaps native full screen for **simple full screen** (`setSimpleFullScreen`): the window fills the screen with no title bar, so nothing grey sits on top. Only the menu bar can show at the top, and it hides as soon as you move the pointer down, like in any app.

- `setFullScreen()` and `isFullScreen()` go through the simple version, and `enter-full-screen`/`leave-full-screen` are emitted so the app knows (View → Full Screen and ⌃⌘F keep working).
- The green button no longer opens a separate desktop: it zooms (`setFullScreenable(false)`). With an auto-hiding menu bar it fills the screen anyway.
- If anything enters native full screen, it's left and replaced by the simple one.

A first attempt moved the views down 46 px when the pointer reached the top; it left a white block and was dropped.

![After: full screen with no title bar, Claude's bar fully visible](img/pantalla-completa-despues.png)

### Side effect it also fixes

Native full screen opens a separate desktop. After every rebuild macOS asks for keychain access on launch, and that dialog got stuck on the blank desktop: Claude looked frozen (white screen, log stopped at `Starting app`). With no separate desktop, the dialog shows in front. If it happens again: ⌃→ or Mission Control, find the "Claude Safe Storage" dialog and click **Always Allow**.
