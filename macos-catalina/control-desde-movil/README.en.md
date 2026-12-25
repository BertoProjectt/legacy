# Control a Catalina Mac from your phone (Claude Remote Control)

[Versión en español](README.md)

> **Status: ⚠️ partial.** You can use this Mac from the **Code** section of the Claude app, but it doesn't show up under "Devices".

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

From the Claude phone app (**Code** section) or claude.ai/code you can use this Mac: open new sessions on it and follow open ones. It does **not** appear in the regular chat's **"Devices"** list, because a 2013 Mac has no Secure Enclave.

| Fact sheet | |
|---|---|
| Status | ⚠️ Partial |
| Difficulty | Easy |
| Source | Official Claude Code feature (Remote Control) |
| Security | No added risk: nothing is modified. |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

| From | Mac with T2 / Apple Silicon | Intel Mac without T2 |
|---|---|---|
| Regular chat (web/app) → "Devices" | ✅ | ❌ |
| Claude Code (web/app) → open sessions (Remote Control) | ✅ | ✅ |
| Claude Code (web/app) → new session on the Mac (`claude remote-control`) | ✅ | ✅ |

## Why not "Devices"

The device registry stores a key in the **Secure Enclave**. On a Mac without T2 the log shows `hardwareKey: SecItemCopyMatching failed (OSStatus -34018)` / `enclave key unavailable` and the Mac connects with `device_id none`. A software-key path exists only for development builds; forcing it would bypass an Anthropic security control, so **we don't**.

## 1. Remote Control for sessions

Enable **Remote Control** in a Claude Code session, and in Claude Desktop settings turn on **"Connect new sessions to Remote Control"**.

## 2. New sessions on the Mac from the phone

```bash
mkdir -p ~/claude-movil
cd ~/claude-movil && claude          # accept folder trust once, then /exit
claude remote-control --name "My MacBook"
```

When it says `Connected`: phone → **Code** → new session → environment "My MacBook". Notes: launchd can't access `~/Desktop` on Catalina (`uv_cwd ENOENT`), hence `~/claude-movil`; restarting quickly gives **409** for ~1 minute (old registration expiring), and two entries may show briefly.

## 3. Automatic while Claude Desktop is open

[`claude-despierto.sh`](claude-despierto.sh) (run by the LaunchAgent [`com.usuario.claude-despierto.plist`](com.usuario.claude-despierto.plist)) checks every 15 s; while Claude Desktop runs it keeps the Mac awake (`caffeinate -i -s -w <pid>`) and keeps `claude remote-control` running (retry at most every 5 min); it stops everything when Claude quits. On Catalina `pgrep` doesn't see Claude, so it uses `ps -axo pid=,args=`. Closing the lid still sleeps the Mac.

```bash
mkdir -p ~/bin ~/claude-movil
cp claude-despierto.sh ~/bin/ && chmod +x ~/bin/claude-despierto.sh   # edit NOMBRE and the Node PATH inside
sed "s|/Users/TU_USUARIO|$HOME|g" com.usuario.claude-despierto.plist > ~/Library/LaunchAgents/com.usuario.claude-despierto.plist
launchctl load -w ~/Library/LaunchAgents/com.usuario.claude-despierto.plist
tail ~/Library/Logs/claude-despierto.log
# remove: launchctl unload -w ~/Library/LaunchAgents/com.usuario.claude-despierto.plist
```

If it doesn't connect, check the end of `~/Library/Logs/claude-remote-control-server.log` (tested on 2026-12-22 with Claude Code 2.1.355):

| It says | Cause | Fix |
|---|---|---|
| `Error: Workspace not trusted` | Nobody has accepted the folder trust prompt | `cd ~/claude-movil && ~/.local/bin/claude`, accept and leave with `/exit` |
| `Error: You must be logged in to use Remote Control` | Not signed in. We saw it once while signed in, just as the key was being renewed | Wait for the next try (1 minute). If it keeps happening, run `claude` and use `/login` |
| An old version starts | The script's `PATH` found the npm or nvm `claude` first | Use the current script: it calls `~/.local/bin/claude` by its full path |

On another macOS? See [Claude Code on every old macOS](../../mac-antiguo/claude-code/README.en.md).

## FAQ

**Can I control a Mac with Catalina from the Claude phone app?**
Partly. From the Code section of the app or claude.ai/code you can open new sessions on the Mac and follow open ones with Remote Control. We tested it on a 2013 MacBook Pro with 10.15.7.

**Why doesn't my old Mac appear in the chat's "Devices" list?**
That list stores a key in the Secure Enclave, and Intel Macs without a T2 chip don't have one. The Mac connects without a device, so it isn't listed.

**How do I start new sessions on the Mac from my phone?**
Run claude remote-control --name "My MacBook" on the Mac. When it says Connected, open Code on your phone, start a new session and pick that environment.
