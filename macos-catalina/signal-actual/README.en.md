# Current Signal (8.38) on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works (tested up to linking the phone).** Today's official Signal, which needs macOS 13, **adapted on your Mac**.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

Current Signal Desktop needs **macOS 13 Ventura**. These scripts download the official Signal and adapt it **on your Mac** with bridge dylibs, the same kit as [current Obsidian](../obsidian-actual/README.en.md), plus a one-line patch so the window doesn't hang on the logo. You get **"Signal"** in Applications.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Fact sheet | |
|---|---|
| Status | ✅ Signal 8.38.0 · Electron 45.4 · Chromium 156 · opens its encrypted database, connects to Signal and shows the QR code to link · ❔ chats and calls untested · ⚠️ no GPU |
| Difficulty | Medium: two scripts. Builds bridge dylibs and signs locally (needs the Command Line Tools) |
| Source | Official zip from `updates.signal.org`. The SHA-512 Signal publishes and the Signal Messenger, LLC signature (`U68MSDN6DR`) are checked before anything is changed. No binaries are redistributed |
| Security | Loses Signal's signature. End-to-end encryption is unchanged: it's Signal's own code. No automatic updates. SIP, Gatekeeper and the system are not touched |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 |

</details>

## The problem

- Signal Desktop needs macOS 13. On Catalina, Finder says it isn't supported.
- The old versions that did open on Catalina **expire**: Signal forces an update every few months, and an old version stops connecting. So keeping an old Signal around isn't enough.
- Current Signal has three obstacles:
  1. Its Electron 45 is missing macOS 11–13 functions.
  2. Its binaries are linked with Apple's new linker, which puts the signature where Catalina's tools won't accept it ("code signature data out of place").
  3. Signal waits for Electron to say the window has been shown, and on Catalina that never happens: the app hangs on the logo with three dots.

## Install

You need the Command Line Tools (`xcode-select --install`) and about 2 GB free.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/signal-actual
bash build.sh                 # about 4 minutes -> dist/Signal.app
bash install.sh               # -> /Applications/Signal.app
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh install.sh tools/port.sh tools/asarpatch.py` (press `q` to quit).

Open **Signal** from Applications. On your phone go to **Settings → Linked devices → Link new device** and scan the QR code.

## What `build.sh` does

1. It reads `updates.signal.org/desktop/latest-mac.yml`, downloads the latest Intel zip and checks its **SHA-512** and Signal's signature (`U68MSDN6DR`).
2. It calls `tools/port.sh`, this repo's generic adapter for Electron apps:
   - It keeps only the Intel part.
   - It removes each binary's signature. When `codesign` can't, `tools/unsign.py` does it: it deletes `LC_CODE_SIGNATURE`, trims the file and adjusts `__LINKEDIT`.
   - It builds 20 bridge dylibs (`compat/`), relinks with `install_name_tool` and lowers `minos` to 10.15.
   - It changes the id to `org.whispersystems.signal-desktop.actual` and signs locally.
3. **Window patch** (`tools/asarpatch.py`): in `app.asar` it changes `Z.info(\`showing main window\`)` to `x(),Z.info(\`showing window\`)`.
   - That way Signal gets the `activate` message when the window is shown, which is what it does in its own automated tests.
   - The patch is the same size, and the script recomputes the asar integrity hashes and `ElectronAsarIntegrity` in `Info.plist`, which Electron checks at startup.

## What works and what doesn't

| Tested on 10.15.7 | |
|---|---|
| Launches from Applications | ✅ |
| Encrypted database (SQLCipher 4.18) | ✅ |
| Connection to Signal's servers (libsignal 0.108) | ✅ |
| Link screen with QR code | ✅ |
| Keychain prompts at launch | ✅ none |
| Chats, attachments, voice and video calls | ❔ untested: we didn't link it to an account |
| GPU acceleration | ❌ everything is drawn in software |
| Automatic updates | 🚫 Signal sees the old system and doesn't update. To update, run `build.sh` and `install.sh` again |

> ⚠️ Signal Desktop expires about 90 days after each release. When it says it needs updating, run `build.sh` and `install.sh` again: they always download the latest version.

## Uninstall

```bash
mv "/Applications/Signal.app" ~/.Trash/
# Optional: removes the messages on this computer (they stay on your phone)
mv "$HOME/Library/Application Support/Signal" ~/.Trash/
```

## FAQ

**Can I use Signal on macOS Catalina?**
Yes. The official Signal Desktop needs macOS 13, but the scripts in this folder adapt it on your Mac with bridge dylibs and a one-line patch. We tested it on a 2013 MacBook Pro with macOS 10.15.7: it opens its encrypted database, connects to Signal and shows the QR code to link your phone.

**Is Signal's encryption still safe?**
The encryption is the same: the script doesn't touch the Signal code that encrypts messages (libsignal), only how the binaries are linked and one line that shows the window. What it loses is Signal's signature, because the app is re-signed on your Mac.

**Why not use an old Signal that worked on Catalina?**
Because Signal Desktop expires: each version stops working about 90 days after release and forces an update. With these scripts you always get the latest version.

**How do I update?**
Run `build.sh` and `install.sh` again. Your messages stay in `~/Library/Application Support/Signal` and aren't lost.
