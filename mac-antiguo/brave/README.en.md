# Brave on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor · ✅ the current one, adapted, on Catalina.** Today's Brave needs **macOS 13**. Here is the last official installer for your macOS.

## Last Brave version for each macOS

| macOS | Last Brave | Its Chromium | Gets patches |
|---|---|---|---|
| OS X 10.11 / macOS 10.12 | **[1.41.100](https://github.com/brave/brave-browser/releases/download/v1.41.100/Brave-Browser-universal.dmg)** | 103 | No, since 2022 |
| macOS 10.13 / 10.14 | **[1.57.64](https://github.com/brave/brave-browser/releases/download/v1.57.64/Brave-Browser-universal.dmg)** | 116 | No, since 2023 |
| **macOS 10.15 Catalina** | **[1.69.168](https://github.com/brave/brave-browser/releases/download/v1.69.168/Brave-Browser-universal.dmg)** · or [1.101 adapted](../../macos-catalina/brave-actual/README.en.md) ✅ | 128 | No, since 2024 |
| macOS 11 Big Sur | **[1.80.125](https://github.com/brave/brave-browser/releases/download/v1.80.125/Brave-Browser-universal.dmg)** | 138 | No, since 2025 |
| macOS 12 Monterey | **[1.92.144](https://github.com/brave/brave-browser/releases/download/v1.92.144/Brave-Browser-universal.dmg)** | 150 | No, since July 2026 |
| macOS 13 Ventura or later | Current, from [brave.com](https://brave.com/download/) | 159 | Yes |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** download the installer in your row if you want to stay on Brave with your bookmarks. For banking and shopping, a [Firefox that still gets patches](../navegadores/README.en.md) is the better choice, because these Brave versions no longer get security fixes.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Today's Brave needs **macOS 13 Ventura**. Here is the last version for each macOS, from **El Capitan to Monterey**. **Brave keeps all its installers on GitHub**, so you can download the one for your system.

| Fact sheet | |
|---|---|
| Status | 📚 El Capitan to Mojave: minimum read from the official file; the rest, per Brave and Homebrew · ✅ the adapted one, tested on Catalina |
| Source | Brave's official universal installers on GitHub |
| Works on | Intel and Apple silicon Macs |
| Current minimum | macOS 13 Ventura |
| Reviewed | December 25, 2026 |

</details>

## Install it without losing your data

1. In **brave://settings/braveSync** check whether sync is on, or export your bookmarks from **brave://bookmarks**.
2. Download the `.dmg` in your row and open it.
3. Drag **Brave Browser** to **Applications** and accept the replacement.
4. Open it and check the version in **Brave → About Brave**.

**If you come from a newer version**, Brave may refuse to open your profile because a later Brave created it. Don't delete the profile folder: copy `~/Library/Application Support/BraveSoftware` somewhere safe and start with a clean profile.

## Why Brave stops updating

Brave is built on **Chromium**, the base of Chrome. When Chromium drops a macOS, Brave drops it at the same time: Chromium 117 ended High Sierra and Mojave, 129 ended Catalina, 139 ended Big Sur and 151 ended Monterey. Brave's own help page confirms that 1.80.125, with Chromium 138, is the last one for Big Sur.

## On Catalina, current Brave

With this site's method you can run **Brave 1.101 on Catalina**: it downloads the official app and adapts it on your Mac. It is tested on a 2013 MacBook Pro, runs without GPU acceleration, and has to be repeated to get patches. [See the current Brave guide](../../macos-catalina/brave-actual/README.en.md).

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| 1.41.100 | `f6aa4601bf65d744af99546c75c11e5285833fb808cdd58e28eb89c99e202b8d` |
| 1.57.64 | `0e39525bd5cdf6eb83c24c2d6443ad996f09b0c9b5325ffa3411e5bc5a860280` |
| 1.69.168 | `15cdcb7e1782b2e622086179239351d270d325d48a08297581b60df2d9b777fb` |
| 1.80.125 | `3f47fec01e95f5a0c7a588adc3bd8dbb56a81679410255879cae45549c47c06f` |
| 1.92.144 | `d093e567903efb60b9606d1796066883e29383847e2672fe341361d66434785c` |

## FAQ

**What is the last Brave version for macOS Big Sur?**
1.80.125, with Chromium 138. Brave's own help page says so.

**What is the last Brave version for macOS Monterey?**
1.92.144, with Chromium 150. 1.93, from July 2026, already needs macOS 13.

**What is the last Brave version for macOS Catalina?**
The official one is 1.69.168. You can also adapt the current one on your Mac with this site's guide.

**Does Brave work on Mojave or High Sierra?**
Yes, 1.57.64. It is from September 2023 and gets no security patches.

**Where are the old Brave versions?**
On Brave's releases page on GitHub, which is the official one. You don't need to download them from other sites.

## Sources

- [Brave releases on GitHub](https://github.com/brave/brave-browser/releases), with their SHA-256
- [Brave: changes to macOS desktop browser requirements](https://support.brave.app/hc/en-us/articles/18347246446733-Changes-to-macOS-desktop-browser-requirements)
- [Brave history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/b/brave-browser.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
