# Codex CLI on an old Mac: which macOS it runs on

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** Codex CLI runs on Catalina **without patches**. Mojave and High Sierra need an earlier version.

> **On an Intel Mac?** OpenAI ends support for ChatGPT and Codex on Intel on January 15, 2027. What keeps working and what to save now: [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md).

> **Looking for the desktop app?** The ChatGPT app (now the same as the Codex app) also runs on Catalina, adapted on your Mac: [ChatGPT for Mac on Catalina](../../macos-catalina/chatgpt-actual/README.en.md), tested.

## Last Codex CLI version for each macOS

| macOS | Codex CLI | Why |
|---|---|---|
| OS X 10.11 El Capitan | ❌ | The `codex` binary asks for 10.12 |
| macOS 10.12 Sierra | ❔ **0.94.0**, binary only, without npm | Later ones use functions Sierra lacks, and `npm install` needs Node 16, which asks for 10.13 |
| macOS 10.13 High Sierra | ❔ **0.94.0** (February 2026) | Last one that misses no system function. With Node 16. Untested |
| macOS 10.14 Mojave | ❔ **0.152.1** | Last one that misses no system function. From 0.153 on it asks for Catalina functions. Untested |
| **macOS 10.15 Catalina** | ✅ **Works** | Tested: `npm install -g @openai/codex`, `codex login` and `codex exec` |
| macOS 11 Big Sur / 12 Monterey | 📚 Current | 0.180.0 misses nothing on these systems, except voice. Untested on a Mac |
| Any macOS below 14 | ❌ Voice mode | The voice files (`codex-voice-host`, GStreamer) ask for macOS 14.0 |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Big Sur and Monterey, install it with npm as usual. On Mojave and High Sierra you have to pin an earlier version, because the current one asks for Catalina functions even though its file says 10.12.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Whether OpenAI's **Codex CLI** runs on **OS X 10.11 El Capitan, macOS 10.12 Sierra, 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur and 12 Monterey**. Unlike Claude Code, its Intel binary asks for **macOS 10.12**, so it needs no patch on Catalina; on Mojave and High Sierra you need an earlier version.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ Catalina tested ([guide](../../macos-catalina/codex/README.en.md)) |
| Source | Official package `@openai/codex` from npm (the Intel binary comes in `@openai/codex-darwin-x64`) |
| How we know | The `minos` of every binary, the system functions each version asks for, read from the files themselves, and the package's `engines` (`node >= 16`) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · codex-cli 0.175.0 · Node 22 · December 2026 |

</details>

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
curl -fLO https://registry.npmjs.org/@openai/codex/-/codex-0.94.0.tgz
shasum codex-0.94.0.tgz     # 97945e40b68fa01b0ec6ce1fc7774e1be9485ef7
tar -xzf codex-0.94.0.tgz
./package/vendor/x86_64-apple-darwin/codex/codex --version
```

## Install a specific version on Mojave or High Sierra

Codex's file says it accepts macOS 10.12, but that isn't enough: from 0.153 on it uses functions that only exist on Catalina (`posix_spawn_file_actions_addchdir_np` and, from 0.155, `kSecUseDataProtectionKeychain`), and without them it fails. We read more than 80 versions to find the last one that fits.

On Mojave, with [Node 20](../node/README.en.md):

```bash
npm install -g @openai/codex@0.152.1
codex --version
```

On High Sierra, with Node 16:

```bash
npm install -g @openai/codex@0.94.0
codex --version
```

If Codex asks you to update to use a model, pick another one with `codex --model`. We haven't tested it on a Mac with these systems: if you do, tell us in an [issue](https://github.com/BertoProjectt/legacy/issues).

## FAQ

**Does Codex CLI work on macOS Catalina?**
Yes, with no patch: npm install -g @openai/codex installs the official binary, which asks for macOS 10.12. We tested signing in and codex exec on 10.15.7.

**Does Codex CLI work on Mojave or High Sierra?**
Not the current version: it uses functions that arrived with Catalina. The last one that avoids them is 0.152.1 on Mojave and 0.94.0 on High Sierra. The newest models may require a more recent Codex. We checked it in the files, not on a Mac.

**Why doesn't Codex voice mode work on my Mac?**
The voice files in the package ask for macOS 14.0. The rest of Codex does not use them.

**Codex or Claude Code on an old Mac?**
Codex installs as is on Catalina. Claude Code's official binary asks for macOS 13, so on Catalina it needs [bridge libraries](../../macos-catalina/claude-code/README.en.md); both work there.

## Sources

- [`@openai/codex` on npm](https://www.npmjs.com/package/@openai/codex) ( `engines: node >= 16`) and [openai/codex](https://github.com/openai/codex)
- Checked here: `minos` of `codex`, `codex-code-mode-host` and `rg` (10.12) and of the voice files (14.0) in 0.178.0; functions requested by more than 80 versions, from 0.20.0 to 0.180.0, compared with those of each macOS (libSystem, Security and CoreFoundation); Codex 0.175.0 on macOS 10.15.7

[← Modern apps on an old Mac](../README.en.md)
