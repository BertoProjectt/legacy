# WhatsApp on an old Mac: what works on each macOS

[Versión en español](README.md)

> **Status: ✅ tested on Catalina · 📚 the rest, per the vendor.** The WhatsApp app needs **macOS 12.1**. On your Mac you can use WhatsApp Web, and on Catalina, in an app of its own.

## WhatsApp on each macOS

| macOS | Official app | How to use WhatsApp |
|---|---|---|
| OS X 10.11 El Capitan | ❌ | ❔ Firefox 78 is too old; don't expect it to work |
| macOS 10.12 / 10.13 / 10.14 | ❌ | ❔ WhatsApp Web in [Firefox 115 ESR](../navegadores/README.en.md), untested |
| **macOS 10.15 Catalina** | ❌ | ✅ [WhatsApp in its own app](../../macos-catalina/whatsapp/README.en.md), or WhatsApp Web in current Firefox |
| macOS 11 Big Sur | ❌ Since 2025 | 📚 WhatsApp Web in current Firefox · ❔ the Catalina app should work |
| macOS 12 Monterey (12.1 or later) | ✅ Current | 📚 [whatsapp.com/download](https://www.whatsapp.com/download) or the App Store |
| macOS 13 Ventura or later | ✅ Current | 📚 Same |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Monterey and later, install the normal app. On Catalina, use our guide. On Big Sur or older, open [web.whatsapp.com](https://web.whatsapp.com) in Firefox: same chats.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The WhatsApp app for Mac needs **macOS 12.1 Monterey** or later. Here is what you can use on **High Sierra, Mojave, Catalina and Big Sur**, and how to have a **WhatsApp app with its own Dock icon** on Catalina.

| Fact sheet | |
|---|---|
| Status | 📚 Per the WhatsApp Help Center and the Homebrew history · ✅ the own-app version, tested on Catalina |
| App minimum | macOS 12.1 |
| Web minimum | The latest Chrome, Firefox, Edge, Opera or Safari, per WhatsApp |
| Reviewed | December 25, 2026 |

</details>

## WhatsApp's own site still says "macOS 11"

In December 2026 WhatsApp's pages disagree: the download page still mentions macOS 11, while [its Help Center](https://faq.whatsapp.com/451924530376167/?cms_platform=mac-desktop) asks for **macOS 12.1**. The file needs macOS 12 too: Homebrew recorded it back in April 2025, with version 25.8.76. If you are on Big Sur and the download won't open, that's why.

## Use WhatsApp Web

1. Open [web.whatsapp.com](https://web.whatsapp.com) in your browser.
2. On your phone: **WhatsApp → Linked devices → Link a device**.
3. Scan the QR code.
4. Leave the option to stay signed in checked.
5. In Firefox, right-click the tab → **Pin Tab**, and allow notifications.

WhatsApp says Safari only works from macOS 11: on Catalina or older, use Firefox.

## A WhatsApp app on Catalina

This site has a [guide to build a WhatsApp app on Catalina](../../macos-catalina/whatsapp/README.en.md). Inside it is the official WhatsApp Web, but with its own Dock icon, notifications and unread count. The script only uses official files, and you can read all of it before running it.

It should work the same on Big Sur, because its Electron supports macOS 10.15 or later. We have not tested it.

## Why we don't link an old version

The previous desktop WhatsApp (2.2335.9, from August 2023) was a different app and Meta retired it: it tells you to update and won't let you go on. **Don't trust sites offering "WhatsApp for Catalina" or "WhatsApp for Mojave"**: you would be giving them access to your chats.

**On an old Windows PC?** See [WhatsApp and other apps on Windows 7, 8.1 and 10](../../windows-antiguo/README.en.md).

## FAQ

**Does WhatsApp work on macOS Catalina?**
Not the official app, because it needs macOS 12.1. WhatsApp Web does work, in Firefox or as its own app with this site's guide.

**Does the WhatsApp app work on macOS Big Sur?**
Not any more. Since 2025 it needs macOS 12. Use WhatsApp Web in current Firefox.

**Which macOS does WhatsApp for Mac need?**
macOS 12.1 Monterey or later, according to the WhatsApp Help Center.

**Can I download an old version of WhatsApp for Mac?**
It won't help: old versions stop connecting and ask you to update. Getting them from other sites isn't safe either.

**Does WhatsApp work on High Sierra or Mojave?**
Not the app. WhatsApp Web might open in Firefox 115 ESR, but we have not tested it and WhatsApp only promises current browsers.

## Sources

- [WhatsApp: about WhatsApp for desktops](https://faq.whatsapp.com/451924530376167/?cms_platform=mac-desktop)
- [WhatsApp: supported browsers](https://faq.whatsapp.com/803865374003522/?cms_platform=mac-desktop)
- [WhatsApp history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/w/whatsapp.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
