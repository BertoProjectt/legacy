# Notion on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor · ✅ the current one, adapted, on Catalina.** The Notion app needs **macOS 13**. Here is the last one for your macOS, and what to do if there isn't one.

## Last Notion version for each macOS

| macOS | Last app (Intel) | In the browser |
|---|---|---|
| macOS 10.13 / 10.14 | No reliable data | ❔ [Firefox 115 ESR](../navegadores/README.en.md), untested |
| **macOS 10.15 Catalina** | **[4.1.2](https://desktop-release.notion-static.com/Notion-4.1.2.dmg)** · or [7.48 adapted](../../macos-catalina/notion-actual/README.en.md) ✅ | Current Firefox |
| macOS 11 Big Sur | **[6.4.0](https://desktop-release.notion-static.com/Notion-6.4.0.dmg)** | Current Firefox |
| macOS 12 Monterey | **[7.37.1](https://desktop-release.notion-static.com/Notion-7.37.1.dmg)** | Current Firefox |
| macOS 13 Ventura or later | Current (7.48) | Any |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** everything you have in Notion is in its cloud. If the app won't open, go to [notion.so](https://www.notion.so) in Firefox and pick up where you left off. If you prefer the app, install the one in your row.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The Notion Mac app needs **macOS 13 Ventura** since October 2026. Here is the last version for **Catalina, Big Sur and Monterey**, and what to do on **High Sierra and Mojave**.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: Notion for the current minimum; the Homebrew history for earlier versions · ✅ the adapted one, tested on Catalina |
| Source | Notion's download server |
| Current minimum | macOS 13 Ventura |
| Reviewed | December 25, 2026 |

</details>

## Install the version for your macOS

1. Download the `.dmg` in your row. The links are for **Intel Macs**. On an M1 or later Mac, the file has the same name ending in `-arm64.dmg`.
2. Open it and drag **Notion** to **Applications**.
3. Sign in with your account.

The app may tell you there is an update. Don't accept it: the new one needs macOS 13. We don't know how long Notion will let old versions in; if it stops one day, use the browser.

## Notion in Firefox, like an app

1. Open [notion.so](https://www.notion.so) and sign in.
2. Right-click the tab → **Pin Tab**. It opens by itself every time.
3. Keep in mind that in the browser you need an internet connection.

## The current version on Catalina

The [current Notion guide for Catalina](../../macos-catalina/notion-actual/README.en.md) adapts the official app on your Mac. It is tested on a 2013 MacBook Pro up to the sign-in screen.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| 4.1.2, Intel | `7c3a8356f5da4c0d4ab8b1ebcb6ee81a11cd246ac9dadb544ffe9636a38d129a` |
| 6.4.0, Intel | `778fabecce284735e1eb5a2463b776b080bfc2a857511fe4a56f1cbe993d7858` |
| 7.37.1, Intel | `2d1d7916290b6f093098d424a565fc8cf00eff0c9d8f9f0f3b4b000f3d205b81` |

## FAQ

**What is the last Notion version for macOS Monterey?**
7.37.1, from October 2026. 7.38.1 already needs macOS 13.

**What is the last Notion version for macOS Big Sur?**
6.4.0. 7.0.0, from January 2026, needs macOS 12.

**Does Notion work on macOS Catalina?**
Yes. The last official app is 4.1.2, the web version runs in Firefox, and we also adapted 7.48 on Catalina.

**Do I lose my pages if I change versions?**
No. They are on Notion's servers. Just make sure the last thing you wrote offline has synced.

**What about Notion Calendar?**
It is a separate app with other requirements: Notion says it supports macOS 11 or later.

## Sources

- [Notion: system requirements](https://www.notion.com/help/system-requirements-for-notion)
- [Notion Calendar apps](https://www.notion.com/help/notion-calendar-apps)
- [Notion history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/n/notion.rb): versions, minimums and SHA-256

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
