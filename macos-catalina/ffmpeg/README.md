# ffmpeg en macOS 10.15 Catalina

[English version](README.en.md)

> **Estado: ✅ funciona.** Con **MacPorts** (ffmpeg 9.0.2). Homebrew ya no admite Catalina.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Funciona con **MacPorts** (ffmpeg 9.0.2). Homebrew no está instalado (y ya no soporta Catalina), y los binarios estáticos modernos piden macOS 12.

| Ficha | |
|---|---|
| Estado | ✅ Funciona |
| Dificultad | Fácil |
| Origen | MacPorts: compilado desde el código oficial de ffmpeg |
| Seguridad | Bajo: se actualiza con `sudo port upgrade outdated`. |
| Versión que funciona | `ffmpeg @9.0.2_2+gpl2+vmaf` de MacPorts (`/opt/local/bin/ffmpeg`, `/opt/local/bin/ffprobe`) |
| MacPorts | 2.12.7, en `/opt/local` |
| Espacio | Toda la carpeta `/opt/local` ocupa **1,1 GB** (ffmpeg arrastra unas 435 dependencias) |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## Lo que no funcionó

| Intento | Error |
|---|---|
| `brew install ffmpeg` | `brew: command not found` (Homebrew no está; tampoco soporta oficialmente Catalina) |
| `https://evermeet.cx/ffmpeg/getrelease/zip` | Devuelve JSON: `{"status":"error","message":"API endpoint removed due to exorbitant abuse","code":410}` |
| `https://evermeet.cx/ffmpeg/ffmpeg-9.0.2.zip` | `curl: (35) error:1400442E:SSL routines:CONNECT_CR_SRVR_HELLO:tlsv1 alert protocol version` — el espejo (`e.deolaha.ca:4242`) exige **TLS 1.3**, y el `curl` 7.64.1 (LibreSSL 2.8.3) y el Python de Catalina no lo soportan |
| `https://ffmpeg.martin-riedl.de/` (snapshot y release 9.0.2) | Descarga bien y el SHA-256 coincide, pero `dyld: Symbol not found: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE` (`minos 12.0`) |

¿Otro macOS? Mira [ffmpeg sin Homebrew en cualquier macOS antiguo](../../mac-antiguo/ffmpeg/).

## La solución: MacPorts

MacPorts sigue compilando para Catalina. Instálalo desde [macports.org](https://www.macports.org/install.php) (paquete para 10.15) y luego:

```bash
sudo port install ffmpeg
```

Pide tu contraseña de administrador (por eso conviene escribirlo tú; desde Claude Code: `! sudo port install ffmpeg`). Al instalar MacPorts se añade al final de `~/.profile`:

```bash
# MacPorts Installer addition on 2026-11-03_at_20:12:03: adding an appropriate PATH variable for use with MacPorts.
export PATH="/opt/local/bin:/opt/local/sbin:$PATH"
# Finished adapting your PATH environment variable for use with MacPorts.
```

Comprobar:

```bash
export PATH=/opt/local/bin:$PATH
port installed ffmpeg          # ffmpeg @9.0.2_2+gpl2+vmaf (active)
port -q rdeps ffmpeg | wc -l   # 435
du -sh /opt/local              # 1,1G
ffmpeg -version | head -1      # ffmpeg version 9.0.2 Copyright (c) 2000-2026 the FFmpeg developers
```

Otros puertos instalados en el Mac de pruebas: `nodejs20 @20.19.5_1`, `npm10 @10.9.8_0` y Python 3.14 (`/opt/local/bin/python3.14`).

## Ejemplo: un fotograma cada 5 segundos + índice CSV

```bash
cd ~/Downloads
mkdir -p frames
/opt/local/bin/ffmpeg -hide_banner -loglevel error -i "video.mp4" -vf "fps=1/5,scale=640:-1" -q:v 4 frames/f_%04d.jpg
cd frames
{ echo "archivo,segundo"; for f in f_*.jpg; do n=${f#f_}; n=$((10#${n%.jpg})); echo "$f,$(( (n-1)*5 ))"; done; } > indice.csv
ls f_*.jpg | wc -l; du -ch f_*.jpg | tail -1
```

Con un vídeo de 93 minutos salieron 1116 fotogramas (32 MB), de `f_0001.jpg,0` a `f_1116.jpg,5575`.

## Preguntas frecuentes

**¿Cómo instalo ffmpeg en macOS Catalina sin Homebrew?**
Instala MacPorts para 10.15 desde macports.org y ejecuta sudo port install ffmpeg. En nuestro MacBook Pro de 2013 con 10.15.7 dejó ffmpeg 9.0.2 en /opt/local/bin, compilado desde el código oficial.

**¿Por qué no funcionan los ffmpeg estáticos en Catalina?**
Los ffmpeg estáticos modernos están compilados para macOS 12 (minos 12.0) y se paran con "dyld: Symbol not found". El espejo de evermeet.cx también falla, porque pide TLS 1.3 y el curl de Catalina no lo tiene.

**¿Cuánto ocupa ffmpeg con MacPorts?**
Unos 1,1 GB en /opt/local, porque ffmpeg arrastra unas 435 dependencias. Se actualiza con sudo port upgrade outdated.

**¿Y en Mojave, High Sierra o El Capitan?**
MacPorts también tiene instalador para esos sistemas. La guía para cada macOS antiguo está en mac-antiguo/ffmpeg; nosotros solo hemos probado Catalina.
