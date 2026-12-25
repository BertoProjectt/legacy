# VPN en un Mac antiguo: la última versión de NordVPN, Proton VPN y Tailscale para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un Mac.** NordVPN y Proton VPN piden **macOS 14** y Tailscale, **macOS 13**. Aquí tienes la versión para el tuyo.

## Última versión para cada macOS

| macOS | NordVPN | Proton VPN | Tailscale | Tunnelblick (OpenVPN) |
|---|---|---|---|---|
| macOS 10.13 High Sierra | Sin datos | Sin datos | **[1.44.0](https://pkgs.tailscale.com/stable/?v=1.44.0)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| macOS 10.14 Mojave | Sin datos | Sin datos | **[1.44.0](https://pkgs.tailscale.com/stable/?v=1.44.0)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| **macOS 10.15 Catalina** | **[8.24.2](https://support.nordvpn.com/hc/en-us/articles/20226455946257-What-operating-system-versions-does-NordVPN-support)** | Sin datos | **[1.70.0](https://pkgs.tailscale.com/stable/?v=1.70.0)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| macOS 11 Big Sur | **[9.3.1](https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/9.3.1/NordVPN.pkg)** | **[3.3.6](https://protonvpn.com/support/product-lifecycle)** | **[1.86.2](https://pkgs.tailscale.com/stable/Tailscale-1.86.2-macos.pkg)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| macOS 12 Monterey | **[10.8.1](https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.8.1/NordVPN.pkg)** | **[4.8.0](https://protonvpn.com/download/macos/4.8.0/ProtonVPN_mac_v4.8.0.dmg)** | **[1.102.4](https://pkgs.tailscale.com/stable/Tailscale-1.102.4-macos.pkg)** | **[3.8.8e](https://github.com/Tunnelblick/Tunnelblick/releases/download/v3.8.8e/Tunnelblick_3.8.8e_build_5779.1.dmg)** |
| macOS 13 Ventura | **[10.8.1](https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.8.1/NordVPN.pkg)** | **[5.1.0](https://vpn.protondownload.com/download/macos/5.1.0/ProtonVPN_mac_v5.1.0.dmg)** | Actual | Actual |
| macOS 14 Sonoma o posterior | Actual | Actual | Actual | Actual |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina, NordVPN 8.24.2 o Tailscale 1.70. En High Sierra y Mojave, Tunnelblick con los archivos OpenVPN de tu proveedor.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Las apps actuales de NordVPN y Proton VPN piden **macOS 14 Sonoma**, y la de Tailscale, **macOS 13 Ventura**. Las tres tienen versiones anteriores, y con Tunnelblick puedes conectarte a cualquier VPN que use OpenVPN desde High Sierra.

| Ficha | |
|---|---|
| Estado | 📚 Versiones según NordVPN, Proton y Tailscale, y el historial de Homebrew |
| Origen | Los servidores de descarga de cada empresa y GitHub en Tunnelblick |
| Cuenta | NordVPN es de pago · Proton VPN y Tailscale tienen plan gratis · Tunnelblick es libre y necesita un servicio que ofrezca OpenVPN |
| Revisado | 25 de diciembre de 2026 |

</details>

## Instalar la versión de tu fila

1. Descarga el archivo de tu fila. Si es un `.pkg`, ábrelo y sigue los pasos. Si es un `.dmg`, arrastra la app a **Aplicaciones**.
2. Al abrirla, macOS pide permiso para añadir una configuración de VPN o una extensión del sistema. Acéptalo en **Preferencias del Sistema → Seguridad y privacidad**.
3. Desactiva las actualizaciones automáticas en los ajustes de la app, para que no intente pasar a una versión que tu macOS no abre.

El enlace de NordVPN para Catalina lleva a su página de ayuda, porque la descarga directa de la 8.24.2 no lleva la versión en la dirección. El de Proton VPN para Big Sur lleva a la lista oficial de versiones. Su página de descarga deja elegir el macOS.

## Sin app: Tunnelblick y OpenVPN

Tunnelblick abre los archivos `.ovpn` que da cada proveedor. Sirve si la app de tu VPN ya no funciona en tu Mac:

1. Entra en la web de tu proveedor y busca la descarga de **archivos de configuración OpenVPN**.
2. Instala Tunnelblick 3.8.8e, que admite macOS 10.13 o posterior.
3. Haz doble clic en el archivo `.ovpn` y pulsa **Conectar**. El usuario y la contraseña de OpenVPN a veces son distintos de los de tu cuenta: están en la misma página.

Comprueba antes que tu proveedor siga ofreciendo OpenVPN, porque algunos lo están retirando.

## Lo que una VPN no arregla

Una VPN cifra la conexión hasta su servidor. No añade los parches de seguridad que tu macOS ya no recibe. Para navegar, importa más tener [un navegador que siga al día](../navegadores/).

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| NordVPN 9.3.1 | `f9d86d021a6c79f9d4a393d24a338735946472454f40660166634c16442b0fb9` |
| NordVPN 10.8.1 | `4f3398fc3b04f7e142ae4da788f6e5a51b81479e3ca995b80244dd28c9006fe2` |
| Proton VPN 4.8.0 | `517079b0ecb9403184aed883633e97127f3c7b006cf0f282eb0e05e5d6332b80` |
| Proton VPN 5.1.0 | `93310a95e01749e77ca224197341e63c057a56f46f5d4b102945fbcb17d5dd22` |
| Tailscale 1.86.2 | `f91999674765d5baff75162729cb4092847b482d21b9a44c2bdc47c5ac2162fc` |
| Tailscale 1.102.4 | `b40b733af76233fd1e4af7acaeb325268e55e6818c15c6e9aa9e78f427245c5b` |
| Tunnelblick 3.8.8e | `6eeecb9184c7587363bbd16032e9f1d17385f5da6cea9d6229c8127812783493` |

## Preguntas frecuentes

**¿Qué versión de NordVPN funciona en macOS Catalina?**
La 8.24.2, según NordVPN. En Big Sur es la 9.3.1, y en Monterey y Ventura, la 10.8.1.

**¿Qué versión de Proton VPN funciona en macOS Monterey?**
La 4.8.0. En Big Sur es la 3.3.6 y en Ventura, la 5.1.0. Proton ya no da una versión para Catalina.

**¿Cuál es la última versión de Tailscale para Catalina?**
La 1.70, según Tailscale. En High Sierra y Mojave es la 1.44.0, y en Monterey, la 1.102.4.

**¿Hay alguna VPN para High Sierra o Mojave?**
Tailscale 1.44.0 y Tunnelblick 3.8.8e admiten los dos. Con Tunnelblick necesitas un proveedor que ofrezca archivos OpenVPN.

**¿Es seguro usar una versión antigua de una VPN?**
Funciona, pero ya no recibe arreglos. Descárgala del sitio oficial, compara el SHA-256 y, si tu macOS admite una más nueva, usa la más nueva.

## Fuentes

- [Sistemas que admite NordVPN](https://support.nordvpn.com/hc/en-us/articles/20226455946257-What-operating-system-versions-does-NordVPN-support)
- [Ciclo de vida de Proton VPN](https://protonvpn.com/support/product-lifecycle) y [notas de versión para macOS](https://protonvpn.com/support/release-notes-macos)
- [Novedades de Tailscale](https://tailscale.com/changelog)
- [Tunnelblick en GitHub](https://github.com/Tunnelblick/Tunnelblick/releases): mínimo leído en el archivo
- Historial de Homebrew: [NordVPN](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/n/nordvpn.rb), [Proton VPN](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/p/protonvpn.rb) y [Tailscale](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/t/tailscale-app.rb)

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
