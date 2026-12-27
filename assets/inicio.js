---
layout: null
# Todos los scripts de las portadas en un solo archivo (como guia.js). Se editan por separado en assets/.
---
{% capture partes %}
try {
{% include_relative links.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative site.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative faq.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative track.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative donar.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative buscar.js %}
} catch (e) { setTimeout(function () { throw e; }); }
{% endcapture %}{% capture lenis %}/assets/lenis.js?v={{ site.time | date: '%s' }}{% endcapture %}{% assign partes = partes | replace: '/assets/lenis.js', lenis %}{% include js.html codigo=partes %}
