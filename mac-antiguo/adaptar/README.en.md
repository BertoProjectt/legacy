# Adapt the guides to your Mac with Claude Code: the prompt

[Versión en español](README.md)

> **Status: 📚 method.** Not on Catalina? Copy one of these prompts and **Claude Code adapts the guide to your computer**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The guides on this site are tested on **macOS 10.15 Catalina**. If your Mac runs **Big Sur, Monterey, Mojave, High Sierra** (or your computer is another old system), don't copy the steps as they are: let **Claude Code adapt them to your system**. Here are the prompts to paste.

| Fact sheet | |
|---|---|
| Status | 📚 Method · whatever comes out on your system is untested until you test it |
| You need | A Claude Code that starts on your system (even an old one) and a Claude account with Claude Code |
| Security | The prompt forbids upgrading the OS, disabling SIP or downloading binaries from unofficial sources |
| Reviewed | December 2026 |

</details>

## How it works

1. **Install a Claude Code that starts on your system.** It doesn't have to be the latest: it just has to open.
2. **Paste prompt 1.** It reads this repository, compares what was done on Catalina with your system and adapts the script to move to the **current Claude Code** (so you can use the new models).
3. **With the current Claude Code, paste prompt 2** for each app you want: it adapts that app's Catalina guide to your system.
4. **If it works, share it.** The prompt asks it to write everything up so you can open an issue or a pull request, and the next person with your system has it done.

## Step 1: a Claude Code that starts

| System | What to install |
|---|---|
| macOS 12 Monterey | Node.js 18 or later and the official one: `npm install -g @anthropic-ai/claude-code` (untested on a Mac, see [Claude Code on an old Mac](../claude-code/README.en.md)). You can skip prompt 1 |
| macOS 11 Big Sur | Node.js 18 or later and `npm install -g @anthropic-ai/claude-code@2.1.112`. For the current one, try [the script](../claude-code/README.en.md) first |
| macOS 10.15 Catalina | The same ✅ tested ([guide](../../macos-catalina/claude-code/README.en.md)) |
| macOS 10.14 Mojave | Node.js 20 through nvm and 2.1.112: nothing is missing in the file, untested on a Mac |
| macOS 10.13 High Sierra | Node.js 18 won't open. You would have to build it for your system (e.g. with MacPorts). Untested |
| Another system (old Linux, Windows) | 2.1.112 from npm, if Node.js 18 runs on your system |

```bash
npm install -g @anthropic-ai/claude-code@2.1.112
export DISABLE_AUTOUPDATER=1
claude --model claude-opus-4-6     # 2.1.112 works with older models
```

## Prompt 1: let Claude Code adapt and update itself on your system

Paste it into Claude Code as it is:

```text
Clone https://github.com/BertoProjectt/legacy and read AGENTS.md (especially "When the user's system is not Catalina"),
mac-antiguo/README.en.md and macos-catalina/claude-code/README.en.md.

That repo is tested on macOS 10.15 Catalina and I have a different system. First check which one
(sw_vers and uname -m, or the equivalent if it isn't macOS) and tell me in one line what differs from Catalina.

Then adapt macos-catalina/claude-code/actualizar-claude-code.sh to my system to install the current native
Claude Code: copy the script and the bridge dylib sources to a new folder before changing them, work out which
symbols are really missing on MY system (not Catalina's), set -mmacosx-version-min to my version,
run it and check that `claude --version` works and that auto-updates are turned off.

Rules: do not upgrade the operating system, do not disable SIP or any security control, download only from
official sources and verify signatures and checksums, and back up before overwriting anything.
If something fails, tell me the exact error and what you tried.

When you're done, write up what you did as README.md (Spanish) and README.en.md (English) in a
<my-system>/claude-code/ folder following CONTRIBUTING.md, with the exact commands and no personal data,
so I can share it in the repo.
```

When it finishes, open a new terminal and try `claude --model opus`.

## Prompt 2: adapt any guide to your system

With the current Claude Code running, replace `<app>` with what you want (for example `claude-desktop`, `vscode`, `spotify`, `ffmpeg`):

```text
In the legacy repo (https://github.com/BertoProjectt/legacy), read AGENTS.md, mac-antiguo/README.en.md
and the guide macos-catalina/<app>/README.en.md. It is tested on macOS 10.15 Catalina.

Adapt it to my system: check what the app really needs here (LSMinimumSystemVersion, minos, frameworks),
find the latest version compatible with MY system, go through every step of the guide and change whatever
depends on Catalina, copy the scripts to a new folder before changing them, verify signatures, block automatic
updates and install it. Do not upgrade the OS or disable security controls.

When you're done, tell me what worked and what didn't, with the exact errors, and write it up as README.md + README.en.md
in <my-system>/<app>/ following CONTRIBUTING.md, with no personal data.
```

An app that isn't in the repo? Use this one:

```text
Install <app> on this computer without upgrading the OS, following AGENTS.md from
https://github.com/BertoProjectt/legacy: check what it really needs, find the latest version that works here,
verify its signature, block updates and document what you do.
```

## Share what works

If Claude Code got it working on your system, you'll have a folder with the guide in Spanish and English. Send it as a [pull request](https://github.com/BertoProjectt/legacy/pulls) or, if you're not sure how, open an [issue](https://github.com/BertoProjectt/legacy/issues) with your `sw_vers`, Mac model and what happened. That way the [what works on each macOS](../README.en.md) table stops saying "untested".

## FAQ

**Why not just run the Catalina scripts?**
Because each macOS version ships different libraries. Catalina was missing specific symbols; Big Sur or Monterey will miss others (or fewer), and Mojave more. The script has to be adjusted to what is missing on your system.

**Do I need to know how to code?**
No. Claude Code does the work and explains each step. You just paste the prompt and accept or reject what it proposes.

**Can it break my Mac?**
The prompt forbids upgrading the OS, disabling SIP or touching system files, and asks for backups. Everything installs in your user folder and can be undone.

**Does it work for Linux or Windows?**
The method does (check what the app needs, find the last compatible version, verify the signature, block updates). The tools change, and AGENTS.md tells Claude Code which ones to use.

[← All apps by macOS version](../README.en.md)
