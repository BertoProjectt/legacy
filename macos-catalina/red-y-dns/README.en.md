# Network, DNS and TLS on macOS 10.15 Catalina

[Versión en español](README.md)

## 1. Sites that won't load because of the ISP's DNS

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

| Fact sheet | |
|---|---|
| Status | 📚 Reference |
| Difficulty | Easy |
| Source | macOS's own settings |
| Security | Low: reversible network settings. |
| Tested on | MacBook Pro 2013 · macOS 10.15.7 · November–December 2026 |

</details>

`example.com` opened `chrome-error` in Claude Desktop's internal browser: the home ISP's DNS (`212.166.x.x`) didn't resolve it.

```bash
curl -I https://example.com
networksetup -setdnsservers Wi-Fi 1.1.1.1 8.8.8.8
networksetup -setdnsservers Wi-Fi Empty      # back to the router's DNS
```

## 2. A login page that only fails on the home network

An education platform's login hung after submitting, in Firefox and Chrome (also incognito) for weeks; same password worked elsewhere and on this Mac when **tethered to mobile data**. Diagnostics showed HTTP 200 in 0.25–0.3 s, no proxy, correct DNS:

```bash
curl -sS -o /dev/null -w "HTTP %{http_code} | DNS %{time_namelookup}s | connect %{time_connect}s | total %{time_total}s\n" --max-time 20 "https://SERVER/cas/login"
scutil --proxy
route get default | grep interface
```

**Unresolved**; workaround: mobile data for that site.

## 3. No TLS 1.3 in system `curl` and Python

System `curl` 7.64.1 (LibreSSL 2.8.3) and Python 3.8.2 lack TLS 1.3: `curl: (35) error:1400442E:SSL routines:CONNECT_CR_SRVR_HELLO:tlsv1 alert protocol version`. Use `uv`'s Python 3.12, MacPorts `curl`, or another download source.

## 4. Official downloads returning 403

- Claude Desktop: URL from `https://formulae.brew.sh/api/cask/claude.json`.
- Old Spotify: Internet Archive `…/web/<timestamp>id_/<url>` ([`../spotify`](../spotify/README.en.md)).
- Always verify code signatures (`codesign -dvv`).

On another macOS? See [Python and Homebrew on every old macOS](../../mac-antiguo/python-homebrew/README.en.md).

## FAQ

**What does "tlsv1 alert protocol version" mean on macOS Catalina?**
The server only accepts TLS 1.3, and Catalina's built-in curl 7.64.1 (LibreSSL 2.8.3) and Python 3.8.2 can't speak it. Use the Python 3.12 that uv installs, curl from MacPorts, or another download source.

**Some websites don't load on my Catalina Mac but do on my phone. What can I try?**
Check whether it's your provider's DNS: set 1.1.1.1 and 8.8.8.8 with networksetup -setdnsservers Wi-Fi 1.1.1.1 8.8.8.8. To go back to the router's DNS, use networksetup -setdnsservers Wi-Fi Empty.

**An official download gives a 403 error. Is there a safe way?**
For Claude Desktop, take the URL from Homebrew's public cask list (formulae.brew.sh). For old Spotify, use the original file kept by the Internet Archive. Always check the signature with codesign -dvv before opening it.
