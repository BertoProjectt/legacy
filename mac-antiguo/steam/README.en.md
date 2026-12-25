# Steam on an old Mac: which macOS still works and what to do if yours doesn't

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Steam now needs **macOS 12**. Here is what you can do if yours is older.

## Steam on each macOS

| macOS | Does Steam work? | Support ended |
|---|---|---|
| OS X 10.7 to 10.10 | ❌ No | January 1, 2019 |
| OS X 10.11 and macOS 10.12 | ❌ No | Before 2024 |
| macOS 10.13 High Sierra | ❌ No support or updates | February 15, 2024 |
| macOS 10.14 Mojave | ❌ No support or updates | February 15, 2024 |
| **macOS 10.15 Catalina** | ❌ No: Valve says the client no longer runs | February 15, 2025 |
| macOS 11 Big Sur | ❌ No: Valve says the client no longer runs | October 15, 2025 |
| macOS 12 Monterey | ✅ Yes, current Steam | No announced date that we found |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Monterey, install the normal Steam. On Big Sur or older, the Steam client is no longer supported and there is no official old version to download: the program updates itself from Valve's servers.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which macOS still runs **Steam** (High Sierra, Mojave, Catalina, Big Sur and Monterey), when it stopped working on each one, and what you can do with the games you already downloaded. Today Steam needs **macOS 12 Monterey**.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Steam Support pages (Valve) |
| Current minimum | macOS 12 Monterey |
| Reviewed | December 2026 |

</details>

## Why it stopped working

Steam's store, library and chat are drawn by an **embedded Chrome**. When Chrome drops a macOS, Steam drops it soon after. The same happens with [Chrome](../navegadores/README.en.md), Spotify or Discord.

## Play what you already downloaded

Your games stay on the disk even if Steam won't open. Some have no Steam protection and open on their own:

1. In Finder, choose **Go → Go to Folder…** and paste:
   ```
   ~/Library/Application Support/Steam/steamapps/common
   ```
2. Open the game's folder and double-click the app.
3. If the game asks for Steam, it uses Steam's protection and won't start without the client.

**Before touching anything, copy that folder** to an external disk: if you delete it, you can't download the games again on your macOS.

## If your Steam still opens

On High Sierra and Mojave Valve said it could keep opening for a while, with no guarantee. If that's you, don't uninstall or move it, and back up your games and saves soon.

Your account and purchases are safe: go to [store.steampowered.com](https://store.steampowered.com) in [a browser that works on your macOS](../navegadores/README.en.md) to see your library, buy or manage your account.

## 32-bit games

macOS Catalina removed 32-bit apps, so many older Mac games on Steam only open on **Mojave or earlier**. If you play those, keep Mojave.

## FAQ

**Does Steam work on macOS Catalina?**
No. Valve ended support for macOS 10.15 on February 15, 2025, and said the client would no longer run on that system.

**Does Steam work on macOS Big Sur?**
No. Support ended on October 15, 2025. Steam now needs macOS 12 Monterey or later.

**Is there an old version of Steam for Mac?**
Valve doesn't publish old installers: the client updates itself. Don't download versions from other sites, because you type your account password into them.

**Do I lose my games if Steam won't open?**
You don't lose your purchases. Downloaded games stay in the steamapps/common folder, and those without Steam protection open with a double click.

**Does Steam work on macOS Monterey?**
Yes. macOS 12 is the minimum for current Steam.

## Sources

- [Steam Support: macOS 11](https://help.steampowered.com/en/faqs/view/659D-A19E-018A-81A6)
- [Steam Support: macOS 10.15](https://help.steampowered.com/en/faqs/view/736A-892E-4F03-CA38)
- [Steam Support: macOS 10.13 and 10.14](https://help.steampowered.com/en/faqs/view/743F-2E0E-C9A5-C375)
- [MacRumors: Steam requires macOS 12 from October 15, 2025](https://www.macrumors.com/2025/08/06/steam-client-requires-macos-12-october-15/)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
