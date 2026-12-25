# VPN on an old Mac: the last NordVPN, Proton VPN and Tailscale version for each macOS

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a Mac.** NordVPN and Proton VPN need **macOS 14**, and Tailscale **macOS 13**. Here is the version for yours.

## Last version for each macOS

| macOS | NordVPN | Proton VPN | Tailscale | Tunnelblick (OpenVPN) |
|---|---|---|---|---|
| macOS 10.13 High Sierra | No data | No data | **[1.44.0](https://pkgs.tailscale.com/stable/?v=1.44.0)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| macOS 10.14 Mojave | No data | No data | **[1.44.0](https://pkgs.tailscale.com/stable/?v=1.44.0)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| **macOS 10.15 Catalina** | **[8.24.2](https://support.nordvpn.com/hc/en-us/articles/20226455946257-What-operating-system-versions-does-NordVPN-support)** | No data | **[1.70.0](https://pkgs.tailscale.com/stable/?v=1.70.0)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| macOS 11 Big Sur | **[9.3.1](https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/9.3.1/NordVPN.pkg)** | **[3.3.6](https://protonvpn.com/support/product-lifecycle)** | **[1.86.2](https://pkgs.tailscale.com/stable/Tailscale-1.86.2-macos.pkg)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| macOS 12 Monterey | **[10.8.1](https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.8.1/NordVPN.pkg)** | **[4.8.0](https://protonvpn.com/download/macos/4.8.0/ProtonVPN_mac_v4.8.0.dmg)** | **[1.102.4](https://pkgs.tailscale.com/stable/Tailscale-1.102.4-macos.pkg)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| macOS 13 Ventura | **[10.8.1](https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.8.1/NordVPN.pkg)** | **[5.1.0](https://vpn.protondownload.com/download/macos/5.1.0/ProtonVPN_mac_v5.1.0.dmg)** | Current | Current |
| macOS 14 Sonoma or later | Current | Current | Current | Current |

**What about your Mac's other apps?** Pick your macOS in [What runs on your Mac](../que-funciona/README.en.md) and see the last version of each one.

**In short:** on Catalina, NordVPN 8.24.2 or Tailscale 1.70. On High Sierra and Mojave, Tunnelblick with your provider's OpenVPN files.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The current NordVPN and Proton VPN apps need **macOS 14 Sonoma**, and Tailscale needs **macOS 13 Ventura**. All three have earlier versions, and Tunnelblick connects to any VPN that uses OpenVPN, back to High Sierra.

| Fact sheet | |
|---|---|
| Status | 📚 Versions according to NordVPN, Proton and Tailscale, plus Homebrew's history |
| Source | Each company's download servers, and GitHub for Tunnelblick |
| Account | NordVPN is paid · Proton VPN and Tailscale have a free plan · Tunnelblick is open source and needs a service that offers OpenVPN |
| Reviewed | December 25, 2026 |

</details>

## Install the version on your row

1. Download the file on your row. If it is a `.pkg`, open it and follow the steps. If it is a `.dmg`, drag the app to **Applications**.
2. When you open it, macOS asks to add a VPN configuration or a system extension. Allow it in **System Preferences → Security & Privacy**.
3. Turn off automatic updates in the app's settings, so it doesn't try to move to a version your macOS can't open.

The NordVPN link for Catalina goes to its help page, because the direct download of 8.24.2 doesn't carry the version in its address. The Proton VPN link for Big Sur goes to the official list of versions. Its download page lets you choose your macOS.

## Without the app: Tunnelblick and OpenVPN

Tunnelblick opens the `.ovpn` files that each provider gives you. It helps when your VPN's own app no longer runs on your Mac:

1. On your provider's site, look for the **OpenVPN configuration files** download.
2. Install Tunnelblick 3.8.8e, which accepts macOS 10.13 or later.
3. Double-click the `.ovpn` file and click **Connect**. The OpenVPN username and password are sometimes different from your account's: they are on the same page.

First check that your provider still offers OpenVPN, because some are retiring it.

## What a VPN doesn't fix

A VPN encrypts the connection up to its server. It doesn't add the security patches your macOS no longer gets. For browsing, [a browser that is still updated](../navegadores/README.en.md) matters more.

## Check that the download is the right one

Before opening the file, work out its SHA-256 in Terminal (type the command, a space, and drag the file onto the window):

```bash
shasum -a 256
```

It must print exactly this code:

| Version | SHA-256 |
|---|---|
| NordVPN 9.3.1 | `f9d86d021a6c79f9d4a393d24a338735946472454f40660166634c16442b0fb9` |
| NordVPN 10.8.1 | `4f3398fc3b04f7e142ae4da788f6e5a51b81479e3ca995b80244dd28c9006fe2` |
| Proton VPN 4.8.0 | `517079b0ecb9403184aed883633e97127f3c7b006cf0f282eb0e05e5d6332b80` |
| Proton VPN 5.1.0 | `93310a95e01749e77ca224197341e63c057a56f46f5d4b102945fbcb17d5dd22` |
| Tailscale 1.86.2 | `f91999674765d5baff75162729cb4092847b482d21b9a44c2bdc47c5ac2162fc` |
| Tailscale 1.102.4 | `b40b733af76233fd1e4af7acaeb325268e55e6818c15c6e9aa9e78f427245c5b` |
| Tunnelblick 3.8.8e | `6eeecb9184c7587363bbd16032e9f1d17385f5da6cea9d6229c8127812783493` |

## FAQ

**Which NordVPN version works on macOS Catalina?**
8.24.2, according to NordVPN. On Big Sur it is 9.3.1, and on Monterey and Ventura, 10.8.1.

**Which Proton VPN version works on macOS Monterey?**
4.8.0. On Big Sur it is 3.3.6 and on Ventura, 5.1.0. Proton no longer lists a version for Catalina.

**What is the last Tailscale version for Catalina?**
1.70, according to Tailscale. On High Sierra and Mojave it is 1.44.0, and on Monterey, 1.102.4.

**Is there a VPN for High Sierra or Mojave?**
Tailscale 1.44.0 and Tunnelblick 3.8.8e accept both. With Tunnelblick you need a provider that offers OpenVPN files.

**Is it safe to use an old version of a VPN?**
It works, but it no longer gets fixes. Download it from the official site, compare the SHA-256 and, if your macOS accepts a newer one, use the newer one.

## Sources

- [Systems supported by NordVPN](https://support.nordvpn.com/hc/en-us/articles/20226455946257-What-operating-system-versions-does-NordVPN-support)
- [Proton VPN product lifecycle](https://protonvpn.com/support/product-lifecycle) and [macOS release notes](https://protonvpn.com/support/release-notes-macos)
- [Tailscale changelog](https://tailscale.com/changelog)
- [Tunnelblick on GitHub](https://github.com/Tunnelblick/Tunnelblick/releases): minimum read from the file
- Homebrew history: [NordVPN](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/n/nordvpn.rb), [Proton VPN](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/p/protonvpn.rb) and [Tailscale](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/t/tailscale-app.rb)

Everything else that runs on your system: [Sierra and El Capitan](../sierra/README.en.md) · [High Sierra](../high-sierra/README.en.md) · [Mojave](../mojave/README.en.md) · [Catalina](../../macos-catalina/README.en.md) · [Big Sur](../big-sur/README.en.md) · [Monterey](../monterey/README.en.md) · [Ventura](../ventura/README.en.md).

[← Modern apps on an old Mac](../README.en.md)
