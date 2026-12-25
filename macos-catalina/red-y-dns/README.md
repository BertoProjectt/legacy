# Red, DNS y TLS en macOS 10.15 Catalina

[English version](README.en.md)

Problemas de red que aparecieron al usar apps modernas en Catalina y cómo se resolvieron.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

| Ficha | |
|---|---|
| Estado | 📚 Referencia |
| Dificultad | Fácil |
| Origen | Ajustes del propio macOS |
| Seguridad | Bajo: cambios de red reversibles. |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## 1. Webs que no cargan por el DNS del operador

**Síntoma:** en el navegador interno de [Claude Desktop](../claude-desktop/) `example.com` abría `chrome-error`, aunque otras webs (Wikipedia, DuckDuckGo) iban bien.

**Causa:** el DNS del operador de casa (`212.166.x.x`) no resolvía ese dominio.

**Comprobar:**

```bash
curl -I https://example.com
dscacheutil -q host -a name example.com
scutil --dns | grep nameserver | head
```

**Solución:** DNS públicos en el Wi-Fi:

```bash
networksetup -setdnsservers Wi-Fi 1.1.1.1 8.8.8.8
# Volver al DNS automático del router:
networksetup -setdnsservers Wi-Fi Empty
```

## 2. Una web de inicio de sesión que solo falla en la red de casa

**Síntoma:** el inicio de sesión de una plataforma educativa se quedaba colgado tras pulsar "Iniciar sesión", en Firefox y en Chrome, también en incógnito y durante semanas; con la **misma contraseña** funcionaba en otra casa, en el móvil y en el propio Mac **compartiendo los datos del móvil**.

**Diagnóstico** (desde la red de casa el servidor respondía bien):

```bash
curl -sS -o /dev/null -w "HTTP %{http_code} | DNS %{time_namelookup}s | conectar %{time_connect}s | total %{time_total}s\n" --max-time 20 "https://SERVIDOR/cas/login"
dscacheutil -q host -a name SERVIDOR
scutil --proxy
route get default | grep interface      # en0 = Wi-Fi
```

Resultado: HTTP 200 en 0,25–0,3 s, sin proxy, DNS 1.1.1.1 correcto. El fallo está ligado a la conexión de casa (o a este Mac dentro de ella), no al navegador ni a la contraseña. **Sin resolver**; el apaño es usar los datos del móvil para esa web.

## 3. `curl` y Python sin TLS 1.3

El `curl` del sistema es **7.64.1** (SecureTransport, LibreSSL 2.8.3) y el Python del sistema (3.8.2) tampoco tiene TLS 1.3 (`ssl.HAS_TLSv1_3 == False`). Algunos servidores lo exigen:

```
curl: (35) error:1400442E:SSL routines:CONNECT_CR_SRVR_HELLO:tlsv1 alert protocol version
```

Salidas:

- Python 3.12 de `uv` ([`../uv-python-graphify`](../uv-python-graphify/)) trae OpenSSL moderno.
- `curl` de MacPorts (`sudo port install curl`).
- Buscar otra fuente de la descarga (ver [`../ffmpeg`](../ffmpeg/)).

## 4. Descargas oficiales que dan 403

Algunos servidores bloquean clientes que no son navegador o ya no sirven versiones antiguas:

- **Claude Desktop:** la URL se saca de `https://formulae.brew.sh/api/cask/claude.json`.
- **Spotify antiguo:** `upgrade.scdn.co` da 403; copia original en el Internet Archive con `…/web/<timestamp>id_/<url>` (ver [`../spotify`](../spotify/)).
- Siempre que sea posible, **verifica la firma de código** (`codesign -dvv`) del archivo descargado.

¿Otro macOS? Mira [Python y Homebrew en cada macOS antiguo](../../mac-antiguo/python-homebrew/).

## Preguntas frecuentes

**¿Qué significa "tlsv1 alert protocol version" en macOS Catalina?**
El servidor solo acepta TLS 1.3, y el curl 7.64.1 (LibreSSL 2.8.3) y el Python 3.8.2 que trae Catalina no lo tienen. Usa el Python 3.12 que instala uv, el curl de MacPorts u otra fuente de descarga.

**Algunas webs no cargan en mi Mac con Catalina pero sí en el móvil. ¿Qué pruebo?**
Mira si es el DNS de tu compañía: pon 1.1.1.1 y 8.8.8.8 con networksetup -setdnsservers Wi-Fi 1.1.1.1 8.8.8.8. Para volver al DNS del router, networksetup -setdnsservers Wi-Fi Empty.

**Una descarga oficial da error 403. ¿Hay una forma segura?**
Para Claude Desktop, saca la URL de la lista pública de casks de Homebrew (formulae.brew.sh). Para Spotify antiguo, usa el archivo original que guarda el Internet Archive. Comprueba siempre la firma con codesign -dvv antes de abrirlo.
