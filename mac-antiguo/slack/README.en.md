# Slack on an old Mac: what to do when the app won't let you in

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** The Slack app needs **macOS 14**. On an older Mac use it in the **browser**: here is which one works.

## Slack on each macOS

| macOS | Slack app | Slack in the browser |
|---|---|---|
| OS X 10.11 El Capitan | ❌ | ❌ The last Firefox is 78 |
| macOS 10.12 to 10.14 (Sierra, High Sierra, Mojave) | ❌ | ❌ Firefox 115 ESR and Chrome 116 are below the minimum |
| **macOS 10.15 Catalina** | ❌ Support ended before 2024 | ✅ With current Firefox (Chrome 128 is too old) |
| macOS 11 Big Sur | ❌ Since September 1, 2024 | ✅ With current Firefox (Chrome 138 is too old) |
| macOS 12 Monterey | ❌ Since May 18, 2026 | ✅ With current Firefox or Chrome 150 |
| macOS 13 Ventura | ❌ Since November 9, 2026 | ✅ With current Firefox or Chrome |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** if the app tells you to update and your Mac runs Catalina, Big Sur or Monterey, install **current Firefox** and open [app.slack.com](https://app.slack.com). It's the same Slack, with the same channels and messages.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Since **November 9, 2026** the Slack app needs **macOS 14**. Here is how to keep using Slack on **High Sierra, Mojave, Catalina, Big Sur and Monterey**: which browser on each macOS meets Slack's minimum, and where there is no way left.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Slack's support lifecycle and system requirements |
| App minimum | macOS 14 and Slack 4.47.59 |
| Browser minimum | Firefox 145 or Chrome 143 |
| Reviewed | December 2026 |

</details>

## Move from the app to Firefox

1. Install or update Firefox from [mozilla.org](https://www.mozilla.org/firefox/). **Firefox → About Firefox** must say 145 or higher.
2. Go to [app.slack.com](https://app.slack.com) and type your workspace address.
3. When Firefox asks, allow **notifications**.
4. Pin the tab: right-click it → **Pin Tab**. It will open by itself every time.

Huddles work in the browser, but Slack only supports them in Firefox and Chrome, not Safari.

## Why the old app is no use

With other apps you can stay on the last compatible version. Not with Slack: once an app version leaves the support schedule, **Slack won't let you in until you update**. That's why there is no link to an old version here.

## When it will change again

Slack raises its minimums twice a year, in **May and November**. Firefox on Catalina, Big Sur or Monterey will keep you going as long as Mozilla ships Firefox for your system; check the [browser table](../navegadores/README.en.md).

## FAQ

**Does Slack work on macOS Catalina?**
The app doesn't, but Slack on the web meets the requirements in current Firefox, which still installs on Catalina. Slack asks for Firefox 145 or later.

**Does the Slack app work on macOS Monterey?**
Not any more. Slack ended support for macOS 12 on May 18, 2026. It does work in the browser, with current Firefox or Chrome 150.

**Can I install an old version of Slack?**
It won't help: Slack blocks unsupported versions and asks you to update before you can get in.

**What about Mojave or High Sierra?**
There is no supported way: Slack needs Firefox 145 or Chrome 143, and the last ones on those systems are Firefox 115 ESR and Chrome 116.

**Do I lose my messages if I use the browser?**
No. Messages, channels and files live on Slack's servers and are the same.

## Sources

- [Slack: support lifecycle for operating systems, app versions and browsers](https://slack.com/help/articles/1500001836081-Slack-support-lifecycle-for-operating-systems-app-versions-and-browsers)
- [Slack: system requirements](https://slack.com/help/articles/115002037526-System-requirements-for-using-Slack)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
