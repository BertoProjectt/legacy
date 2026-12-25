# Safari on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor · ✅ current Firefox and Chrome, on Catalina.** Each macOS keeps its last Safari. If a page comes up blank, **open it in another browser**.

## Last Safari for each macOS

| macOS | Last Safari | Last Firefox | Last Chrome |
|---|---|---|---|
| OS X 10.11 El Capitan | **11.1.2** (2018) | 78 ESR | 103 |
| macOS 10.12 Sierra | **12.1.2** (2019) | 115 ESR | 103 |
| macOS 10.13 High Sierra | **13.1.2** (2020) | 115 ESR | 116 |
| macOS 10.14 Mojave | **14.1.2** (2021) | 115 ESR | 116 |
| **macOS 10.15 Catalina** | **15.6.1** (2022) | **Current** ✅ | 128, or the [current one adapted](../../macos-catalina/chrome-actual/README.en.md) ✅ |
| macOS 11 Big Sur | **16.6.1** (2023) | **Current** | 138 |
| macOS 12 Monterey | **17.6** (2024) | **Current** | 150 |
| macOS 13 Ventura | **18.6** (2025) | **Current** | Current |
| macOS 14 Sonoma or later | Safari 26 or later | Current | Current |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Big Sur and Monterey, install the current Firefox: it still gets features and patches. On High Sierra and Mojave, Firefox 115 ESR.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Safari can't be downloaded on its own: **each macOS keeps its last Safari for good**. If a page is blank, asks for another browser or won't let you in, the fix isn't updating Safari, it is opening it in another browser.

| Fact sheet | |
|---|---|
| Status | 📚 Versions per Apple and its security notices; El Capitan and Sierra are for reference · ✅ Firefox and Chrome tested on Catalina |
| Where Safari comes from | Only from System Preferences → Software Update |
| Security | An unpatched Safari is a poor choice for banking or email |
| Reviewed | December 25, 2026 |

</details>

## Check your version

Open Safari and choose **Safari → About Safari**. If it isn't the last one on your row, go to **System Preferences → Software Update** and click **More info**: Safari is listed separately and installs without changing macOS.

## Why sites stop working

Every year pages use new browser features. A Safari from 2022 doesn't know them, and the result is buttons that don't respond, blank pages or an "update your browser" message. Your Mac is fine: the browser is what's old.

## What to install instead

| Your macOS | Best choice | Guide |
|---|---|---|
| High Sierra or Mojave | Firefox 115 ESR, patched until March 2027 | [Browsers](../navegadores/README.en.md) |
| Catalina | Current Firefox, or current Chrome adapted | [Browsers](../navegadores/README.en.md) · [Current Chrome](../../macos-catalina/chrome-actual/README.en.md) |
| Big Sur or Monterey | Current Firefox | [Browsers](../navegadores/README.en.md) |
| Ventura | Any of them: all are still current | [Browsers](../navegadores/README.en.md) |

You can also check the last version of [Edge](../edge/README.en.md), [Brave](../brave/README.en.md) and [Opera and Vivaldi](../opera-vivaldi/README.en.md).

## Take your bookmarks and passwords with you

1. In Safari: **File → Export Bookmarks**. Save the file.
2. In Firefox: **Bookmarks → Manage bookmarks → Import and Backup → Import Bookmarks from HTML**.
3. Passwords: since Safari 15 they are in **Preferences → Passwords**, and the three-dots button exports them. That file isn't protected: delete it when you finish.
4. Make the new one your main browser in **System Preferences → General → Default web browser**.

## "The certificate is not valid"

If almost every site gives a certificate error on El Capitan or Sierra, it isn't Safari: those systems lack newer certificates. Firefox ships its own, so sites open there.

## FAQ

**What is the last Safari for macOS Catalina?**
Safari 15.6.1, from August 2022.

**What is the last Safari for macOS Mojave and High Sierra?**
Safari 14.1.2 on Mojave and 13.1.2 on High Sierra.

**What is the last Safari for Big Sur and Monterey?**
Safari 16.6.1 on Big Sur and 17.6 on Monterey.

**Can I install a newer Safari on my old Mac?**
No. Apple only ships it inside each macOS. "Safari for Catalina" files on other sites can't be trusted. Use Firefox, which does have a current version for macOS 10.15 or later.

**What if my bank asks me to update Safari?**
Log in with current Firefox (Catalina or later) or Firefox 115 ESR (High Sierra and Mojave).

**Is it safe to keep using Safari on Catalina?**
To read sites you know, yes. For passwords and payments, use a browser that still gets patches.

## Sources

- [Apple: update Safari](https://support.apple.com/en-us/102665)
- [Apple security releases](https://support.apple.com/en-us/100100): dates for Safari 15.6.1, 16.6.1, 17.6 and 18.6
- [MacRumors: Safari 14.1.2 for Catalina and Mojave](https://www.macrumors.com/2021/07/19/apple-releases-safari-14-1-2-update/)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
