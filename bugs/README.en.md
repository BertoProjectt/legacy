# Bugs: issues we hit and how to fix them

Bugs found while running modern apps on old systems: what they look like, why they happen and how to fix them. Each one has a screenshot, the cause and the exact fix.

[Versión en español](README.md)

| # | Bug | App | System | Status |
|---|---|---|---|---|
| 1 | [Black panels, menus and previews](#1-black-panels-menus-and-previews) | Claude Desktop | macOS 10.15 · Intel Iris | Fixed (2026-12-05) |
| 2 | [Claude Desktop 18 won't transpile: "Maximum call stack size exceeded"](#2-claude-desktop-18-wont-transpile-maximum-call-stack-size-exceeded) | Claude Desktop | macOS 10.15 | Fixed (2026-12-05) |
| 3 | [Claude Desktop 18 fails on launch: APIs missing in Electron 32](#3-claude-desktop-18-fails-on-launch-apis-missing-in-electron-32) | Claude Desktop | macOS 10.15 | Fixed (2026-12-05) |

Found another one? Open an [issue](https://github.com/BertoProyect/legacy/issues/new?labels=bug) with a screenshot, your system, the app version and what the log says.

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
