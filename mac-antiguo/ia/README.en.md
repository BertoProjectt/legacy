# ChatGPT, Gemini and Claude on an old Mac: what works on each macOS

🇪🇸 [Versión en español](README.md)

> **Status: 📚 reference, with Claude tested on Catalina.** The desktop apps of all three AIs need a recent macOS: **ChatGPT** macOS 14, **Gemini** macOS 15 with Apple Silicon, and **Claude** macOS 13. On a Mac with **macOS 10.15 Catalina, 11 Big Sur, 12 Monterey, 10.14 Mojave or 10.13 High Sierra** you can use all three in the browser, and Claude is the only one whose desktop app and terminal tool run on Catalina, with this site's guides. No macOS upgrade.

| Fact sheet | |
|---|---|
| Status | ✅ Claude tested on Catalina (web, app and Claude Code) · ChatGPT and Gemini: official requirements, web not tested in depth |
| Official requirements | [ChatGPT for macOS](https://help.openai.com/en/articles/9395554-what-are-the-system-requirements-for-the-chatgpt-macos-app): macOS 14 · [Gemini for Mac](https://support.google.com/gemini/answer/17011627): macOS 15 and Apple Silicon · [Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop): macOS 13 |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |
| Reviewed | December 2026 |

## The table: each AI on an old Mac

| | ChatGPT | Gemini | Claude |
|---|---|---|---|
| **Official desktop app** | macOS 14 Sonoma (Intel or Apple Silicon) | macOS 15 Sequoia, Apple Silicon only | macOS 13 Ventura |
| **App on Catalina (10.15)** | ❌ No known way | ❌ No (not even on Intel with macOS 15) | ✅ [Claude Desktop port](../../macos-catalina/claude-desktop/README.en.md) |
| **Web on Catalina** | ✅ chatgpt.com in current Firefox | ✅ gemini.google.com in current Firefox | ✅ claude.ai in current Firefox (tested) |
| **Web on Mojave and High Sierra** | ❔ Firefox 115 ESR, should work | ❔ Firefox 115 ESR, should work | ❔ Firefox 115 ESR, should work |
| **Terminal tool** | Codex CLI: no data for 10.15 | Gemini CLI: needs macOS 15 and Node 20; untested | ✅ [Claude Code on Catalina](../../macos-catalina/claude-code/README.en.md), with Opus 5.5 |
| **Inside VS Code on Catalina** | Untested | Untested | ✅ [VS Code 1.97.2 + extension 1.0.31](../../macos-catalina/vscode/README.en.md) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

✅ tested or confirmed · ❔ untested · ❌ doesn't work

## Which one on an old Mac?

- **If you only want to chat**, all three websites work. On Catalina use **current Firefox**, which still gets updates on 10.15. The Chrome that opens on Catalina stopped at 128 and no longer gets patches ([more on browsers](../navegadores/README.en.md)).
- **If you want a real desktop app**, Catalina has only one that works: [Claude Desktop ported to Electron 32](../../macos-catalina/claude-desktop/README.en.md). ChatGPT and Gemini are native apps for macOS 14 and 15, and there is no known way to open them on older systems.
- **If you code**, [Claude Code](../../macos-catalina/claude-code/README.en.md) runs on Catalina with the current version and Claude Opus 5.5, in the terminal and in VS Code.

You don't need to upgrade macOS or use OpenCore Legacy Patcher, and this site doesn't recommend it.

## Gemini CLI and Codex CLI on Catalina

We haven't tested them. What is known:

- **Gemini CLI** is JavaScript on **Node.js 20 or later**, and Node 20 has an official binary for macOS 10.15. Its docs ask for macOS 15, so some part may fail. If you try it, [the prompt to adapt the guides](../adaptar/README.en.md) tells Claude Code how to make it work without upgrading.
- OpenAI's **Codex CLI** ships as a compiled binary and its page doesn't say which macOS it needs.

## FAQ

**Does ChatGPT work on macOS Catalina?**
The chatgpt.com website does, in a current browser such as current Firefox. The ChatGPT desktop app needs macOS 14 Sonoma and won't open on Catalina.

**Is there a Gemini app for an old Mac?**
No. The Gemini Mac app needs macOS 15 Sequoia and an Apple Silicon Mac, so it doesn't run on any Intel Mac. On an old Mac, use gemini.google.com in the browser.

**Which AI has a desktop app that runs on macOS Catalina?**
Claude, with this site's [Claude Desktop port](../../macos-catalina/claude-desktop/README.en.md), which rebuilds the official app on Electron 32. Tested with Claude Desktop 18.57950.1 on macOS 10.15.7.

**Can I use an AI for coding on an old Mac?**
Yes. [Claude Code](../../macos-catalina/claude-code/README.en.md) runs on Catalina with the current version and Claude Opus 5.5, in the terminal and inside VS Code 1.97.2.

**Do I have to upgrade macOS to use ChatGPT, Gemini or Claude?**
Not for the websites, which work in a current browser. For the official apps, yes, except Claude, which runs on Catalina with this guide.

## Sources

- [ChatGPT macOS app requirements (OpenAI)](https://help.openai.com/en/articles/9395554-what-are-the-system-requirements-for-the-chatgpt-macos-app)
- [Use the Gemini app on Mac (Google)](https://support.google.com/gemini/answer/17011627)
- [Install Claude Desktop (Anthropic)](https://support.claude.com/en/articles/10065433-install-claude-desktop)
- [Gemini CLI installation](https://github.com/google-gemini/gemini-cli/blob/main/docs/get-started/installation.mdx) · [Codex CLI](https://github.com/openai/codex)
- Tested here: Claude Code 2.1.337 with Opus 5.5 and Claude Desktop 18.57950.1 on macOS 10.15.7 (December 2026)

[← Modern apps on an old Mac](../README.en.md)
