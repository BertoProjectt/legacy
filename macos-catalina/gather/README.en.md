# Gather (Gather Town) desktop app on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ❌ couldn't be done.** The app doesn't work with **Gather 2.0**. Use it in the browser: **app.gather.town**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Desktop versions that open on Catalina can't join **Gather 2.0** spaces. What works: **app.gather.town in the browser** (Chrome 128 / Firefox).

| Fact sheet | |
|---|---|
| Status | ❌ Didn't work |
| Difficulty | — |
| Source | — |
| Security | Everything was left as it was; the alternative is the official web app. |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

| Version | Min macOS | Result |
|---|---|---|
| GatherV2 0.66.2 (universal) | 13.0 | Won't open (`-10825`) even after lowering `Info.plist` |
| 0.2.2 (Mar 2022, Intel) | 10.11 | Opens, **infinite loading** |
| 1.6.2 (Apr 2024, Intel) | 10.15 | Opens; "Gather 2.0 needs a newer version" |
| **1.18.0** (Intel) | 10.15 | Newest Intel for 10.15; still can't join 2.0 spaces |
| 1.10.0 / 1.14.0 | 10.15 | Compatible |
| 1.11–1.13, 1.16, 1.17, 1.19 | — | No Intel build (`-mac.zip` 404) |
| 1.20.0 / 1.35.1 | 11.0 | |
| 1.41.3 (Nov 2026) | 13.0 | |

## What was tried

```bash
# Lowering the requirement of the new version (doesn't work)
cp -R "/Volumes/GatherV2 0.66.2-universal/GatherV2.app" /Applications/
plutil -replace LSMinimumSystemVersion -string "10.15" /Applications/GatherV2.app/Contents/Info.plist
xattr -dr com.apple.quarantine /Applications/GatherV2.app
codesign --force --deep --sign - /Applications/GatherV2.app
open /Applications/GatherV2.app   # LSOpenURLsWithRole() failed with error -10825
```

`-10825` means the executable itself uses APIs Catalina lacks. (`hdiutil: attach failed - Resource busy` = DMG already mounted; check `ls /Volumes`.)

Listing old releases and their minimum macOS:

```bash
for p in 1 2 3; do
  curl -sL "https://api.github.com/repos/gathertown/gather-town-desktop-releases/releases?per_page=100&page=$p" |
  python3 -c "import json,sys; [print(r['tag_name'], r['published_at'][:10], [a['name'] for a in r['assets'] if 'mac' in a['name'].lower() or 'dmg' in a['name'].lower()][:3]) for r in json.load(sys.stdin)]"
done
cd /tmp
for v in 1.19.0 1.18.0 1.17.0 1.16.0 1.14.0 1.13.0 1.12.0 1.11.0; do
  url="https://github.com/gathertown/gather-town-desktop-releases/releases/download/v${v}/Gather-${v}-mac.zip"
  if curl -sfL -o g.zip "$url"; then
    rm -rf gtmp && unzip -q -o g.zip -d gtmp
    min=$(plutil -p gtmp/Gather.app/Contents/Info.plist 2>/dev/null | grep LSMinimum | awk -F'"' '{print $4}')
    echo "v$v -> min $min"
  else
    echo "v$v -> no intel"
  fi
done
```

Installing 1.18.0:

```bash
cd /tmp
curl -sL -o G118.zip "https://github.com/gathertown/gather-town-desktop-releases/releases/download/v1.18.0/Gather-1.18.0-mac.zip"
rm -rf g118 && unzip -q G118.zip -d g118
rm -rf /Applications/Gather.app && cp -R g118/Gather.app /Applications/
xattr -dr com.apple.quarantine /Applications/Gather.app
codesign --force --deep --sign - /Applications/Gather.app
open /Applications/Gather.app
```

## Undo

```bash
pkill -f "/Applications/Gather.app" 2>/dev/null
rm -rf /Applications/Gather.app /Applications/GatherV2.app /tmp/Gather-* /tmp/gather162 /tmp/G118.zip /tmp/g118 /tmp/g.zip /tmp/gtmp
```

On another macOS? See [which apps work on each old macOS](../../mac-antiguo/README.en.md).

## FAQ

**What is the last Gather app that opens on macOS Catalina?**
Gather 1.18.0, the newest Intel build for 10.15. It opens, but it can't join Gather 2.0 spaces: it asks for a newer version.

**Can I lower the requirement of the new Gather app?**
No. Changing LSMinimumSystemVersion in GatherV2 0.66.2 isn't enough: it fails with error -10825 because the app itself uses functions Catalina doesn't have.

**How can I use Gather on Catalina, then?**
At app.gather.town in an up-to-date browser, such as Chrome 128 or Firefox.
