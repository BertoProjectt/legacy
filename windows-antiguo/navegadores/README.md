# Navegador para Windows 7, 8.1 y 10: cuál sigue teniendo parches

[English version](README.en.md)

> **Estado: 📚 según el fabricante, sin probar en un PC.** En Windows 7 y 8.1 usa **Firefox 115 ESR**: es el que sigue recibiendo parches, hasta marzo de 2027.

<details class="ficha" markdown="1">
<summary>Ficha y más detalles</summary>

En **Windows 7, 8 y 8.1** el navegador con parches de seguridad es **Firefox 115 ESR**, hasta marzo de 2027. **Chrome 109**, **Edge 109** y **Opera 95** son los últimos de su marca y ya no reciben ninguno. En **Windows 10** todos siguen al día.

| Ficha | |
|---|---|
| Estado | 📚 Referencia · ❔ sin probar en un PC real |
| Origen | Páginas de soporte de Mozilla, Google, Microsoft, Opera y Brave, consultadas el 21 de diciembre de 2026 |
| Seguridad | El navegador es la app más expuesta: no uses Chrome 109 para el banco o el correo |

</details>

## La tabla

| Navegador | Última en Windows 7, 8 y 8.1 | ¿Recibe parches? | Windows 10 |
|---|---|---|---|
| **Firefox** | **115 ESR** · [64 bits](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win64/es-ES/Firefox%20Setup%20115.47.0esr.exe) · [32 bits](https://releases.mozilla.org/pub/firefox/releases/115.47.0esr/win32/es-ES/Firefox%20Setup%20115.47.0esr.exe) | ✅ Hasta marzo de 2027 | ✅ Actual |
| **Chrome** | [109](#descargar-chrome-109-desde-google) (enero de 2023) | ❌ | ✅ Actual, sin fecha de fin |
| **Edge** | 109 (enero de 2023) | ❌ | ✅ Actual |
| **Opera** | 95 (febrero de 2023) | ❌ | ✅ Actual |
| **Brave** | 1.47 (principios de 2023) | ❌ | ✅ Actual |

## Cómo instalar Firefox 115 ESR en Windows 7 u 8.1

1. Entra en la [página de Mozilla para Windows 7, 8 y 8.1](https://support.mozilla.org/en-US/kb/firefox-users-windows-7-8-and-81-moving-extended-support).
2. Descarga **Firefox ESR 115** en tu idioma, de 32 o 64 bits según tu Windows.
3. Instálalo y mira **Ayuda → Acerca de Firefox**: debe decir `115.x esr`. Desde ahí se actualiza solo dentro de la rama 115.

Si ya tenías Firefox en ese PC, Mozilla lo pasó a la rama ESR con las actualizaciones: comprueba la versión antes de reinstalar.

## Descargar Chrome 109 desde Google

La página de Google solo muestra el Chrome actual, que no se instala en Windows 7, 8 ni 8.1. Pero su servidor de actualizaciones sigue dando el último para esos sistemas. Esto es lo que respondió el 25 de diciembre de 2026:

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

## Preguntas frecuentes

**¿De dónde se descarga Chrome 109 para Windows 7?**
Del propio servidor de Google. La tabla de esta página tiene los enlaces de 32 y 64 bits para Windows 7 y para Windows 8 y 8.1, con el SHA-256 que da Google para comprobar cada archivo. No hace falta usar webs de descargas.

**¿Cuál es la última versión de Chrome para Windows 7?**
Chrome 109.0.5414.120, de enero de 2023. En Windows 8 y 8.1 es la 109.0.5414.168. Sigue abriéndose, pero no recibe parches.

**¿Hasta cuándo funciona Firefox en Windows 7?**
Mozilla ha ampliado los parches de Firefox 115 ESR hasta marzo de 2027 y luego volverá a decidir. Antes la fecha era agosto de 2026.

**¿Chrome va a dejar Windows 10?**
Google no ha puesto fecha. En las empresas con soporte ampliado de Windows 10 dice que seguirá hasta octubre de 2028.

**¿Por qué algunas webs fallan en Firefox 115?**
Porque es una versión de 2023 con parches de seguridad, sin las funciones web nuevas. Las webs que solo aceptan navegadores muy recientes pueden avisar o verse mal.

## Fuentes

- Enlaces y SHA-256 de Chrome 109: servicio de actualizaciones de Google (`update.googleapis.com`), preguntado el 25 de diciembre de 2026
- [Firefox en Windows 7, 8 y 8.1](https://support.mozilla.org/en-US/kb/firefox-users-windows-7-8-and-81-moving-extended-support) (Mozilla)
- [Requisitos de Chrome](https://support.google.com/chrome/a/answer/7100626?hl=en) y [Chrome en Windows 10](https://support.google.com/chrome/a/thread/332420301/support-for-chrome-and-windows-10-update) (Google)
- [Ciclo de vida de Edge](https://learn.microsoft.com/lifecycle/products/microsoft-edge) (Microsoft)
- [Opera 95](https://blogs.opera.com/desktop/2023/02/opera-95-stable/) · [Brave en Windows 7 y 8](https://support.brave.app/hc/en-us/articles/11197967945613-Sunsetting-support-for-Windows-7-and-8-8-1)

[← Última versión de cada app para Windows](../)
