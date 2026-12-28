# Microsoft Edge on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Edge needs **macOS 13** since version 151. Here is the last one for your macOS and how to go back to it.

## Last Microsoft Edge version for each macOS

| macOS | Last Edge | Download from Microsoft |
|---|---|---|
| OS X 10.11 / macOS 10.12 | 103 | No checked link |
| macOS 10.13 / 10.14 | **116.0.1938.81** | [.pkg](https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/c88cf1ac-b566-4541-b160-048cb0fefadc/MicrosoftEdge-116.0.1938.81.pkg) |
| **macOS 10.15 Catalina** | **128.0.2739.79** | [.pkg](https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/28b1932d-413c-4868-b79f-f72482800efb/MicrosoftEdge-128.0.2739.79.pkg) |
| macOS 11 Big Sur | **138.0.3351.121** | [Download](https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/157da964-2596-4b50-a0fb-b959727db5ae/MicrosoftEdge-138.0.3351.121.dmg) |
| macOS 12 Monterey | **150.0.4078.105** | [Download](https://msedge.sf.dl.delivery.mp.microsoft.com/filestreamingservice/files/91f7c352-7e04-44c0-bafe-101ee6d44bba/MicrosoftEdge-150.0.4078.105.dmg) |
| macOS 13 Ventura or later | Current | [microsoft.com/edge](https://www.microsoft.com/edge/download) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** if Edge stopped opening, it updated to a version your macOS can't run. Install the one in your row over it. Since it will look for updates again, a [Firefox that still gets patches](../navegadores/README.en.md) is the better everyday browser.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Edge needs **macOS 13 Ventura** since version 151. Some Monterey users saw it **update itself and stop opening**. Here is the last Edge version for **High Sierra, Mojave, Catalina, Big Sur and Monterey**, and how to go back to it.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: Big Sur and Monterey per Microsoft; Catalina and earlier per Chromium and the Homebrew history |
| Source | Microsoft's download server |
| Current minimum | macOS 13 Ventura (since Edge 151) |
| Reviewed | December 25, 2026 |

</details>

## Edge updated itself and won't open

This has happened to Monterey users since the summer of 2026: Edge's updater installed 151 or 152 without checking the macOS version. To fix it:

1. Download the version in your row.
2. Drag the **Microsoft Edge** copy that won't open to the Trash. Your favorites are not deleted: they are in `~/Library/Application Support/Microsoft Edge`. Copy that folder somewhere safe first.
3. Install the version you downloaded and open it.
4. Turn on sync with your Microsoft account, or export your favorites to a file, in case it happens again.

**Note:** Edge may update itself again. In the [Microsoft forum thread](https://learn.microsoft.com/en-us/answers/questions/5988994/microsoft-edge-auto-updates-to-151-152-on-macos-12) one user stopped it by locking the updater's folders. We don't list that as a step because we haven't tested it.

## Why it stops working

Edge is built on **Chromium**, like Chrome, and drops each macOS at the same time. Microsoft publishes it this way: macOS 11 was supported from Edge 129 to 138, and macOS 12 from Edge 139 to 150. A frozen version **gets no security patches**.

## Move your favorites to Firefox

In Firefox: **File → Import From Another Browser… → Microsoft Edge**. It copies favorites, history and passwords. Current Firefox still installs on Catalina, Big Sur and Monterey; on Sierra, High Sierra and Mojave you get 115 ESR.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| 116.0.1938.81 | `98fd52cbf1c290914b85339853056643cdf8cc114b1c630fa119d3394c00d49f` |
| 128.0.2739.79 | `8bcdd29a37414136e46860acb6c151d3ae1f9ef1ee62464a0d00a7eda71b5e29` |
| 138.0.3351.121 | `0dd83f8a8e7840a82bda170da48114364060e4287abfdbf006b56d35e2e9685d` |
| 150.0.4078.105 | `ad068a173f76c3f0b9183418fdda344fde7e61fe369416fdb307c502b01bf5d1` |

## FAQ

**Why won't Microsoft Edge open on macOS Monterey?**
Because it updated to version 151 or later, which needs macOS 13. The last one for Monterey is 150: install it over the top.

**What is the last Edge version for macOS Big Sur?**
138. According to Microsoft, macOS 11 was supported from Edge 129 to Edge 138.

**What is the last Edge version for macOS Catalina?**
128, because Chromium 129 already needs macOS 11.

**Do I lose my favorites if I install an earlier version?**
You shouldn't: they are in a separate folder in your user account. Back it up first, because an old Edge may not open a profile created by a newer one.

**Is it safe to stay on Edge 150 on Monterey?**
It works, but it gets no more patches. For banking or shopping, current Firefox is safer and still supports Monterey.

## Sources

- [Microsoft: Edge supported operating systems](https://learn.microsoft.com/en-us/deployedge/microsoft-edge-supported-operating-systems)
- [Microsoft forum: Edge updates to 151/152 on Monterey and won't launch](https://learn.microsoft.com/en-us/answers/questions/5988994/microsoft-edge-auto-updates-to-151-152-on-macos-12)
- [Edge history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/m/microsoft-edge.rb): versions, links and SHA-256

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
