# Microsoft Teams on an old Mac: what to do when the app stops working

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** The Teams app only supports **the three latest macOS**. On yours, join from the browser.

## Teams on each macOS

| macOS | Teams app | Teams in the browser |
|---|---|---|
| OS X 10.11 and macOS 10.12 to 10.14 (Mojave) | ❌ | ❌ Firefox 115 ESR and Chrome 116 fall outside what Microsoft supports |
| **macOS 10.15 Catalina** | ❌ | ✅ With current Firefox (Chrome 128 is too old) |
| macOS 11 Big Sur | ❌ | ✅ With current Firefox (Chrome 138 is too old) |
| macOS 12 Monterey | ❌ | ✅ With current Firefox (Chrome 150 is too old) |
| The three most recent macOS versions | ✅ | ✅ |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Big Sur or Monterey, install **current Firefox** and go to [teams.microsoft.com](https://teams.microsoft.com). It's the same Teams, with your teams, chats and meetings.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The Teams app only supports **the three most recent versions of macOS**. Here is how to keep joining classes and meetings on **Catalina, Big Sur and Monterey**, and what happens on **High Sierra and Mojave**.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Microsoft's Teams client requirements |
| App minimum | One of the three most recent versions of macOS |
| Browser minimum | One of the latest three versions of Firefox, Chrome or Edge, or the latest two of Safari |
| Reviewed | December 2026 |

</details>

## Using Teams in Firefox

1. Install or update Firefox from [mozilla.org](https://www.mozilla.org/firefox/). Let it update itself: Microsoft only supports the latest three versions.
2. Go to [teams.microsoft.com](https://teams.microsoft.com) with your work or school account.
3. To join a meeting from a link, choose to **continue on this browser** instead of opening the app.
4. When Firefox asks, allow the **microphone** and **camera**. On Mojave or later macOS asks too: allow it in **System Preferences → Security & Privacy → Privacy**.
5. To share your screen on Catalina or later, turn on Firefox under **Screen Recording** in that same window, then reopen it.

Not every meeting feature is available in every browser. Do a test run before an important meeting.

## Why the old app is no use

Teams depends on Microsoft's servers. "Classic" Teams, the one that installed on these macOS versions, stopped working on July 1, 2025. That's why we don't link to an old version.

## FAQ

**Does Teams work on macOS Catalina?**
The app doesn't. In the browser it does: Microsoft supports the latest three versions of Firefox, and current Firefox still installs on Catalina.

**Does the Teams app work on macOS Monterey or Big Sur?**
No. Microsoft only supports the three most recent versions of macOS. Use Teams in current Firefox.

**Can I install an old version of Teams?**
It's no use. Classic Teams ended on July 1, 2025.

**What about Mojave or High Sierra?**
There's no supported way: the last Firefox there is 115 ESR and Microsoft asks for one of the latest three versions. If the website doesn't load, join the meeting from your phone.

**Why won't Chrome do?**
It stopped at 128 on Catalina, 138 on Big Sur and 150 on Monterey, and Microsoft asks for one of the latest three.

## Sources

- [Microsoft: Teams client requirements](https://learn.microsoft.com/en-us/microsoftteams/teams-client-system-requirements)
- [Last version of each browser per macOS](../navegadores/README.en.md)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
