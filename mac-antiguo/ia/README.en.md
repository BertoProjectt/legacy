# ChatGPT, Gemini and Claude on an old Mac: what works on each macOS

[Versión en español](README.md)

> **Status: ✅ Claude and ChatGPT tested on Catalina · 📚 the rest, per the vendor.** All three work in your old Mac's **browser**. On Catalina, so do the **Claude** and **ChatGPT** apps.

> **On an Intel Mac?** OpenAI ends support for ChatGPT and Codex on Intel on January 15, 2027. What keeps working and what to save now: [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md).

## The table: each AI on an old Mac

| | ChatGPT | Gemini | Claude |
|---|---|---|---|
| **Official desktop app** | macOS 14 Sonoma (Intel or Apple Silicon) | macOS 15 Sequoia, Apple Silicon only | macOS 13 Ventura |
| **App on Catalina (10.15)** | ✅ [ChatGPT app 26.12, adapted](../../macos-catalina/chatgpt-actual/README.en.md), without computer use | ❌ No (not even on Intel with macOS 15) | ✅ [Claude Desktop port](../../macos-catalina/claude-desktop/README.en.md) |
| **Web on Catalina** | ✅ chatgpt.com in current Firefox | ✅ gemini.google.com in current Firefox | ✅ claude.ai in current Firefox (tested) |
| **Web on Mojave and High Sierra** | ❔ Firefox 115 ESR, should work | ❔ Firefox 115 ESR, should work | ❔ Firefox 115 ESR, should work |
| **Terminal tool** | ✅ [Codex CLI on Catalina](../../macos-catalina/codex/README.en.md) (0.175.0 via npm) | Gemini CLI: needs macOS 15 and Node 20; untested | ✅ [Claude Code on Catalina](../../macos-catalina/claude-code/README.en.md), with Opus 5.6, Sonnet 5.6 and Opus 5.5 |
| **Inside VS Code on Catalina** | Untested | Untested | ✅ [VS Code 1.97.2 + extension 1.0.31](../../macos-catalina/vscode/README.en.md) or [current VS Code 1.151 + extension 2.x](../../macos-catalina/vscode-actual/README.en.md) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

✅ tested or confirmed · ❔ untested · ❌ doesn't work

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The desktop apps of all three AIs need a recent macOS: **ChatGPT** macOS 14, **Gemini** macOS 15 with Apple Silicon, and **Claude** macOS 13. On a Mac with **macOS 10.15 Catalina, 11 Big Sur, 12 Monterey, 10.14 Mojave or 10.13 High Sierra** you can use all three in the browser, and on Catalina the **Claude** and **ChatGPT** desktop apps (adapted on your Mac) and the Claude Code and Codex CLI terminal tools all run, with this site's guides. No macOS upgrade.

| Fact sheet | |
|---|---|
| Status | ✅ Claude tested on Catalina (web, app and Claude Code) · ✅ ChatGPT app 26.12 and Codex CLI tested on Catalina · Gemini: official requirements, web not tested in depth |
| Official requirements | [ChatGPT for macOS](https://help.openai.com/en/articles/9395554-what-are-the-system-requirements-for-the-chatgpt-macos-app): macOS 14 · [Gemini for Mac](https://support.google.com/gemini/answer/17011627): macOS 15 and Apple Silicon · [Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop): macOS 13 |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |
| Reviewed | December 2026 |

</details>

## Which one on an old Mac?

- **If you only want to chat**, all three websites work. On Catalina use **current Firefox**, which still gets updates on 10.15. The Chrome that opens on Catalina stopped at 128 and no longer gets patches ([more on browsers](../navegadores/README.en.md)).
- **If you want a real desktop app**, Catalina has two: [Claude Desktop ported to Electron 32](../../macos-catalina/claude-desktop/README.en.md) (or [19.39 with its original Electron](../../macos-catalina/claude-desktop-actual/README.en.md)) and [the ChatGPT app 26.12 adapted on your Mac](../../macos-catalina/chatgpt-actual/README.en.md), without computer use. Gemini's is a native app for macOS 15 on Apple Silicon, and there is no known way to open it on an Intel Mac.
- **If you code**, [Claude Code](../../macos-catalina/claude-code/README.en.md) runs on Catalina with the current version and Claude Opus 5.6, in the terminal and in VS Code.

You don't need to upgrade macOS or use OpenCore Legacy Patcher, and this site doesn't recommend it.

## Gemini CLI and Codex CLI on Catalina

Codex CLI is tested; Gemini CLI isn't. What is known:

- **Gemini CLI** is JavaScript on **Node.js 20 or later**, and Node 20 has an official binary for macOS 10.15. Its docs ask for macOS 15, so some part may fail. If you try it, [the prompt to adapt the guides](../adaptar/README.en.md) tells Claude Code how to make it work without upgrading.
- OpenAI's **Codex CLI** runs on Catalina as is: `npm install -g @openai/codex` installs its native binary, which needs macOS 10.12. Step by step in [Codex on Catalina](../../macos-catalina/codex/README.en.md).

## FAQ

**Does ChatGPT work on macOS Catalina?**
Yes. The chatgpt.com website works in a current browser such as current Firefox, and the official desktop app (26.12), which needs a newer macOS, runs on Catalina once adapted on your Mac with [this guide](../../macos-catalina/chatgpt-actual/README.en.md), without computer use.

**Is there a Gemini app for an old Mac?**
No. The Gemini Mac app needs macOS 15 Sequoia and an Apple Silicon Mac, so it doesn't run on any Intel Mac. On an old Mac, use gemini.google.com in the browser.

**Which AI has a desktop app that runs on macOS Catalina?**
Claude and ChatGPT. Claude with this site's [Claude Desktop port](../../macos-catalina/claude-desktop/README.en.md), which rebuilds the official app on Electron 32 (tested with Claude Desktop 19.56994.1 on macOS 10.15.7). ChatGPT with [the official app adapted on your Mac](../../macos-catalina/chatgpt-actual/README.en.md) (tested with ChatGPT 26.12 on macOS 10.15.7).

**Can I use an AI for coding on an old Mac?**
Yes. [Claude Code](../../macos-catalina/claude-code/README.en.md) runs on Catalina with the current version and Claude Opus 5.6, in the terminal and inside VS Code 1.97.2.

**Do I have to upgrade macOS to use ChatGPT, Gemini or Claude?**
No. The websites work in a current browser, and the Claude and ChatGPT apps run on Catalina with this site's guides. Only the Gemini app requires upgrading (macOS 15 and Apple Silicon).

## Sources

- [ChatGPT macOS app requirements (OpenAI)](https://help.openai.com/en/articles/9395554-what-are-the-system-requirements-for-the-chatgpt-macos-app)
- [Use the Gemini app on Mac (Google)](https://support.google.com/gemini/answer/17011627)
- [Install Claude Desktop (Anthropic)](https://support.claude.com/en/articles/10065433-install-claude-desktop)
- [Gemini CLI installation](https://github.com/google-gemini/gemini-cli/blob/main/docs/get-started/installation.mdx) · [Codex CLI](https://github.com/openai/codex)
- Tested here: Claude Code 2.1.355 with Opus 5.6, Claude Desktop 19.56994.1, ChatGPT 26.12 and Codex CLI 0.175.0 on macOS 10.15.7 (December 2026)

[← Modern apps on an old Mac](../README.en.md)
