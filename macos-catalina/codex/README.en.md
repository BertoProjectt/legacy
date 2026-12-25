# Codex CLI (OpenAI) on macOS 10.15 Catalina

[Versión en español](README.md) · Want the desktop app? [ChatGPT for Mac (current app) on Catalina](../chatgpt-actual/README.en.md)

> **Status: ✅ works.** Install it with `npm install -g @openai/codex`, **no patches needed**.

> **On an Intel Mac?** OpenAI ends support for ChatGPT and Codex on Intel on January 15, 2027. What keeps working and what to save now: [ChatGPT on Intel Macs](../../mac-antiguo/chatgpt-intel/README.en.md).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

It works with `npm install -g @openai/codex` (codex-cli 0.175.0). The native Intel binary requires macOS 10.12, so no patch or bridge dylib is needed.

| Fact sheet | |
|---|---|
| Status | ✅ Works (starts, `--help` and `codex exec --help`); signing in is up to the user |
| Difficulty | Easy |
| Source | Official OpenAI binary, downloaded by npm (`@openai/codex-darwin-x64`) |
| Security | Low. Update with `npm install -g @openai/codex@latest`. The session is stored in `~/.codex` |
| Working version | `codex-cli 0.175.0` |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · Node 22 (nvm) · December 2026 |

</details>

## Install

```bash
npm install -g @openai/codex
codex --version      # codex-cli 0.175.0
```

Or use the script: [instalar-codex-catalina.sh](instalar-codex-catalina.sh).

Check binary compatibility (`minos` = minimum macOS):

```bash
otool -l "$(npm root -g)"/@openai/codex/node_modules/@openai/codex-darwin-x64/vendor/x86_64-apple-darwin/bin/codex | grep -A2 LC_VERSION_MIN
# version 10.12
```

## Sign in

You do it yourself (ChatGPT account or API key); never paste keys into scripts:

```bash
codex login
codex login status
```

## Problems

| Problem | Fix |
|---|---|
| `codex: command not found` | Open a new terminal or load nvm; the binary lives in `$(npm bin -g)` |
| `Not logged in` | Run `codex login` |

On another macOS? See [Codex CLI on an old Mac](../../mac-antiguo/codex/README.en.md).

## Revert

```bash
npm uninstall -g @openai/codex
rm -rf ~/.codex   # also deletes the session and config
```

## History

- December 2026: `codex-cli 0.175.0` installed with no errors on Catalina. Tested: `codex login` (ChatGPT) and `codex exec` answer correctly.

## FAQ

**Does OpenAI's Codex CLI work on macOS Catalina?**
Yes, with no patches. npm install -g @openai/codex installed codex-cli 0.175.0 on our MacBook Pro 2013 with 10.15.7, and codex login and codex exec answered correctly.

**What do I need before installing Codex on Catalina?**
Node.js and npm. We used Node 22 installed with nvm. The native Intel binary asks for macOS 10.12, so Catalina is enough.

**How do I sign in?**
Run codex login yourself, with your ChatGPT account or an API key, and check it with codex login status. Never paste keys into scripts.
