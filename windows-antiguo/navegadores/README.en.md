# Browsers for Windows 7, 8.1 and 10: which ones still get patches

[Versión en español](README.md)

> **Status: 📚 per the vendor, not tested on a PC.** On Windows 7 and 8.1 use **Firefox 115 ESR**: it's the one still getting patches, until March 2027.

<details class="ficha" markdown="1">
<summary>Fact sheet and more details</summary>

On **Windows 7, 8 and 8.1** the browser that still gets security patches is **Firefox 115 ESR**, until March 2027. **Chrome 109**, **Edge 109** and **Opera 95** are the last of their kind and get none. On **Windows 10** they are all current.

| Facts | |
|---|---|
| Status | 📚 Reference · ❔ untested on a real PC |
| Origin | Support pages from Mozilla, Google, Microsoft, Opera and Brave, checked on 21 December 2026 |
| Security | The browser is your most exposed app: don't use Chrome 109 for banking or email |

</details>

## The table

| Browser | Last on Windows 7, 8 and 8.1 | Still patched? | Windows 10 |
|---|---|---|---|
| **Firefox** | **115 ESR** · [64-bit](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win64/en-US/Firefox%20Setup%20115.47.0esr.exe) · [32-bit](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win32/en-US/Firefox%20Setup%20115.47.0esr.exe) | ✅ Until March 2027 | ✅ Current |
| **Chrome** | [109](#download-chrome-109-from-google) (January 2023) | ❌ | ✅ Current, no end date |
| **Edge** | 109 (January 2023) | ❌ | ✅ Current |
| **Opera** | 95 (February 2023) | ❌ | ✅ Current |
| **Brave** | 1.47 (early 2023) | ❌ | ✅ Current |

## How to install Firefox 115 ESR on Windows 7 or 8.1

1. Open [Mozilla's page for Windows 7, 8 and 8.1](https://support.mozilla.org/en-US/kb/firefox-users-windows-7-8-and-81-moving-extended-support).
2. Download **Firefox ESR 115** in your language, 32 or 64-bit to match your Windows.
3. Install it and check **Help → About Firefox**: it should say `115.x esr`. From there it updates itself within the 115 branch.

If that PC already had Firefox, Mozilla moved it to the ESR branch through updates: check the version before reinstalling.

## Download Chrome 109 from Google

Google's page only shows current Chrome, which won't install on Windows 7, 8 or 8.1. But its update server still hands out the last one for those systems. This is what it answered on December 25, 2026:

| System | Windows type | Official installer | SHA-256 given by Google |
|---|---|---|---|
| Windows 7 | 64-bit | [109.0.5414.120](https://dl.google.com/release2/chrome/czao2hrvpk5wgqrkz4kks5r734_109.0.5414.120/109.0.5414.120_chrome_installer.exe) | `adc1a5953f2a7cb0ea42e02cf0a55787494b852ae575b24eca4cdb48d93853d1` |
| Windows 7 | 32-bit | [109.0.5414.120](https://dl.google.com/release2/chrome/acihtkcueyye3ymoj2afvv7ulzxa_109.0.5414.120/109.0.5414.120_chrome_installer.exe) | `279dd1321af6ce4ef2459bed2e4388ff9a1585f0cbb37081cdce2cbdd172bcd6` |
| Windows 8 / 8.1 | 64-bit | [109.0.5414.168](https://dl.google.com/release2/chrome/nvwf3mhcdg76ot6qwp75ovmh2u_109.0.5414.168/109.0.5414.168_chrome_installer.exe) | `5fccbc9fb42a616c06b6bda64086d045908a8e6a23ac739baa1454dbf31b091b` |
| Windows 8 / 8.1 | 32-bit | [109.0.5414.168](https://dl.google.com/release2/chrome/p5iizujxrjjggjfl7d4kvj5e5i_109.0.5414.168/109.0.5414.168_chrome_installer.exe) | `373b7260e2e464759b6ae4a8133cdc4145397d7b72012b6f62f5b1fa4918188f` |

1. Check whether your Windows is 32 or 64-bit: right-click **Computer → Properties**.
2. Download your file and check it's the genuine one from the **Command Prompt** (change the name if you downloaded another):

```bat
certutil -hashfile "%USERPROFILE%\Downloads\109.0.5414.120_chrome_installer.exe" SHA256
```

3. If the result matches the table, open it. It installs by itself, without asking anything.

We haven't installed these files: the links and the SHA-256 come from Google's reply. **Chrome 109 has had no patches since 2023**: use it only for what fails in Firefox 115.

## FAQ

**Where can I download Chrome 109 for Windows 7?**
From Google's own server. The table on this page has the 32 and 64-bit links for Windows 7 and for Windows 8 and 8.1, with the SHA-256 Google gives to check each file. You don't need any download site.

**What is the last Chrome version for Windows 7?**
Chrome 109.0.5414.120, from January 2023. On Windows 8 and 8.1 it is 109.0.5414.168. It still opens but gets no patches.

**How long will Firefox work on Windows 7?**
Mozilla has extended patches for Firefox 115 ESR to March 2027 and will decide again after that. The date used to be August 2026.

**Is Chrome dropping Windows 10?**
Google hasn't set a date. For companies on extended Windows 10 support, it says Chrome will continue until October 2028.

**Why do some sites fail in Firefox 115?**
Because it's a 2023 version with security patches, without newer web features. Sites that only accept very recent browsers may show a warning or look wrong.

## Sources

- Chrome 109 links and SHA-256: Google's update service (`update.googleapis.com`), asked on December 25, 2026
- [Firefox on Windows 7, 8 and 8.1](https://support.mozilla.org/en-US/kb/firefox-users-windows-7-8-and-81-moving-extended-support) (Mozilla)
- [Chrome requirements](https://support.google.com/chrome/a/answer/7100626?hl=en) and [Chrome on Windows 10](https://support.google.com/chrome/a/thread/332420301/support-for-chrome-and-windows-10-update) (Google)
- [Edge lifecycle](https://learn.microsoft.com/lifecycle/products/microsoft-edge) (Microsoft)
- [Opera 95](https://blogs.opera.com/desktop/2023/02/opera-95-stable/) · [Brave on Windows 7 and 8](https://support.brave.app/hc/en-us/articles/11197967945613-Sunsetting-support-for-Windows-7-and-8-8-1)

[← Last version of every app for Windows](../README.en.md)
