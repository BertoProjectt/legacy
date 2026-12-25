# Claude on an old Mac: web, desktop app and Claude Code

[Versión en español](README.md)

> **Status: ✅ everything works on Catalina · ❔ untested on Big Sur and Monterey.** There are three ways to use Claude on an old Mac: the **web**, the **app** and **Claude Code**.

## The table: what works on each macOS

| macOS | claude.ai (web) | Claude Desktop (app) | Claude Code |
|---|---|---|---|
| 13 Ventura or later | ✅ | ✅ Official | ✅ Official |
| 12 Monterey | ✅ Current Firefox | ❔ [Catalina port](../claude-desktop/README.en.md), untested | 📚 [The official one should open as is](../claude-code/README.en.md), untested on a Mac |
| 11 Big Sur | ✅ Current Firefox | ❔ Catalina port, untested | ❔ [With the bridge dylib script](../claude-code/README.en.md), untested |
| **10.15 Catalina** | ✅ Current Firefox | ✅ [Electron 32 port](../../macos-catalina/claude-desktop/README.en.md) | ✅ [Current official binary + bridge dylibs](../../macos-catalina/claude-code/README.en.md), with Opus 5.6, Sonnet 5.6 and Opus 5.5 |
| 10.14 Mojave / 10.13 High Sierra | ✅ Firefox 115 ESR | ❌ No port | ❔ Mojave: 2.1.112 with Node 20, untested · High Sierra: ❌ |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

You can use **Claude** on a Mac that no longer gets updates in three ways: the **web** (claude.ai in a browser), the **Claude Desktop app** and **Claude Code** in the terminal or in VS Code. The official app and Claude Code need **macOS 13 Ventura**; this page shows how to use them on **macOS 10.15 Catalina** (tested), **11 Big Sur**, **12 Monterey**, **10.14 Mojave** and **10.13 High Sierra** without upgrading.

| Fact sheet | |
|---|---|
| Status | ✅ Catalina (all three) · ❔ Big Sur and Monterey · Mojave and High Sierra: web only |
| Official requirement | macOS 13+ for [Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop) and [Claude Code](https://code.claude.com/docs/en/setup) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · Claude Code 2.1.355 with Opus 5.6 · Claude Desktop 19.56994.1 · December 2026 |

</details>

## Which one should I use?

| | claude.ai in a browser | Claude Desktop (port) | Claude Code |
|---|---|---|---|
| Install | Nothing | One script (`setup.sh`), a few minutes of building | One script (`actualizar-claude-code.sh`) |
| What it's for | Chat, Projects, files | Same as the web, plus the internal browser, Code tab, notifications and computer use | Coding: reads and edits your code, runs commands |
| Models | All | All | All, including Opus 5.6, Opus 5.5 and Sonnet 5.6 |
| Security patches | The browser's (Firefox is still current on 10.15) | Electron 32 no longer gets patches | The app is the current official one, relinked on your Mac |
| Risk | None | An app update can break it; the script ports it again | Anthropic may raise the minimum version again; the script fetches the new one |

**If you just want to chat**, use claude.ai in the current Firefox. **If you want the real app** (own window, Code, computer use), install the [Claude Desktop port](../../macos-catalina/claude-desktop/README.en.md). **If you code**, install [Claude Code](../../macos-catalina/claude-code/README.en.md): once it runs, it can install everything else by following [AGENTS.md](../../AGENTS.md).

You don't need to upgrade macOS or use OpenCore Legacy Patcher, and this site doesn't recommend it. Comparing with ChatGPT or Gemini? See [ChatGPT, Gemini and Claude on an old Mac](../ia/README.en.md).

## FAQ

**Does Claude work on an old Mac?**
Yes. The claude.ai website works on any Mac with an up-to-date browser (the current Firefox on 10.15 or later, Firefox 115 ESR on 10.13 and 10.14). The desktop app and Claude Code need macOS 13, but on Catalina they work with this guide, without upgrading macOS.

**Which macOS version does Claude need?**
Officially, macOS 13 Ventura or later for Claude Desktop and Claude Code. The website has no macOS requirement, only a modern browser.

**Can I use Claude Opus 5.5 on macOS Catalina?**
Yes: on claude.ai, in the Claude Desktop port and in Claude Code (version 2.1.280 or later; tested with 2.1.355).

**What about Claude Opus 5.6 and Sonnet 5.6?**
Claude Code needs 2.1.354 or later for them. The script in the [Catalina guide](../../macos-catalina/claude-code/README.en.md) installs that version, and both are tested on Catalina with 2.1.355.

**Can I use Claude Code in VS Code on an old Mac?**
Yes, with VS Code 1.94.2 or 1.97.2 and the Claude Code extension 1.0.31. See the [VS Code guide](../vscode/README.en.md).

## Sources

- [Install Claude Desktop (Claude Help Center)](https://support.claude.com/en/articles/10065433-install-claude-desktop): macOS requirements
- [Set up Claude Code (official docs)](https://code.claude.com/docs/en/setup): system requirements
- Tested here: Claude Code 2.1.355 answering with Opus 5.6 and Sonnet 5.6 (22 December 2026) and Claude Desktop 19.56994.1 on macOS 10.15.7

[← Modern apps on an old Mac](../README.en.md)
