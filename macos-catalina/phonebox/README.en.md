# PhoneBox on macOS 10.15 Catalina

[Versión en español](README.md)

> **Status: ✅ works.** Turns an **old Android phone** into a panel for your Mac.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

The official [PhoneBox](https://github.com/ersinkoc/phonebox) agent (.NET 10, requires macOS 12) starts on Catalina with a 60-line bridge dylib that provides the `kern.memorystatus_level` sysctl. An old Android phone becomes a desk panel for the Mac: CPU, RAM, network, music, Claude Code sessions and quotas, keyboard shortcuts and more, over Wi-Fi or USB.

| Fact sheet | |
|---|---|
| Status | ✅ Works (panel, Wi-Fi, QR pairing, shortcuts, Claude Code sessions) |
| Difficulty | Easy with the script · medium by hand (bridge dylib loaded with `DYLD_INSERT_LIBRARIES`, the binary is untouched) |
| Source | Official agent and APK from PhoneBox's GitHub releases (MIT), SHA-256 checked; Google's official adb |
| Security | Low. The official binary is not modified or re-signed. Wi-Fi opens port 8766 on the local network (HTTPS with its own certificate and a secret key). Enable USB debugging on the phone only for your own Mac |
| Version that works | PhoneBox **0.10.20** (`osx-x64` agent + Android app) |
| Doesn't work | Official `setup.sh`: stops with `GC: Failed to initialize GCToOSInterface` |
| Scripts | [`instalar-phonebox.sh`](instalar-phonebox.sh), [`memstatus_shim.c`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/phonebox/memstatus_shim.c) |
| Footprint | Agent ~55 MB of memory and 5–10% CPU with the phone connected (low priority) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · December 2026 · Android phone over Wi-Fi |

</details>

## The problem

The official installer downloads the agent, tests it and stops:

```
Setup stopped: this system cannot run the PhoneBox osx-x64 build: GC: Failed to initialize GCToOSInterface
GC initialization failed with error 0x80004005
Failed to create CoreCLR, HRESULT: 0x80004005
```

The binary is a single-file .NET 10 app that declares `minos 12.0`:

```bash
otool -l PhoneBoxAgent | grep -A4 LC_BUILD_VERSION   # minos 12.0, sdk 15.5
```

No `DOTNET_GC*` variable (`GCHeapHardLimit`, `GCRegionRange`, `gcServer=0`, `GCHeapCount`…) helps. With `lldb` breakpoints on `sysctlnametomib` and `sysctlbyname`, the last call before the error is:

```
(lldb) x/s $rdi
0x1007a199e: "kern.memorystatus_level"
GC: Failed to initialize GCToOSInterface
```

And that sysctl doesn't exist on Catalina (it arrived with macOS 11):

```
$ sysctl kern.memorystatus_level
sysctl: unknown oid 'kern.memorystatus_level'
```

## The fix

A bridge dylib ([`memstatus_shim.c`](https://github.com/BertoProjectt/legacy/blob/main/macos-catalina/phonebox/memstatus_shim.c)) interposes `sysctlnametomib`, `sysctl` and `sysctlbyname` through dyld's `__DATA,__interpose` section. When something asks for `kern.memorystatus_level` it returns the percentage of available memory computed with `host_statistics64`; everything else goes to the system unchanged. It is loaded with `DYLD_INSERT_LIBRARIES` from the launchd plist. This works because the agent isn't signed with the hardened runtime (`codesign -dv` → `flags=0x0(none)`), so the official binary doesn't need to be touched or re-signed.

## Step by step

```bash
git clone https://github.com/BertoProjectt/legacy.git
cd legacy/macos-catalina/phonebox
bash instalar-phonebox.sh            # or --no-wifi to use only the USB cable
```

The script:

1. Finds the latest release, downloads `PhoneBoxAgent-<version>-osx-x64.zip` and checks its SHA-256 against `SHA256SUMS-<version>.txt`.
2. Builds the bridge dylib in `~/Library/Application Support/PhoneBox/shim/` and checks that the runtime starts with it.
3. Installs Google's adb into `~/Library/Android/sdk/platform-tools` if missing (Homebrew isn't available on Catalina).
4. Copies the agent to `~/Library/Application Support/PhoneBox/app` (the path the agent and its self-updater use).
5. Writes `~/Library/LaunchAgents/net.oxog.phonebox.agent.plist` with `DYLD_INSERT_LIBRARIES`, `Nice 10`, `LowPriorityIO` and `DOTNET_GCConserveMemory=7`, and loads it.
6. Turns Wi-Fi on (`"lan": {"enabled": true}` in `config.json`, with a `.bak` copy) and restarts the agent.

### Connect the phone

- **Wi-Fi, no cable:** open `http://127.0.0.1:8765` → **System › Wi-Fi & Tailscale › Pair a phone over Wi-Fi**. With the phone's camera scan the first QR code (downloads and installs the APK), then the second (pairs; check the code matches). The pairing QR expires after 5 minutes.
- **USB:** turn on *Developer options › USB debugging*, plug the cable in and tap *Allow*. To install the APK by hand: `~/Library/Android/sdk/platform-tools/adb install -r PhoneBox-<version>.apk`.

Then, under **Pages**, choose a template and widgets and click Save.

## Check

```bash
curl -s http://127.0.0.1:8765/api/info          # "version":"0.10.20", "connected":true, "via":"Wi-Fi"
lsof -nP -iTCP:8766 -sTCP:LISTEN               # PhoneBoxAgent listening on *:8766
ps -o nice,%cpu,rss -p $(pgrep -x PhoneBoxAgent)
```

On the settings page, under Wi-Fi & Tailscale, it says "Listening on port 8766 (HTTPS)".

## Problems

| Symptom | Cause and fix |
|---|---|
| `GC: Failed to initialize GCToOSInterface` | Catalina lacks `kern.memorystatus_level` → this guide's bridge dylib |
| The Mac gets slow with PhoneBox open | The settings page (`127.0.0.1:8765`) updates live: left open in Claude Desktop's built-in browser, Claude's renderer hit **430% CPU**. Closing it brought it down to 5%. Open it only to change something |
| The agent uses more memory than needed | `DOTNET_GCConserveMemory=7` in the plist took it from 80 to 55 MB of physical footprint (`vmmap --summary`) |
| `AdbReverse: adb error: ADB exited with code 1` in the log | Normal when no phone is connected over USB |
| `no tray icon on this system` in the log | On macOS the bare agent has no menu bar icon; use `http://127.0.0.1:8765` |
| No CPU temperature | `no SMC temperature sensors on this Mac`: the agent can't read this model's SMC |

## Updates

PhoneBox's self-updater keeps working: it replaces the binary in `~/Library/Application Support/PhoneBox/app` and exits with code 75; launchd restarts it and loads the bridge dylib again from the plist. **Don't run the official `setup.sh`**: it fails on Catalina and rewrites the plist without the dylib. To reinstall or switch versions use `bash instalar-phonebox.sh [--version x.y.z]`.

## How to undo it

```bash
launchctl unload ~/Library/LaunchAgents/net.oxog.phonebox.agent.plist
rm ~/Library/LaunchAgents/net.oxog.phonebox.agent.plist
mv ~/Library/Application\ Support/PhoneBox ~/.Trash/
mv ~/Library/Android/sdk/platform-tools ~/.Trash/   # only if you installed adb just for this
```

On the phone, uninstall the PhoneBox app and, if you turned on USB debugging, revoke the authorisations in *Developer options*.

## iPhone

PhoneBox has an experimental iOS client that must be built with Xcode; no Xcode that runs on Catalina can build it. This guide covers Android only (5.0 or later).

## History

- **December 2026:** PhoneBox 0.10.20 installed with the bridge dylib; paired over Wi-Fi with an Android phone; low priority and `GCConserveMemory` after checking the footprint.

On another macOS? See [which apps work on each old macOS](../../mac-antiguo/README.en.md).

## FAQ

**Why does PhoneBox fail on macOS Catalina with "GC: Failed to initialize GCToOSInterface"?**
The PhoneBox agent is a .NET 10 app built for macOS 12. At startup it asks for the kern.memorystatus_level sysctl, which only exists from macOS 11, and .NET stops.

**How does it work on Catalina, then?**
A 60-line bridge dylib answers that sysctl with the free memory percentage and passes every other call to the system. It is loaded with DYLD_INSERT_LIBRARIES; the official binary isn't modified or re-signed.

**Which version works?**
PhoneBox 0.10.20 (osx-x64 agent and Android app), paired over Wi-Fi with a QR code or connected by USB.
