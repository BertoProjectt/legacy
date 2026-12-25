# DeepSeek on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works (tested up to sign-in).** The official DeepSeek chat in **an app of its own**, with its icon in the Dock.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

DeepSeek has no Mac app for chatting: only the web and the phone apps (its "DeepSeek Harness" desktop program is a separate agent and only exists for Apple Silicon Macs). The fix is the same as for [WhatsApp](../whatsapp/README.en.md): **Electron 32.3.3**, the last one that starts on Catalina, with **DeepSeek's official chat** (`chat.deepseek.com`) inside. You get a "DeepSeek" app with its original icon in the Dock, without upgrading macOS.

✅ **Validated by the user on their Mac** (2013 MacBook Pro, macOS 10.15.7): used by hand, it works.

| Overview | |
|---|---|
| Status | ✅ Opens chat.deepseek.com and shows the sign-in screen (email/phone, Google or Apple) · Electron 32.3.3 (Chromium 128) |
| Difficulty | Easy: one script |
| Source | [Official Electron 32.3.3](https://github.com/electron/electron/releases/tag/v32.3.3) (SHA-256 checked) + this folder's `app/main.js` (about 100 lines, read it first) |
| What you see inside | `chat.deepseek.com`, DeepSeek's official website: not a third-party client |
| Icon | The original one from DeepSeek's official iPhone app, downloaded from the App Store on your Mac (not in the repo) |
| Safety | Nothing in the system is touched. Your session is stored only on your Mac (`~/Library/Application Support/DeepSeek`) |
| Tested on | 2013 MacBook Pro · macOS 10.15.7 · December 2026 |

</details>

## The problem

- **There is no official DeepSeek Mac app** for chatting. The Mac App Store only has third-party apps with "DeepSeek" in the name: they are not from DeepSeek.
- **DeepSeek Harness** (the desktop download on deepseek.com) is something else, a plugin-based agent, and it's only published for Apple chip Macs (`mac-arm64`): it won't start on an Intel Mac.
- The `chat.deepseek.com` website does work in the Chromium 128 that comes with Electron 32.

## Install

You need the Command Line Tools (for `git` and `clang`): if you don't have them, `xcode-select --install`.

```bash
git clone --depth 1 https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/deepseek
./build.sh
```

To read the scripts before running them, stop before the line that runs them and type `less build.sh app/main.js tools/redondea.m` (press `q` to quit).

`build.sh` does this:

1. Downloads `electron-v32.3.3-darwin-x64.zip` from Electron's GitHub and checks its SHA-256 against the official `SHASUMS256.txt`.
2. Makes a copy called `DeepSeek.app` with `app/main.js`, the name and the microphone and camera permissions.
3. Adds the **original icon**: it asks the App Store for DeepSeek's official iPhone app, checks that the seller is *Hangzhou DeepSeek Artificial Intelligence Co., Ltd.* and downloads its icon at 1024 px. `tools/redondea.m` only gives it the shape of Mac icons (rounded corners and margin); the artwork is untouched.
4. Signs it on your Mac (with the Claude port's local identity if you have it; otherwise *ad hoc*).
5. Copies it to `/Applications/DeepSeek.app`. If there's already another `DeepSeek.app` that isn't this one, it leaves it alone and stops.

Open **DeepSeek** from Applications and sign in with your email or phone, or with Google or Apple.

**To test without installing:** `./build.sh --test` builds the app, opens it hidden for 20 seconds and saves a screenshot to `/tmp/ds-test/ventana.png` and what it shows to `/tmp/ds-test/info.json`.

## What `app/main.js` does

- Opens `https://chat.deepseek.com/` in its own window, with the session saved (`persist:deepseek`).
- Presents itself as current Chrome (`Chrome/150`) so the site doesn't warn about an old browser. You can change the version with `DS_CHROME`.
- Signing in with Google or Apple stays inside the app; other links open in your browser.
- Allows notifications, microphone (dictation) and clipboard; denies everything else.
- Closing the window keeps it in the Dock, like Mac apps; `Cmd+Q` quits.

## What we saw on Catalina

`./build.sh --test` gave: title "DeepSeek", `https://chat.deepseek.com/sign_in`, the full sign-in screen (email or phone and password, "Sign in with Google", "Sign in with Apple") and no old-browser warnings. Electron 32.3.3, Chromium 128.0.6613.186. The "EGL Driver message … Bad attribute" lines in the log are normal Chromium noise on Catalina.

## Updating

Nothing to do: what gets updated is DeepSeek's website, which loads every time. If one day it stopped opening in Chromium 128, try changing `DS_CHROME` in `app/main.js` and run `./build.sh` again.

## Uninstall

```bash
osascript -e 'quit app "DeepSeek"'
mv /Applications/DeepSeek.app ~/.Trash/
mv ~/Library/Application\ Support/DeepSeek ~/.Trash/DeepSeek-data
```

## Another macOS?

- **Apple chip Mac:** you can use the website or DeepSeek Harness from deepseek.com.
- **Mojave or earlier:** Electron 32 won't start (since Electron 27 it needs 10.15). See [which Electron works on each macOS](../../mac-antiguo/electron/).

## FAQ

**Is there a DeepSeek app for macOS Catalina?**
There is no official DeepSeek chat app for any Mac: only web and phone. What works on Catalina is the official chat (chat.deepseek.com) inside an app of its own built with Electron 32.3.3, tested on a 2013 MacBook Pro with macOS 10.15.7.

**Are the "DeepSeek" apps on the Mac App Store official?**
No. The ones that come up when you search "DeepSeek" on the Mac App Store are from other developers. The only official DeepSeek app on the App Store is the iPhone and iPad one.

**Is it safe?**
The window loads DeepSeek's official website and nothing else. The app's own code is about 100 lines (`app/main.js`) that you can read, and Electron is downloaded from its official GitHub with the SHA-256 checked.

**Can I sign in with Google?**
The app lets Google's window open inside, which is what's needed. We tested it up to the sign-in screen, not with an account.
