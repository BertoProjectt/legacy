# 1Password and Bitwarden on an old Mac: the last version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** Current 1Password needs **macOS 12** and current Bitwarden, **macOS 13**. Here is the last version that opens on yours.

## Last version of 1Password and Bitwarden for each macOS

| macOS | Bitwarden (app) | 1Password (app) |
|---|---|---|
| OS X 10.11 / macOS 10.12 | [2022.12.0](https://github.com/bitwarden/clients/releases/download/desktop-v2022.12.0/Bitwarden-2022.12.0-universal.dmg) | No data |
| macOS 10.13 / 10.14 | [2023.12.1](https://github.com/bitwarden/clients/releases/download/desktop-v2023.12.1/Bitwarden-2023.12.1-universal.dmg) | 1Password 7 |
| **macOS 10.15 Catalina** | [2024.12.1](https://github.com/bitwarden/clients/releases/download/desktop-v2024.12.1/Bitwarden-2024.12.1-universal.dmg) | [8.10.60](https://downloads.1password.com/mac/1Password-8.10.60-x86_64.zip) (Intel) |
| macOS 11 Big Sur | [2025.12.0](https://github.com/bitwarden/clients/releases/download/desktop-v2025.12.0/Bitwarden-2025.12.0-universal.dmg) | [8.10.60](https://downloads.1password.com/mac/1Password-8.10.60-x86_64.zip) (Intel) |
| macOS 12 Monterey | [2026.11.0](https://github.com/bitwarden/clients/releases/download/desktop-v2026.11.0/bit-Bitwarden-2026.11.0-universal.dmg) | Current (8.12) |
| macOS 13 Ventura or later | Current (2026.11.2) | Current (8.12) |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** your passwords live in your account, not in the app. If the app no longer opens on your Mac, use the web vault or the Firefox extension while you install the version in your row.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Current **1Password** needs **macOS 12** and current **Bitwarden** needs **macOS 13**. Here is the last version of each for **High Sierra, Mojave, Catalina, Big Sur, Monterey and Ventura**, with the official download.

| Fact sheet | |
|---|---|
| Status | 📚 Bitwarden: we opened each installer and read which macOS it needs · 1Password: per its requirements and the Homebrew history |
| Source | Bitwarden's GitHub and 1Password's download server |
| Current minimum | 1Password: macOS 12 · Bitwarden: macOS 13 |
| Reviewed | December 25, 2026 |

</details>

## Before you change versions

1. Check that you can sign in on the web: [vault.bitwarden.com](https://vault.bitwarden.com) or [my.1password.com](https://my.1password.com).
2. Have your **master password** ready. 1Password also needs the **Secret Key** from your Emergency Kit.
3. Don't delete the copy you have until the other one works.

## Install Bitwarden

Download the `.dmg` in your row, open it and drag **Bitwarden** to **Applications**. If you use your own server, enter its address before signing in.

Bitwarden offers the current version on its site and keeps old ones on GitHub. A version that is years old may fail to connect if the server changes: in that case, use the extension.

## Install 1Password

- **Monterey or later:** the current one, from [1password.com/downloads](https://1password.com/downloads/mac).
- **Catalina and Big Sur:** 8.10.62 already needs macOS 12. The earlier one we located is **8.10.60** (February 2025). Turn off automatic updates in **Settings → General** if the option is there.
- **High Sierra and Mojave:** 1Password says **1Password 7** supports macOS 10.13 or later. We don't publish a direct link because we couldn't check the file.

The Homebrew history has an odd exception: 8.11.14 (October 2025) declared macOS 11 again, and 8.11.16 went back to macOS 12. We don't count on it until we can check it.

## The browser extension

On an old macOS the extension lasts longest, because it depends on the browser and not on the system. With current Firefox on Catalina, Big Sur or Monterey you get the current extension. See [which browser runs on your macOS](../navegadores/README.en.md).

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| 2022.12.0 | `47cf20f53d7a1edfb4f510391fd9a278ee8111930fb93e7f2568fa464b86a0ec` |
| 2023.12.1 | `31e03e20d7df6a605b78e232010b97c1a26eec8138b26e3b89d0c1c1a5386856` |
| 2024.12.1 | `40d8b0f9a8e69d7932c6f020b712e8a9b203642393be718269448977ee6455f5` |
| 2025.12.0 | `0612790dad9bd98f2af27141154ae1c4e3e5b5918e9edbe1f2cdb01f11bd79b9` |
| 2026.11.0 | `c6d90fe5054874736fb0b59967340f3b911e60cfd502b82d9196c50568bf2bd3` |
| 1Password 8.10.60, Intel | `d8dbf808728b80215b5354de250848abc61d909490257b54c364b5ec1f1c4b8b` |

## FAQ

**What is the last Bitwarden version for macOS Catalina?**
2024.12.1. From 2025.1.0 it needs macOS 11.

**What is the last Bitwarden version for macOS Monterey?**
2026.11.0. 2026.11.1 already needs macOS 13.

**Does 1Password 8 work on macOS Catalina or Big Sur?**
Not the current one: it needs macOS 12. 8.10.60, from February 2025, is the last one before the change that we located. We have not tested it.

**Do I lose my passwords if the app won't open?**
No. They are encrypted in your account. You can see them on the Bitwarden or 1Password website with your sign-in details.

**Is it safe to use an old version of a password manager?**
It is less safe than the current one, because it gets no fixes. If you can, use the extension in an up-to-date Firefox and keep the old app only for lookups.

## Sources

- [Bitwarden releases on GitHub](https://github.com/bitwarden/clients/releases): minimum read from each installer's `Info.plist` on December 25, 2026
- [1Password: system requirements](https://support.1password.com/system-requirements/)
- [1Password 8.10.62: needs macOS 12](https://releases.1password.com/mac/stable/8.10.62/)
- [1Password history in Homebrew](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/1/1password.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
