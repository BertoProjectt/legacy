# Spotify on macOS 10.15 Catalina — last Spotify version for Catalina (1.2.37.701)

[Versión en español](README.md) · Another macOS? See [the last Spotify for each macOS](../../mac-antiguo/spotify/README.en.md)

> **Status: ✅ works.** Spotify **1.2.37.701**, the last one that opens on Catalina. You install it by **dragging it to Applications**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

It works (installed and launching; sign-in depends on Spotify not blocking this version in the future). Spotify **1.2.37.701**, the last release that runs on Catalina, with the **new icon if you want it** (it's optional) and **Alexa / Echo** support via Spotify Connect.

| Fact sheet | |
|---|---|
| Status | ✅ Works |
| Difficulty | Easy with the `.dmg` · medium with the script (ad-hoc signature) |
| Source | Old official release (Spotify signature verified), a copy of Spotify's CDN on the Internet Archive |
| Security | No security updates; Spotify may block the version. The script re-signs it ad-hoc. |
| Works | **1.2.37.701** (`LSMinimumSystemVersion` 10.15.0, Intel x86_64, signed by Spotify, team `2FNC3A47ZF`, sealed 3 May 2024) |
| Doesn't work | 1.2.38.720 and later (macOS 11); current 1.3.11 needs macOS 13 |
| Icon | The original. The new one (black square, green logo) is **optional** |
| Scripts | [`instalar-spotify-catalina.sh`](instalar-spotify-catalina.sh) · [`quitar-aviso-sistema-spotify.sh`](quitar-aviso-sistema-spotify.sh) (only the out-of-date OS notice) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

## Quick install

**Easiest, by dragging the app:** with Firefox, download [**Spotify's original `Spotify-10.15.dmg`**](https://web.archive.org/web/20240823123425id_/https://download.scdn.co/Spotify-10.15.dmg), open it and drag **Spotify** to **Applications**. Before opening Spotify, paste this in Terminal so it doesn't update to a version that no longer opens:

```bash
U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
mkdir -p "$U" && chflags uchg "$U"
```

It's the installer Spotify had for Catalina: it contains 1.2.37.701 and keeps its full signature (team `2FNC3A47ZF`, SHA-256 `9c09ba57ea646e49a094e2982930ff02186dd54b273989e7a87b2187dc2e412b`). The Internet Archive is slow: it can take 20 minutes.

**Or with the script**, which does the same and also removes the out-of-date system notice:

```bash
curl -fsSLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/macos-catalina/spotify/instalar-spotify-catalina.sh
bash instalar-spotify-catalina.sh
```

> **The new icon is optional.** The script asks before it starts. Press Enter to keep the usual icon, or type `y` for the new one. Spotify works exactly the same with either.

To read the script before running it, stop before the line that runs it and type `less instalar-spotify-catalina.sh` (press `q` to quit).

**Check:** open Spotify and go to Spotify → About Spotify: it should say **1.2.37.701**. If you had another version installed, the script moves it to the Trash first. To start from scratch (for example after trying other installers), run the [Revert](#revert) commands first.

## The problem

- The current installer (`https://download.scdn.co/Spotify.dmg`, **1.3.11.2657**) requires **macOS 13.0** (`minos 13.0`, SDK 27), links `UniformTypeIdentifiers.framework` (macOS 11+) and a modern Chromium Embedded Framework — **not portable** with bridge dylibs.
- On Catalina the installer says *"Unsupported Platform"*.
- Old versions can no longer be downloaded: `upgrade.scdn.co` returns **403 Forbidden** for every `.tbz` (even with Spotify's User-Agent).
- The official `Spotify-10.15.dmg` **is no longer on Spotify's site** (404 error), but the Internet Archive copy linked above remains. Don't trust the ones other sites offer.

## The solution

| macOS | Last Spotify |
|---|---|
| OS X 10.11 / macOS 10.12 | 1.1.89.862 |
| macOS 10.13 / 10.14 | 1.2.20.1218 |
| **macOS 10.15** | **1.2.37.701** |
| macOS 11 | 1.2.66.447 |
| macOS 12 | 1.2.98.301 |

Verified here: 1.2.37.701 → 10.15.0 ✅ · 1.2.38.720 → 11.0.0 (`minos 11.0`, links `UniformTypeIdentifiers`) · 1.2.39.578 → 11.0.0 · 1.3.11.2657 → 13.0.

Official URL (from [TBZify](https://github.com/jetfir3/TBZify)), now 403, but archived (snapshots `20250207073218`, `20260131143352`). `id_` after the timestamp returns the **original file**:

```bash
curl -s 'https://archive.org/wayback/available?url=upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz'
curl -fL -o sp.tbz 'https://web.archive.org/web/20250207073218id_/https://upgrade.scdn.co/upgrade/client/osx-x86_64/spotify-autoupdate-1.2.37.701.ge66eb7bc-1227.tbz'
```

Spotify's code signature proves the binaries are untouched.

## Step by step (what the script does)

```bash
# 1. Extract (the .tbz contains Contents/ directly)
mkdir -p Spotify.app && tar -xpf sp.tbz -C Spotify.app

# 2. Verify
codesign -dvv Spotify.app 2>&1 | grep -E "Authority|TeamIdentifier|Timestamp"
# Authority=Developer ID Application: Spotify (2FNC3A47ZF) … TeamIdentifier=2FNC3A47ZF
for f in Spotify.app/Contents/Frameworks/*.app; do codesign --verify --strict "$f" && echo "OK $f"; done
```

Helpers and `sp_relauncher` verify OK. The bundle reports `code object is not signed at all … Contents/MacOS/Spotify.sig`: `Spotify.sig` and `Chromium Embedded Framework.sig` are data files Spotify signs **via extended attributes**, which the updater `.tbz` doesn't carry. **Don't delete them**: they're sealed in `CodeResources` (deleting gives `a sealed resource is missing or invalid`).

**The next step is optional**: it only changes the picture, and Spotify works the same with its usual icon.

```bash
# 3. OPTIONAL: new icon (current AppIcon.icns, adding the missing 256x256 1x size)
hdiutil attach -nobrowse -readonly -mountpoint ./mnt Spotify.dmg
iconutil -c iconset ./mnt/Spotify.app/Contents/Resources/AppIcon.icns -o new.iconset
sips -z 256 256 new.iconset/icon_512x512.png --out new.iconset/icon_256x256.png
iconutil -c icns new.iconset -o Spotify-new.icns
cp Spotify-new.icns Spotify.app/Contents/Resources/Icon.icns
```

```bash
# 4. Install and re-sign ad-hoc (as tools like SpotX do)
ditto Spotify.app /Applications/Spotify.app
codesign --force --deep --sign - /Applications/Spotify.app
codesign --verify --deep --strict -v /Applications/Spotify.app   # valid on disk
xattr -dr com.apple.quarantine /Applications/Spotify.app          # "Permission denied" on gpu_shader_cache.bin is harmless

# 5. Block auto-updates (otherwise it updates into a version that won't open)
U="$HOME/Library/Application Support/Spotify/PersistentCache/Update"
mkdir -p "$U" && chflags uchg "$U"      # undo: chflags nouchg "$U"

# 6. Launch
open -a /Applications/Spotify.app
```

## Remove the "Your operating system is out of date" notice

When you open this version on Catalina, Spotify may show a purple window: **"Your operating system is out of date"**, with *Learn more* and *Close* buttons. It comes back every time you open the app.

**Fix:** the install script already removes it. If Spotify is already installed, just run this one:

```bash
curl -fsSLO https://raw.githubusercontent.com/BertoProjectt/legacy/main/macos-catalina/spotify/quitar-aviso-sistema-spotify.sh
bash quitar-aviso-sistema-spotify.sh
```

**What it does:** the notice isn't built into the app; Spotify asks its server for it at startup (message `app:deprecation:start`) when your account flags the version as old (`client-deprecated`). The script quits Spotify, keeps a backup (`xpui.spa.bak`), disables **only** that request inside `Contents/Resources/Apps/xpui.spa` and re-signs the app. It doesn't touch ads, Premium or anything else. If a different Spotify version doesn't match, the script changes nothing.

**Undo:**

```bash
A=/Applications/Spotify.app/Contents/Resources/Apps
cp "$A/xpui.spa.bak" "$A/xpui.spa" && codesign --force --deep --sign - /Applications/Spotify.app
```

## App, web player or OpenCore?

| | App 1.2.37.701 (this guide) | Web player | Upgrade macOS with OpenCore |
|---|---|---|---|
| Install | One script, a few minutes | Nothing | Long; changes how the Mac boots |
| Offline listening (Premium) | ✅ Yes | ❌ No | ✅ Yes |
| Media keys, Dock icon, own window | ✅ Yes | Depends on the browser | ✅ Yes |
| Spotify Connect (Alexa, Echo, speakers) | ✅ Yes | ✅ Yes | ✅ Yes |
| Security patches | ❌ No (old version) | ✅ With the current Firefox | Depends on the model |
| Risk | Spotify may block the version one day | None | The Mac may not boot if something fails |

**If you want the real app** (downloads, media keys, its own window), this guide installs it in a few minutes without touching the system. **OpenCore Legacy Patcher** installs a macOS that Apple doesn't support on your Mac and changes how it boots; on many models it also patches the system. You don't need it to run an app, and this site doesn't recommend it.

> **More current apps on your Catalina:** [Chrome 159](../chrome-actual/README.en.md), [Discord](../discord-actual/README.en.md), [the ChatGPT app](../chatgpt-actual/README.en.md), [WhatsApp](../whatsapp/README.en.md) and [all the others](../README.en.md).

## Alexa / Echo Dot

1. **Spotify Connect** (recommended): sign in to Spotify; in the **Alexa** phone app → Settings → Music & Podcasts → **link Spotify** and set it as default. Spotify's **Devices** button on the Mac now lists your Echo. Or: "Alexa, play … on Spotify".
2. **Bluetooth**: System Preferences → Sound → Output → **Echo Dot** (or `Option`-click the volume icon). See [`../echo-dot-alexa`](../echo-dot-alexa/README.en.md).

## What can break it

- Spotify periodically disables very old clients (in May 2023 it cut everything older than a certain version).
- Removing the update block from step 5.

## Revert

```bash
chflags nouchg "$HOME/Library/Application Support/Spotify/PersistentCache/Update"
rm -rf /Applications/Spotify.app "$HOME/Library/Application Support/Spotify" "$HOME/Library/Caches/com.spotify.client"
```

## Sources

- [SpotX-Bash FAQ: maximum version per macOS](https://github.com/SpotX-Official/SpotX-Bash/wiki/SpotX%E2%80%90Bash-FAQ)
- [Spotify desktop client version timeline (SpotX-Bash)](https://github.com/SpotX-Official/SpotX-Bash/wiki/Spotify-Desktop-Client-Version-Timeline)
- [TBZify `examples.txt`](https://github.com/jetfir3/TBZify)
- [Spotify Community: Catalina 10.15.7](https://community.spotify.com/t5/Desktop-Mac/Cant-download-Spotify-on-Mac-OS-10-15-7/td-p/6993828)

<details class="ficha" markdown="1">
<summary>More apps for your macOS</summary>

[Browsers](../../mac-antiguo/navegadores/README.en.md) · [Safari](../../mac-antiguo/safari/README.en.md) · [WhatsApp](../../mac-antiguo/whatsapp/README.en.md) · [Office](../../mac-antiguo/office/README.en.md) · [Discord](../../mac-antiguo/discord/README.en.md) · [Zoom](../../mac-antiguo/zoom/README.en.md) · [ChatGPT on Intel Macs](../../mac-antiguo/chatgpt-intel/README.en.md) · [Photoshop](../../mac-antiguo/photoshop/README.en.md) · [Microsoft Teams](../../mac-antiguo/teams/README.en.md) · [Slack](../../mac-antiguo/slack/README.en.md) · [Steam](../../mac-antiguo/steam/README.en.md) · [Minecraft](../../mac-antiguo/minecraft/README.en.md) · [OBS Studio](../../mac-antiguo/obs/README.en.md) · [VLC](../../mac-antiguo/vlc/README.en.md) · [Notion](../../mac-antiguo/notion/README.en.md) · [1Password and Bitwarden](../../mac-antiguo/1password-bitwarden/README.en.md) · [Dropbox and Google Drive](../../mac-antiguo/dropbox-google-drive/README.en.md) · [all the others](../../mac-antiguo/README.en.md).

</details>

## FAQ

**How do I remove Spotify's "Your operating system is out of date" notice?**
Run [`quitar-aviso-sistema-spotify.sh`](quitar-aviso-sistema-spotify.sh). It disables only that window, keeps a backup to undo it and touches nothing else. The install script already does it.

**What is the last Spotify version for macOS Catalina?**
Spotify 1.2.37.701. Version 1.2.38.720 and later need macOS 11, and the current 1.3.11 needs macOS 13. For other systems: 1.2.20.1218 on High Sierra and Mojave, 1.2.66.447 on Big Sur and 1.2.98.301 on Monterey.

**Where can I download Spotify 1.2.37.701?**
Spotify's own server now returns 403 for old versions, but the Internet Archive kept a copy of the original file from Spotify's CDN. The [script](instalar-spotify-catalina.sh) downloads it and checks Spotify's code signature, which proves the app is untouched.

**Does it work with Alexa and Echo?**
Yes. Spotify Connect works, so you can play on an Echo Dot from the Mac app.

**Will it keep working?**
It installs and launches today. Spotify may block old versions from signing in at some point, and this guide will note it if that happens.

**Is there an official Spotify-10.15.dmg?**
Yes. Spotify had it on its server (download.scdn.co) and the Internet Archive saved a copy in August 2024, linked at the top of this guide. We downloaded and checked it: it contains 1.2.37.701, needs macOS 10.15 and keeps Spotify's full signature (team 2FNC3A47ZF).

**Does the Spotify web player work on Catalina?**
It should: Spotify supports Firefox, and the current Firefox still ships for macOS 10.15. We use the desktop app. It plays music without installing anything, but it can't download songs for offline listening.

**Is the web player or the old app better?**
The web player needs no install, but it can't download songs for offline listening and depends on the browser. The 1.2.37.701 app downloads, has media keys and its own window, but gets no patches. The table above compares them.
