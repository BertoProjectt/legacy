# GIMP, Inkscape and Krita on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** All three are free and up to date on **Big Sur**. On Catalina you get current Krita, GIMP 2.10.38 and Inkscape 1.4.2.

## Last version for each macOS

| macOS | GIMP | Inkscape | Krita |
|---|---|---|---|
| macOS 10.13 High Sierra | **[2.10.38](https://download.gimp.org/gimp/v2.10/macos/)** | **[1.4.2](https://inkscape.org/release/inkscape-1.4.2/mac-os-x/)** | **[5.2.2](https://download.kde.org/stable/krita/5.2.2/krita-5.2.2.dmg)** |
| macOS 10.14 Mojave | **[2.10.38](https://download.gimp.org/gimp/v2.10/macos/)** | **[1.4.2](https://inkscape.org/release/inkscape-1.4.2/mac-os-x/)** | **[5.2.3](https://download.kde.org/stable/krita/5.2.3/krita-5.2.3.dmg)** |
| **macOS 10.15 Catalina** | **[2.10.38](https://download.gimp.org/gimp/v2.10/macos/)** | **[1.4.2](https://inkscape.org/release/inkscape-1.4.2/mac-os-x/)** | Current (5.3.5) |
| macOS 11 Big Sur | Current (3.2.8) | Current (1.4.4) | Current |
| macOS 12 Monterey | Current | Current | Current |
| macOS 13 Ventura | Current | Current | Current |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** GIMP for photos, Inkscape for logos and vectors, and Krita for drawing. All three have a version back to High Sierra.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

All three are free and still current on **macOS 11 Big Sur**. On Catalina you have the current Krita, GIMP 2.10.38 and Inkscape 1.4.2.

| Fact sheet | |
|---|---|
| Status | 📚 Minimums according to each project and Homebrew's history |
| Source | gimp.org, inkscape.org and KDE's server for Krita |
| License | Open source, free and no account |
| Reviewed | December 25, 2026 |

</details>

## Install

1. Open the link on your row. For GIMP, pick `gimp-2.10.38-x86_64` on an Intel Mac, or `arm64` on an M1. For Inkscape, pick Intel or arm64.
2. Drag the app to **Applications** and open it. GIMP is slow the first time, because it looks for your fonts.
3. Turn off the new version notice in the preferences, if there is one.

## Which one to choose

| You want to | Use | Instead of |
|---|---|---|
| Retouch or crop photos | GIMP | [Photoshop](../photoshop/README.en.md) |
| Make a logo, a poster or an SVG | Inkscape | Illustrator |
| Draw with a tablet | Krita | Photoshop, Procreate |

## Warnings

- **Krita 5.2.6 doesn't start on Mojave**, according to a bug the project itself acknowledges. That is why the table recommends 5.2.3.
- **Inkscape 1.4.3 and 1.4.4:** Homebrew lists macOS 11 as their minimum and other sites say 10.13. Until we can test it, 1.4.2 is the safe choice on Catalina.
- **GIMP 3** needs macOS 11. It opens `.xcf` files from 2.10. The other way round can fail.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| GIMP 2.10.38 (Intel) | `d2d3ac20c762fe12f0dd0ec8d7c6c2f1f3a43e046ecb4ed815a49afcbaa92b92` |
| Inkscape 1.4.2 (Intel) | `f0b05d5195e3aa0ba9d6d6a972f1d7f57abd876532b4d6eb02ecc98c0dcdfdbf` |
| Krita 5.2.2 | `d0802aa05f46423abef89b8c905846ab2ccd28f37dce5d775cf815c470edbed5` |
| Krita 5.2.3 | `1e9014edfd8cef1bf618b6db06ebf6e727a9ce8f92cada2a78bfce15ff96b88a` |

## FAQ

**What is the last GIMP version for macOS Catalina?**
2.10.38, which also accepts High Sierra and Mojave. GIMP 3 needs macOS 11 Big Sur.

**Does Krita work on macOS Catalina?**
Yes. The current Krita, 5.3.5, accepts macOS 10.15 or later. On Mojave use 5.2.3.

**Which Inkscape version should I install on High Sierra, Mojave or Catalina?**
1.4.2. Sources disagree about the minimum macOS of later ones.

**Is there a free Photoshop for an old Mac?**
GIMP is the closest thing and opens many PSD files. If you need Photoshop, its own guide shows which version your macOS accepts.

## Sources

- [Systems supported by GIMP](https://github.com/GNOME/gimp/blob/master/devel-docs/os-support.txt)
- [Krita download](https://krita.org/en/download/), [5.3.3 notes](https://krita.org/en/posts/2026/krita-5.3.3-released/) and [the 5.2.6 bug on Mojave](https://bugs.kde.org/show_bug.cgi?id=498318)
- Homebrew history: [GIMP](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/g/gimp.rb), [Inkscape](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/i/inkscape.rb) and [Krita](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/k/krita.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
