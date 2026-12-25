# Claude Code with Opus 5.6, Opus 5.5 and Sonnet 5.6 on macOS 10.15 Catalina

[Versión en español](README.md) · Another macOS version? See [Claude Code on Big Sur, Monterey, Mojave…](../../mac-antiguo/claude-code/README.en.md)

> **Status: ✅ works.** Claude Code with **Opus 5.6** in the terminal and in VS Code. Needs version **2.1.354 or later**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

**Tested on December 22, 2026: Opus 5.6 and Sonnet 5.6 work on Catalina.** They need Claude Code **2.1.354 or later**; we ran them with **2.1.355** on macOS 10.15.7, Opus 5.6 also using tools (running a command and reading its output). Run [`actualizar-claude-code.sh`](actualizar-claude-code.sh) again, check `claude --version` and launch `claude --model claude-opus-5-6` or `claude --model claude-sonnet-5-6`. If anything fails, go back to the previous one with `bash actualizar-claude-code.sh 2.1.337`.

Claude Code in the terminal and in VS Code on a Mac running macOS 10.15 Catalina, **without upgrading macOS**. Tested with **Opus 5.6**, Sonnet 5.6, Haiku 5.5 and Opus 5.5 on Claude Code **2.1.355**.

| Fact sheet | |
|---|---|
| Status | ✅ Works |
| Difficulty | Medium · bridge dylibs or version patch |
| Source | Official Anthropic npm package (2.1.112) and the official native binary from npm, relinked to the bridge dylibs on your Mac |
| Security | The relinked binary loses Anthropic's signature and is signed ad-hoc locally. The version patch may stop working without notice. |
| System | macOS 10.15.7 Catalina, Intel x86_64 |
| Version that works | **Native Claude Code 2.1.355** (tested December 22, 2026 in the terminal and in the Code tab of [Claude Desktop](../claude-desktop/README.en.md); 2.1.337 before that, and 2.1.350 [inside VS Code](../vscode-actual/README.en.md)) with bridge dylibs via [`actualizar-claude-code.sh`](actualizar-claude-code.sh) · plan B: CLI `@anthropic-ai/claude-code@2.1.112` (pure JS) with its version patched to `2.1.280` |
| Editor | VS Code 1.94.2 / 1.97.2 + Claude Code extension **1.0.31** → see [`../vscode`](../vscode/README.en.md) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

## Quick route (recommended): let Claude Code update itself

1. **Install 2.1.112** (`npm install -g @anthropic-ai/claude-code@2.1.112`). It runs as-is on Catalina and already works with older models such as **Opus 4.6** (`claude --model claude-opus-4-6`). Not Opus 5.5 or 5.6 yet: the server requires 2.1.280 for Opus 5.5 and 2.1.354 for Opus 5.6.
2. **Ask it to update itself** with [`actualizar-claude-code.sh`](actualizar-claude-code.sh): it builds the three bridge dylibs, downloads the **official** native binary from npm (`@anthropic-ai/claude-code-darwin-x64`), links it against them, signs it ad-hoc and installs `~/.local/bin/claude`. It's the real latest version, not a changed version number, and it doesn't need Claude Desktop. Tested with **2.1.355** answering with Opus 5.6 on 22 December 2026. Details in [step 5](#5-current-native-claude-code-with-bridge-dylibs).
3. **Ask it to install anything** following [AGENTS.md](../../AGENTS.md).

Steps 1–4 below are **plan B**, the first route we used: 2.1.112 with its version number changed to 2.1.280.

## Which option should I pick?

| Option | Version | Opus 5.5 | Opus 5.6 and Sonnet 5.6 | Updating | When to use it |
|---|---|---|---|---|---|
| **Current native + bridge dylibs** (recommended) | The latest (tested 2.1.355) | ✅ | ✅ From 2.1.354 | Run the script again | Almost always |
| **2.1.112 as is** | 2.1.112 | ❌ (Opus 4.6 works) | ❌ | No | To get started, or to run the script |
| **2.1.112 with a patched version** (plan B) | 2.1.112 claiming to be 2.1.280 | ✅ | ❔ Untested | No, and it may stop working | If the bridge dylibs fail |
| **claude.ai in the browser** | The web | ✅ | ✅ | Automatic | If you only want to chat, no code |

You don't need to upgrade macOS or use OpenCore Legacy Patcher. To choose between the web, the app and Claude Code, see [Claude on an old Mac](../../mac-antiguo/claude/README.en.md).

## The problem

- Since `@anthropic-ai/claude-code@2.1.114` the CLI is no longer pure JavaScript: it wraps a **native binary** built for macOS 13+. On Catalina:
  ```
  dyld: Symbol not found: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
  Referenced from: .../native-binary/claude (which was built for Mac OS X 13.0)
  Expected in: /usr/lib/libc++.1.dylib
  ```
  `npm install -g @anthropic-ai/claude-code@2.1.280` doesn't even ship `cli.js`:
  ```
  Error: claude native binary not installed.
  Either postinstall did not run (--ignore-scripts, some pnpm configs)
  or the platform-native optional dependency was not downloaded
  (--omit=optional).
  ```
- The VS Code extension `anthropic.claude-code` 2.x (e.g. 2.1.323, 2.1.325) bundles the same binary: `Claude Code process terminated by signal SIGABRT`.
- Anthropic's backend requires **CLI ≥ 2.1.280** for `claude-opus-5-5`:
  ```
  API Error: 400 {"type":"error","error":{"type":"invalid_request_error","message":"Claude Code 2.1.112 does not support this model; version 2.1.280 or newer is required. Run 'claude update', or update the Claude desktop app, then try again.","details":{"error_code":"claude_code_version_too_old"}}}
  ```

## The solution

1. **Claude Code CLI 2.1.112** (last pure-JavaScript release) with its **version strings changed to `2.1.280`**.
2. **VS Code extension 1.0.31** (last one without a native binary: it calls the `claude` on your `$PATH`).
3. **Stop everything from updating it again.**

> ⚠️ Step 1 changes the reported version to get past the `claude_code_version_too_old` check. It may stop working without notice and you should read Anthropic's terms. Step 5 (native Claude Code) changes no version.

## Step by step

### 1. Node.js

Any Node ≥ 18. The test Mac had **nvm** with Node 22 (`~/.nvm/versions/node/v22.23.4`) and **MacPorts** `nodejs20` + `npm10`. The CLI was installed in its own prefix, `~/.npm-global`.

### 2. Claude Code CLI 2.1.112 with patched version

```bash
# If you use nvm, remove any claude installed in the active version
npm uninstall -g @anthropic-ai/claude-code 2>/dev/null

# Install 2.1.112 in your global prefix (adjust to your npm prefix)
npm install -g @anthropic-ai/claude-code@2.1.112

# Locate the installed package (example with prefix ~/.npm-global)
CC_DIR="$(npm root -g)/@anthropic-ai/claude-code"

# Backup and patch: rewrite "2.1.112" strings to "2.1.280"
cp "$CC_DIR/cli.js" "$CC_DIR/cli.js.bak"
sed -i '' 's/"2\.1\.112"/"2.1.280"/g' "$CC_DIR/cli.js"
sed -i '' 's/"2\.1\.112"/"2.1.280"/g' "$CC_DIR/package.json"

claude --version
# Should print: 2.1.280 (Claude Code)
```

`cli.js` 2.1.112 contains **68** occurrences of `2.1.112`.

### 3. Make the terminal always use the patched CLI

With **nvm** there may be two `claude` and `$PATH` may pick the broken one (symptom in VS Code: some text flashes and the panel closes):

```bash
which claude    # must be the patched one, e.g. ~/.npm-global/bin/claude
npm uninstall -g @anthropic-ai/claude-code   # with nvm's Node active, if it points there
```

End of `~/.profile` on the test Mac:

```bash
# MacPorts Installer addition on 2026-11-03_at_20:12:03: adding an appropriate PATH variable for use with MacPorts.
export PATH="/opt/local/bin:/opt/local/sbin:$PATH"
# Finished adapting your PATH environment variable for use with MacPorts.

export PATH=$HOME/.npm-global/bin:$PATH

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm

# Catalina-compatible Claude Code: must come before nvm's bin
export PATH=$HOME/.npm-global/bin:$PATH
export DISABLE_AUTOUPDATER=1
export CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL=1
```

`~/.claude/settings.json`:

```json
{
  "model": "claude-opus-5-6",
  "env": {
    "DISABLE_AUTOUPDATER": "1",
    "CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL": "1"
  }
}
```

`"model": "claude-opus-5-6"` makes every new session start with Opus 5.6 (needs 2.1.354 or later; on plan B, use `claude-opus-5-5`).

> **Don't run** `claude update` or `npm install -g @anthropic-ai/claude-code` (without a version).

### 4. Pick a model: every current command

With the current native Claude Code (step 5, tested with **2.1.355**) the `/model` menu lists today's models and the short aliases work. With 2.1.112 alone, type the exact ID: its menu only knows the models of its time, and the server rejects the new ones (`claude_code_version_too_old`).

Inside Claude Code (terminal or VS Code panel):

```
/model opus                  # Opus 5.6 (from 2.1.354; Opus 5.5 before)
/model fable                 # Fable 5.2, the most capable
/model sonnet                # Sonnet 5.6 (from 2.1.354; Sonnet 5.5 before)
/model haiku                 # Haiku 5.5, the fastest and cheapest
/model opusplan              # Opus to plan, Sonnet to execute
/model claude-opus-5-5       # or any exact ID from the table
```

Note: it's `/model opus`, with a space; `/model-opus` doesn't exist.

When launching the CLI:

```bash
claude --model opus
claude --model claude-fable-5-2
ANTHROPIC_MODEL=claude-sonnet-5-5 claude
```

| Model | Exact ID | Alias | On Catalina |
|---|---|---|---|
| **Opus 5.6** | `claude-opus-5-6` | `opus` (2.1.354 or later) | ✅ Tested (2.1.355) |
| **Opus 5.5** | `claude-opus-5-5` | `opus` up to 2.1.353 | ✅ Tested (2.1.337 and 2.1.355) |
| **Fable 5.2** | `claude-fable-5-2` | `fable` | Not tested yet |
| **Sonnet 5.6** | `claude-sonnet-5-6` | `sonnet` (2.1.354 or later) | ✅ Tested (2.1.355) |
| **Sonnet 5.5** | `claude-sonnet-5-5` | `sonnet` up to 2.1.353 | Not tested yet |
| **Haiku 5.5** | `claude-haiku-5-5` | `haiku` | ✅ Tested (2.1.355) |
| Opus 4.6 | `claude-opus-4-6` | | ✅ Tested (also with 2.1.112) |

Older models you can still request by ID: `claude-fable-5-1`, `claude-opus-5`, `claude-sonnet-5`, `claude-opus-4-8`, `claude-opus-4-7`, `claude-sonnet-4-6` and `claude-haiku-4-5`. Aliases and IDs per the [official Claude Code docs](https://code.claude.com/docs/en/model-config) (December 2026); Opus 5.6 and Sonnet 5.6 per the [2.1.354 release notes](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md).

**Every model visible in `/model`** (tested with 2.1.355): the menu folds older ones under "More models". To see them all and pick with the arrow keys, add this to `~/.claude/settings.json` (make a copy first). With `replaceBuiltInOptions` the list is fixed: when a new model comes out, add it yourself or remove `modelPicker`.

```json
{
  "model": "claude-opus-5-6",
  "modelPicker": {
    "replaceBuiltInOptions": true,
    "options": [
      { "model": "claude-opus-5-6", "label": "Opus 5.6" },
      { "model": "claude-sonnet-5-6", "label": "Sonnet 5.6" },
      { "model": "claude-fable-5-2", "label": "Fable 5.2" },
      { "model": "claude-haiku-5-5", "label": "Haiku 5.5" },
      { "model": "claude-opus-5-5", "label": "Opus 5.5" },
      { "model": "claude-sonnet-5-5", "label": "Sonnet 5.5" }
    ]
  }
}
```

**Effort** (how much it thinks before answering; Opus 5.6, Opus 5.5, Fable 5.2, Sonnet 5.6, Sonnet 5.5 and Haiku 5.5 default to `medium`):

```
/effort high                 # low, medium, high, xhigh or max
/effort                      # opens the slider
```

```bash
claude --model opus --effort xhigh
```

To start every new session with a model, set `"model": "opus"` (or the exact ID) in `~/.claude/settings.json`, as in step 3.

### 5. Current native Claude Code with bridge dylibs

**Without Claude Desktop** (recommended):

```bash
git clone https://github.com/BertoProjectt/legacy.git
bash legacy/macos-catalina/claude-code/actualizar-claude-code.sh        # latest
bash legacy/macos-catalina/claude-code/actualizar-claude-code.sh 2.1.337 # or a specific one
```

It puts the dylibs in `~/.local/share/claude-legacy/lib/`, the binary in `~/.local/share/claude-legacy/<version>/claude` and a link at `~/.local/bin/claude`. To update later, run the script again (don't use `claude update`). To undo: `rm -rf ~/.local/share/claude-legacy ~/.local/bin/claude`.

**With the Claude Desktop port** (how we first set it up):

The **Code** tab of the [Claude Desktop port](../claude-desktop/README.en.md) downloads the current official Claude Code to `~/Library/Application Support/Claude/claude-code/<version>/<hash>/claude.app` — a macOS 13 binary that dies with `dyld: Symbol not found` on Catalina. How it runs anyway:

1. **Bridge dylibs** ([`../claude-desktop/compat/`](https://github.com/BertoProjectt/legacy/tree/main/macos-catalina/claude-desktop/compat)), built by `build.sh` into `/Applications/Claude.app/Contents/Frameworks/cc-compat/`. Each **re-exports** the system library and adds only what's missing (37 symbols for 2.1.330; 2.1.337 asked for 5 more: the vtable and VTT of `basic_ostringstream<char>` and the atomic waits `__libcpp_atomic_wait`, `__libcpp_atomic_monitor` and `__cxx_atomic_notify_all`):
   - `libcxxCompat.dylib` → `/usr/lib/libc++.1.dylib` + `std::basic_stringbuf` / `basic_stringstream` instantiations.
   - `libSystemCompat.dylib` → `/usr/lib/libSystem.B.dylib` + `__ulock_wait2`, `posix_spawn_file_actions_addfchdir`, `preadv`/`pwritev` (and `2` variants).
   - `libicuCompat.dylib` → `/usr/lib/libicucore.A.dylib` + newer ICU functions (`ucal_getHostTimeZone`, `ulistfmt_openForType`, `unumrf_*`, `udtitvfmt_formatCalendarToResult`, `uplrules_selectForRange`…) plus a fix for `unumf_openForSkeletonAndLocale` ([`numskel.h`](../claude-desktop/compat/numskel.h)): it translates ICU 67+ number skeletons to Catalina's ICU 64; without it `toLocaleString` throws.
2. **Automatic binary rewrite** (`__ccFixBin` in `shims/node-shim.js`): right after download, `install_name_tool -change` to the bridge dylibs + ad-hoc re-signing, so every new version works by itself.
3. zstd (`fzstd`) and `fs.glob` polyfills to unpack `claude.app.tar.zst`.

It also works in the terminal:

```bash
CC=$(ls -d ~/Library/Application\ Support/Claude/claude-code/*/*/claude.app/Contents/MacOS/claude | tail -1)
"$CC" --version          # for example, 2.1.355 (Claude Code)
alias claude-new="\"$CC\""
```

## Problems we hit

| Symptom | Cause | Fix |
|---|---|---|
| `{"error_code":"claude_code_version_too_old"}` | Server requires CLI ≥ 2.1.280 | Version patch (step 2) |
| `dyld: Symbol not found: __ZTVNSt3__115basic_stringbuf…` | Native binary for macOS 13 | CLI 2.1.112 (JS) or bridge dylibs (step 5) |
| `Error: claude native binary not installed` | `npm i -g …@2.1.280` on Catalina has no `cli.js` | Don't install ≥ 2.1.114 via npm |
| VS Code: text flashes and the panel closes | `$PATH` finds nvm's broken `claude` | Remove it from nvm, put `~/.npm-global/bin` first |
| "It worked last night, not this morning" (`dyld` again in VS Code) | The CLI reinstalls extension 2.x when it connects to VS Code | `autoInstallIdeExtension: false` + `CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL=1` ([`../vscode`](../vscode/README.en.md)) |
| `Permission to use Bash has been denied because Claude Code is running in don't ask mode` | `defaultPermissionMode: dontAsk` | `/config` → `default` or `acceptEdits`, `claude --permission-mode default`, or `Shift+Tab` |
| `ERROR Failed to initialize NumberFormat` at startup (e.g. `claude --continue`) | Catalina's ICU 64 does not understand the number skeletons Claude Code asks for (`integer-width/*`, ICU 67+). Not locale-related: changing `LANG`/`LC_ALL` does not help | `git pull` the repo and re-run `actualizar-claude-code.sh` (fixed 2026-12-14) |
| `claude` opens an old version although `~/.local/bin/claude` is the new one | Another `claude` comes first in `$PATH` (nvm or `~/.npm-global/bin`), or a script of yours finds it with `command -v claude` | `type -a claude` lists them all in order. Put `export PATH="$HOME/.local/bin:$PATH"` at the **end** of `~/.profile` (after nvm) and `~/.zshrc`, use the full path `$HOME/.local/bin/claude` in your scripts and open a new terminal |
| `/model` shows `cc-update-required-1` as a "Custom model", and it is the default | A placeholder that is not a real model was saved in `~/.claude/settings.json` | Change `"model"` to `"claude-opus-5-6"` in that file, or pick another one in `/model` |
| Claude Code UI is in English | No official UI language setting | Answers can be in your language via `~/.claude/CLAUDE.md` |

## Revert

```bash
CC_DIR="$(npm root -g)/@anthropic-ai/claude-code"
mv "$CC_DIR/cli.js.bak" "$CC_DIR/cli.js"
# or a clean reinstall (careful: @latest won't run on Catalina)
npm install -g @anthropic-ai/claude-code@2.1.112
```

## FAQ

**Can Claude Code run on macOS Catalina?**
Yes. The official build needs macOS 13, but on macOS 10.15.7 Catalina the official native binary (tested with 2.1.355, December 2026) runs relinked to three bridge dylibs that [`actualizar-claude-code.sh`](actualizar-claude-code.sh) builds on your own Mac, and it answers with Claude Opus 5.6. No macOS upgrade, no SIP changes.

**Why does Claude Code fail with "dyld: Symbol not found" on Catalina?**
Since 2.1.114 the npm package wraps a native binary built for macOS 13 that uses system and C++ library symbols missing on 10.15. The bridge dylibs from [step 5](#5-current-native-claude-code-with-bridge-dylibs) provide them.

**What does "claude_code_version_too_old" mean?**
The server rejects old CLI versions for the newest models: 2.1.112 still runs on Catalina as pure JavaScript and works with Opus 4.6, but Opus 5.5 needs 2.1.280 or later. The quick route above installs the real current version.

**Do Claude Opus 5.6 and Sonnet 5.6 work on macOS Catalina?**
Yes. Tested on December 22, 2026 on macOS 10.15.7 with Claude Code 2.1.355; Opus 5.6 also running commands through its tools. They need 2.1.354 or later: run [`actualizar-claude-code.sh`](actualizar-claude-code.sh) again and launch `claude --model claude-opus-5-6` or `claude --model claude-sonnet-5-6`.

**How do I switch models in Claude Code (Opus 5.6, Opus 5.5, Fable 5.2, Sonnet 5.6, Haiku 5.5)?**
Type `/model opus`, `/model fable`, `/model sonnet` or `/model haiku`, or launch `claude --model claude-opus-5-6`. With 2.1.112 you must use the exact ID and only older models work; with the native Claude Code from step 5 you can use every model your version knows (Opus 5.6 and Sonnet 5.6 from 2.1.354). The full list is in [step 4](#4-pick-a-model-every-current-command).

**Does Claude Code work inside VS Code on Catalina?**
Yes, with VS Code 1.94.2 or 1.97.2 and the Claude Code extension 1.0.31, the last one without a native binary. See the [VS Code guide](../vscode/README.en.md).

**What is the last Claude Code version that works on Catalina?**
With this guide's bridge dylibs the official native binary runs (tested with 2.1.355 in the terminal and 2.1.350 inside VS Code, December 2026), and you can re-run the script to update. Without that fix, the last one that starts as-is is 2.1.112.

**How do I install Claude Code on an old Mac with Catalina?**
Install 2.1.112 with `npm install -g @anthropic-ai/claude-code@2.1.112` (it runs as is) and run [`actualizar-claude-code.sh`](actualizar-claude-code.sh), which installs the current version in `~/.local/bin/claude`. You need Node.js 18 or later and the Xcode Command Line Tools.

**Do I have to upgrade macOS to use Claude Code?**
No. This guide works on macOS 10.15.7 without upgrading, without OpenCore and without disabling SIP.

**Does Claude Code run on Big Sur, Monterey or Mojave?**
We haven't tested it. On Monterey the official one should open unchanged, on Big Sur the same script applies, and on Mojave 2.1.112 should open with Node 20. What we know about each system is in [Claude Code on an old Mac](../../mac-antiguo/claude-code/README.en.md).
