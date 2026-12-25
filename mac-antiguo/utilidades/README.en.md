# iTerm2, Rectangle, Karabiner, Stats, BetterDisplay and IINA on an old Mac

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** iTerm2, Rectangle, Stats and more: **which version opens on your macOS**, from their official sites.

## Last version of each utility for each macOS

| App | High Sierra | Mojave | Catalina | Big Sur | Monterey | Ventura |
|---|---|---|---|---|---|---|
| **iTerm2** (Terminal with tabs) | [3.3.12](https://iterm2.com/downloads/stable/iTerm2-3_3_12.zip) | [3.4.16](https://iterm2.com/downloads/stable/iTerm2-3_4_16.zip) | [3.4.16](https://iterm2.com/downloads/stable/iTerm2-3_4_16.zip) | [3.5.14](https://iterm2.com/downloads/stable/iTerm2-3_5_14.zip) | [3.6.11](https://iterm2.com/downloads/stable/iTerm2-3_6_11.zip) | Current (3.7) |
| **Rectangle** (window snapping) | [0.74](https://github.com/rxhanson/Rectangle/releases/download/v0.74/Rectangle0.74.dmg) | [0.74](https://github.com/rxhanson/Rectangle/releases/download/v0.74/Rectangle0.74.dmg) | [1.100](https://github.com/rxhanson/Rectangle/releases/download/v1.100/Rectangle1.100.dmg) | [1.100](https://github.com/rxhanson/Rectangle/releases/download/v1.100/Rectangle1.100.dmg) | [1.100](https://github.com/rxhanson/Rectangle/releases/download/v1.100/Rectangle1.100.dmg) | [1.100](https://github.com/rxhanson/Rectangle/releases/download/v1.100/Rectangle1.100.dmg) |
| **Karabiner-Elements** (remap keys) | [12.10.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v12.10.0/Karabiner-Elements-12.10.0.dmg) | [12.10.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v12.10.0/Karabiner-Elements-12.10.0.dmg) | [13.7.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v13.7.0/Karabiner-Elements-13.7.0.dmg) | [14.13.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v14.13.0/Karabiner-Elements-14.13.0.dmg) | [14.13.0](https://github.com/pqrs-org/Karabiner-Elements/releases/download/v14.13.0/Karabiner-Elements-14.13.0.dmg) | Current (17.0) |
| **Stats** (CPU, memory and temperature) | No data | [2.8.26](https://github.com/exelban/stats/releases/download/v2.8.26/Stats.dmg) | [2.11.67](https://github.com/exelban/stats/releases/download/v2.11.67/Stats.dmg) | [2.12.16](https://github.com/exelban/stats/releases/download/v2.12.16/Stats.dmg) (11.5) | Current ([3.1.5](https://github.com/exelban/stats/releases/download/v3.1.5/Stats.dmg)) | Current |
| **BetterDisplay** (external monitors) | No data | [1.4.15](https://github.com/waydabber/BetterDisplay/releases/download/v1.4.15/BetterDisplay-v1.4.15.dmg) (10.14.6) | [1.4.15](https://github.com/waydabber/BetterDisplay/releases/download/v1.4.15/BetterDisplay-v1.4.15.dmg) | [1.4.15](https://github.com/waydabber/BetterDisplay/releases/download/v1.4.15/BetterDisplay-v1.4.15.dmg) | [2.3.9](https://github.com/waydabber/BetterDisplay/releases/download/v2.3.9/BetterDisplay-v2.3.9.dmg) (12.4) | [4.3.7](https://github.com/waydabber/BetterDisplay/releases/download/v4.3.7/BetterDisplay-v4.3.7.dmg) (13.2) |
| **IINA** (video player) | [1.3.5](https://github.com/iina/iina/releases/download/v1.3.5/IINA.v1.3.5.dmg) | [1.3.5](https://github.com/iina/iina/releases/download/v1.3.5/IINA.v1.3.5.dmg) | [1.4.2](https://github.com/iina/iina/releases/download/v1.4.2/IINA.v1.4.2.dmg) | [1.4.2](https://github.com/iina/iina/releases/download/v1.4.2/IINA.v1.4.2.dmg) | Current (1.5.2) | Current |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** find your column, download, and turn off automatic updates inside each app.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The Mac's favourite utilities leave old systems behind too. All of them keep earlier versions on their official site, and here is the one that opens on your macOS.

| Fact sheet | |
|---|---|
| Status | 📚 Rectangle, Stats, BetterDisplay and IINA: minimum read from each file · Karabiner: its release notes · iTerm2: Homebrew's history |
| Source | Each project's GitHub and iterm2.com |
| Price | Free; BetterDisplay has paid features |
| Reviewed | December 25, 2026 |

</details>

## Install them

Download the file, drag the app to **Applications** and open it. Karabiner-Elements is different: it has an installer, and macOS will ask you to allow its driver in **System Preferences → Security & Privacy**.

## Permissions

Rectangle and Karabiner need the **Accessibility** or **Input Monitoring** permission (System Preferences → Security & Privacy → Privacy). Without it the app opens but does nothing.

## Notes on each one

- **Rectangle**: 2.0 needs macOS 14. Version 1.100 runs from Catalina to Ventura without losing anything important.
- **Karabiner-Elements**: 13.0 dropped Mojave and earlier, 14.2 dropped Catalina and 15.0 dropped Big Sur and Monterey. Restart when you change versions.
- **Stats**: on Macs with a T2 chip or very recent ones, sensors may vary.
- **BetterDisplay**: 1.4.15 needs 10.14.6. If your problem is a USB adapter, see [DisplayLink](../displaylink/README.en.md).
- **IINA**: if a video won't open, try [VLC](../vlc/README.en.md), which is still current on all these systems.
- **Raycast**: Homebrew keeps 1.50.0 for Catalina, 1.94.4 for Big Sur and 1.104.39 for Monterey, but the program depends on its server and we don't know whether they still log in.

## For coding with AI

**Ollama** now needs macOS 14. On Ventura the last one that opens is **0.12.3** ([download on GitHub](https://github.com/ollama/ollama/releases/tag/v0.12.3)). On Intel Macs it only uses the processor, so pick small models. For an assistant on an old Mac, [Claude Code](../claude-code/README.en.md) is more practical.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| iTerm2 3.3.12 | `6811b520699e8331b5d80b5da1e370e0ed467e68bc56906f08ecfa986e318167` |
| iTerm2 3.4.16 | `b0941a008ead9f680e9f4937698b9b849acbb4e30ed1f3f100e3616cd6d49c0b` |
| iTerm2 3.5.14 | `585bd119e4cf3a5e6bfa6f3b6afecf416f02e28f8d81a3a1e949855da058cbdd` |
| iTerm2 3.6.11 | `36e78c5049560eaa8e122224f6652eb4b229c61cd5e7332d6d25b5c36f7398e7` |
| Rectangle 0.64 | `cf8c638b4ef68465059f1c0298c1371715be759bb334aa0cbcc435ee8459a1c7` |
| Rectangle 0.74 | `1117f3830f11dfd74e73d17f76072008a6c4545342842e4ba831410f36d2f968` |
| Rectangle 1.100 | `5cfbe9b68a558458302c5305cb7060491f68029338e2a4561c54a2981eb8622f` |
| Karabiner-Elements 12.10.0 | `53252f7d07e44f04972afea2a16ac595552c28715aa65ff4a481a1c18c8be2f4` |
| Karabiner-Elements 13.7.0 | `9ac5e53a71f3a00d7bdb2f5f5f001f70b6b8b7b2680e10a929e0e4c488c8734b` |
| Karabiner-Elements 14.13.0 | `826270a21b7f4df9b9a8c79c9aad4de8f48021f58eaacbee1d4f150c963c6cbc` |
| Stats 2.8.26 | `1a4b44ba02520683b0a6c192388f593c36dde4d15c784a22dccf0caefe81e8b7` |
| Stats 2.11.67 | `ea26a695ef2b5b690aeb117896867fc82e11d6b82ef96b917257ef2ec6510561` |
| Stats 2.12.16 | `8beab818b582d057e763c6b5537b8b8515427f942990a1a83906da92e607c29d` |
| BetterDisplay 1.4.15 | `26a75c3a4e95b076dcb7468e6ce9f9493675e4a9676fd267e5b32459db900077` |
| BetterDisplay 2.3.9 | `3ee043fd5893ab354efbc4c9a92295a21b365e55af34cc64612255878b746722` |
| BetterDisplay 4.3.7 | `be3ce2d57702156e1263e320a1868e6313818a78aa1b0b9ad4aee26d6e999928` |
| IINA 1.3.5 | `3b8b9199f41a18c2aa8b30e5824d0c9daccc1d59176832ea650f533fcbdc6a38` |
| IINA 1.4.2 | `2e0fd89fbba1c92a6c115171e5b51904883bb497fbe513a6961d080fbab08ff6` |

## FAQ

**What is the last Rectangle version for macOS Catalina?**
1.100, which also works on Big Sur, Monterey and Ventura. Rectangle 2.0 needs macOS 14.

**What is the last iTerm2 version for Catalina or Mojave?**
3.4.16, according to Homebrew. On High Sierra, 3.3.12.

**Which Karabiner-Elements works on macOS Monterey?**
14.13.0. Version 15 dropped macOS 11 and 12.

**Which Karabiner-Elements works on Catalina?**
13.7.0. On High Sierra and Mojave, 12.10.0.

**Does Stats work on macOS Catalina?**
Yes, 2.11.67. On Mojave, 2.8.26.

**Does BetterDisplay work on Catalina or Big Sur?**
Yes, 1.4.15, which accepts macOS 10.14.6 or later.

## Sources

- GitHub releases: [Rectangle](https://github.com/rxhanson/Rectangle/releases), [Stats](https://github.com/exelban/stats/releases), [BetterDisplay](https://github.com/waydabber/BetterDisplay/releases), [IINA](https://github.com/iina/iina/releases) and [Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements/blob/main/NEWS.md)
- [iTerm2](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/i/iterm2.rb) and [Raycast](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/r/raycast.rb) history in Homebrew

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
