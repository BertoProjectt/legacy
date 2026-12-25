# Privacidad

[English version](README.en.md)

Esta web no usa cookies de publicidad ni de análisis, no lleva anuncios y no carga herramientas de seguimiento de otras empresas. Cuenta sus visitas con un contador propio, solo para saber qué guías sirven y cuáles hay que mejorar.

## Qué se mide

- **La visita:** página, idioma, web de la que llegas y hora.
- **La lectura:** cuánto tiempo está la página a la vista, hasta dónde bajas, qué apartados ves y cuánto tarda en cargar.
- **Los clics:** enlaces y botones, qué comando de la guía copias y si pulsas muchas veces en el mismo sitio.
- **El aparato:** ordenador, tableta o móvil, y el sistema y el navegador con su versión principal.

## Qué no se guarda

- Tu dirección IP. El servidor la recibe para poder contestar, como en cualquier web, pero el contador no la apunta.
- Quién eres, lo que escribes en el buscador, ni grabaciones de tu pantalla.
- Nada que permita reconocerte en otra visita o en otra web.

## Qué queda en tu navegador

Un número al azar mantiene unida la visita mientras tienes abierta la pestaña, y se borra al cerrarla. También se recuerda, solo en esa pestaña, si cerraste el aviso de idioma y cuál de los avisos de guías te tocó. No son cookies y no se usan para nada más.

## Quién lo guarda y cuánto tiempo

El responsable es BertoProject. Los datos están en Supabase, el servicio que aloja la base de datos, en Irlanda, y las páginas las sirve GitHub Pages. No se venden, no se cruzan con otros y no se ceden. A los 25 meses se quita el número de visita y solo quedan cuentas.

La base legal es el interés legítimo en saber si la web funciona. Tienes derecho a oponerte con el botón de abajo, y a reclamar ante la [Agencia Española de Protección de Datos](https://www.aepd.es). Para cualquier otra duda, escribe por cualquiera de las redes de [bertoproject.com](https://bertoproject.com).

## No contar mis visitas

<p><button type="button" class="btn btn--primary" id="no-contar" style="border:0;padding:0 22px;font-family:inherit;cursor:pointer" data-si="No contar mis visitas" data-no="Volver a contar mis visitas" hidden>No contar mis visitas</button></p>
<p id="no-contar-estado" role="status"></p>

El botón guarda tu elección en este navegador. Si borras los datos del navegador, tendrás que volver a pulsarlo.

<script>
(function () {
  var b = document.getElementById('no-contar'), p = document.getElementById('no-contar-estado'), K = 'legacy-no-contar';
  function on() { try { return !!localStorage.getItem(K); } catch (e) { return false; } }
  function draw() { b.textContent = on() ? b.dataset.no : b.dataset.si; p.textContent = on() ? 'Tus visitas desde este navegador no se cuentan.' : ''; }
  b.hidden = false; draw();
  b.addEventListener('click', function () {
    try { if (on()) localStorage.removeItem(K); else { localStorage.setItem(K, '1'); sessionStorage.removeItem('lg-sid'); } } catch (e) {}
    draw();
  });
})();
</script>
