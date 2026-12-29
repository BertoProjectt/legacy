# Claude Code, Claude and ChatGPT on Windows 7, 8.1 and 10

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a PC.** **Claude Code** and the Claude app need **Windows 10**. On Windows 7 and 8.1, Claude only runs on the **web**.

## What works on each Windows

| | Windows 7 | Windows 8.1 | Windows 10 |
|---|---|---|---|
| **claude.ai (web)** | Firefox 115 ESR | Firefox 115 ESR | ✅ |
| **Claude Desktop** | ❌ | ❌ | ✅ |
| **Claude Code** | ❌ | ❌ | ✅ From 1809, with 4 GB of RAM |
| **ChatGPT (web)** | Firefox 115 ESR | Firefox 115 ESR | ✅ |
| **ChatGPT app** | ❌ | ❌ | ✅ The classic one, from 1809, until 30 January 2027; then the new one |

To see your version, press `Windows + R` and type `winver`.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

**Claude Code** needs **Windows 10 1809** and **Claude Desktop** needs **Windows 10**. Neither installs on **Windows 7 or 8.1**: there you have the website, claude.ai, in Firefox 115 ESR. On Windows 10 you can use the current models, **Opus 5.6** and **Sonnet 5.6** included.

| Facts | |
|---|---|
| Status | 📚 Reference · ❔ untested on a real PC |
| Origin | Anthropic and OpenAI documentation, checked on 21 and 29 December 2026 |
| Security | Claude Code runs commands on your PC: on an unpatched Windows, keep it away from sensitive data |

</details>

## Install Claude Code on Windows 10

In **PowerShell**, no administrator rights needed:

```powershell
irm https://claude.ai/install.ps1 | iex
claude --version
```

**Opus 5.6 and Sonnet 5.6** arrived with **2.1.354**. On an older version, run `claude update`. Then:

```powershell
claude --model claude-opus-5-6
claude --model claude-sonnet-5-6
```

Git for Windows is optional: it adds Git Bash, which Claude Code uses for its commands.

## What about Windows 7 or 8.1?

Download [Firefox 115 ESR](../navegadores/README.en.md), the browser still patched there, and open [claude.ai](https://claude.ai) or [chatgpt.com](https://chatgpt.com).

The last pure-JavaScript Claude Code, **2.1.112**, is the one we start with on [macOS Catalina](../../macos-catalina/claude-code/README.en.md). It needs Node.js 18. On **Windows 8.1**, Node.js 18 is listed as "experimental", so that route is still to be tried. On **Windows 7** the last Node.js branch is 13, which isn't enough. 2.1.112 wouldn't give you Opus 5.6 or Sonnet 5.6 either: the server asks for newer versions.

## FAQ

**Does Claude Code work on Windows 7?**
No. It needs Windows 10 version 1809 or later. On Windows 7 you can use Claude on the web with Firefox 115 ESR.

**Does Claude Desktop work on Windows 10?**
Yes, Anthropic asks for Windows 10 or later.

**Can I use Claude Opus 5.6 and Sonnet 5.6 on Windows 10?**
Yes, going by the official requirements: you need Claude Code 2.1.354 or later, which runs from Windows 10 1809. We haven't run it on a Windows 10 PC.

**Is there a ChatGPT app for Windows 7 or 8.1?**
No. The classic app needs Windows 10 17763 (1809) or later. The website is what's left.

**What happens to ChatGPT Classic on Windows 10?**
OpenAI plans to retire it on 30 January 2027. The new ChatGPT app for Windows, which brings Chat, Work and Codex together, replaces it. The website stays the same.

## Sources

- [Claude Code requirements](https://code.claude.com/docs/en/setup) and [release notes](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) (Anthropic)
- [Install Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop) (Anthropic)
- [ChatGPT app for Windows](https://help.openai.com/en/articles/9982051-using-the-chatgpt-windows-app) and [the move to the new app](https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app) (OpenAI)
- [Node.js 18 platforms](https://github.com/nodejs/node/blob/v18.20.8/BUILDING.md#platform-list)

[← Last version of every app for Windows](../README.en.md)
