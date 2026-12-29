# Docker Desktop on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per Docker's release notes.** Current Docker Desktop needs **macOS 14**. **Download the last one for your macOS here**, straight from Docker's server.

## Last Docker Desktop version for each macOS

| macOS | Last Docker Desktop | Intel Mac | M1 or later | Why |
|---|---|---|---|---|
| macOS 10.13 High Sierra | **2.3.0.5** | [Download](https://desktop.docker.com/mac/stable/48029/Docker.dmg) | — | Docker dropped High Sierra with 2.4.0.0 |
| macOS 10.14 Mojave | **4.11.1** | [Download](https://desktop.docker.com/mac/main/amd64/84025/Docker.dmg) | — | 4.12.0 needs macOS 10.15 |
| **macOS 10.15 Catalina** | **4.15.0** | [Download](https://desktop.docker.com/mac/main/amd64/93002/Docker.dmg) | — | 4.16.0 needs macOS 11 |
| macOS 11 Big Sur | **4.24.2** | [Download](https://desktop.docker.com/mac/main/amd64/124339/Docker.dmg) | [Download](https://desktop.docker.com/mac/main/arm64/124339/Docker.dmg) | 4.25.0 needs macOS 12 |
| macOS 12 Monterey | **4.41.2** | [Download](https://desktop.docker.com/mac/main/amd64/191736/Docker.dmg) | [Download](https://desktop.docker.com/mac/main/arm64/191736/Docker.dmg) | 4.42.0 needs macOS 13.3 |
| macOS 13 Ventura | **4.48.0** | [Download](https://desktop.docker.com/mac/main/amd64/207573/Docker.dmg) | [Download](https://desktop.docker.com/mac/main/arm64/207573/Docker.dmg) | 4.49.0 needs macOS 14 |
| macOS 14 or later | Current (4.103) | [docker.com](https://www.docker.com/products/docker-desktop/) | [docker.com](https://www.docker.com/products/docker-desktop/) | — |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, Docker Desktop 4.15.0; on Big Sur, 4.24.2; on Monterey, 4.41.2; on Ventura, 4.48.0. Docker only supports the current macOS and the two before it, so those versions no longer get patches. It also warns that downloads older than 6 months aren't guaranteed: keep the `.dmg`.

<details class="ficha" markdown="1">
<summary>More apps for your macOS</summary>

[Browsers](../navegadores/README.en.md) · [Spotify](../spotify/README.en.md) · [Safari](../safari/README.en.md) · [WhatsApp](../whatsapp/README.en.md) · [Office](../office/README.en.md) · [Discord](../discord/README.en.md) · [Zoom](../zoom/README.en.md) · [ChatGPT on Intel Macs](../chatgpt-intel/README.en.md) · [Photoshop](../photoshop/README.en.md) · [Microsoft Teams](../teams/README.en.md) · [Slack](../slack/README.en.md) · [Steam](../steam/README.en.md) · [Minecraft](../minecraft/README.en.md) · [OBS Studio](../obs/README.en.md) · [VLC](../vlc/README.en.md) · [Notion](../notion/README.en.md) · [1Password and Bitwarden](../1password-bitwarden/README.en.md) · [Dropbox and Google Drive](../dropbox-google-drive/README.en.md) · [all the others](../README.en.md).

</details>

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Which **Docker Desktop** installs on **macOS 10.13 High Sierra, 10.14 Mojave, 10.15 Catalina, 11 Big Sur, 12 Monterey and 13 Ventura**, per Docker's official release notes. The current one needs macOS 14.

| Fact sheet | |
|---|---|
| Status | 📚 Reference: per the vendor |
| Source | Docker Desktop's release notes and requirements. Links and SHA-256 read from Docker's server on December 29, 2026 (the SHA-256 of 2.3.0.5, from Homebrew) |
| Price | Free for personal use, education and small businesses |
| Reviewed | December 2026 |

</details>

## How to install it

1. Check which Mac you have in the Apple menu → **About This Mac**: if it says **Intel**, use the first download column; if it says **Apple M1** or later, the second.
2. Check that Docker signed it: with the `.dmg` open, `codesign -dv /Volumes/Docker/Docker.app` must show `TeamIdentifier=9BNSXJN65R`.
3. Open the `.dmg` and drag **Docker** to **Applications**.
4. Before opening it, check its version and the macOS it needs:

   ```bash
   /usr/libexec/PlistBuddy -c 'Print CFBundleShortVersionString' -c 'Print LSMinimumSystemVersion' /Applications/Docker.app/Contents/Info.plist
   ```

5. In Docker's settings, turn off automatic updates. If you accept one, the new version won't open on your macOS.

## Which Docker Engine and Compose each version ships

If your project needs a newer Compose or engine, check before installing:

| Docker Desktop | Date | Docker Compose | Docker Engine |
|---|---|---|---|
| 2.3.0.5 | September 2020 | 1.27.2 | 19.03 |
| 4.11.1 | August 2022 | 2.7.0 | 20.10 |
| 4.15.0 | December 2022 | 2.13.0 | 20.10 |
| 4.24.2 | October 2023 | 2.22.0 | 24.0 |
| 4.41.2 | May 2025 | 2.35.1 | 28.1.1 |
| 4.48.0 | October 2025 | 2.40.0 | 28.5.1 |

## Check that the download is the right one

Before opening the file, paste this in Terminal:

```bash
shasum -a 256 ~/Downloads/Docker.dmg
```

It must print the code for your version:

| Version | Mac | SHA-256 |
|---|---|---|
| 2.3.0.5 | Intel | `4f588d98551f316dbfb048e2449358f7b717f48e69b8089d4d1aed61ed9cd60f` |
| 4.11.1 | Intel | `b2f4ad8fea37dfb7d9147f169a9ceab71d7d0d12ff912057c60b58c0e91aed35` |
| 4.15.0 | Intel | `bee41d646916e579b16b7fae014e2fb5e5e7b5dbaf7c1949821fd311d3ce430b` |
| 4.24.2 | Intel | `0bedaa13c4e8870b55250162def44cafba65d857c265f1f7488d8326ec386f71` |
| 4.24.2 | M1 | `fec5b7f8f38b7cbec3a654b01fcc1828b4dbaa3875033adab20a88fa9ad4c7c4` |
| 4.41.2 | Intel | `51a14a53808659f02b48f571dcf0e3cdb03a7e69cc51cc9ecb519bf6b10403df` |
| 4.41.2 | M1 | `19c69b358a8ee1b94e308648a2853e398f4bff29f0f74f00ef2d1b462ced1d1c` |
| 4.48.0 | Intel | `fac73a1edc91e6bce5a449e83e3d0b537f19df74c5f51af4705e479cf0d32515` |
| 4.48.0 | M1 | `79b10d41c8ed5edde7e0db3e01f604349a1e1bcd35dd487ed13afaca98b2beb6` |

## If it fails or runs slowly

- **"You can't use this version of the application Docker with this version of macOS"**: you downloaded the current version or one from another row. Delete it and install the one for your macOS.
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

**Which Docker Desktop should I install on macOS Ventura?**
4.48.0. From 4.49.0 on you need macOS 14.

**Which Docker Desktop works on High Sierra?**
2.3.0.5, from September 2020. It was the last one before Docker dropped macOS 10.13, and its download is still on Docker's server.

**Does Docker Desktop work on Mojave?**
The last one with support is 4.11.1: 4.12.0 raised the minimum to macOS 10.15.

**Why does Docker say my macOS is incompatible?**
Because the website always gives you the current version, which needs macOS 14. Download the one for your macOS from the links in the table.

## Sources

- [Docker Desktop: release notes](https://docs.docker.com/desktop/release-notes/)
- [Docker: notes for earlier versions](https://github.com/docker/docs/tree/main/content/manuals/desktop/previous-versions)
- [Docker Desktop: Mac requirements](https://docs.docker.com/desktop/setup/install/mac-install/)
- [Docker: end of macOS 10.14 support](https://www.docker.com/blog/what-you-need-to-know-about-macos-x-10-14-deprecation/)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
