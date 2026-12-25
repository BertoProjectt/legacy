# Keep the Mac awake with the lid closed while Claude works

[Versión en español](README.md)

> **Status: ✅ works.** Close the lid and **Claude Code keeps working**. When it finishes, the Mac goes back to sleep.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

While a Claude Code session is working, you can close the laptop lid (for example, to carry it in a backpack on your phone's hotspot) and the Mac **does not sleep**. When Claude finishes, it stays awake **30 more minutes** (so you can send it another task from your phone), then everything goes back to normal and the lid sleeps the Mac again.

| Fact sheet | |
|---|---|
| Status | ✅ Works |
| Difficulty | Easy (one script, Claude Code hooks and a LaunchAgent) |
| Source | System tools (`pmset`) + official Claude Code hooks |
| Security | One `sudo` rule that allows **only** `pmset -a disablesleep 0` and `pmset -a disablesleep 1` without a password. Nothing else. |
| Requirements | Claude Code (terminal, or the Code tab of [Claude Desktop](../claude-desktop/README.en.md)) |
| Scripts | [`claude-tapa.sh`](claude-tapa.sh) · [`instalar.sh`](instalar.sh) · [`com.usuario.claude-tapa.plist`](com.usuario.claude-tapa.plist) · [`claude-tapa.sudoers`](claude-tapa.sudoers) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

- `caffeinate` and Claude Desktop's "keep awake" only prevent **idle** sleep. Close the lid and the Mac sleeps anyway, stopping Claude.
- macOS's official clamshell mode (lid closed, awake) needs **power + an external display + keyboard/mouse**. None of that is in a backpack.
- `sudo pmset -a disablesleep 1` does it, but stays on forever if you forget to undo it, and asks for a password.

## The solution

[`claude-tapa.sh`](claude-tapa.sh) hooks into Claude Code through global **hooks** (`~/.claude/settings.json`), so it covers **every session** on that Mac: terminal, the Code tab, and the ones you open from your phone with Remote Control.

| When | Hook | What it does |
|---|---|---|
| You send Claude a message | `UserPromptSubmit` | `on`: records the session and sets `disablesleep 1` |
| Claude uses a tool | `PreToolUse` (async) | `on`: refreshes the session's timestamp |
| Claude ends its turn, fails, or the session closes | `Stop`, `StopFailure`, `SessionEnd` | `off`: removes the session and records the time; if none is left, the 30-minute margin starts |
| Every 2 minutes | LaunchAgent | `check`: drops stale sessions, checks the safeguards and, once the margin is over, `disablesleep 0` |

Each session leaves a file in `~/.claude/tapa/`. With several sessions at once, the margin starts when **all** of them are done.

**Why the margin:** without it, as soon as Claude finishes a task the Mac sleeps inside the backpack, Wi-Fi goes off, and you can no longer send it anything from your phone (Remote Control). The log shows `Entering Sleep state due to 'Clamshell Sleep'`.

### Safeguards (made for the backpack)

| Safeguard | Default | Variable in the script |
|---|---|---|
| A session with no activity stops counting (in case Claude hangs or you interrupt it) | 30 min | `CADUCA_MIN` |
| If the Mac gets hot (`CPU_Speed_Limit` from `pmset -g therm` below…) it turns off | 70 % | `LIMITE_CPU` |
| If the battery drops below… with no charger, it turns off | 15 % | `BATERIA_MIN` |
| After Claude finishes, it stays awake for… (to send it another task from your phone) | 30 min | `GRACIA_MIN` |
| After… hours in a row without sleep, it turns off and **does not turn back on** until every session stops | 10 h | `MAX_HORAS` |

As soon as a safeguard trips, closing the lid **sleeps the Mac** as usual.

## Install

```bash
cd macos-catalina/tapa-cerrada
bash instalar.sh
```

What [`instalar.sh`](instalar.sh) does, step by step:

1. Copies `claude-tapa.sh` to `~/bin/`.
2. Adds the 5 hooks to `~/.claude/settings.json` without touching your existing ones (it saves `settings.json.bak` first and never duplicates the hooks).
3. Installs and loads the `com.usuario.claude-tapa` LaunchAgent (a check every 2 minutes).
4. Creates `/etc/sudoers.d/claude-tapa` for your user, after validating it with `visudo -cf`. This is where it asks for **your password** (it is not shown as you type):

   ```
   TU_USUARIO ALL=(root) NOPASSWD: /usr/bin/pmset -a disablesleep 0, /usr/bin/pmset -a disablesleep 1
   ```

Sessions that are already open usually pick up the new hooks on their own. If one does not, open it again.

## Check

```bash
~/bin/claude-tapa.sh estado     # whether it is on, since when, how many sessions, and any lock
pmset -g | grep SleepDisabled   # 1 = the lid won't sleep the Mac; 0 = normal
tail ~/Library/Logs/claude-tapa.log
```

## Problems

| Symptom | Cause | Fix |
|---|---|---|
| Log says `ERROR: no puedo ejecutar pmset sin contraseña` | `/etc/sudoers.d/claude-tapa` is missing | Repeat step 4 of `instalar.sh` |
| After a macOS `sed`, a line reads `…mediasnnCADUCA_MIN=30` | BSD `sed` does not understand `\n` in the replacement: the variable ends up inside a comment and the script fails under `set -u` | Edit the script in an editor or with `python3`, not with `sed 's/…/…\n…/'` |
| It stayed on and Claude is no longer doing anything | Claude closed without going through `Stop` | It clears itself in ≤ 30 min (`CADUCA_MIN`), or now: `~/bin/claude-tapa.sh reset` |
| With the lid closed "Wi-Fi turns off" | The Mac went to sleep: Claude had finished and the margin ran out (`pmset -g log \| grep 'Clamshell Sleep'`) | Send another task before `GRACIA_MIN` runs out, or raise it. If the Mac is still awake and it drops anyway, it's the phone's hotspot: on Android, turn off "Turn off hotspot automatically" |
| A background task keeps running after the turn ends | The `Stop` hook fires when the turn ends, not the task | The 30-minute margin covers it; if it runs longer, the Mac will sleep |

## Mind the heat

A closed laptop in a backpack sheds heat poorly. The temperature and 10-hour safeguards limit this, but use a bag that breathes and don't leave it on something soft.

## Remove it

```bash
~/bin/claude-tapa.sh reset
launchctl unload -w ~/Library/LaunchAgents/com.usuario.claude-tapa.plist
rm ~/Library/LaunchAgents/com.usuario.claude-tapa.plist ~/bin/claude-tapa.sh
sudo rm /etc/sudoers.d/claude-tapa
# Then remove the hooks that call claude-tapa.sh from ~/.claude/settings.json (or restore settings.json.bak)
```

## History

- **December 2026:** first version, with session expiry, heat and battery safeguards, and a 10-hour limit.
- **December 2026:** 30-minute margin after Claude finishes: without it the Mac slept in the backpack right after a task and Wi-Fi dropped.

On another macOS? See [Claude Code on every old macOS](../../mac-antiguo/claude-code/README.en.md).

## FAQ

**Can a MacBook stay awake with the lid closed without an external display?**
Yes, with pmset -a disablesleep 1. This guide turns it on only while Claude Code is working and turns it off on its own 30 minutes after it finishes.

**Why isn't caffeinate enough?**
caffeinate and Claude Desktop's "keep awake" only prevent idle sleep. When you close the lid the Mac sleeps anyway and Claude stops.

**Is it safe to carry the Mac in a backpack like this?**
The script has safeguards: it turns itself off if the Mac gets hot (CPU limited below 70 %), if the battery drops under 15 % with no charger, or after 10 hours in a row. Then closing the lid sleeps the Mac as usual.
