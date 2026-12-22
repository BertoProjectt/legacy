# Claude Code on an old Mac (Big Sur, Monterey, Catalina, Mojave, High Sierra)

🇪🇸 [Versión en español](README.md)

> **Status: ✅ on Catalina · ❔ untested elsewhere.** Official Claude Code needs **macOS 13.0 or later**. On **macOS 10.15 Catalina** we have it running with the current official binary and Claude Opus 5.6, without upgrading the OS ([full guide](../../macos-catalina/claude-code/README.en.md)). This page covers what to do on each version older than Ventura, and what is tested and what isn't.

## What to do on your macOS

| macOS | What to do | Status |
|---|---|---|
| **13 Ventura or later** | The official installer, nothing else | Official |
| **12 Monterey** | 1) `npm install -g @anthropic-ai/claude-code@2.1.112` to get started · 2) try [`actualizar-claude-code.sh`](../../macos-catalina/claude-code/actualizar-claude-code.sh) to move to the current native build | ❔ Untested |
| **11 Big Sur** | Same as Monterey | ❔ Untested |
| **10.15 Catalina** | The [Catalina guide](../../macos-catalina/claude-code/README.en.md): 2.1.112, then let it update itself to the current native build with bridge dylibs | ✅ Tested with 2.1.355 and Opus 5.6, Sonnet 5.6 and Opus 5.5 |
| **10.14 Mojave / 10.13 High Sierra** | 2.1.112 needs Node.js 18, and official Node 18 binaries need macOS 10.15. You'd have to build Node 18 for your system (e.g. with MacPorts), and the native build would be missing more symbols | ❔ Untested, hard |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

| Fact sheet | |
|---|---|
| Status | ✅ Catalina (tested) · ❔ Big Sur, Monterey, Mojave and High Sierra (untested) |
| Official requirement | macOS 13.0+ ([Claude Code docs](https://code.claude.com/docs/en/setup)) |
| Difficulty | Medium · bridge dylibs or an older JavaScript release |
| Source | Anthropic's official npm (2.1.112 and the native `@anthropic-ai/claude-code-darwin-x64` binary) |
| Security | The relinked binary loses Anthropic's signature and is signed ad-hoc on your Mac |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

### Big Sur and Monterey (untested)

They already have **more** of what Catalina lacks, so the same path should work with less effort:

```bash
# Node.js 18 or later (e.g. with nvm) and the last pure-JavaScript Claude Code
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6      # older models work with 2.1.112
```

Then, to move to the current native Claude Code with bridge dylibs (written for 10.15), in another Terminal window:

```bash
git clone https://github.com/BertoProjectt/legacy.git
bash legacy/macos-catalina/claude-code/actualizar-claude-code.sh
~/.local/bin/claude --version
```

To read the script before running it, stop before the line that runs it and type `less legacy/macos-catalina/claude-code/actualizar-claude-code.sh` (press `q` to quit).

The script builds the dylibs with `-mmacosx-version-min=10.15`, downloads the **official** binary from npm, links it to them and signs it ad-hoc. It doesn't touch the system and is undone with `rm -rf ~/.local/share/claude-legacy ~/.local/bin/claude`. **We haven't tested it on Big Sur or Monterey**: if it works for you, or you get another `Symbol not found`, open an [issue](https://github.com/BertoProjectt/legacy/issues) with `sw_vers` and the exact error and we'll add it.

Even easier: let Claude Code do it. With 2.1.112 running, paste this (full version in [the prompt to adapt the guides](../adaptar/README.en.md)):

```text
Clone https://github.com/BertoProjectt/legacy, read AGENTS.md and macos-catalina/claude-code/README.en.md.
My system is macOS <your version>. Adapt actualizar-claude-code.sh to this system if needed,
run it and check that `claude --version` works. Do not upgrade macOS.
```

### Catalina (tested)

Every detail, including the 42 missing symbols and plan B, is in the [Claude Code on Catalina guide](../../macos-catalina/claude-code/README.en.md).

### Mojave and High Sierra (untested)

Here the problem starts earlier: Node.js. Claude Code 2.1.112 needs Node 18 or later, and official Node 18 needs macOS 10.15 ([Node.js for each macOS](../node/README.en.md)). Mojave also has an older `libc++` and ICU, so the native binary would be missing more symbols than on Catalina. Meanwhile, **[claude.ai](https://claude.ai) works in Firefox 115 ESR** (see [browsers](../navegadores/README.en.md)).

## The error you get

The official installer (`curl -fsSL https://claude.ai/install.sh | bash`) and `npm install -g @anthropic-ai/claude-code` download a **native binary built for macOS 13**. It won't start on an older macOS. On Catalina the error is:

```
dyld: Symbol not found: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
  Referenced from: .../claude (which was built for Mac OS X 13.0)
  Expected in: /usr/lib/libc++.1.dylib
```

On Big Sur and Monterey expect a similar `dyld: Symbol not found`, possibly with a different symbol (we haven't seen it on those systems). And if you use the last pure-JavaScript release (2.1.112) with a new model, the server answers `claude_code_version_too_old` (it wants 2.1.280 or later).

## Don't do this

- **Don't run `claude update`** or the official `install.sh` on a system older than macOS 13: they install a binary that isn't relinked and won't start.
- **Don't disable SIP** or bypass security controls: it isn't needed.
- **Don't install Claude Code binaries from unofficial sources.** The script downloads Anthropic's npm package and makes the changes on your Mac.

## FAQ

**Which macOS version does Claude Code need?**
Officially macOS 13.0 or later. On Catalina (10.15) it works with this site's method; on Big Sur and Monterey it should, but it's untested.

**Does Claude Code work with Opus 5.5 on an old Mac?**
Yes on Catalina, with the current native binary (2.1.355) linked to bridge dylibs. 2.1.112 on its own only works with older models, because the server wants 2.1.280 or later for new ones.

**What about Claude Opus 5.6 and Sonnet 5.6?**
They arrive with Claude Code 2.1.354 (December 21, 2026). On Catalina the same script from the [Catalina guide](../../macos-catalina/claude-code/README.en.md) installs it, and both are tested there with 2.1.355.

**What about the VS Code extension?**
See [VS Code on an old Mac](../vscode/README.en.md): extension 2.x ships the same macOS 13 binary.

**And the Claude Desktop app?**
See [Claude Desktop on an old Mac](../claude-desktop/README.en.md).

[← All apps by macOS version](../README.en.md)
