# Claude Desktop on an old Mac (Big Sur, Monterey, Catalina, Mojave)

[Versión en español](README.md)

> **Status: ✅ on Catalina · ❔ untested on Big Sur and Monterey · ❌ on Mojave and High Sierra.** The official app needs **macOS 13**. On Catalina it works with [our guide](../../macos-catalina/claude-desktop/README.en.md).

> **Prefer its original Electron?** The port runs 19.56. Version 19.39 also works with its Electron 45, which still gets security patches, but without computer use: [Claude Desktop with its original Electron](../../macos-catalina/claude-desktop-actual/README.en.md), tested.

## What to expect on your macOS

| macOS | What to do | Status |
|---|---|---|
| **13 Ventura or later** | The official app | Official |
| **12 Monterey** | The Catalina port ([`setup.sh`](../../macos-catalina/claude-desktop/setup.sh)) should work: Electron 32 runs on macOS 10.15 or later | ❔ Untested |
| **11 Big Sur** | Same as Monterey | ❔ Untested |
| **10.15 Catalina** | The [Catalina guide](../../macos-catalina/claude-desktop/README.en.md) | ✅ Tested |
| **10.14 Mojave / 10.13 High Sierra** | Electron 32 won't start (Electron 27 and later need 10.15). It would have to be ported to Electron 26 (Chrome 116, Node 18), a much bigger code gap. Use [claude.ai](https://claude.ai) in Firefox 115 ESR | ❌ No port |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The official Claude app for Mac needs **macOS 13 (Ventura) or later**. On **macOS 10.15 Catalina** we have it running, with the internal browser, Code tab, notifications and computer use, rebuilt on Electron 32 on your own Mac ([full guide](../../macos-catalina/claude-desktop/README.en.md)). Here is what to expect on each macOS version.

| Fact sheet | |
|---|---|
| Status | ✅ Catalina (tested) · ❔ Big Sur and Monterey (untested) · ❌ Mojave and High Sierra |
| Official requirement | macOS 13 (Ventura) or later ([Claude Help Center](https://support.claude.com/en/articles/10065433-install-claude-desktop)) |
| Difficulty | Rebuild · Electron 32 + polyfills, fully automated by `setup.sh` |
| Source | The official app, downloaded by the script and rebuilt on your Mac. Nothing is redistributed. |
| Security | Electron 32 no longer gets security patches. Local signature. Use it with trusted accounts and sites. |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · Claude Desktop 19.56994.1 · December 2026 |

</details>

### Install the port (tested on Catalina; untested on Big Sur and Monterey)

You need Xcode Command Line Tools (`xcode-select --install`), Node.js 18 or later and about 3 GB free.

```bash
git clone https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/claude-desktop
./setup.sh
```

To read the scripts before running them, stop before the line that runs them and type `less setup.sh build.sh update.sh` (press `q` to quit).

`setup.sh` downloads Electron 32.3.3 from GitHub and the latest **official** Claude Desktop, rebuilds it and installs it in `/Applications/Claude.app` with automatic updates turned off. To update it later, run `./update.sh`. Every detail, the first launch (keychain, Accessibility and Screen Recording permissions) and the known issues are in the [Catalina guide](../../macos-catalina/claude-desktop/README.en.md) and in [bugs](../../bugs/README.en.md).

We **haven't tested** it on Big Sur or Monterey. Best is to let Claude Code adapt it to your system with [this prompt](../adaptar/README.en.md) (replace `<app>` with `claude-desktop`). If you try it, open an [issue](https://github.com/BertoProjectt/legacy/issues) with `sw_vers` and what happened, whether it works or not.

### Mojave and High Sierra

There is no port. Electron 32 needs macOS 10.15, and the last Electron for 10.13/10.14 is 26: the current app uses JavaScript, Node and Electron APIs that are too new for that jump. The practical option is **[claude.ai](https://claude.ai) in Firefox 115 ESR**, which gets security patches until March 2027 (see [browsers](../navegadores/README.en.md)).

## Why the official app won't open

The official app is built on **Electron 45**, which needs macOS 13, plus a native Swift add-on (`@ant/claude-swift`) built for macOS 13. So on any macOS older than Ventura, macOS warns that the app needs a newer system, or the app quits right after launch.

The port swaps only the engine: the **same app code** on **Electron 32.3.3**, transpiled for its Chrome 128 / Node 20, with polyfills for the missing APIs and a JavaScript stand-in for the Swift add-on.

The last Electron that runs on each system is in [Electron for each macOS](../electron/README.en.md).

## What works in the port (Catalina)

- Chat and projects, with your normal account.
- **Code tab** with the current native Claude Code (relinked to bridge dylibs).
- **Internal browser** (browse, read the page, clicks, forms, screenshots).
- **Notifications** and **computer use**.
- **Menu bar menu** with the 5-hour and weekly limits.

## FAQ

**Which macOS does Claude Desktop need?**
Officially macOS 13 (Ventura) or later. On Catalina it works rebuilt on Electron 32.

**Can I use Claude on an old Mac without the app?**
Yes: [claude.ai](https://claude.ai) in the browser. On Big Sur, Chrome 138; on Monterey, Chrome 150; on any macOS from 10.15, current Firefox; on Mojave and High Sierra, Firefox 115 ESR.

**Is it the official app?**
It's the official app code, downloaded by you from Anthropic, but run on an older Electron and signed on your Mac. It is not a version Anthropic supports.

**What about Claude Code?**
See [Claude Code on an old Mac](../claude-code/README.en.md).

[← All apps by macOS version](../README.en.md)
