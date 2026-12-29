# Notion on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per each version's own installer.** The current Notion app needs **macOS 13**. **Download the last one for your macOS here**, straight from Notion's server.

## Last Notion version for each macOS

| macOS | Last Notion | Intel Mac | M1 or later | Why |
|---|---|---|---|---|
| OS X 10.11 El Capitan / macOS 10.12 Sierra | **2.1.15** | [Download](https://desktop-release.notion-static.com/Notion-2.1.15.dmg) | — | 2.1.17 needs macOS 10.13 |
| macOS 10.13 High Sierra / 10.14 Mojave | **2.3.2** | [Download](https://desktop-release.notion-static.com/Notion-2.3.2.dmg) | — | 3.0.0 needs macOS 10.15 |
| **macOS 10.15 Catalina** | **3.18.0** · or [7.48 adapted](../../macos-catalina/notion-actual/README.en.md) | [Download](https://desktop-release.notion-static.com/Notion-3.18.0.dmg) | — | 4.0.0 needs macOS 11 |
| macOS 11 Big Sur | **6.4.0** | [Download](https://desktop-release.notion-static.com/Notion-6.4.0.dmg) | [Download](https://desktop-release.notion-static.com/Notion-6.4.0-arm64.dmg) | 7.0.0 needs macOS 12 |
| macOS 12 Monterey | **7.37.1** | [Download](https://desktop-release.notion-static.com/Notion-7.37.1.dmg) | [Download](https://desktop-release.notion-static.com/Notion-7.37.1-arm64.dmg) | 7.38.1 needs macOS 13 |
| macOS 13 Ventura or later | Current (7.48) | [notion.com](https://www.notion.com/desktop) | [notion.com](https://www.notion.com/desktop) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Monterey, Notion 7.37.1; on Big Sur, 6.4.0; on Catalina, 3.18.0; on Mojave and High Sierra, 2.3.2. Your pages live in Notion's cloud: if the old app won't let you in, open [notion.so](https://www.notion.so) in [Firefox](../navegadores/README.en.md) and pick up where you left off.

<details class="ficha" markdown="1">
<summary>More apps for your macOS</summary>

[Browsers](../navegadores/README.en.md) · [Spotify](../spotify/README.en.md) · [Safari](../safari/README.en.md) · [WhatsApp](../whatsapp/README.en.md) · [Office](../office/README.en.md) · [Discord](../discord/README.en.md) · [Zoom](../zoom/README.en.md) · [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md) · [Photoshop](../photoshop/README.en.md) · [Microsoft Teams](../teams/README.en.md) · [Slack](../slack/README.en.md) · [Steam](../steam/README.en.md) · [Minecraft](../minecraft/README.en.md) · [OBS Studio](../obs/README.en.md) · [VLC](../vlc/README.en.md) · [1Password and Bitwarden](../1password-bitwarden/README.en.md) · [Dropbox and Google Drive](../dropbox-google-drive/README.en.md) · [all the others](../README.en.md).

</details>

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The Notion Mac app needs **macOS 13 Ventura** since October 2026. Here is the last version for **El Capitan, Sierra, High Sierra, Mojave, Catalina, Big Sur and Monterey**, and what to do if it won't let you in.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: the minimum macOS each version declares inside the app (`LSMinimumSystemVersion`) |
| Source | Notion's download server |
| Current minimum | macOS 13 Ventura |
| Reviewed | December 29, 2026: links, minimums and SHA-256 |

</details>

## Install the version for your macOS

1. Download the `.dmg` in your row. Check which Mac you have in the Apple menu → **About This Mac**: if it says **Intel**, use the first download column; if it says **Apple M1** or later, the second.
2. Open it and drag **Notion** to **Applications**.
3. Sign in with your account.

The app may tell you there is an update. Don't accept it: the new one needs a newer macOS. Notion decides how long old versions can sign in, and it hasn't published a date. The older yours is, the more likely it is to ask you to update: if that happens, use the browser.

**"You can't use this version of the application Notion with this version of macOS"** means you downloaded the current version or one from another row. Delete it and install the one for your macOS.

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
| 2.1.15, Intel | `cd04c42533342a1ba2c1bfb345ce1ab3106842a5aa250bf04eeae56068c5b755` |
| 2.3.2, Intel | `4d9125c672fc48baba7c86ccdc40feafb7dbfc1e8739d4318dbac63422ad0ecb` |
| 3.18.0, Intel | `9721342ab5e19fbd66a3d5403c6c76767d1550d7469de28afce180f7cb6d1f62` |
| 6.4.0, Intel | `778fabecce284735e1eb5a2463b776b080bfc2a857511fe4a56f1cbe993d7858` |
| 6.4.0, M1 | `49200a779cd4b8f1eadbe7e901ae14216689337d7db2b7ceba616be178b925a4` |
| 7.37.1, Intel | `2d1d7916290b6f093098d424a565fc8cf00eff0c9d8f9f0f3b4b000f3d205b81` |
| 7.37.1, M1 | `730773ed44c78010968fa3af9ec5d4e5b91021149cbf04b729799091ca785a51` |

## FAQ

**What is the last Notion version for macOS Monterey?**
7.37.1, from October 2026. 7.38.1 already needs macOS 13.

**What is the last Notion version for macOS Big Sur?**
6.4.0, from January 2026. 7.0.0, a week later, needs macOS 12.

**Does Notion work on macOS Catalina?**
Yes. The last official app is 3.18.0, from October 2024: 4.0.0 already needs macOS 11. The web version runs in Firefox, and our [current Notion guide](../../macos-catalina/notion-actual/README.en.md) adapts 7.48 on your Mac.

**Which Notion works on Mojave or High Sierra?**
2.3.2, from November 2023. 3.0.0 needs macOS 10.15.

**And on Sierra or El Capitan?**
2.1.15, from April 2023, which needs OS X 10.11.

**Do I lose my pages if I change versions?**
No. They are on Notion's servers. Just make sure the last thing you wrote offline has synced.

**What about Notion Calendar?**
It is a separate app with other requirements: Notion says it supports macOS 11 or later.

## Sources

- [Notion: system requirements](https://www.notion.com/help/system-requirements-for-notion)
- [Notion Calendar apps](https://www.notion.com/help/notion-calendar-apps)
- [Notion history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/n/notion.rb): versions, dates and SHA-256. The minimum macOS it lists for 4.0 to 4.1.2 (Catalina) doesn't match the app's own, which asks for macOS 11: here we use the app's
- Notion's download server (`desktop-release.notion-static.com`): `LSMinimumSystemVersion` and Electron version read inside each installer

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
