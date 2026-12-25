# VS Code + Claude Code extension on macOS 10.15 Catalina — last VS Code version for Catalina

[Versión en español](README.md) · Another macOS version? See [the last VS Code for each macOS](../../mac-antiguo/vscode/README.en.md)

> **Status: ✅ works.** VS Code **1.97.2** with the Claude Code extension, using the patched CLI.

> **Want the latest VS Code?** 1.151, with the Claude Code 2.x extension, also works with bridge dylibs: [current VS Code on Catalina](../vscode-actual/README.en.md).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

VS Code 1.94.2 or 1.97.2 (Intel) with Claude Code extension 1.0.31, using the patched CLI from [`../claude-code`](../claude-code/README.en.md).

| Fact sheet | |
|---|---|
| Status | ✅ Works |
| Difficulty | Medium · updates blocked |
| Source | Old official Microsoft releases (signed) and official extension 1.0.31 |
| Security | VS Code without recent security patches; be careful with untrusted extensions and projects. |
| Works | **VS Code 1.94.2** (universal) or **1.97.2** (Intel `darwin`), both `LSMinimumSystemVersion` 10.15 |
| Extension | `anthropic.claude-code@1.0.31` (last without native binary) |
| Doesn't work | VS Code ≥ ~1.98 (asks for macOS 11/12), Claude Code extension ≥ 2.x (macOS 13 binary) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

## Which option should I pick?

| Option | Claude Code inside | When to use it |
|---|---|---|
| **VS Code 1.97.2 Intel** + extension 1.0.31 (recommended) | ✅ Claude panel | Intel Macs; the one kept on the test Mac |
| **VS Code 1.94.2 universal** + extension 1.0.31 | ✅ Claude panel | If you prefer the universal build |
| **Current VS Code** | ❌ Won't open (needs macOS 12) | Never on Catalina |
| **[Claude Code](../claude-code/README.en.md) in the terminal** | ✅ Current version, with Opus 5.6, Sonnet 5.6 and Opus 5.5 | If you don't need the editor panel |
| **Code tab of [Claude Desktop](../claude-desktop/README.en.md)** | ✅ Native Claude Code | If you already have the app port |

## The problem

- Latest VS Code (e.g. 1.146.0) won't open:
  ```
  dyld: Library not loaded: /System/Library/Frameworks/AVFAudio.framework/Versions/A/AVFAudio
    Referenced from: /Applications/Visual Studio Code.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework
    Reason: image not found
  ```
  and from Finder: *"You have macOS 10.15.7. The application requires macOS 12.0 or later."*
- The Claude Code 2.x extension: `Claude Code process terminated by signal SIGABRT` + `dyld: Symbol not found: __ZTVNSt3__115basic_stringbuf…`.
- VS Code **auto-updates** into a version that won't open, and the Claude Code CLI **reinstalls extension 2.x** by itself.

Why: VS Code is an Electron app, and Electron 33 and later need macOS 11. See [Electron for each macOS](../../mac-antiguo/electron/README.en.md).

## Step by step

### 1. VS Code 1.94.2 (universal)

```bash
cd /tmp
curl -L -o vscode.zip "https://update.code.visualstudio.com/1.94.2/darwin-universal/stable"
unzip -q vscode.zip -d vscode-extract
rm -rf "/Applications/Visual Studio Code.app"
mv "vscode-extract/Visual Studio Code.app" /Applications/
xattr -dr com.apple.quarantine "/Applications/Visual Studio Code.app"
"/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code" --version   # 1.94.2
plutil -extract LSMinimumSystemVersion xml1 -o - "/Applications/Visual Studio Code.app/Contents/Info.plist"   # 10.15
```

**Alternative: 1.97.2 Intel** (the one finally kept on the test Mac):

```bash
mkdir -p /tmp/vscode-old && cd /tmp/vscode-old
curl -fL -o vscode.zip "https://update.code.visualstudio.com/1.97.2/darwin/stable"
unzip -q -o vscode.zip
mv "/Applications/Visual Studio Code.app" "$HOME/Downloads/Visual Studio Code 1.146 (backup).app"
cp -R "/tmp/vscode-old/Visual Studio Code.app" /Applications/
xattr -dr com.apple.quarantine "/Applications/Visual Studio Code.app"
```

> The 1.97.2 **universal** build once showed the "requires macOS 12.0" prompt; the **Intel** (`darwin`) build worked. When in doubt, use 1.94.2.

### 2. Block VS Code updates

`Cmd+,` (Cmd + **comma**; `Cmd +` is zoom) → `update mode` → **Update: Mode** = `none` → quit with `Cmd+Q` and reopen. Or in `~/Library/Application Support/Code/User/settings.json`:

```json
{
  "claudeCode.preferredLocation": "panel",
  "update.mode": "none",
  "extensions.autoUpdate": false,
  "extensions.autoCheckUpdates": false
}
```

### 3. Claude Code extension 1.0.31

```bash
cd /tmp
# The marketplace serves the .vsix gzip-compressed: decompress it first
curl -L -o claude-ext.vsix.gz \
  "https://marketplace.visualstudio.com/_apis/public/gallery/publishers/anthropic/vsextensions/claude-code/1.0.31/vspackage"
gunzip -c claude-ext.vsix.gz > claude-ext.vsix
CODE="/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code"
"$CODE" --uninstall-extension anthropic.claude-code 2>/dev/null
"$CODE" --install-extension /tmp/claude-ext.vsix
"$CODE" --list-extensions --show-versions | grep claude   # anthropic.claude-code@1.0.31
rm -rf ~/.vscode/extensions/anthropic.claude-code-2.*-darwin-x64
cp /tmp/claude-ext.vsix ~/claude-code-1.0.31.vsix
```

### 4. Stop the CLI from reinstalling extension 2.x (very important)

Even with `extensions.autoUpdate: false`, **the Claude Code CLI itself** runs `code --install-extension anthropic.claude-code --force` whenever it connects to VS Code. Check the logs:

```bash
grep -l '"install-extension":\["anthropic.claude-code"\]' ~/Library/Application\ Support/Code/logs/*/cli.log
```

Disable it in both places (back up first):

1. `~/.claude.json`, top level: `"autoInstallIdeExtension": false`
2. `~/.claude/settings.json`: `"env": { "CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL": "1" }`

Then: `"$CODE" --install-extension ~/claude-code-1.0.31.vsix --force`

### 5. `code` command (optional)

```bash
ln -sf "/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code" ~/.npm-global/bin/code
```

### 6. Using Claude in VS Code

`Cmd + Esc`, or `Cmd + Shift + P` → `Claude Code: Run Claude`, or the Claude icon (⁕) in the sidebar. Then `/model claude-opus-5-5`.

## Problems we hit

| Symptom | Cause | Fix |
|---|---|---|
| "requires macOS 12.0 or later" | VS Code auto-updated | Reinstall 1.94.2/1.97.2 Intel + `update.mode: none` |
| `dyld: Library not loaded: …AVFAudio.framework` | VS Code too new | Same |
| `Unable to find application named 'Visual Studio Code'` / `LSOpenURLsWithRole() failed with error -10825` | LaunchServices hasn't registered the copied app | Launch the binary: `"/Applications/Visual Studio Code.app/Contents/MacOS/Electron" ~/project &` (or `…/MacOS/Code`), or `lsregister -f` |
| Claude panel: `SIGABRT` + `dyld` | Extension 2.x | Extension 1.0.31 + step 4 |
| Extension missing after switching VS Code version | Empty extensions profile | Reinstall the `.vsix` with VS Code closed (`osascript -e 'quit app "Code"'`) |

## FAQ

**What is the last VS Code version for macOS Catalina?**
VS Code 1.94.2 (universal) or 1.97.2 (Intel), both with a minimum system of 10.15. From about 1.98 VS Code asks for macOS 11 or 12, and the latest versions fail to open with a missing AVFAudio framework.

**Which Claude Code extension works on Catalina?**
Version 1.0.31 of `anthropic.claude-code`, the last one without a native binary. Version 2.x crashes the Claude panel with SIGABRT and a dyld error because its binary needs macOS 13.

**How do I stop VS Code from updating itself?**
Set **Update: Mode** to `none` and install the extension from its `.vsix` file, as the step-by-step section shows. Otherwise VS Code updates itself into a version that won't open, and the Claude Code CLI reinstalls extension 2.x.

**What do I do if VS Code says "This application requires macOS 12.0 or later"?**
Install VS Code 1.97.2 (Intel) or 1.94.2 (universal) as the step-by-step explains, and block updates. You don't need to upgrade macOS.

**Which VS Code works on Big Sur, Mojave or High Sierra?**
According to the official notes: 1.85 on High Sierra and Mojave, and up to 1.106 on Big Sur. Untested on those systems; details in [the last VS Code for each macOS](../../mac-antiguo/vscode/README.en.md).
