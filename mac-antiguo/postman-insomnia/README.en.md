# Postman and Insomnia on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor · ✅ the current one, adapted, on Catalina.** Postman and Insomnia now need **macOS 12**. Here are the last versions for earlier systems.

## Last version for each macOS

| macOS | Postman (Intel) | Insomnia |
|---|---|---|
| macOS 10.13 / 10.14 | No data | **[8.3.0](https://github.com/Kong/insomnia/releases/download/core%408.3.0/Insomnia.Core-8.3.0.dmg)** |
| **macOS 10.15 Catalina** | **[11.63.0](https://dl.pstmn.io/download/version/11.63.0/osx64)** · or [12.41 adapted](../../macos-catalina/postman-actual/README.en.md) ✅ | **[10.3.0](https://github.com/Kong/insomnia/releases/download/core%4010.3.0/Insomnia.Core-10.3.0.dmg)** |
| macOS 11 Big Sur | **[12.34.0](https://dl.pstmn.io/download/version/12.34.0/osx64)** | **[11.6.2](https://github.com/Kong/insomnia/releases/download/core%4011.6.2/Insomnia.Core-11.6.2.dmg)** |
| macOS 12 Monterey | Current (12.42) | Current ([13.5.0](https://github.com/Kong/insomnia/releases/download/core%4013.5.0/Insomnia.Core-13.5.0.dmg)) |
| macOS 13 Ventura or later | Current | Current |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Postman 12.41 adapted with our guide or the official 11.63.0. On Big Sur, 12.34.0.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Postman and Insomnia now need **macOS 12 Monterey**. Here are the last versions for earlier systems, with their official files.

| Fact sheet | |
|---|---|
| Status | 📚 Insomnia minimums read from its files; Postman's come from Homebrew's history · ✅ Postman 12.41 adapted, tested on Catalina sending requests |
| Source | `dl.pstmn.io` (Postman) and Kong's GitHub (Insomnia) |
| Works on | The Postman links are for Intel Macs; Insomnia works on Intel and Apple Silicon |
| Reviewed | December 25, 2026 |

</details>

## Install Postman

1. Download the `.zip` on your row. Opening it gives you **Postman**.
2. Drag it to **Applications**.
3. Postman updates itself. In **Settings → Update**, turn off automatic download of major versions, so you don't end up with one your system can't open.

Your collections live in your Postman account, so the older version shows them too. Without an account, use **Export** before switching.

## On Catalina, the current Postman

The [current Postman on Catalina guide](../../macos-catalina/postman-actual/README.en.md) downloads the official Postman, checks its signature and adapts it on your Mac. We tested it on a 2013 MacBook Pro sending HTTP requests without an account.

## Install Insomnia

Drag **Insomnia** to **Applications** and, in **Preferences → General**, untick automatic updates. Since version 8 Insomnia offers to create an account; you can carry on with the local **Scratch Pad**.

## And always: curl

For a quick test, every macOS ships `curl`:

```bash
curl -i https://postman-echo.com/get
```

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| Postman 11.63.0 (Intel) | `183a05514d96ef54fae94260e94e23184918b98b9340e3ec8fb02ac569d2547e` |
| Postman 12.34.0 (Intel) | `1fce3db9c4a60dff546658f8b9a51aa8b9731a3292f974a9fae7069dd46863ab` |
| Insomnia 8.3.0 | `90c377bc64cedc70405cb34a13361846744f3b25a997d5f8ce21b874db630d45` |
| Insomnia 10.3.0 | `df094a391b2424f1713f2d9401136b6cb52b7b0c5128f636b107d35fc0d9076f` |
| Insomnia 11.6.2 | `26ad3d7cac3aeeef8cccf1ddeea0af821be0df704776d54323970e7fde33e564` |
| Insomnia 13.5.0 | `bf10dc8e0bd59636938b9122fc957632f74e5a8843b6f511101c9083c3a73337` |

## FAQ

**What is the last Postman version for macOS Catalina?**
The official one is 11.63.0. We also adapted and tested 12.41 on Catalina with this site's guide.

**What is the last Postman version for macOS Big Sur?**
12.34.0. Later ones need macOS 12.

**Does Insomnia work on macOS Catalina?**
Yes, 10.3.0. Version 11 needs macOS 11.

**Does Insomnia work on Mojave or High Sierra?**
Yes, 8.3.0.

**Do I lose my Postman collections if I install an earlier version?**
Not if you have an account, because they are in the cloud. If you don't, export them first.

## Sources

- [Postman](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/p/postman.rb) and [Insomnia](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/i/insomnia.rb) history in Homebrew
- [Insomnia releases on GitHub](https://github.com/Kong/insomnia/releases): minimum read from each file

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
