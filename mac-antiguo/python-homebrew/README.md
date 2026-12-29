# Python y Homebrew en un Mac antiguo: qué funciona en cada macOS

[English version](README.en.md)

> **Estado: ✅ funciona.** **Homebrew ya no admite Catalina.** En su lugar usamos `uv` para Python y **MacPorts** para lo demás.

## Homebrew y Python en cada macOS

| macOS | Homebrew | Python moderno | Paquetes (ffmpeg, Node…) |
|---|---|---|---|
| 10.11 El Capitan / 10.12 Sierra | ❌ No admitido | `uv` pide 10.12 (el `minos` de su binario); en 10.11, el instalador de Python 3.12 de python.org (10.9+). Sin probar | MacPorts tiene instalador para los dos ([ffmpeg](../ffmpeg/)). Sin probar |
| 10.13 High Sierra / 10.14 Mojave | ❌ No admitido | `uv` (sin probar en estos sistemas) | MacPorts ([ffmpeg](../ffmpeg/); sin probar) |
| **10.15 Catalina** | ❌ No admitido | ✅ `uv` + Python 3.12 ([guía](../../macos-catalina/uv-python-graphify/)) | ✅ MacPorts ([ffmpeg](../../macos-catalina/ffmpeg/)) |
| 11 Big Sur / 12 Monterey (Intel) | ⚠️ Nivel 3: puede funcionar, casi sin paquetes ya compilados | `uv`, o el instalador de python.org | MacPorts, o Homebrew compilando desde el código |
| macOS 13 o posterior (Intel) | ⚠️ Nivel 3, y Homebrew dejará los Intel a partir de septiembre de 2027 | Cualquiera | Cualquiera |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y verás la última versión de cada una.

"Nivel 3" es como Homebrew llama a los sistemas que no prueba: según su documentación, *"puede funcionar, pero con una experiencia pobre e inestable"*, y casi no publica paquetes ya compilados para ellos, así que muchos se compilan en tu Mac (lento y a veces falla). En Catalina y anteriores ni eso: no admite incidencias.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

En **macOS 10.15 Catalina** hemos instalado **Python 3.12** con `uv` y paquetes con **MacPorts** (ffmpeg, Node 20, Python 3.14), sin actualizar el sistema. **Homebrew ya no admite Catalina** ni sistemas anteriores, y en los Mac Intel con Big Sur o posterior solo funciona "a medias" (soporte de nivel 3). Aquí está qué usar en cada versión.

| Ficha | |
|---|---|
| Estado | ✅ Catalina probado (uv + Python 3.12, MacPorts) · 📚 el resto, fuentes oficiales |
| Origen | uv oficial (Astral), MacPorts oficial, documentación de Homebrew y de python.org |
| Seguridad | Nada se parchea: son las herramientas oficiales |
| Probado en | MacBook Pro 2013 · macOS 10.15.7 · noviembre–diciembre de 2026 |

</details>

## Python moderno: uv (recomendado)

El `python3` que trae Catalina es el **3.8.2** de las Command Line Tools, con LibreSSL 2.8.3 y **sin TLS 1.3**: muchas webs y librerías actuales ya no van con él. `uv` instala un Python moderno en tu carpeta de usuario, sin tocar el del sistema y sin `sudo`. Probado en Catalina:

```bash
curl -LsSf https://astral.sh/uv/install.sh -o "$TMPDIR/uv-install.sh"
sh "$TMPDIR/uv-install.sh"

export PATH="$HOME/.local/bin:$PATH"
uv python install 3.12
P=$(uv python find 3.12)
"$P" -c "import sys,ssl; print(sys.version); print(ssl.OPENSSL_VERSION)"
```

Si quieres leer el script antes de ejecutarlo, para antes de la línea que lo ejecuta y escribe `less "$TMPDIR/uv-install.sh"` (sales con `q`).

Debe mostrar Python 3.12 y un OpenSSL moderno (con TLS 1.3). **¿Necesitas una versión concreta?** Cambia el número: `uv python install 3.11` instaló Python 3.11.18 en Catalina en 4 segundos (probado), y `uv venv --python 3.11` crea un proyecto con ella. Para herramientas de línea de comandos: `uv tool install <paquete>`; para un proyecto: `uv venv` y `uv pip install <paquete>`. Ejemplo completo, con graphify para Claude Code, en la [guía de Catalina](../../macos-catalina/uv-python-graphify/).

**El instalador de python.org** también es una opción oficial: según la [documentación de Python](https://docs.python.org/3/using/mac.html), los instaladores actuales funcionan en Intel y Apple Silicon y piden normalmente **macOS 10.15 Catalina o superior**. No lo hemos probado; nosotros usamos `uv`.

## Paquetes sin Homebrew: MacPorts

**MacPorts** es la alternativa a Homebrew que sigue dando soporte a los macOS antiguos, con un instalador para cada versión. Probado en Catalina (MacPorts 2.12.7):

1. Instala las Command Line Tools si no las tienes: `xcode-select --install` ([qué versión para tu macOS](../xcode/)).
2. Descarga el instalador de **tu** versión de macOS desde [macports.org/install.php](https://www.macports.org/install.php) y ábrelo.
3. Abre una Terminal nueva (el instalador añade `/opt/local/bin` al `PATH` en `~/.profile`) y usa `port` como usarías `brew`:

```bash
sudo port selfupdate
sudo port install ffmpeg          # probado: ffmpeg 9.0.2
sudo port install nodejs20 npm10  # probado: Node 20.19.5
sudo port install python314       # probado: /opt/local/bin/python3.14
port installed                    # lo que tienes instalado
sudo port upgrade outdated        # actualizar todo
```

| Homebrew | MacPorts |
|---|---|
| `brew install x` | `sudo port install x` |
| `brew upgrade` | `sudo port selfupdate && sudo port upgrade outdated` |
| `brew uninstall x` | `sudo port uninstall x` |
| `brew search x` | `port search x` |
| `brew list` | `port installed` |

Lo instala todo en `/opt/local`, separado del sistema. Si un paquete arrastra muchas dependencias puede ocupar bastante (ffmpeg: unas 435 dependencias, 1,1 GB).

## Por qué `brew install` falla en Catalina

- Si nunca instalaste Homebrew: `brew: command not found`.
- Si lo instalas igualmente, Homebrew marca Catalina como **no admitida**: no hay paquetes ya compilados para 10.15, muchas fórmulas piden compilar con un Xcode o una versión de macOS más nuevos, y no aceptan incidencias desde esos sistemas.
- Los binarios "estáticos" modernos que circulan para Mac (por ejemplo de ffmpeg) suelen pedir macOS 12 y fallan con `dyld: Symbol not found`.

Por eso, en Catalina y anteriores, **MacPorts para paquetes y `uv` para Python**.

**¿Tienes un PC con Windows antiguo?** Mira el [último Python para Windows 7 y 8.1](../../windows-antiguo/programar/README.md).

## Preguntas frecuentes

**¿Funciona Homebrew en macOS Catalina?**
No oficialmente. Homebrew no admite macOS 10.15 Catalina ni anteriores en Mac Intel, y en Big Sur o posterior con Intel solo da soporte de nivel 3. En Catalina usa MacPorts para los paquetes y uv para Python, los dos probados.

**¿Cómo instalo Python 3 moderno en un Mac antiguo?**
Con uv: instala uv con su script oficial y ejecuta uv python install 3.12. Lo hemos probado en macOS 10.15 Catalina: instala Python 3.12 con OpenSSL moderno en tu carpeta de usuario, sin sudo y sin tocar el Python del sistema.

**¿Cómo instalo una versión concreta de Python (3.11, 3.12…) sin Homebrew?**
Con uv: uv python install 3.11 (o la versión que necesites) y después uv python find 3.11 para ver su ruta. Lo probamos en macOS 10.15 Catalina con uv 0.13.10: instaló Python 3.11.18 con OpenSSL 3.5.9 en 4 segundos, sin sudo. Se quita con uv python uninstall 3.11.

**¿Qué versión de Python trae macOS Catalina?**
Python 3.8.2, con las Command Line Tools de Xcode, con LibreSSL 2.8.3 y sin TLS 1.3. Para trabajo actual conviene instalar Python 3.12 con uv.

**¿Qué alternativa a Homebrew hay para un Mac antiguo?**
MacPorts. Publica un instalador para cada versión de macOS y en Catalina lo hemos usado para instalar ffmpeg 9.0.2, Node 20 y Python 3.14. Se usa como Homebrew: sudo port install y el nombre del paquete.

**¿Sirve el instalador de python.org en Catalina?**
Según la documentación de Python, los instaladores actuales piden normalmente macOS 10.15 o superior, así que deberían servir en Catalina. No lo hemos probado: nosotros usamos uv.

**¿Qué Command Line Tools necesito para MacPorts o uv en un Mac antiguo?**
Las de la última versión de Xcode de tu sistema: 12.4 en Catalina (las que usamos), 11.3.1 en Mojave, 10.1 en High Sierra. Ver [Xcode para cada macOS](../xcode/).

## Fuentes

- [Homebrew: niveles de soporte (Support Tiers)](https://docs.brew.sh/Support-Tiers): Intel con Big Sur a Tahoe en nivel 3, Catalina y anteriores sin soporte, fin de Intel a partir de septiembre de 2027
- [Python: uso en macOS](https://docs.python.org/3/using/mac.html): versión mínima de los instaladores de python.org
- [MacPorts: instalación](https://www.macports.org/install.php)
- [uv (Astral)](https://docs.astral.sh/uv/)
- Probado aquí: [uv + Python 3.12 en Catalina](../../macos-catalina/uv-python-graphify/) y [ffmpeg con MacPorts en Catalina](../../macos-catalina/ffmpeg/)

[← Apps modernas en un Mac antiguo](../)
