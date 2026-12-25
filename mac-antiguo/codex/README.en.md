# Codex CLI on an old Mac: which macOS it runs on

[Versión en español](README.md)

> **Status: 📚 reference (✅ tested on Catalina).** Whether OpenAI's **Codex CLI** runs on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**. Unlike Claude Code, its Intel binary asks for **macOS 10.12**, so it needs no patch on Catalina; on older systems the limit is Node.js.

> **On an Intel Mac?** OpenAI ends support for ChatGPT and Codex on Intel on January 15, 2027. What keeps working and what to save now: [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md).

> **Looking for the desktop app?** The ChatGPT app (now the same as the Codex app) also runs on Catalina, adapted on your Mac: [ChatGPT for Mac on Catalina](../../macos-catalina/chatgpt-actual/README.en.md), tested.

## Last Codex CLI version for each macOS

| macOS | Codex CLI | Why |
|---|---|---|
| OS X 10.11 El Capitan | ❌ | The `codex` binary asks for 10.12 |
| macOS 10.12 Sierra | ❔ Binary only, without npm | The binary asks for 10.12, but `npm install` needs Node 16, which asks for 10.13 |
| macOS 10.13 High Sierra / 10.14 Mojave | ❔ Untested, should work | Node 16 (asks for 10.13) meets `node >= 16`, and the binary asks for 10.12 |
| **macOS 10.15 Catalina** | ✅ **Works** | Tested: `npm install -g @openai/codex`, `codex login` and `codex exec` |
| macOS 11 Big Sur / 12 Monterey | ❔ Untested, should work | Nothing in the package asks for more than 10.12, except voice |
| Any macOS below 14 | ❌ Voice mode | The voice files (`codex-voice-host`, GStreamer) ask for macOS 14.0 |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Big Sur and Monterey, install it with npm as usual. On High Sierra and Mojave, install Node 16 first ([Node for each macOS](../node/README.en.md)).

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Catalina tested ([guide](../../macos-catalina/codex/README.en.md)) |
| Source | Official package `@openai/codex` from npm (the Intel binary comes in `@openai/codex-darwin-x64`) |
| How we know | The `minos` of every binary in 0.178.0, read from the files themselves, and the package's `engines` (`node >= 16`) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · codex-cli 0.175.0 · Node 22 · December 2026 |

## Install

With Node.js 16 or later:

```bash
npm install -g @openai/codex
codex --version
codex login          # you sign in yourself: ChatGPT account or API key
```

Check what the binary asks for (`minos` = minimum macOS):

```bash
otool -l "$(npm root -g)"/@openai/codex/node_modules/@openai/codex-darwin-x64/vendor/x86_64-apple-darwin/bin/codex | grep -A3 -E 'LC_VERSION_MIN|LC_BUILD_VERSION'
```

**Without npm (Sierra, untested):** the binary is inside the official package. Download it from the npm registry and run it directly:

```bash
mkdir -p ~/codex && cd ~/codex
curl -fLO https://registry.npmjs.org/@openai/codex/-/codex-0.178.0-darwin-x64.tgz
shasum codex-0.178.0-darwin-x64.tgz     # 452755e756da790652ae5cf294646734c48a53c9
tar -xzf codex-0.178.0-darwin-x64.tgz
./package/vendor/x86_64-apple-darwin/bin/codex --version
```

## FAQ

**Does Codex CLI work on macOS Catalina?**
Yes, with no patch: npm install -g @openai/codex installs the official binary, which asks for macOS 10.12. We tested signing in and codex exec on 10.15.7.

**Does Codex CLI work on Mojave or High Sierra?**
We haven't tested it, but nothing should stop it: the binary asks for 10.12 and the package needs Node 16, whose official binaries ask for 10.13.

**Why doesn't Codex voice mode work on my Mac?**
The voice files in the package ask for macOS 14.0. The rest of Codex does not use them.

**Codex or Claude Code on an old Mac?**
Codex installs as is on Catalina. Claude Code's official binary asks for macOS 13, so on Catalina it needs [bridge libraries](../../macos-catalina/claude-code/README.en.md); both work there.

## Sources

- [`@openai/codex` on npm](https://www.npmjs.com/package/@openai/codex) (0.178.0, `engines: node >= 16`) and [openai/codex](https://github.com/openai/codex)
- Checked here: `minos` of `codex`, `codex-code-mode-host` and `rg` (10.12) and of the voice files (14.0) in `@openai/codex@0.178.0-darwin-x64`; Codex 0.175.0 on macOS 10.15.7

[← Modern apps on an old Mac](../README.en.md)
