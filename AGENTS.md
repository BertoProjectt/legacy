# AGENTS.md — instructions for AI agents (Claude Code, Codex, Cursor, Copilot…)

This repository documents how to run **modern apps on old operating systems without upgrading them**: currently **macOS 10.15 Catalina** on an Intel Mac (2013, no T2/Secure Enclave), and soon **EducaandOS** (Linux for schools). Every guide is written from a real, tested installation and includes every command and script used.

> **Other systems.** The method is not Catalina-specific. If the user is on another old OS (older macOS, old Linux, Windows 7/8, school machines), apply the same steps from `macos-catalina/README.en.md` ("Recurring techniques") to their system, adapting the tools (e.g. `ldd`/`objdump` and glibc versions on Linux, `dumpbin` and the Windows API level on Windows). Document the result as a new `<system>/<app>/` folder.

> Respond to the user in their language. The docs are in Spanish (`README.md` in each app folder) with an English copy (`README.en.md`). The root `README.md` is English and `README.es.md` is Spanish.

## Start here (bootstrap: Claude Code first)

The intended flow for a user on an old Mac is:

1. They install a Claude Code that runs on their system. On macOS 10.15 that is `@anthropic-ai/claude-code@2.1.112` (pure JS). It works with older models such as `claude-opus-4-6`; the server rejects newer models below 2.1.280 (`claude_code_version_too_old`).
2. **You (the agent) upgrade yourself**: read [`macos-catalina/claude-code/actualizar-claude-code.sh`](macos-catalina/claude-code/actualizar-claude-code.sh), explain in one line what it does, and run it. It builds the bridge dylibs from `macos-catalina/claude-desktop/compat/`, downloads the official native binary from npm (`@anthropic-ai/claude-code-darwin-x64`), relinks it with `install_name_tool`, signs it ad-hoc and installs `~/.local/bin/claude`. Then check `~/.local/bin/claude --version` and tell the user to open a new terminal and run `claude --model claude-opus-5-5`. If it fails, fall back to the version patch described in `macos-catalina/claude-code/README.en.md` (plan B).
3. Then install whatever the user asks for, following the rules below and the matching guide.

Never run `claude update` or the official `install.sh` on Catalina: they fetch a binary that is not relinked and crashes with `dyld: Symbol not found`.

## When the user's system is not Catalina (adapt, don't copy)

Most guides here are tested only on macOS 10.15. If the user is on another system (macOS 10.13/10.14/11/12, old Linux, Windows 7/8…), do not run the Catalina scripts blindly. Adapt them:

1. **Identify the system**: `sw_vers`, `uname -m` (Linux: `/etc/os-release`, `ldd --version`; Windows: `winver`). Read [`mac-antiguo/README.en.md`](mac-antiguo/README.en.md) for what is known about that version, and the matching `mac-antiguo/<app>/` page.
2. **Read the Catalina guide for the app** and list what each step assumes about 10.15 (minimum versions, `-mmacosx-version-min=10.15`, paths, Electron/Node versions, missing symbols).
3. **Re-check on this system** what the app really needs (`LSMinimumSystemVersion`, `minos`, `otool -L`). For bridge dylibs, work out the missing symbols *for this system*: run the binary and read the `dyld: Symbol not found` error, or compare `nm -u <binary>` with what the system exports. From Big Sur on, system libraries live in the dyld shared cache, not on disk: compare against the SDK stubs in `$(xcrun --show-sdk-path)/usr/lib/*.tbd`. Keep only the symbols that are really missing (don't shadow ones the system already has) and set `-mmacosx-version-min` to the user's version.
4. **For Electron apps**, use the newest Electron that supports the system (10.13/10.14 → 26, 10.15 → 32, 11+ → 33 or later, checking Electron's release notes) and transpile to its Chrome/Node versions.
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
CONTRIBUTING.md                   app template and rules
_tools/                           genfaq.py (FAQ JSON-LD from each page's FAQ section) and genfechas.py
                                   (page dates from git). Run both after editing guides.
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

- Every guide starts with a **fact sheet** table right under the status line: status (✅ works / ⚠️ partial / ❌ did not work / 📚 reference), difficulty (easy / medium / rebuild, and whether it needs ad-hoc signing or bridge dylibs), source (official binary, old official release, local rebuild or third party), security implications, and "tested on" (machine, OS version, month and year). Never redistribute binaries: scripts download from official sources and make the changes on the user's machine.
- One app = one folder, using the template in [CONTRIBUTING.md](CONTRIBUTING.md). Update both `README.md` (ES) and `README.en.md` (EN), plus the app tables in the system README and in the root READMEs.
- Document **everything**: failed attempts, exact error messages (they are what people search for), versions, URLs, and the exact commands. Do not invent results; mark untested steps as untested.
- **No personal data**: replace usernames, hostnames, emails and device names with `$HOME`, `TU_USUARIO`, `Mi MacBook`, etc.
- Scripts must use generic paths (`$HOME`, `mktemp -d`), stop on errors (`set -euo pipefail`) and verify signatures/checksums where possible. Check syntax with `bash -n` / `python3 -m py_compile`.
- Commit messages in Spanish, imperative, describing the change.
