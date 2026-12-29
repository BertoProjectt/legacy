# Node.js on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** The last **Node.js** for your macOS. Claude Code, Codex and almost everything on `npm` need it.

## Last Node.js version for each macOS

| macOS | Newest Node line (official minimum) | In practice |
|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **Node 14** (needs 10.11) | ❔ Untested. Node 14 is end of life |
| macOS 10.13 High Sierra | **Node 16** (needs 10.13) | Node 18 and 20 quit with `___chkstk_darwin` |
| macOS 10.14 Mojave | **Node 16** (needs 10.13) | ❔ **Node 20 should open**: its file misses no function on Mojave. Untested |
| **macOS 10.15 Catalina** | **Node 20** (needs 10.15) | ✅ **Node 22 runs too** (tested with 22.23.4 via nvm), even though its notes say 11.0 |
| macOS 11 Big Sur | **Node 22 / 23** (need 11.0) | From the official notes |
| macOS 12 Monterey | **Node 22 / 23** (need 11.0) | From the official notes |
| macOS 13.5 or later | Current (24 and later need 13.5) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, install **Node 22** (LTS): it's what we use for [Claude Code](../../macos-catalina/claude-code/README.en.md) and [Codex CLI](../../macos-catalina/codex/README.en.md). On Big Sur and Monterey, Node 22 is also the right line. Node 24 and later ask for macOS 13.5.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Node.js** runs on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**, from Node's official build requirements, and what actually runs on Catalina. Node is what Claude Code, Codex CLI and most `npm` tools need.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Node 22 and Node 20 tested on Catalina |
| Source | `BUILDING.md` of each Node.js release (official binaries, x64) |
| Security | Lines past their end of life get no patches: use the newest line your Mac accepts |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · Node 22.23.4 (nvm) and MacPorts `nodejs20` · December 2026 |

</details>

## How to install a specific Node line

With **nvm** (no admin password, installs into your home folder):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.8/install.sh | bash
# open a new Terminal window, then:
nvm install 22        # Catalina, Big Sur, Monterey
# nvm install 20      # Mojave (or 16, the official one)
# nvm install 16      # High Sierra
node -v
```

Or with **MacPorts** (Catalina tested): `sudo port install nodejs20 npm10`.

Don't use the `.pkg` installer from nodejs.org's front page: it is always the current version, which asks for macOS 13.5.

`npm` modules that compile (with `node-gyp`) need your system's Xcode Command Line Tools: see [which Xcode runs on each macOS](../xcode/README.en.md).

## Why the current Node won't install

Since **Node 24**, the official macOS binaries are built for **macOS 13.5** or later. Node 22 asks for 11.0 and Node 18/20 for 10.15. If you run a newer `node` than your Mac supports you get errors like `dyld: Symbol not found` or *"built for Mac OS X 13.5"*.

**On an old Windows PC?** See the [last Node.js for Windows 7 and 8.1](../../windows-antiguo/programar/README.en.md).

## FAQ

**What is the last Node.js for macOS Catalina?**
Officially Node 20, which asks for macOS 10.15. In practice Node 22 also runs on Catalina: we use 22.23.4, installed with nvm, for Claude Code and Codex CLI.

**What is the last Node.js for Mojave or High Sierra?**
Officially Node 16 on both. On Mojave, the files of Node 18.20.8 and 20.19.6 ask for no missing function, so they should open if you install them with nvm, even though their notes say 10.15. On High Sierra they quit with `___chkstk_darwin`. Node 22 opens on neither. We checked it in the files, not on a Mac.

**What Node.js works on Big Sur and Monterey?**
Node 22, an LTS line, whose official binaries ask for macOS 11.0. From Node 24 they ask for macOS 13.5.

**Why does the nodejs.org installer fail on my old Mac?**
Because the front page always offers the current version, which needs macOS 13.5. Install an older line with nvm or MacPorts as shown above.

## Sources

- [Node.js BUILDING.md](https://github.com/nodejs/node/blob/main/BUILDING.md#platform-list): supported macOS for each line (checked on the tags v14.21.3, v16.20.2, v18.20.8, v20.20.2, v22.24.0 and v24.24.0)
- [Node.js release schedule](https://nodejs.org/en/about/previous-releases)
- Checked here: Node 22.23.4 (nvm) and `nodejs20` (MacPorts) on macOS 10.15.7

[← Modern apps on an old Mac](../README.en.md)
