# ffmpeg on macOS 10.15 Catalina (without Homebrew)

[Versión en español](README.md)

> **Status: ✅ works.** With **MacPorts** (ffmpeg 9.0.2). Homebrew no longer supports Catalina.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

It works via **MacPorts** (ffmpeg 9.0.2). Homebrew isn't available (and no longer supports Catalina), and modern static builds need macOS 12.

| Fact sheet | |
|---|---|
| Status | ✅ Works |
| Difficulty | Easy |
| Source | MacPorts: built from the official ffmpeg source |
| Security | Low: updates with `sudo port upgrade outdated`. |
| Works | `ffmpeg @9.0.2_2+gpl2+vmaf` from MacPorts (`/opt/local/bin/ffmpeg`, `ffprobe`) |
| MacPorts | 2.12.7 in `/opt/local` |
| Disk | `/opt/local` is **1.1 GB** (ffmpeg pulls ~435 dependencies) |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

## What didn't work

| Attempt | Error |
|---|---|
| `brew install ffmpeg` | `brew: command not found` |
| `https://evermeet.cx/ffmpeg/getrelease/zip` | `{"status":"error","message":"API endpoint removed due to exorbitant abuse","code":410}` |
| `https://evermeet.cx/ffmpeg/ffmpeg-9.0.2.zip` | `curl: (35) error:1400442E:SSL routines:CONNECT_CR_SRVR_HELLO:tlsv1 alert protocol version` — the mirror needs **TLS 1.3**; Catalina's `curl` 7.64.1 (LibreSSL 2.8.3) and Python don't have it |
| `https://ffmpeg.martin-riedl.de/` (snapshot and 9.0.2) | SHA-256 OK, but `dyld: Symbol not found: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE` (`minos 12.0`) |

On another macOS? See [ffmpeg without Homebrew on every old macOS](../../mac-antiguo/ffmpeg/README.en.md).

## The solution: MacPorts

Install MacPorts for 10.15 from [macports.org](https://www.macports.org/install.php), then:

```bash
sudo port install ffmpeg
```

The installer appends to `~/.profile`:

```bash
export PATH="/opt/local/bin:/opt/local/sbin:$PATH"
```

Check:

```bash
port installed ffmpeg          # ffmpeg @9.0.2_2+gpl2+vmaf (active)
port -q rdeps ffmpeg | wc -l   # 435
du -sh /opt/local              # 1.1G
ffmpeg -version | head -1      # ffmpeg version 9.0.2
```

## Example: one frame every 5 seconds + CSV index

```bash
mkdir -p frames
/opt/local/bin/ffmpeg -hide_banner -loglevel error -i "video.mp4" -vf "fps=1/5,scale=640:-1" -q:v 4 frames/f_%04d.jpg
cd frames
{ echo "archivo,segundo"; for f in f_*.jpg; do n=${f#f_}; n=$((10#${n%.jpg})); echo "$f,$(( (n-1)*5 ))"; done; } > indice.csv
```

A 93-minute video gave 1116 frames (32 MB).

## FAQ

**How do I install ffmpeg on macOS Catalina without Homebrew?**
Install MacPorts for 10.15 from macports.org and run sudo port install ffmpeg. On our MacBook Pro 2013 with 10.15.7 it installed ffmpeg 9.0.2 in /opt/local/bin, built from the official source.

**Why don't static ffmpeg builds work on Catalina?**
The modern static builds are compiled for macOS 12 (minos 12.0) and stop with "dyld: Symbol not found". The evermeet.cx mirror also fails, because it needs TLS 1.3 and Catalina's curl doesn't have it.

**How much disk space does ffmpeg take with MacPorts?**
About 1.1 GB in /opt/local, because ffmpeg pulls around 435 dependencies. Updates are done with sudo port upgrade outdated.

**And on Mojave, High Sierra or El Capitan?**
MacPorts also has an installer for those systems. The guide for each old macOS is at mac-antiguo/ffmpeg; only Catalina is tested by us.
