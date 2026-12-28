# Discord on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: ✅ Discord 0.0.336 tested on Catalina · 📚 the rest, per the vendor.** The Discord you download today won't open on macOS 12 or earlier. Here is the one for yours, from Discord itself.

> **Want current Discord on Catalina?** It can be done with bridge dylibs: [current Discord (0.0.421) on Catalina](../../macos-catalina/discord-actual/README.en.md), tested.

## Last Discord version for each macOS

| macOS | Last Discord | Official download | First version that no longer opens |
|---|---|---|---|
| macOS 10.13 High Sierra / 10.14 Mojave | **0.0.297** (March 2024) | [Download](https://dl.discordapp.net/apps/osx/0.0.297/Discord.dmg) | 0.0.298 needs 10.15 |
| **macOS 10.15 Catalina** | **0.0.336** ✅ tested (February 2025) | [Download](https://dl.discordapp.net/apps/osx/0.0.336/Discord.dmg) | 0.0.337 needs macOS 11 |
| macOS 11 Big Sur | **0.0.402** (July 2026) | [Download](https://dl.discordapp.net/apps/osx/0.0.402/Discord.dmg) | 0.0.403 needs macOS 12 |
| macOS 12 Monterey | **0.0.419** (October 2026) | [Download](https://dl.discordapp.net/apps/osx/0.0.419/Discord.dmg) | 0.0.420 needs macOS 13 |
| macOS 13 or later | Current (0.0.427) | [discord.com/download](https://discord.com/download) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** the button on discord.com always gives you the current Discord, which needs **macOS 13**. On an older Mac, `open` fails with error -10825 or macOS says the app needs a newer system. Download the version for your macOS from the table instead: it's the same Discord, from Discord's own server.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Why the Discord you download today won't open on **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur or 12 Monterey**, which is the last version for each one, and Discord's own download link for it, signed and notarized.

| Fact sheet | |
|---|---|
| Status | 📚 Reference · ✅ 0.0.336 tested on Catalina: opens, loads and says *Host is up to date* |
| Source | Discord's official download server (`dl.discordapp.net/apps/osx/<version>/Discord.dmg`) and the `LSMinimumSystemVersion` of every version |
| Signature | Developer ID Application: Discord, Inc. (53Q6R32WPB), notarized, universal (Intel and Apple Silicon) |
| Security | Discord no longer supports these systems: the app works, but Discord doesn't promise fixes |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## Why the download from discord.com won't open

Discord has been dropping old macOS versions in stages: **10.13 and 10.14** in March 2024, **10.15 Catalina** in January 2025, **11 Big Sur** in June 2026 and **12 Monterey** in September 2026. Each time, the new version raises `LSMinimumSystemVersion`, and macOS refuses to open it. The old builds are still on `dl.discordapp.net`, signed and notarized by Discord.

## How to install it on Catalina (or your macOS)

1. Download the `.dmg` for your system from the table. On Catalina:
   ```bash
   cd ~/Downloads
   curl -fL -o Discord.dmg https://dl.discordapp.net/apps/osx/0.0.336/Discord.dmg
   shasum -a 256 Discord.dmg
   # 470fc7ad490d7ad42f01632af16dee69fbec6e3db7e3f79af4f2ee246e382398
   ```
   (You can also paste the link into Safari or Firefox.)
2. Open the `.dmg` and drag **Discord** to **Applications**.
3. Optional, check that it's Discord's:
   ```bash
   codesign -dv --verbose=2 /Applications/Discord.app 2>&1 | grep -E 'Authority=Developer|TeamIdentifier'
   spctl -a -vv /Applications/Discord.app
   ```
   It must say **Developer ID Application: Discord, Inc. (53Q6R32WPB)**, `accepted` and `source=Notarized Developer ID`.
4. Open Discord from Applications and accept the *"downloaded from the Internet"* prompt. It downloads its modules, shows the loading screen and then the sign-in screen.

**What we saw on Catalina with 0.0.336:** `LSMinimumSystemVersion 10.15`, valid signature and notarization, no crash after 50 seconds. Its log said it downloaded its 7 modules and *"Host is up to date"*: Discord doesn't try to update itself to a version that won't open on Catalina.

**SHA-256 of the other versions:** 0.0.297 `0115ca2e97c1df1a5af02ff5ee9ece3490324a7b7cfc0fb080e31ef49f61163f` · 0.0.402 `568293a1f65fab2244b5acdac282b88b6f00efd87defd76cc77185d1b9caba64` · 0.0.419 `f19b31eaf6b97dc1d16e54d99438a637a5cedf22841fff7e2b27dd17d4cf8c12`. We checked their signature and minimum macOS, but only tested 0.0.336 on a real Mac.

## FAQ

**Does Discord work on macOS Catalina?**
Yes, with Discord 0.0.336, the last version built for macOS 10.15. The current one (0.0.427) needs macOS 13 and won't open. We tested 0.0.336 on a 2013 MacBook Pro with Catalina. If you want a recent Discord (0.0.421), it can be adapted on Catalina with bridge dylibs: [current Discord on Catalina](../../macos-catalina/discord-actual/README.en.md), also tested.

**What is the last Discord for Mojave or High Sierra?**
Discord 0.0.297 (March 2024), from dl.discordapp.net/apps/osx/0.0.297/Discord.dmg. From 0.0.298 on, it needs macOS 10.15.

**And for Big Sur or Monterey?**
Big Sur: 0.0.402. Monterey: 0.0.419. Both on Discord's own download server.

**Is it safe to use an old Discord?**
It's Discord's original build, signed and notarized (check it with spctl as shown above). Discord no longer gives support for these macOS versions, so it may stop working some day; for now it opens and loads.

**Why does Discord say it needs a newer macOS?**
Because discord.com only offers the current version, which needs macOS 13. Download the version for your macOS from the table.

## Sources

- Discord's download server: `dl.discordapp.net/apps/osx/<version>/Discord.dmg`, `LSMinimumSystemVersion` read from every version around each cut, December 2026
- [Discord: support for macOS 10.13 and 10.14](https://support.discord.com/hc/articles/20900540446231) · [macOS 11](https://support.discord.com/hc/en-us/articles/41117240080151--Known-Issue-Support-for-macOS-11) · [macOS 12](https://support.discord.com/hc/da/articles/42846930613783--Known-Issue-Support-for-macOS-12)
- Checked here: Discord 0.0.427 (won't open, error -10825) and 0.0.336 (opens) on macOS 10.15.7
