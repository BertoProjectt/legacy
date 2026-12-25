# Claude Code on an old Mac (Big Sur, Monterey, Catalina, Mojave, High Sierra)

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, checked in the files.** Claude Code asks for **macOS 13**, but it can run on older systems. Find yours in the table.

## What to do on your macOS

| macOS | What to do | Status |
|---|---|---|
| **13 Ventura or later** | The official installer, nothing else | Official |
| **12 Monterey** | The official one, no patches: `npm install -g @anthropic-ai/claude-code`. Current versions find everything they need on Monterey. Avoid 2.1.257 | 📚 Checked in the file and by [a user](https://github.com/anthropics/claude-code/issues/91381), not on our Mac |
| **11 Big Sur** | [`actualizar-claude-code.sh`](../../macos-catalina/claude-code/actualizar-claude-code.sh), on Intel and M1. The official binary misses 17 functions and the script adds them. Without it, the last version that opens is **2.1.112** | ❔ Checked in the file, untested on a Mac |
| **10.15 Catalina** | The [Catalina guide](../../macos-catalina/claude-code/README.en.md): 2.1.112, then let it update itself to the current native build with bridge dylibs | ✅ Tested with 2.1.355 and Opus 5.6, Sonnet 5.6 and Opus 5.5 |
| **10.14 Mojave** | **2.1.112** with **Node 20** installed through nvm: it misses no system function, even though its notes ask for 10.15. Older models only | ❔ Checked in the file, untested on a Mac |
| **10.13 High Sierra** | Node 18 and 20 fail (`___chkstk_darwin`) and 2.1.112 needs Node 18. You would have to build Node | ❌ Hard |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Claude Code officially needs **macOS 13.0 or later**, but on **Monterey** the official one can open as is, and on **Big Sur** it misses 17 functions that our script adds. On **macOS 10.15 Catalina** we have it running with the current official binary and Claude Opus 5.6, without upgrading the OS ([full guide](../../macos-catalina/claude-code/README.en.md)). This page covers what to do on each version older than Ventura, and what is tested and what isn't.

| Fact sheet | |
|---|---|
| Status | ✅ Catalina (tested) · 📚 Monterey, Big Sur and Mojave (checked in the official files, untested on a Mac) |
| Official requirement | macOS 13.0+ ([Claude Code docs](https://code.claude.com/docs/en/setup)) |
| Difficulty | Medium · bridge dylibs or an older JavaScript release |
| Source | Anthropic's official npm (2.1.112 and the native `@anthropic-ai/claude-code-darwin-x64` binary) |
| Security | The relinked binary loses Anthropic's signature and is signed ad-hoc on your Mac |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

### Monterey: the official one, no patches

Anthropic asks for macOS 13, but that is what it supports, not what the program needs to open. We read the official file of 21 versions, from 2.1.113 to 2.1.358, and **on Monterey only 2.1.257 fails**. You need [Node 18 or later](../node/README.en.md):

```bash
npm install -g @anthropic-ai/claude-code
claude --version
```

If you get `dyld: Symbol not found: _DNSServiceGetAddrInfoEx`, you have one of the bad versions (2.1.255 or 2.1.257). Install the current one with the same command. Anthropic doesn't support Monterey, so it can happen again. If it does, go back to the version that worked and turn updates off:

```bash
npm install -g @anthropic-ai/claude-code@2.1.355
export DISABLE_AUTOUPDATER=1
```

### Big Sur: with bridge dylibs (untested)

The script builds three small libraries with what your system lacks, downloads the **official** binary from npm, links it to them and signs it on your Mac. Since December 25, 2026 it also covers Big Sur and M1 Macs. You need Node 18 or later and Xcode's tools (`xcode-select --install`):

```bash
git clone https://github.com/BertoProjectt/legacy.git
bash legacy/macos-catalina/claude-code/actualizar-claude-code.sh
~/.local/bin/claude --version
```

It doesn't touch the system and is undone with `rm -rf ~/.local/share/claude-legacy ~/.local/bin/claude`. We checked that the libraries build for Big Sur and cover everything that is missing. **We haven't run it on a Mac with Big Sur**: if it works for you, or you get another error, open an [issue](https://github.com/BertoProjectt/legacy/issues) with `sw_vers` and the exact message.

If you'd rather not use the script, the last official version that opens on Big Sur is 2.1.112, which only accepts older models:

```bash
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6
```

### Catalina (tested)

Every detail, including the bridge dylibs and plan B, is in the [Claude Code on Catalina guide](../../macos-catalina/claude-code/README.en.md).

### Mojave: 2.1.112 with Node 20 (untested)

2.1.112 is the last version made only of JavaScript, so what matters is Node. Node 20 asks for macOS 10.15, but its file misses nothing on Mojave (Node 18 neither). It is the same as Node 22 on Catalina: its notes ask for macOS 11 and we have it tested there.

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.8/install.sh | bash
```

Open another Terminal window:

```bash
nvm install 20
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6
```

New models need the native binary, which misses 53 functions on Mojave: our bridge dylibs don't cover them all.

### High Sierra

Node 18 and Node 20 quit with `___chkstk_darwin`, and 2.1.112 doesn't accept Node 16. The practical choice is **[claude.ai](https://claude.ai) in Firefox 115 ESR** (see [browsers](../navegadores/README.en.md)).

## How many functions each macOS lacks

Every program asks the system for functions. If one is missing, macOS closes it at launch with `Symbol not found`. We compared what the official files ask for with what each macOS offers:

| Official file (Intel) | 10.13 | 10.14 | 10.15 | 11 | 12 |
|---|---|---|---|---|---|
| Claude Code 2.1.358 | 62 | 53 | 26 | 17 | **0** |
| Claude Code 2.1.257 | 57 | 48 | 23 | 17 | 2 |
| Node 20.19.6 | 3 | **0** | **0** | **0** | **0** |
| Node 18.20.8 | 3 | **0** | **0** | **0** | **0** |

The script covers Catalina's 26, and there it is tested. The table matches the failures other users have already reported: [2.1.113 on Big Sur](https://github.com/anthropics/claude-code/issues/50383), [2.1.257 on Monterey](https://github.com/anthropics/claude-code/issues/91309) and Node 18 on High Sierra. Missing no function means the program can open, not that everything has been tested.

## The error you get

The official installer (`curl -fsSL https://claude.ai/install.sh | bash`) and `npm install -g @anthropic-ai/claude-code` download a **native binary built for macOS 13**. On Monterey it should open. On Big Sur and earlier it won't start. On Catalina the error is:

```
dyld: Symbol not found: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
  Referenced from: .../claude (which was built for Mac OS X 13.0)
  Expected in: /usr/lib/libc++.1.dylib
```

On other systems the name changes:

| Message | Where | What to do |
|---|---|---|
| `Symbol not found: _ubrk_clone` | Big Sur, from 2.1.113 on | The script above, or 2.1.112 |
| `Symbol not found: _DNSServiceGetAddrInfoEx` | Monterey, with 2.1.255 or 2.1.257 | Install the current version |
| `cannot load 'claude…'` | Mojave, with any native version | 2.1.112 with Node 20 |

And if you use the last pure-JavaScript release (2.1.112) with a new model, the server answers `claude_code_version_too_old` (it wants 2.1.280 or later).

## Don't do this

- **Don't run `claude update`** or the official `install.sh` on Big Sur, Catalina or earlier: they install a binary that isn't relinked and won't start.
- **Don't disable SIP** or bypass security controls: it isn't needed.
- **Don't install Claude Code binaries from unofficial sources.** The script downloads Anthropic's npm package and makes the changes on your Mac.

## FAQ

**Which macOS version does Claude Code need?**
Officially macOS 13.0 or later. On Catalina (10.15) it works with this site's method, tested. On Monterey the official one can open unchanged, and on Big Sur it needs the bridge dylibs; we haven't tested those two.

**What is the last Claude Code version for macOS Big Sur?**
2.1.112 is the last official one that opens unchanged. From 2.1.113 on you get `Symbol not found: _ubrk_clone`. To use the current one, link it with the script on this page.

**Does the official Claude Code work on macOS Monterey?**
Anthropic doesn't support it, but 2.1.358 misses no function on Monterey and some users have it running. 2.1.257 is the exception: it quits with `_DNSServiceGetAddrInfoEx`.

**Can I use Claude Code on macOS Mojave?**
2.1.112 with Node 20, and only with older models such as Opus 4.6. We checked it by reading the files, not on a Mac with Mojave.

**Does Claude Code work with Opus 5.5 on an old Mac?**
Yes on Catalina, with the current native binary (2.1.355) linked to bridge dylibs. 2.1.112 on its own only works with older models, because the server wants 2.1.280 or later for new ones.

**What about Claude Opus 5.6 and Sonnet 5.6?**
They arrive with Claude Code 2.1.354 (December 21, 2026). On Catalina the same script from the [Catalina guide](../../macos-catalina/claude-code/README.en.md) installs it, and both are tested there with 2.1.355.

**What about the VS Code extension?**
See [VS Code on an old Mac](../vscode/README.en.md): extension 2.x ships the same macOS 13 binary.

**And the Claude Desktop app?**
See [Claude Desktop on an old Mac](../claude-desktop/README.en.md).

[← All apps by macOS version](../README.en.md)
