# WhatsApp on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works (tested up to the QR code).** The official WhatsApp Web in **an app of its own**, with its icon, alerts and unread count.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The official WhatsApp app for Mac needs **macOS 12.1**, and there's no official version that installs on Catalina. The fix is the same idea as with [Claude Desktop](../claude-desktop/README.en.md): use **Electron 32.3.3**, the last one that launches on Catalina, and put **WhatsApp Web, WhatsApp's official one**, inside it. You get a "WhatsApp" app with its Dock icon, notifications and unread count, without upgrading macOS.

| Fact sheet | |
|---|---|
| Status | ✅ Opens WhatsApp Web and shows the QR code to link · Electron 32.3.3 (Chromium 128) |
| Difficulty | Easy: one script |
| Source | [Official Electron 32.3.3](https://github.com/electron/electron/releases/tag/v32.3.3) (SHA-256 checked) + this folder's `app/main.js` (about 100 lines, read it first) |
| What runs inside | `web.whatsapp.com`, the official WhatsApp Web: not a modified or third-party client |
| Security | Nothing in the system is touched. Your chats stay end-to-end encrypted; the session is stored only on your Mac (`~/Library/Application Support/WhatsApp`) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

- The **native WhatsApp app** (from whatsapp.com and the App Store) needs **macOS 12.1 or later**. It won't install on Catalina.
- The **old WhatsApp Desktop** (the Electron one) was retired by Meta, and if you restore it from a backup it tries to update itself and stops working.
- The **"WhatsApp for Catalina" installers** going around the internet aren't official: don't use them.

WhatsApp Web, on the other hand, still works on Chromium 128, which is exactly what Electron 32 ships.

## Install

You need the Command Line Tools (for `git`): if you don't have them, `xcode-select --install`.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/whatsapp
./build.sh
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh app/main.js` (press `q` to quit).

`build.sh` does this:

1. Downloads `electron-v32.3.3-darwin-x64.zip` from Electron's GitHub and checks its SHA-256 against the official `SHASUMS256.txt` (`0499216f…f465a6`).
2. Makes a copy called `WhatsApp.app` and adds `app/main.js`, the name, the microphone and camera permission strings and the **original icon** of the latest WhatsApp for Mac: it takes it from the official installer (WhatsApp signature checked, about 400 MB kept in `dl/`) with `tools/icono.m`. The icon isn't stored in the repo.
3. Signs it on your Mac (with the Claude port's local identity if you have it; otherwise *ad hoc*).
4. Copies it to `/Applications/WhatsApp.app`. If there's another `WhatsApp.app` that isn't this one, it leaves it alone and stops.

Open **WhatsApp** from Applications and, on your phone: **WhatsApp > Linked devices > Link a device**, then scan the QR code. Leave "Stay logged in" ticked so you don't have to scan it every time.

**To test without installing:** `./build.sh --test` builds the app, opens it hidden for 25 seconds and saves a screenshot of the window to `/tmp/wa-test/ventana.png` and what it shows to `/tmp/wa-test/info.json`.

## What `app/main.js` does

- Opens `https://web.whatsapp.com/` in its own window, with a saved session (`persist:whatsapp`).
- Presents itself as current Chrome (`Chrome/150`, with "Mac OS X 10_15_7", which is what every Mac Chrome says) so WhatsApp doesn't warn about an old browser. Change the version with `WA_CHROME`.
- Shows the unread count on the Dock icon (taken from the title, "(3) WhatsApp").
- Allows notifications, the microphone (voice notes) and the clipboard; denies everything else.
- Links in chats open in your browser, not inside the app.
- Closing the window keeps it in the Dock, like Mac apps; `Cmd+Q` quits.

## What we saw on Catalina

`./build.sh --test` gave: title "WhatsApp", `https://web.whatsapp.com/`, the "Scan to log in" page with the full QR code and no old-browser warning. Electron 32.3.3, Chromium 128.0.6613.186. The log shows many "EGL Driver message … Bad attribute" lines: that's normal Chromium noise on Catalina and harmless.

## Updating

Nothing to do: what updates is WhatsApp Web, loaded from WhatsApp's servers every time. If WhatsApp Web ever stopped opening on Chromium 128, try changing `WA_CHROME` in `app/main.js` and run `./build.sh` again.

## Uninstall

```bash
osascript -e 'quit app "WhatsApp"'
rm -rf /Applications/WhatsApp.app ~/Library/Application\ Support/WhatsApp
```

And on your phone, in **Linked devices**, log the Mac out.

## Another macOS?

- **macOS 12.1 Monterey or later:** use the official app from whatsapp.com.
- **Mojave or older:** Electron 32 won't launch (from Electron 27 on it needs 10.15). See [which Electron runs on each macOS](../../mac-antiguo/electron/README.en.md).

## FAQ

**Is there WhatsApp for macOS Catalina?**
There's no official version: the WhatsApp app for Mac needs macOS 12.1. What does work on Catalina is the official WhatsApp Web inside an app built with Electron 32.3.3, which we tested on a 2013 MacBook Pro running macOS 10.15.7.

**Is it safe? Is it a modified WhatsApp?**
It isn't a modified client: the window loads web.whatsapp.com, the official WhatsApp Web, with its end-to-end encryption. Our own code is about 100 lines (app/main.js) you can read, and Electron is downloaded from its official GitHub with the SHA-256 checked.

**Why doesn't the whatsapp.com app work on Catalina?**
Because it's a new native app that requires macOS 12.1 or later. The old Electron WhatsApp Desktop no longer exists, and old copies update themselves and stop opening.

**Do I get notifications and an unread count?**
Yes. The app asks for notification permission the first time and shows the unread count on its Dock icon.

**Can I send voice notes?**
Yes, the app can use the microphone; macOS asks for permission the first time.
