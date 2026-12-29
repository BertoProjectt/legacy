# Chrome 109 y Firefox 115 para Windows 7 y 8.1: descarga oficial

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un PC.** Descárgalos aquí, desde los servidores de Mozilla y de Google. **Firefox 115 ESR** es el único de los dos con parches, hasta marzo de 2027.

## Descargas para Windows 7, 8 y 8.1

| Tu Windows | Tipo | Firefox 115 ESR (con parches) | Chrome 109 (sin parches) |
|---|---|---|---|
| **Windows 7** | 64 bits | [**Descargar Firefox 115**](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win64/es-ES/Firefox%20Setup%20115.47.0esr.exe) | [Descargar Chrome 109](https://dl.google.com/release2/chrome/czao2hrvpk5wgqrkz4kks5r734_109.0.5414.120/109.0.5414.120_chrome_installer.exe) |
| **Windows 7** | 32 bits | [**Descargar Firefox 115**](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win32/es-ES/Firefox%20Setup%20115.47.0esr.exe) | [Descargar Chrome 109](https://dl.google.com/release2/chrome/acihtkcueyye3ymoj2afvv7ulzxa_109.0.5414.120/109.0.5414.120_chrome_installer.exe) |
| **Windows 8 / 8.1** | 64 bits | [**Descargar Firefox 115**](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win64/es-ES/Firefox%20Setup%20115.47.0esr.exe) | [Descargar Chrome 109](https://dl.google.com/release2/chrome/nvwf3mhcdg76ot6qwp75ovmh2u_109.0.5414.168/109.0.5414.168_chrome_installer.exe) |
| **Windows 8 / 8.1** | 32 bits | [**Descargar Firefox 115**](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win32/es-ES/Firefox%20Setup%20115.47.0esr.exe) | [Descargar Chrome 109](https://dl.google.com/release2/chrome/p5iizujxrjjggjfl7d4kvj5e5i_109.0.5414.168/109.0.5414.168_chrome_installer.exe) |

**¿32 o 64 bits?** Clic derecho en **Equipo → Propiedades** y mira «Tipo de sistema». Si dudas, el de 32 bits se abre en los dos.

**Instaladores sin conexión.** Cada enlace es el programa completo (Chrome ocupa unos 90 MB), así que puedes descargarlo en otro ordenador y llevarlo en un USB.

**¿Cuál elijo?** Firefox 115 para el día a día. Chrome 109 solo para una web que falle en Firefox: no recibe parches desde 2023. Puedes tener los dos a la vez.

## Qué navegadores siguen recibiendo parches

| Navegador | Última en Windows 7, 8 y 8.1 | ¿Recibe parches? | Windows 10 |
|---|---|---|---|
| **Firefox** | **115 ESR** | ✅ Hasta marzo de 2027 | ✅ Actual |
| **Chrome** | [109](#descargar-chrome-109-desde-google) (enero de 2023) | ❌ | ✅ Actual, sin fecha de fin |
| **Edge** | 109 (enero de 2023) | ❌ | ✅ Actual |
| **Opera** | 95.0.4635.90 · [64 bits](https://get.opera.com/pub/opera/desktop/95.0.4635.90/win/Opera_95.0.4635.90_Setup_x64.exe) · [32 bits](https://get.opera.com/pub/opera/desktop/95.0.4635.90/win/Opera_95.0.4635.90_Setup.exe) | ❌ | ✅ Actual |
| **Brave** | 1.47 (principios de 2023) | ❌ | ✅ Actual |

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

En **Windows 7, 8 y 8.1** el navegador con parches de seguridad es **Firefox 115 ESR**, hasta marzo de 2027. **Chrome 109**, **Edge 109** y **Opera 95** son los últimos de su marca y ya no reciben ninguno. En **Windows 10** todos siguen al día.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ❔ sin probar en un PC real |
| Origen | Páginas de soporte de Mozilla, Google, Microsoft, Opera y Brave, consultadas el 21 y el 29 de diciembre de 2026 |
| Seguridad | El navegador es la app más expuesta: no uses Chrome 109 para el banco o el correo |

</details>

## Cómo instalar Firefox 115 ESR en Windows 7 u 8.1

1. Descarga el tuyo: [español, 64 bits](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win64/es-ES/Firefox%20Setup%20115.47.0esr.exe) o [español, 32 bits](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win32/es-ES/Firefox%20Setup%20115.47.0esr.exe). También está en [español de México](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win64/es-MX/Firefox%20Setup%20115.47.0esr.exe) y [de Argentina](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win64/es-AR/Firefox%20Setup%20115.47.0esr.exe), de 64 bits, y en [los demás idiomas](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/).
2. Ábrelo y sigue el instalador.
3. Mira **Ayuda → Acerca de Firefox**: debe decir `115.x esr`. Desde ahí se actualiza solo dentro de la rama 115.

Si ya tenías Firefox en ese PC, Mozilla lo pasó a la rama ESR con las actualizaciones: comprueba la versión antes de reinstalar.

## Descargar Chrome 109 desde Google

La página de Google solo muestra el Chrome actual, que no se instala en Windows 7, 8 ni 8.1. Pero su servidor de actualizaciones sigue dando el último para esos sistemas. Esto es lo que respondió el 29 de diciembre de 2026:

| Sistema | Windows de | Instalador oficial | SHA-256 que da Google |
|---|---|---|---|
| Windows 7 | 64 bits | [109.0.5414.120](https://dl.google.com/release2/chrome/czao2hrvpk5wgqrkz4kks5r734_109.0.5414.120/109.0.5414.120_chrome_installer.exe) | `adc1a5953f2a7cb0ea42e02cf0a55787494b852ae575b24eca4cdb48d93853d1` |
| Windows 7 | 32 bits | [109.0.5414.120](https://dl.google.com/release2/chrome/acihtkcueyye3ymoj2afvv7ulzxa_109.0.5414.120/109.0.5414.120_chrome_installer.exe) | `279dd1321af6ce4ef2459bed2e4388ff9a1585f0cbb37081cdce2cbdd172bcd6` |
| Windows 8 / 8.1 | 64 bits | [109.0.5414.168](https://dl.google.com/release2/chrome/nvwf3mhcdg76ot6qwp75ovmh2u_109.0.5414.168/109.0.5414.168_chrome_installer.exe) | `5fccbc9fb42a616c06b6bda64086d045908a8e6a23ac739baa1454dbf31b091b` |
| Windows 8 / 8.1 | 32 bits | [109.0.5414.168](https://dl.google.com/release2/chrome/p5iizujxrjjggjfl7d4kvj5e5i_109.0.5414.168/109.0.5414.168_chrome_installer.exe) | `373b7260e2e464759b6ae4a8133cdc4145397d7b72012b6f62f5b1fa4918188f` |

1. Mira si tu Windows es de 32 o de 64 bits: clic derecho en **Equipo → Propiedades**.
2. Descarga el archivo que te toca y comprueba que es el auténtico desde el **Símbolo del sistema** (cambia el nombre si descargaste otro):

```bat
certutil -hashfile "%USERPROFILE%\Downloads\109.0.5414.120_chrome_installer.exe" SHA256
```

3. Si el resultado coincide con el de la tabla, ábrelo. Se instala solo, sin preguntar nada.

No hemos instalado estos archivos: los enlaces y los SHA-256 salen de la respuesta de Google. **Chrome 109 no recibe parches desde 2023**: úsalo solo para lo que falle en Firefox 115.

## Si no se instala

| Qué ves | Qué hacer |
|---|---|
| La web de Chrome te da un instalador que no se abre | Es el Chrome actual, que pide Windows 10. Usa los [enlaces de la 109](#descargar-chrome-109-desde-google) de arriba |
| «No es una aplicación Win32 válida» | Tienes un archivo de 64 bits en un Windows de 32, o la descarga está incompleta. Baja el de 32 bits |
| Firefox muestra un aviso naranja o amarillo de «editor desconocido» en Windows 7 | Falta la actualización **KB4474419** de Microsoft. [Mozilla dice](https://support.mozilla.org/en-US/kb/firefox-version-100-on-windows-7) que Firefox se instala y funciona igual, pero es mejor tenerla. Míralo en **Panel de control → Programas y características → Ver actualizaciones instaladas** |
| Chrome avisa de que necesitas Windows 10 para recibir más actualizaciones | Es solo un aviso: Chrome 109 sigue abriéndose, sin parches nuevos. Para el día a día, pásate a Firefox 115 |

## Preguntas frecuentes

**¿Cuál es el mejor navegador para Windows 7 de 32 o 64 bits?**
Firefox 115 ESR. Tiene versión para los dos y es el único de los grandes navegadores que sigue con parches de seguridad en Windows 7, hasta marzo de 2027.

**¿Dónde descargo Firefox para Windows 7?**
De los servidores de Mozilla: la primera tabla de esta página enlaza Firefox 115.47.0 ESR de 64 y de 32 bits. Es la última rama para Windows 7, 8 y 8.1 y después se actualiza sola.

**¿De dónde se descarga Chrome 109 para Windows 7?**
Del propio servidor de Google. La tabla de esta página tiene los enlaces de 32 y 64 bits para Windows 7 y para Windows 8 y 8.1, con el SHA-256 que da Google para comprobar cada archivo. No hace falta usar webs de descargas.

**¿Hay un instalador de Chrome 109 sin conexión?**
Sí. Los enlaces de Google de esta página son el instalador completo, de unos 90 MB, no el pequeño que descarga el resto después. Elige 32 o 64 bits, y Windows 7 o Windows 8 y 8.1.

**¿Cuál es la última versión de Chrome para Windows 7?**
Chrome 109.0.5414.120, de enero de 2023. En Windows 8 y 8.1 es la 109.0.5414.168. Sigue abriéndose, pero no recibe parches.

**¿Es seguro usar Chrome 109 en 2026?**
Tiene fallos conocidos sin arreglar desde 2023, así que no lo uses para el banco, el correo ni las compras. Para eso, en Windows 7 y 8.1 está Firefox 115 ESR.

**¿Sirven Edge, Opera o Brave en Windows 7?**
Se abren, pero están parados: Edge en la 109, Opera en la 95 y Brave en la 1.47. Ninguno recibe parches.

**¿Existe un Chrome actual para Windows 7?**
De Google, no. Supermium es un proyecto independiente que adapta Chromium a Windows antiguos y publica versiones basadas en Chromium 150. No es de Google ni lo hemos revisado, así que aquí no lo enlazamos para descargar.

**¿Hasta cuándo funciona Firefox en Windows 7?**
Mozilla ha ampliado los parches de Firefox 115 ESR hasta marzo de 2027 y luego volverá a decidir. Antes la fecha era agosto de 2026.

**¿Chrome va a dejar Windows 10?**
Google no ha puesto fecha. En las empresas con soporte ampliado de Windows 10 dice que seguirá hasta octubre de 2028.

**¿Por qué algunas webs fallan en Firefox 115?**
Porque es una versión de 2023 con parches de seguridad, sin las funciones web nuevas. Las webs que solo aceptan navegadores muy recientes pueden avisar o verse mal.

**¿Cuál es el último Chrome y Firefox para Windows XP y Vista?**
Chrome 49 y Firefox 52.9.0 ESR. Ninguno recibe parches desde hace años, así que no los uses para nada privado.

## Fuentes

- Enlaces y SHA-256 de Chrome 109: servicio de actualizaciones de Google (`update.googleapis.com`), preguntado el 25 y el 29 de diciembre de 2026
- [Firefox en Windows 7, 8 y 8.1](https://support.mozilla.org/en-US/kb/firefox-users-windows-7-8-and-81-moving-extended-support) (Mozilla)
- [Archivos de Firefox 115.47.0 ESR y sus SHA-256](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/) (Mozilla) · [Supermium](https://github.com/win32ss/supermium/releases)
- [Firefox y la actualización KB4474419 en Windows 7](https://support.mozilla.org/en-US/kb/firefox-version-100-on-windows-7) y [Firefox en Windows XP y Vista](https://support.mozilla.org/en-US/kb/end-support-windows-xp-and-vista) (Mozilla) · [Chrome 50 dejó XP y Vista](https://www.pcworld.com/article/414477/chrome-50-ends-support-for-windows-xp-vista-and-earlier-versions-of-mac-os-x.html) (PCWorld)
- [Requisitos de Chrome](https://support.google.com/chrome/a/answer/7100626?hl=en) y [Chrome en Windows 10](https://support.google.com/chrome/a/thread/332420301/support-for-chrome-and-windows-10-update) (Google)
- [Ciclo de vida de Edge](https://learn.microsoft.com/lifecycle/products/microsoft-edge) (Microsoft)
- [Opera 95](https://blogs.opera.com/desktop/2023/02/opera-95-stable/) y [sus archivos](https://get.opera.com/pub/opera/desktop/95.0.4635.90/win/) · [Brave en Windows 7 y 8](https://support.brave.app/hc/en-us/articles/11197967945613-Sunsetting-support-for-Windows-7-and-8-8-1)

[← Última versión de cada app para Windows](../)
