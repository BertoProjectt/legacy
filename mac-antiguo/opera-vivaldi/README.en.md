# Opera and Vivaldi on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Opera and Vivaldi now need **macOS 13**. Here is the last one of each for your macOS.

## Last version of Opera and Vivaldi for each macOS

| macOS | Opera | Vivaldi | Chromium |
|---|---|---|---|
| macOS 10.13 / 10.14 | [102.0.4880.78](https://get.geo.opera.com/pub/opera/desktop/102.0.4880.78/mac/Opera_102.0.4880.78_Setup.dmg) | [6.2.3105.56](https://downloads.vivaldi.com/stable-auto/Vivaldi.6.2.3105.56.universal.tar.xz) | 116 |
| **macOS 10.15 Catalina** | [114.0.5282.222](https://get.geo.opera.com/pub/opera/desktop/114.0.5282.222/mac/Opera_114.0.5282.222_Setup.dmg) | [6.9.3447.55](https://downloads.vivaldi.com/stable-auto/Vivaldi.6.9.3447.55.universal.tar.xz) | 128 |
| macOS 11 Big Sur | [122.0.5643.150](https://get.geo.opera.com/pub/opera/desktop/122.0.5643.150/mac/Opera_122.0.5643.150_Setup.dmg) | [7.5.3735.74](https://downloads.vivaldi.com/stable-auto/Vivaldi.7.5.3735.74.universal.tar.xz) | 138 |
| macOS 12 Monterey | [134.0.5954.66](https://get.geo.opera.com/pub/opera/desktop/134.0.5954.66/mac/Opera_134.0.5954.66_Setup.dmg) | [8.1.4087.75](https://downloads.vivaldi.com/stable-auto/Vivaldi.8.1.4087.75.universal.tar.xz) | 150 |
| macOS 13 Ventura or later | Current (142) | Current (8.3) | Current |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** if your Opera updated itself and no longer opens, install the one in your row over it. None of these versions gets patches any more: for banking and shopping, use a [supported Firefox](../navegadores/README.en.md).

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Current **Opera** and **Vivaldi** need **macOS 13 Ventura**. Here is the last version of each for **High Sierra, Mojave, Catalina, Big Sur and Monterey**, linked to the official server.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: versions and minimums from the Homebrew history, cross-checked with the Chromium inside each one |
| Source | Opera's and Vivaldi's download servers |
| Current minimum | macOS 13 Ventura for both |
| Reviewed | December 25, 2026 |

</details>

## Opera won't open after an update

It happened on Big Sur in late 2025: Opera updated itself to 123, which no longer supports macOS 11, and stopped opening. [The Opera forum](https://forums.opera.com/topic/87102/opera-123-0-5669-47-not-running-with-macos-11-7-10-big-sur) explains it: 123 uses Chromium 139, which dropped Big Sur. To go back:

1. Copy the folder `~/Library/Application Support/com.operasoftware.Opera`, which holds your bookmarks and tabs.
2. Move **Opera** to the Trash.
3. Download the version in your row, open it and drag it to **Applications**.

Opera will look for updates again. If it happens twice, you lose nothing: the same installer works again.

## Install Vivaldi

The file is a `.tar.xz`. Double-click it to unpack; if your macOS won't open it, use Terminal (type the command, a space, and drag the file in):

```bash
tar -xf
```

**Vivaldi.app** appears in your home folder. Drag it to **Applications**. Under **Vivaldi → Settings → General** you can turn off automatic updates.

## Why both stop at the same time

Opera and Vivaldi are built on **Chromium**, like Chrome, [Brave](../brave/README.en.md) and [Edge](../edge/README.en.md). When Chromium drops a macOS, all of them follow within weeks. The "Chromium" column in the table tells you which Chrome each version matches.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| Opera 102.0.4880.78 | `a06a0b6ae33ca5904210934d2ffa33e1c5c898700bfe0ec670147d33f37843a3` |
| Opera 114.0.5282.222 | `c0714394afbc547bc4ff36ae11ae9100f87b3c7e3791a11b96a5d56197785c38` |
| Opera 122.0.5643.150 | `aec89aee6a68ebf0c5ffad30d0929f9f5208282326c23ddc5941bfe97862240f` |
| Opera 134.0.5954.66 | `7e5eb1e50fd7dfaa825655c29bf1e8e084c1b48c406436d28cd67b2c1f5a0633` |
| Vivaldi 6.2.3105.56 | `ee72458d51fb5ad9cfc2ee80abeecc95b6aa642e06cdc03792740c16ed74efb0` |
| Vivaldi 6.9.3447.55 | `edc907afc1587cfd8534e9fdc0f108de8ff7cf21bf0c023fd923a4e5366e0566` |
| Vivaldi 7.5.3735.74 | `3d7c41c96bc3146ee42df83ff3cb0d8083388c461aedf5bc0a085948ed420057` |
| Vivaldi 8.1.4087.75 | `86d1c660a92cb8fcc37551eebb3179fd3c1c9e515a4b9fabece42f33227722ab` |

## FAQ

**What is the last Opera version for macOS Catalina?**
Opera 114, with Chromium 128. We link 114.0.5282.222.

**What is the last Opera version for macOS Big Sur?**
Opera 122. Opera 123 uses Chromium 139 and no longer opens on macOS 11.

**What is the last Vivaldi version for macOS Monterey?**
Vivaldi 8.1. From 8.2, released in September 2026, it needs macOS 13.

**What is the last Vivaldi version for macOS Catalina?**
Vivaldi 6.9.3447.55. Version 7.0 needs macOS 11.

**Are these versions safe?**
They open, but they get no security patches. On Catalina, Big Sur and Monterey, current Firefox does.

## Sources

- [Opera forum: 123 doesn't run on Big Sur](https://forums.opera.com/topic/87102/opera-123-0-5669-47-not-running-with-macos-11-7-10-big-sur)
- [Opera history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/o/opera.rb)
- [Vivaldi history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/v/vivaldi.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
