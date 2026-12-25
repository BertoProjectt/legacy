# Cursor and Zed on an old Mac: which version works on each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Cursor needs **macOS 12**. Zed works **from Catalina up**.

## Last version for each macOS

| macOS | Cursor | Zed | VS Code |
|---|---|---|---|
| macOS 10.13 High Sierra | ❌ No | ❌ No | **1.85** |
| macOS 10.14 Mojave | ❌ No | ❌ No | **1.85** |
| **macOS 10.15 Catalina** | ❌ Needs macOS 11 | **[1.26.2](https://github.com/zed-industries/zed/releases/download/v1.26.2/Zed-x86_64.dmg)** (10.15.7) | [Current, adapted](../../macos-catalina/vscode-actual/README.en.md) ✅ |
| macOS 11 Big Sur | ⚠️ Opens up to 2.4, unsupported | **[1.26.2](https://github.com/zed-industries/zed/releases/download/v1.26.2/Zed-x86_64.dmg)** ([M1](https://github.com/zed-industries/zed/releases/download/v1.26.2/Zed-aarch64.dmg)) | **1.106** |
| macOS 12 Monterey | Current | Current | 1.151, unsupported |
| macOS 13 Ventura | Current | Current | 1.151, unsupported |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina and Big Sur, don't spend time on Cursor. Use Zed 1.26.2, or VS Code with Claude Code in the terminal.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Cursor needs **macOS 12 Monterey**, and its old versions stop connecting to the AI. Zed 1.26.2, however, accepts **macOS 10.15.7 or later**, and on Catalina you also have current VS Code and Claude Code.

| Fact sheet | |
|---|---|
| Status | 📚 Zed's minimum read from its files · Cursor, from its docs and its team on the forum |
| Source | Zed on GitHub, its official download |
| License | Zed is free and open source · Cursor has free and paid plans |
| Reviewed | December 25, 2026 |

</details>

## Why an old Cursor isn't the answer

Cursor is built on VS Code, and as that base moved up it left old macOS versions behind. Downloading an old release isn't enough: Cursor's team explains on its forum that the server requires a minimum app version to use the agent. Some people have had luck with 2.3.41 on Big Sur, but it can stop working any day.

## Install Zed

1. Download the `.dmg` on your row and drag **Zed** to **Applications**.
2. Open it and, in the settings (`cmd + ,`), set `"auto_update": false`. Version 1.27 already needs macOS 12.
3. To use its assistant, add your key from Anthropic, OpenAI or another provider in the AI panel.

Zed draws its window with the graphics card (Metal). On a Mac from 2012 or later it should open. On an earlier one, it won't.

## Coding with AI on Catalina

- [Claude Code](../../macos-catalina/claude-code/README.en.md) works in Catalina's terminal, tested with the current models. ✅
- [Current VS Code, adapted](../../macos-catalina/vscode-actual/README.en.md) opens on Catalina, tested. ✅
- [Codex CLI](../../macos-catalina/codex/README.en.md) works in the terminal too. ✅

An editor plus either of those two in the terminal gives you almost everything Cursor offers.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| Zed 1.26.2 (Intel) | `3a34904105cae732a7fa9a1c708b7994ad09f11b679ce20c585eca4a61cd5f53` |
| Zed 1.26.2 (M1) | `4632b670da78371fef5a0e417918d7b42bfc333e291ae86ab6b758d635c6be81` |

## FAQ

**Does Cursor work on macOS Catalina?**
No. It needs macOS 11 or later to open, and macOS 12 to be supported. On Catalina use Zed 1.26.2, or VS Code with Claude Code.

**What is the last Cursor version for macOS Big Sur?**
2.4 was the last series that opened on Big Sur, but Cursor's team says it is no longer supported and the agent may not connect.

**What is the last Zed version for Catalina and Big Sur?**
1.26.2, which accepts macOS 10.15.7 or later. Zed 1.27 needs macOS 12 Monterey.

**What can I use instead of Cursor on an old Mac?**
Claude Code or Codex in the terminal, next to VS Code or Zed. The first two are tested on Catalina.

## Sources

- [Cursor requirements](https://cursor.com/docs/get-started/quickstart)
- [Cursor's team on Big Sur](https://forum.cursor.com/t/cant-connect-to-agent-on-mac-os-11-7-9-after-trying-to-update/155528)
- [Zed requirements](https://github.com/zed-industries/zed/blob/main/docs/src/installation.md) and [Zed releases](https://github.com/zed-industries/zed/releases)
- [Cursor history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/c/cursor.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
