# Signal Desktop on an old Mac: what works on each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor · ✅ the current one, adapted, on Catalina.** Signal needs **macOS 13** and its old versions **expire**. Here is what you can still do.

## Signal Desktop on each macOS

| macOS | Last version that supported it | Does it still connect? |
|---|---|---|
| macOS 10.13 / 10.14 | 6.41.0 (December 2023) | ❌ Expired |
| **macOS 10.15 Catalina** | 7.30.0 (October 2024) | ❌ Expired · ✅ [Signal 8.38 adapted](../../macos-catalina/signal-actual/README.en.md) |
| macOS 11 Big Sur | 7.71.0 (September 2025) | ❌ Expired · ❔ the Catalina method should work |
| macOS 12 Monterey | 8.27.0 (September 2026) | ❌ Expired in mid-December 2026 · ❔ the Catalina method should work |
| macOS 13 Ventura or later | Current | ✅ Yes, from [signal.org](https://signal.org/download/) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Ventura or later, install normal Signal. On Catalina, adapt the current one with our guide. On the others, keep using Signal on your phone: your messages are not lost.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Signal Desktop needs **macOS 13 Ventura** since September 2026. Staying on an old version doesn't work here: **Signal versions expire** and stop connecting. This page tells you which one was the last for each macOS and what is left to do.

| Fact sheet | |
|---|---|
| Status | 📚 Minimums read from Signal's code · ✅ the adapted one, tested on Catalina up to linking the phone |
| Current minimum | macOS 13 Ventura (since 8.28.0) |
| Expiry | 60 days per version in current ones, according to its code |
| Reviewed | December 25, 2026 |

</details>

## Why keeping an old Signal isn't enough

Every Signal version carries an **expiry date**. In the code of 8.27.0, the last one for Monterey, it was 91 days; in 8.39 it is **60**. After that, the app says it has expired and stops sending and receiving until you update. They do it for security, so nobody talks with outdated encryption.

That's why this page doesn't link old installers: you would download them for nothing.

## What changed at each jump

Signal is built with **Electron**, which has a Chrome inside. These are the jumps, read from each version's `package.json`:

| Signal version | Electron | macOS it needs |
|---|---|---|
| 6.42.0 | 27 | macOS 10.15 |
| 7.31.0 | 33 | macOS 11 |
| 7.72.0 | 38 | macOS 12, because of its Electron |
| 8.28.0 | 44 | macOS 13 |

## On Catalina, current Signal

The [current Signal guide for Catalina](../../macos-catalina/signal-actual/README.en.md) downloads official Signal, checks its signature and adapts it on your Mac. It is tested on a 2013 MacBook Pro. Since every version expires, you repeat the process now and then.

On Big Sur and Monterey, current Signal is missing fewer functions than on Catalina, so the method should work. [The adapting prompt](../adaptar/README.en.md) explains the job to your AI assistant.

## Your messages

The main copy is on your phone. The Mac's copy is in `~/Library/Application Support/Signal`. Don't delete that folder: if you use Signal on that Mac again later, it can pick it up.

## FAQ

**Does Signal work on macOS Monterey?**
Not the current version: since 8.28.0 it needs macOS 13. The last one for Monterey was 8.27.0, from September 2026, which expired after 91 days.

**Does Signal work on macOS Catalina?**
Not the official one. With this site's guide, Signal 8.38 runs on Catalina up to linking your phone; we have not tested calls.

**Why does Signal say my version has expired?**
Because every version has an expiry date. You have to install a newer one, and the newer one may need a macOS you don't have.

**Can I change the Mac's date so it doesn't expire?**
We don't recommend it: with a wrong date, secure websites and other apps fail.

**Do I lose my chats if Signal stops opening on the Mac?**
No. They are on your phone, which is the main device.

## Sources

- [Signal Desktop 8.28.0 code: minimum macOS and Electron](https://github.com/signalapp/Signal-Desktop/blob/v8.28.0/package.json)
- [Signal Desktop 8.39.3 code: when each version expires](https://github.com/signalapp/Signal-Desktop/blob/v8.39.3/ts/util/buildExpiration.std.ts)
- [Signal history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/s/signal.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
