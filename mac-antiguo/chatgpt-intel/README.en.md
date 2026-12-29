# ChatGPT and Codex on an Intel Mac after January 15, 2027

[Versión en español](README.md)

> **Status: ✅ ChatGPT app and Codex CLI tested on an Intel Mac.** OpenAI ends support for **Intel Macs** on **January 15, 2027**. What you already have installed doesn't switch off that day.

## What happens to each one

| | From January 15, 2027 on an Intel Mac | What to do |
|---|---|---|
| **ChatGPT on the web** ([chatgpt.com](https://chatgpt.com)) | Unaffected | Nothing. On an old macOS, use [current Firefox](../navegadores/README.en.md) |
| **ChatGPT app** (the current one, which includes Codex) | Keeps opening, with no guarantee of fixes or compatibility | [Keep the Intel installer](#save-the-intel-version-now) |
| **ChatGPT Classic** (the previous app) | OpenAI retires it on **January 30, 2027**, on any Mac and on Windows | Move to the current app or the web before then |
| **Codex CLI** (terminal, also `codex exec`) | Keeps working, with no guarantee for new versions | [Pin a version that works](#codex-cli-pin-the-version) |
| **Codex extension** (VS Code and other editors) | Same: no official support | Turn off its automatic updates |

**In short:** if ChatGPT or Codex works on your Intel Mac today, don't uninstall it. OpenAI may still publish Intel versions after that date, but it doesn't promise they will work.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

OpenAI ends official support for **Intel Macs** on **January 15, 2027**: the ChatGPT app, Codex CLI and the Codex extension for code editors. **They won't be switched off that day**: OpenAI says it doesn't plan to disable what you already have installed. Here is what changes, what keeps working and what to save now.

| Fact sheet | |
|---|---|
| Status | 📚 Dates per OpenAI's Help Center · ✅ app and Codex CLI tested on Catalina |
| Affects | Every Mac with an Intel processor, whatever its macOS |
| Doesn't affect | Macs with M1 or later, and ChatGPT on the web |
| Tested on | MacBook Pro 2013 (Intel) · macOS 10.15.7 · ChatGPT 26.1215 and Codex CLI 0.175.0 · December 2026 |
| Reviewed | December 25, 2026 |

</details>

## Is my Mac Intel?

Apple menu → **About This Mac**. If it says **Processor: Intel**, this affects you. If it says **Chip: Apple M1** or later, it doesn't. In Terminal:

```bash
uname -m
```

`x86_64` is Intel and `arm64` is Apple silicon. If your Mac is an M1 or later and you installed the Intel version by mistake, install the Apple silicon one: you don't need another Mac.

## What works on each Intel Mac

| macOS | ChatGPT app | Codex CLI | ChatGPT on the web |
|---|---|---|---|
| macOS 14 Sonoma or later | Official | Official | Any current browser |
| macOS 13 Ventura | ❔ OpenAI asks for macOS 14, although Homebrew lists 13 as the minimum | ❔ Should work: the binary asks for 10.12 | Current Chrome or Firefox |
| macOS 11 Big Sur / 12 Monterey | ❌ The official one doesn't open | ❔ The current one should work | Current Firefox |
| **macOS 10.15 Catalina** | ✅ [Adapted on your Mac](../../macos-catalina/chatgpt-actual/README.en.md), without computer use | ✅ [As is, with npm](../../macos-catalina/codex/README.en.md) | ✅ Current Firefox |
| macOS 10.13 High Sierra / 10.14 Mojave | ❌ | ❔ 0.152.1 on Mojave and 0.94.0 on High Sierra ([how](../codex/README.en.md)), untested | ❔ Firefox 115 ESR, untested |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

## Save the Intel version now

OpenAI hasn't said how long it will keep the Intel downloads online. While they are there, keep a copy of the official file. This is the one Homebrew listed on December 25, 2026:

| | |
|---|---|
| Version | ChatGPT 26.1218.51550, Intel |
| Official file | [`ChatGPT-darwin-x64-26.1218.51550.zip`](https://persistent.oaistatic.com/codex-app-prod/ChatGPT-darwin-x64-26.1218.51550.zip) |
| SHA-256 | `e6bdc0a5b4266bd04a023f5f6930dd4fee97dacd7087c6bb6917f8597efdfad1` |

To check that the download is intact, this must print the same SHA-256:

```bash
shasum -a 256 ~/Downloads/ChatGPT-darwin-x64-26.1218.51550.zip
```

**On Catalina**, that zip also works as a backup for [our guide](../../macos-catalina/chatgpt-actual/README.en.md): if one day the script can't find the Intel version, give it the file you saved. From the guide's folder:

```bash
bash build.sh ~/Downloads/ChatGPT-darwin-x64-26.1218.51550.zip
```

We tested the guide with version 26.1215; 26.1218 is a few days newer and not tested.

## Codex CLI: pin the version

npm keeps every version it has published, so you can always go back to one that works. The latest on December 25, 2026 is 0.180.0. We opened its Intel package: it still includes the Intel binary and asks for macOS 10.12, as before.

```bash
npm install -g @openai/codex@0.180.0
codex --version
```

After January 15, before moving to a newer one, check that it still has an Intel build:

```bash
npm view @openai/codex@latest optionalDependencies
```

If `@openai/codex-darwin-x64` is missing from that list, stay on the version you have. An old version keeps installing, but nobody can promise it will work with every future model.

If you run `codex exec` in scheduled jobs on an Intel Mac, OpenAI recommends moving them to an Apple silicon Mac or to Linux.

## Do I have to buy a new Mac?

Not for this. ChatGPT on the web doesn't change, and the app and Codex you already have aren't disabled. What you lose over time is official fixes. If you want an AI app on an old Intel Mac, [Claude Desktop](../claude-desktop/README.en.md) and [Claude Code](../claude-code/README.en.md) also run on Catalina with this site's guides.

**On an old Windows PC?** See [ChatGPT and Claude on Windows 7, 8.1 and 10](../../windows-antiguo/claude/README.en.md).

## FAQ

**Will ChatGPT stop working on Intel Macs on January 15, 2027?**
No. That day official support ends, but OpenAI says it doesn't plan to disable existing installations. ChatGPT on the web isn't affected.

**What is the last ChatGPT version for Intel Macs?**
There is no final one yet. On December 25, 2026 the latest Intel version is 26.1218.51550, and OpenAI says it may publish more after January 15, with no guarantee.

**What happens to ChatGPT Classic?**
It is a different date: OpenAI retires the previous ChatGPT app for macOS and Windows on January 30, 2027. Move to the current app or use chatgpt.com.

**Does Codex CLI still work on an Intel Mac?**
Yes. Version 0.180.0 still ships the Intel binary and asks for macOS 10.12. From January 15, 2027 OpenAI no longer guarantees new versions on Intel, so pin one that works with npm install -g @openai/codex@0.180.0.

**Can I use the ChatGPT app on an Intel Mac with macOS Catalina?**
Yes, adapted on your own Mac with our [Catalina guide](../../macos-catalina/chatgpt-actual/README.en.md), tested on a 2013 MacBook Pro. It loses computer use.

**Does this affect Macs with M1, M2 or later?**
No. If one of them has the Intel version installed, just install the Apple silicon one.

## Sources

- [OpenAI: End of Intel Mac support for ChatGPT and Codex](https://help.openai.com/en/articles/20001756-end-of-intel-mac-support-for-chatgpt-and-codex)
- [OpenAI: Moving to the new ChatGPT desktop app](https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app) (ChatGPT Classic, January 30, 2027)
- [OpenAI: Downloading the ChatGPT macOS app](https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app) (macOS 14)
- [ChatGPT in Homebrew](https://github.com/Homebrew/homebrew-cask/blob/HEAD/Casks/c/chatgpt.rb): version, official address and SHA-256 of the Intel zip
- Checked here: minimum macOS of the binaries in `@openai/codex@0.180.0-darwin-x64` (10.12; 14.0 only for voice)

Related: [ChatGPT, Gemini and Claude on an old Mac](../ia/README.en.md) · [Codex CLI on every macOS](../codex/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
