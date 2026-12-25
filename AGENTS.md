# AGENTS.md — instructions for any AI agent

This repository documents how to run **modern apps on old operating systems without upgrading them**: currently **macOS 10.15 Catalina** on an Intel Mac (2013, no T2/Secure Enclave), and soon **EducaandOS** (Linux for schools). Every guide is written from a real, tested installation and includes every command and script used.

This is the **universal** instruction file: it is written for whatever AI agent or assistant the user has. Most coding agents read `AGENTS.md` on their own; the others get it from the file listed below.

| Agent | What it reads in this repo |
|---|---|
| Codex (OpenAI) | [`AGENTS.override.md`](https://github.com/BertoProjectt/legacy/blob/main/AGENTS.override.md), the Codex version of this file (Codex reads it in place of `AGENTS.md`) |
| Claude Code | [`CLAUDE.md`](https://github.com/BertoProjectt/legacy/blob/main/CLAUDE.md), which sends it here |
| Gemini CLI | [`GEMINI.md`](https://github.com/BertoProjectt/legacy/blob/main/GEMINI.md), which imports this file |
| GitHub Copilot, Cursor, Jules, Aider, Windsurf, Zed and other agents that support [agents.md](https://agents.md) | This file |
| Chat assistants without a terminal (ChatGPT, Gemini or Claude on the web, Copilot chat…) | This file, if the user pastes it or its link: follow "If you cannot run commands" below |

> **Other systems.** The method is not Catalina-specific. If the user is on another old OS (older macOS, old Linux, Windows 7/8, school machines), apply the same steps from `macos-catalina/README.en.md` ("Recurring techniques") to their system, adapting the tools (e.g. `ldd`/`objdump` and glibc versions on Linux, `dumpbin` and the Windows API level on Windows). Document the result as a new `<system>/<app>/` folder.

> Respond to the user in their language. The docs are in Spanish (`README.md` in each app folder) with an English copy (`README.en.md`). The root `README.md` is English and `README.es.md` is Spanish. The same guides are published at https://legacy.bertoproject.com (link the page you used, so the user gets the current tested steps).

## Start here

1. **Check the system** before anything else: `sw_vers` and `uname -m` on macOS (Linux: `/etc/os-release`, `ldd --version`; Windows: `winver`). Tell the user in one line what you found.
2. **Find the guide** for the app they want: `macos-catalina/<app>/README.en.md` if they are on Catalina, otherwise the matching page in `mac-antiguo/` and the section "When the user's system is not Catalina" below.
3. **Explain each step in one line before you run it** (most users of this repo are not technical), then follow the guide and the rules below.

## If the user wants Claude Code on an old Mac

The tested flow on macOS 10.15:

1. They install a Claude Code that runs on their system. On macOS 10.15 that is `@anthropic-ai/claude-code@2.1.112` (pure JS). It works with older models such as `claude-opus-4-6`; the server rejects newer models below 2.1.280 (`claude_code_version_too_old`).
2. **Upgrade it to the current native binary**: read [`macos-catalina/claude-code/actualizar-claude-code.sh`](macos-catalina/claude-code/actualizar-claude-code.sh), explain in one line what it does, and run it. It builds the bridge dylibs from `macos-catalina/claude-desktop/compat/`, downloads the official native binary from npm (`@anthropic-ai/claude-code-darwin-x64`), relinks it with `install_name_tool`, signs it ad-hoc and installs `~/.local/bin/claude`. Then check `~/.local/bin/claude --version` and tell the user to open a new terminal and run `claude --model opus` (the current Opus: 5.6 from Claude Code 2.1.354, 5.5 before; tested on Catalina with 2.1.355 and Opus 5.6). If it fails, fall back to the version patch described in `macos-catalina/claude-code/README.en.md` (plan B). If you are Claude Code yourself, this is you upgrading yourself.
3. Then install whatever the user asks for, following the rules below and the matching guide.

Never run `claude update` or the official `install.sh` on Catalina: they fetch a binary that is not relinked and crashes with `dyld: Symbol not found`.

## If you cannot run commands (chat assistants)

If you are a chat assistant without access to the user's terminal, you can still follow this method: the user runs the commands and you read the results.

1. Open or ask for the matching guide on https://legacy.bertoproject.com (or in this repo) and use its exact commands and scripts. Do not rewrite the scripts from memory: link the guide and its script.
2. Give **one command at a time**, say in one line what it does, and ask the user to paste the output before the next step. Start with `sw_vers` and `uname -m`.
3. Tell the user where to type it (Terminal on macOS) and what success looks like.
4. Never ask the user to paste passwords, API keys, tokens or login files. When a command needs `sudo`, tell them they will type their password in their own Terminal, and that it is not shown on screen.
5. If the output shows an error, quote the exact error, look for it in the guide's problems table, and only then suggest the next step.

## When the user's system is not Catalina (adapt, don't copy)

Most guides here are tested only on macOS 10.15. If the user is on another system (macOS 10.13/10.14/11/12, old Linux, Windows 7/8…), do not run the Catalina scripts blindly. Adapt them:

1. **Identify the system**: `sw_vers`, `uname -m` (Linux: `/etc/os-release`, `ldd --version`; Windows: `winver`). Read [`mac-antiguo/README.en.md`](mac-antiguo/README.en.md) for what is known about that version, and the matching `mac-antiguo/<app>/` page.
2. **Read the Catalina guide for the app** and list what each step assumes about 10.15 (minimum versions, `-mmacosx-version-min=10.15`, paths, Electron/Node versions, missing symbols).
3. **Re-check on this system** what the app really needs (`LSMinimumSystemVersion`, `minos`, `otool -L`). For bridge dylibs, work out the missing symbols *for this system*: run the binary and read the `dyld: Symbol not found` error, or compare `nm -u <binary>` with what the system exports. From Big Sur on, system libraries live in the dyld shared cache, not on disk: compare against the SDK stubs in `$(xcrun --show-sdk-path)/usr/lib/*.tbd`. Keep only the symbols that are really missing (don't shadow ones the system already has) and set `-mmacosx-version-min` to the user's version.
4. **For Electron apps**, use the newest Electron that supports the system (10.11/10.12 → 19, 10.13/10.14 → 26, 10.15 → 32, 11 → 37, 12 → 43; see `mac-antiguo/electron/`, checking Electron's release notes) and transpile to its Chrome/Node versions.
5. **Copy scripts to a new folder before changing them**; never edit the Catalina ones in place for another system. Back up, verify signatures and block auto-updates as usual.
6. **Report honestly**: what worked, the exact errors, and what is still untested. Offer to write it up as `<system>/<app>/README.md` + `README.en.md` (e.g. `macos-big-sur/claude-code/`) and to update the ❔ cells of the table in `mac-antiguo/README*.md`, then to open an issue or pull request.

The user-facing prompt for this is in [`mac-antiguo/adaptar/README.en.md`](mac-antiguo/adaptar/README.en.md).

## Layout

```
README.md / README.es.md          landing page (EN / ES), SEO-oriented, links to every guide
<system>/README.md (+ .en.md)     system overview: hardware, app table, recurring techniques
<system>/<app>/README.md (+ .en.md)  one app = one folder: status, versions, problem, solution,
                                   step-by-step commands, problems table, how to revert, history
<system>/<app>/*.sh|*.py|*.js|…   the exact scripts used (generic paths, no personal data)
macos-catalina/claude-desktop/    full port of Claude Desktop to Electron 32 (setup.sh, build.sh,
                                   update.sh, inject.js, shims/, compat/ bridge dylibs, icon/, signing/)
mac-antiguo/                       cross-version reference: last working version of each app on macOS
                                   10.13–12 (ia/, claude/, claude-code/, claude-desktop/, navegadores/, vscode/, spotify/), with
                                   official sources; marks what is untested. Update it when a guide adds data
                                   for another macOS version. FAQ JSON-LD comes from _data/faq.yml
                                   (regenerate with `python3 _tools/genfaq.py`).
                                   adaptar/ has the prompt that adapts a Catalina guide to another system.
educaandos/                        Linux (EducaandOS) section, template to be filled in
AGENTS.md                         universal agent instructions (this file); AGENTS.override.md is the
                                   Codex version, CLAUDE.md (Claude Code) and GEMINI.md (Gemini CLI) point here
CONTRIBUTING.md                   app template and rules
_tools/                           genfaq.py (FAQ JSON-LD from each page's FAQ section) and genfechas.py
                                   (page dates from git). Run both after editing guides. og.mjs makes the share images in assets/og (run it for new pages). revisar.py checks the built site
                                   and the scripts (broken links, SEO, syntax); GitHub runs it on every push.
_includes/css/ and assets/*.js    styles and scripts. The CSS goes inside each page; assets/guia.js (guides) and assets/inicio.js
                                   (home pages) join the scripts when the site is built. Edit the separate files, never add a
                                   script or stylesheet from another domain, and don't measure the layout while a page loads.
```

## Rules when helping a user install something on an old machine

1. **Never upgrade the operating system** and never suggest OpenCore Legacy Patcher as the fix. Patch the app, find an older compatible version, or fill in the missing APIs. Keep trying until it works.
2. **Never bypass security controls**: no disabling SIP, no faking Secure Enclave keys, no cracking licences, no binaries from untrusted sources. Verify code signatures (`codesign -dvv`, `codesign --verify --strict`).
3. **Check before acting**: `sw_vers`, `uname -m`, the app's `LSMinimumSystemVersion`, `otool -l <binary> | grep -A3 LC_BUILD_VERSION` (`minos`), `otool -L <binary>` (frameworks such as `UniformTypeIdentifiers`/`AVFAudio` mean macOS 11+).
4. **Read the matching guide first** (`<system>/<app>/README.md`). It lists versions that work, versions that do not, and known errors.
5. **Always block auto-updates** after installing an old version (see each guide), otherwise it will update itself into a version that does not launch.
6. **Back up before overwriting** (`.bak` copies of configs, move old apps to the Trash instead of `rm -rf`).
7. On macOS Catalina: Homebrew is not available — use **MacPorts**; for Python use **uv** (Python 3.12); system `curl`/Python have **no TLS 1.3**; `pgrep` may not see some processes (use `ps -axo pid=,args=`); launchd cannot access `~/Desktop`.

## Rules when editing this repository

- Every guide starts with **one short status sentence** (two lines at most) and, right under it, a folded `<details class="ficha" markdown="1">` block holding everything else: longer context and the **fact sheet** table (on `mac-antiguo/<app>/` pages, the table with the last version for each macOS goes first and the fact sheet closes that section): status (✅ works / ⚠️ partial / ❌ did not work / 📚 reference), difficulty (easy / medium / rebuild, and whether it needs ad-hoc signing or bridge dylibs), source (official binary, old official release, local rebuild or third party), security implications, and "tested on" (machine, OS version, month and year). Never redistribute binaries: scripts download from official sources and make the changes on the user's machine. Cosmetic extras (new icons, looks) are always **optional**: the script asks first, the default is to leave the app as it is, and the section title ends in `(opcional)` / `(optional)`, which the website shows as a badge. Technical words that need explaining go in `_data/glosario.yml`: the website adds a "?" next to them. New apps in `_data/apps.yml` show up in the search box by themselves; other pages go in `_data/buscar.yml`.
- One app = one folder, using the template in [CONTRIBUTING.md](https://github.com/BertoProjectt/legacy/blob/main/CONTRIBUTING.md). Update both `README.md` (ES) and `README.en.md` (EN), plus the app tables in the system README and in the root READMEs.
- Document **everything**: failed attempts, exact error messages (they are what people search for), versions, URLs, and the exact commands. Do not invent results; mark untested steps as untested.
- **No emojis on the website.** In Markdown use only the status marks listed above plus ❔ untested and 🚫 removed on purpose: `_layouts/guide.html` turns them into icons. No flags or decorative emojis. The drawings in the root READMEs come from `python3 _tools/genreadme.py`; run it after changing `_data/apps.yml` or `_data/linea.yml`.
- **Examples always use the 4 most visited apps**, in order, from `_data/top.yml` (home page diagram and text, root README drawings and first line). Never pick other apps as examples. The file says how to update it.
- **No personal data**: replace usernames, hostnames, emails and device names with `$HOME`, `TU_USUARIO`, `Mi MacBook`, etc.
- Command blocks get pasted into Zsh, which runs `#` comments as part of the command. The website's Copy button strips them (`assets/copiar.js`), GitHub's doesn't: put explanations outside the block when you can, and never put an interactive program (`less`, `claude`) before other commands in the same block.
- Scripts must use generic paths (`$HOME`, `mktemp -d`), stop on errors (`set -euo pipefail`) and verify signatures/checksums where possible. Check syntax with `bash -n` / `python3 -m py_compile`.
- Agent instruction files: `AGENTS.md` (universal), `AGENTS.override.md` (Codex), `CLAUDE.md` (Claude Code) and `GEMINI.md` (Gemini CLI). When you change a rule here, make the same change in `AGENTS.override.md` (Codex reads only that one) and in the summary in `CLAUDE.md`. Keep `AGENTS.override.md` under 32 KiB, Codex's default limit.
- Commit messages in Spanish, imperative, describing the change.
