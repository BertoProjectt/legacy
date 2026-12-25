# Docker Desktop on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Current Docker Desktop needs **macOS 14**. Here is the last one for yours.

## Last Docker Desktop version for each macOS

| macOS | Last Docker Desktop | Official download (Intel) | Why |
|---|---|---|---|
| macOS 10.14 Mojave | **4.11.1** | [Download](https://desktop.docker.com/mac/main/amd64/84025/Docker.dmg) | 4.12.0 raised the minimum to macOS 10.15 |
| **macOS 10.15 Catalina** | **4.15.0** | [Download](https://desktop.docker.com/mac/main/amd64/93002/Docker.dmg) | 4.16.0 raised the minimum to macOS 11 |
| macOS 11 Big Sur | **4.24.2** | [Download](https://desktop.docker.com/mac/main/amd64/124339/Docker.dmg) | 4.25.0 raised the minimum to macOS 12 |
| macOS 12 Monterey | **4.41.2** | [Download](https://desktop.docker.com/mac/main/amd64/191736/Docker.dmg) | 4.42.0 raised the minimum to macOS 13.3 |
| macOS 13 Ventura | **4.48.0** | [Download](https://desktop.docker.com/mac/main/amd64/207573/Docker.dmg) | 4.49.0 raised the minimum to macOS 14 |
| macOS 14 or later | Current | [docker.com](https://www.docker.com/products/docker-desktop/) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Docker Desktop 4.15.0; on Big Sur, 4.24.2; on Monterey, 4.41.2. Docker only supports the current macOS and the two before it, so those versions no longer get patches. It also warns that downloads older than 6 months aren't guaranteed: keep the `.dmg`.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Docker Desktop** installs on **macOS 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey and 13 Ventura**, per Docker's official release notes. The current one needs macOS 14.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor, not tested here |
| Source | Docker Desktop's release notes. Downloads and signature checked on December 22, 2026, without opening the app |
| Price | Free for personal use, education and small businesses |
| Reviewed | December 2026 |

</details>

## How to install it

1. Download the `.dmg` for your macOS from the table. It's Docker's official download for Intel Macs; on an M1 or later, look it up in the [release notes](https://docs.docker.com/desktop/release-notes/).
2. Check that Docker signed it: with the `.dmg` open, `codesign -dv /Volumes/Docker/Docker.app` must show `TeamIdentifier=9BNSXJN65R`.
3. Open the `.dmg` and drag **Docker** to **Applications**.
4. Before opening it, check its version and the macOS it needs:

   ```bash
   /usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' /Applications/Docker.app/Contents/Info.plist
   ```

5. In Docker's settings, turn off automatic updates. If you accept one, the new version won't open on your macOS.

## If it fails or runs slowly

- Docker Desktop creates a virtual machine with its own memory. On a Mac with 8 GB, lower its memory to 2 GB in **Settings → Resources**.
- On an Intel Mac, check that the processor supports virtualization: `sysctl kern.hv_support` must print `1`.
- An old version ships an old Docker engine and an old Compose. If a project needs a newer feature, there's no fix within that version.
- Don't open ports to the internet from an unpatched version: use it only for development on your Mac.

## FAQ

**What is the last Docker Desktop version for macOS Catalina?**
Docker Desktop 4.15.0, from December 2022. Version 4.16.0 already needs macOS 11, per Docker's notes.

**Which Docker Desktop works on macOS Big Sur?**
4.24.2. From 4.25.0 on you need macOS 12.

**Which Docker Desktop should I install on macOS Monterey?**
4.41.2. Version 4.42.0 needs macOS 13.3.

**Does Docker Desktop work on Mojave?**
The last one with support is 4.11.1: 4.12.0 raised the minimum to macOS 10.15.

**Why does Docker say my macOS is incompatible?**
Because the website always gives you the current version, which needs macOS 14. Download the one for your macOS from the links in the table.

## Sources

- [Docker Desktop: release notes](https://docs.docker.com/desktop/release-notes/)
- [Docker Desktop: Mac requirements](https://docs.docker.com/desktop/setup/install/mac-install/)
- [Docker: end of macOS 10.14 support](https://www.docker.com/blog/what-you-need-to-know-about-macos-x-10-14-deprecation/)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
