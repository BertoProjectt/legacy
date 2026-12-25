# Postman e Insomnia en un Mac antiguo: la última versión para cada macOS

[English version](README.en.md)

> **Estado: 📚 según el fabricante · ✅ la actual, adaptada, en Catalina.** Postman e Insomnia piden hoy **macOS 12**. Aquí tienes las últimas versiones para sistemas anteriores.

## Última versión para cada macOS

| macOS | Postman (Intel) | Insomnia |
|---|---|---|
| macOS 10.13 / 10.14 | Sin datos | **[8.3.0](https://github.com/Kong/insomnia/releases/download/core%408.3.0/Insomnia.Core-8.3.0.dmg)** |
| **macOS 10.15 Catalina** | **[11.63.0](https://dl.pstmn.io/download/version/11.63.0/osx64)** · o la [12.41 adaptada](../../macos-catalina/postman-actual/) ✅ | **[10.3.0](https://github.com/Kong/insomnia/releases/download/core%4010.3.0/Insomnia.Core-10.3.0.dmg)** |
| macOS 11 Big Sur | **[12.34.0](https://dl.pstmn.io/download/version/12.34.0/osx64)** | **[11.6.2](https://github.com/Kong/insomnia/releases/download/core%4011.6.2/Insomnia.Core-11.6.2.dmg)** |
| macOS 12 Monterey | Actual (12.42) | Actual ([13.5.0](https://github.com/Kong/insomnia/releases/download/core%4013.5.0/Insomnia.Core-13.5.0.dmg)) |
| macOS 13 Ventura o posterior | Actual | Actual |

**¿Y las demás apps de tu Mac?** Elige tu macOS en [Qué funciona en tu Mac](../que-funciona/) y mira la última versión de cada una.

**En resumen:** en Catalina, el Postman 12.41 adaptado con nuestra guía o el 11.63.0 oficial. En Big Sur, el 12.34.0.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Postman e Insomnia piden hoy **macOS 12 Monterey**. Aquí están las últimas versiones para sistemas anteriores, con sus archivos oficiales.

| Ficha | |
|---|---|
| Estado | 📚 Mínimos de Insomnia leídos en sus archivos; los de Postman, del historial de Homebrew · ✅ Postman 12.41 adaptado, probado en Catalina enviando peticiones |
| Origen | `dl.pstmn.io` (Postman) y GitHub de Kong (Insomnia) |
| Sirve para | Los enlaces de Postman son para Mac Intel; Insomnia, para Intel y Apple Silicon |
| Revisado | 25 de diciembre de 2026 |

</details>

## Instalar Postman

1. Descarga el `.zip` de tu fila. Al abrirlo aparece **Postman**.
2. Arrástralo a **Aplicaciones**.
3. Postman se actualiza solo. En **Settings → Update**, desactiva la descarga automática de versiones importantes para no acabar con una que tu sistema no abre.

Tus colecciones están en tu cuenta de Postman, así que las verás igual en la versión antigua. Sin cuenta, usa **Export** antes de cambiar.

## En Catalina, el Postman actual

La [guía de Postman actual en Catalina](../../macos-catalina/postman-actual/) descarga el Postman oficial, comprueba su firma y lo adapta en tu Mac. Lo probamos en un MacBook Pro de 2013 enviando peticiones HTTP sin cuenta.

## Instalar Insomnia

Arrastra **Insomnia** a **Aplicaciones** y, en **Preferences → General**, desmarca las actualizaciones automáticas. Desde la versión 8, Insomnia propone crear una cuenta; puedes seguir con el espacio local **Scratch Pad**.

## Y siempre: curl

Para una prueba rápida, todos los macOS traen `curl`:

```bash
curl -i https://postman-echo.com/get
```

## Comprobar que la descarga es la buena

Antes de abrir el archivo, calcula su SHA-256 en la Terminal (escribe la orden, un espacio y arrastra el archivo a la ventana):

```bash
shasum -a 256
```

Tiene que salir exactamente este código:

| Versión | SHA-256 |
|---|---|
| Postman 11.63.0 (Intel) | `183a05514d96ef54fae94260e94e23184918b98b9340e3ec8fb02ac569d2547e` |
| Postman 12.34.0 (Intel) | `1fce3db9c4a60dff546658f8b9a51aa8b9731a3292f974a9fae7069dd46863ab` |
| Insomnia 8.3.0 | `90c377bc64cedc70405cb34a13361846744f3b25a997d5f8ce21b874db630d45` |
| Insomnia 10.3.0 | `df094a391b2424f1713f2d9401136b6cb52b7b0c5128f636b107d35fc0d9076f` |
| Insomnia 11.6.2 | `26ad3d7cac3aeeef8cccf1ddeea0af821be0df704776d54323970e7fde33e564` |
| Insomnia 13.5.0 | `bf10dc8e0bd59636938b9122fc957632f74e5a8843b6f511101c9083c3a73337` |

## Preguntas frecuentes

**¿Cuál es la última versión de Postman para macOS Catalina?**
La oficial es la 11.63.0. Además, hemos adaptado y probado la 12.41 en Catalina con la guía de esta web.

**¿Cuál es la última versión de Postman para macOS Big Sur?**
La 12.34.0. Las posteriores piden macOS 12.

**¿Funciona Insomnia en macOS Catalina?**
Sí, la 10.3.0. Desde la 11 pide macOS 11.

**¿Funciona Insomnia en Mojave o High Sierra?**
Sí, la 8.3.0.

**¿Pierdo mis colecciones de Postman al instalar una versión anterior?**
No si tienes cuenta, porque están en la nube. Si no la tienes, expórtalas antes.

## Fuentes

- Historial de [Postman](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/p/postman.rb) e [Insomnia](https://github.com/Homebrew/homebrew-cask/commits/HEAD/Casks/i/insomnia.rb) en Homebrew
- [Versiones de Insomnia en GitHub](https://github.com/Kong/insomnia/releases): mínimo leído en cada archivo

Todo lo demás que funciona en tu sistema: [Sierra y El Capitan](../sierra/) · [High Sierra](../high-sierra/) · [Mojave](../mojave/) · [Catalina](../../macos-catalina/) · [Big Sur](../big-sur/) · [Monterey](../monterey/) · [Ventura](../ventura/).

[← Apps modernas en un Mac antiguo](../)
