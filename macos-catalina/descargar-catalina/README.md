# Descargar macOS Catalina: enlaces oficiales de Apple, USB y errores

[English version](README.en.md)

> **Apple sigue ofreciendo macOS Catalina gratis.** El instalador completo es el **10.15.7** (8,75 GB). Enlaces y tamaños de Apple a 29 de diciembre de 2026.

## Cómo descargar Catalina según tu Mac

| Tu Mac tiene ahora | Cómo descargar Catalina | Qué recibes |
|---|---|---|
| De **OS X 10.9 Mavericks** a **macOS 10.14 Mojave** | **[Abrir Catalina en la App Store](https://apps.apple.com/es/app/macos-catalina/id1466841314?mt=12)** y pulsar «Obtener» | Instalador 10.15.7 |
| **macOS 10.15 Catalina** (para reinstalar o hacer un USB) | [Una orden en la Terminal](#descargar-el-instalador-desde-la-terminal) | Instalador 10.15.7, 8,75 GB |
| **macOS 11 Big Sur o posterior**, en un Mac Intel compatible | [La Terminal](#descargar-el-instalador-desde-la-terminal) o la App Store, y después [un USB](#crear-un-usb-de-instalación-de-catalina) | Instalador 10.15.7: no se abre encima de un macOS más nuevo |
| **No arranca** o el disco está vacío | [Recuperación por internet](#si-el-mac-no-arranca) o un USB hecho en otro Mac | El macOS que decida Apple, o Catalina con el USB |
| **Catalina 10.15.7**, y solo quieres estar al día | Preferencias del Sistema → **Actualización de software** | [10.15.8](#instala-la-10158-antes-de-que-acabe-enero-de-2027), 1,69 GB |
| **Chip de Apple** (M1 o posterior) | No se puede | Su primer sistema es macOS 11 |

Descárgalo solo de Apple. No hay `.dmg` ni `.iso` oficial de Catalina: los que ofrecen otras webs los ha hecho otra persona.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

Esta guía sirve para **reinstalar Catalina**, volver a ella o tener un USB guardado. Si solo quieres que te funcione una app, quizá no necesites cambiar de sistema: mira antes [la última versión de cada app para tu macOS](../../mac-antiguo/que-funciona/).

| Ficha | |
|---|---|
| Dificultad | Fácil (App Store) / Media (USB) |
| Origen | Oficial: App Store y servidores de Apple |
| Versión del instalador | 10.15.7, compilación 19H15 (noviembre de 2020), la más nueva que ofrece Apple |
| Última versión de Catalina | 10.15.8, compilación 19H2036 (2 de febrero de 2026), solo como actualización |
| Espacio libre | 12,5 GB como mínimo desde OS X 10.11.5, según Apple, y 4 GB de memoria |
| Seguridad | Apple ya no corrige fallos de seguridad de Catalina: usa [un navegador con parches](../../mac-antiguo/navegadores/) |
| Datos | Páginas de ayuda y catálogo de actualizaciones de Apple, a 29 de diciembre de 2026 |

</details>

## Mac compatibles con Catalina

| Mac | Desde | Hasta |
|---|---|---|
| **MacBook Pro** | Mediados de 2012 | 2020, con Intel |
| **MacBook Air** | Mediados de 2012 | 2020, con Intel |
| **MacBook** (12 pulgadas) | Principios de 2015 | 2017 |
| **iMac** | Finales de 2012 | 2020 |
| **iMac Pro** | 2017 | 2017 |
| **Mac mini** | Finales de 2012 | 2018 |
| **Mac Pro** | Finales de 2013 | 2019 |

Mira el tuyo en el menú Apple → **Acerca de este Mac**. La lista modelo por modelo está en [la página de Apple](https://support.apple.com/es-es/102765).

Si tu Mac salió de fábrica con un sistema posterior a Catalina, puede que tampoco sirva, aunque sea Intel.

## Antes de instalar

1. **Haz una copia** de tus archivos con Time Machine o en otro disco.
2. **Busca tus apps de 32 bits.** Catalina ya no las abre. En Mojave o anterior: menú Apple → Acerca de este Mac → Informe del sistema → Software → **Software antiguo**.
3. **Deja libres al menos 12,5 GB**, y otros 9 GB si vas a guardar el instalador.

## Descargar el instalador desde la Terminal

Funciona si el Mac ya tiene Catalina o un macOS posterior:

```bash
softwareupdate --fetch-full-installer --full-installer-version 10.15.7
```

Al terminar aparece **Instalar macOS Catalina** en la carpeta Aplicaciones. Dos detalles de Catalina:

- Escribe siempre el número de versión. Sin él, según su propia ayuda, la orden baja el instalador del macOS más nuevo.
- Apple recomienda ver las versiones disponibles con `softwareupdate --list-full-installers`, pero en Catalina esa opción no existe (`unrecognized option`). Sirve desde Big Sur.

## Crear un USB de instalación de Catalina

Necesitas un USB de **16 GB**, el instalador en Aplicaciones y un Mac compatible con **Mojave o posterior**, que es lo que pide Apple. **El USB se borra entero.**

1. Si el instalador se abre solo al descargarse, ciérralo.
2. Conecta el USB y ponle de nombre **MyVolume** en el Finder.
3. Pega esta orden en la Terminal. Pide tu contraseña, que no se ve al escribirla, y después una **Y** para borrar el USB:

```bash
sudo "/Applications/Install macOS Catalina.app/Contents/Resources/createinstallmedia" --volume /Volumes/MyVolume
```

Cuando avise de que ha terminado, expulsa el USB. Para usarlo:

1. Apaga el Mac, conecta el USB y enciéndelo con la tecla **Opción (⌥)** pulsada.
2. Elige **Install macOS Catalina** y después «Instalar macOS».
3. Mantén el Mac conectado a internet: el instalador lo necesita para el firmware de tu modelo.

En un Mac con chip T2 (2018 a 2020), si no arranca desde el USB, Apple pide permitir el arranque externo en la Utilidad de Seguridad de Arranque. Es un ajuste de seguridad: vuelve a dejarlo como estaba al acabar.

## Volver a Catalina desde Big Sur, Monterey o Ventura

El instalador no se abre encima de un macOS más nuevo. Hay que borrar el disco:

1. Guarda tus archivos en otro disco. **Los pasos siguientes borran todo lo que hay en el Mac.**
2. Crea el USB de arriba y arranca desde él.
3. Abre **Utilidad de Discos**, borra el disco interno con formato **APFS** y cierra la ventana.
4. Elige «Instalar macOS». Al acabar, copia tus archivos.

Una copia de Time Machine hecha en un macOS más nuevo puede no restaurarse entera en Catalina: guarda aparte lo importante.

## Si el Mac no arranca

En un Mac Intel, enciéndelo con una de estas combinaciones pulsada:

| Teclas | Qué instala, según Apple |
|---|---|
| **⌘ R** | La versión actual del último macOS que tuvo instalado |
| **⇧ ⌥ ⌘ R** | El macOS que traía el Mac de fábrica, o el más parecido que siga disponible |
| **⌥ ⌘ R** | Normalmente, el último macOS compatible con tu Mac |

Si ninguna te da Catalina, haz el USB en otro Mac compatible.

## Instala la 10.15.8 antes de que acabe enero de 2027

El instalador deja el Mac en la 10.15.7. Apple sacó después la **10.15.8**, que renueva un certificado para que **iMessage, FaceTime y la activación del Mac** sigan funcionando [«después de enero de 2027»](https://support.apple.com/es-es/101184).

No cambia de sistema: sigues en Catalina. Está en Preferencias del Sistema → **Actualización de software**, ocupa 1,69 GB y reinicia el Mac. No pulses «Actualizar ahora» si lo que ofrece es otro macOS: la de Catalina se llama **macOS Catalina Security Update 2026-001**.

Las guías de esta web están hechas con la 10.15.7.

## Errores al descargar o instalar Catalina

| Mensaje | Por qué sale | Qué hacer |
|---|---|---|
| `Update not found` | Apple no ofrece Catalina para ese modelo de Mac | Mira [la tabla de Mac compatibles](#mac-compatibles-con-catalina) y descárgala desde uno que lo sea |
| `The requested version of macOS is not available` | El Mac no es compatible con Catalina | Lo mismo |
| La App Store abre Actualización de software y no baja nada | Es normal que pase por ahí: tienes que aceptar la descarga | Acepta. Si falla, abre el enlace con **Safari** |
| `This copy of the Install macOS Catalina application is damaged` | Descarga a medias, copia antigua con el certificado caducado en octubre de 2019, o fecha del Mac equivocada | Corrige la fecha, borra el instalador y bájalo otra vez de Apple |
| `The recovery server could not be contacted` | Sin internet, o el reloj del Mac va mal | Conéctate y, en Recuperación → Utilidades → Terminal, escribe `sntp -sS time.apple.com` |
| `This copy … is too old to be opened on this version of macOS` | Tienes un macOS más nuevo | [Arranca desde el USB](#volver-a-catalina-desde-big-sur-monterey-o-ventura) |
| El instalador pesa unos 20 MB | Es solo el arranque de la descarga, no el instalador completo | Usa la orden de la Terminal, que baja los 8,75 GB |
| `createinstallmedia: command not found` | El instalador no está en Aplicaciones o tiene otro nombre | Muévelo a Aplicaciones, sin cambiarle el nombre |

## Descargar otro macOS antiguo

Enlaces de la página de Apple. El tamaño es el del instalador completo en sus servidores.

| Sistema | Última versión | Tamaño | Descarga oficial |
|---|---|---|---|
| macOS 13 Ventura | 13.7.8 | 12,2 GB | [App Store](https://apps.apple.com/es/app/macos-ventura/id1638787999?mt=12) |
| macOS 12 Monterey | 12.7.6 | 12,4 GB | [App Store](https://apps.apple.com/es/app/macos-monterey/id1576738294?mt=12) |
| macOS 11 Big Sur | 11.7.11 | 12,4 GB | [App Store](https://apps.apple.com/es/app/macos-big-sur/id1526878132?mt=12) |
| **macOS 10.15 Catalina** | **10.15.7** (10.15.8 al actualizar) | **8,75 GB** | [App Store](https://apps.apple.com/es/app/macos-catalina/id1466841314?mt=12) |
| macOS 10.14 Mojave | 10.14.6 | 6,5 GB | [App Store](https://apps.apple.com/es/app/macos-mojave/id1398502828?mt=12) |
| macOS 10.13 High Sierra | 10.13.6 | 5,7 GB | [App Store](https://apps.apple.com/es/app/macos-high-sierra/id1246284741?mt=12) |
| macOS 10.12 Sierra | 10.12.6 | 5,0 GB | [Descargar .dmg](http://updates-http.cdn-apple.com/2019/cert/061-39476-20191023-48f365f4-0015-4c41-9f44-39d3d2aca067/InstallOS.dmg) |
| OS X 10.11 El Capitan | 10.11.6 | 6,2 GB | [Descargar .dmg](http://updates-http.cdn-apple.com/2019/cert/061-41424-20191024-218af9ec-cf50-4516-9011-228c78eda3d2/InstallMacOSX.dmg) |
| OS X 10.10 Yosemite | 10.10.5 | 5,7 GB | [Descargar .dmg](http://updates-http.cdn-apple.com/2019/cert/061-41343-20191023-02465f92-3ab5-4c92-bfe2-b725447a070d/InstallMacOSX.dmg) |

## Y ahora, tus apps

Con Catalina puesta, muchas apps dicen que necesitan macOS 12 o 13. Estas guías las hacen funcionar: [Spotify](../spotify/), [Chrome actual](../chrome-actual/), [Claude Desktop](../claude-desktop/), [Claude Code](../claude-code/) y [todas las demás](../).

## Preguntas frecuentes

**¿Se puede descargar macOS Catalina en 2026?**
Sí. Apple la sigue ofreciendo gratis en la App Store, versión 10.15.7. Así estaba el 29 de diciembre de 2026. El Mac desde el que la descargas tiene que ser compatible con Catalina.

**¿Hay un .dmg o un .iso oficial de macOS Catalina?**
No. Apple da el instalador como una app desde la App Store o la Terminal. Los .dmg oficiales son los de Sierra, El Capitan, Yosemite, Mountain Lion y Lion. Los .iso de otras webs no son de Apple.

**¿Cuánto ocupa macOS Catalina?**
El instalador completo de la 10.15.7 son 8,75 GB. La App Store dice 4,9 GB, pero en los servidores de Apple sus archivos suman 8,75. Para instalarlo, Apple pide 12,5 GB libres si vienes de OS X 10.11.5 o posterior.

**¿Cuál es la última versión de macOS Catalina?**
La 10.15.8 (19H2036), del 2 de febrero de 2026. No tiene instalador completo: se instala la 10.15.7 y después se actualiza desde Actualización de software.

**¿Puedo descargar Catalina desde Windows?**
Apple no ofrece ninguna descarga para Windows. Lo más seguro es hacer el USB en un Mac compatible, aunque sea prestado.

**¿Se puede instalar Catalina en un Mac con M1?**
No. Los Mac con chip de Apple empiezan en macOS 11 Big Sur.

**¿Pierdo mis archivos al instalar Catalina?**
Si subes desde un macOS anterior o reinstalas encima, no deberían borrarse, pero haz antes una copia. Si vuelves desde Big Sur o posterior, sí: hay que borrar el disco.

## Fuentes

- Apple: [descargar e instalar macOS](https://support.apple.com/es-es/102662), [Mac compatibles con Catalina](https://support.apple.com/es-es/102765), [requisitos de Catalina](https://support.apple.com/es-es/118458), [crear un USB de instalación](https://support.apple.com/es-es/101578), [reinstalar desde Recuperación](https://support.apple.com/es-es/102655), [si hay un error al instalar](https://support.apple.com/es-es/102531) y [novedades de la 10.15.8](https://support.apple.com/es-es/101184)
- Leído en un Mac con la 10.15.7: las opciones de `softwareupdate`, la oferta de la 10.15.8 y su tamaño, y el catálogo de actualizaciones de Apple (versiones, compilaciones y tamaños)
- [TidBITS: los instaladores antiguos con el certificado caducado](https://tidbits.com/2019/10/28/redownload-archived-macos-installers-to-address-expired-certificates/)
- [Comunidad de Apple: el reloj desajustado en Recuperación](https://discussions.apple.com/thread/255072678)

[← macOS Catalina](../)
