---
layout: null
# Todos los scripts de las guías en un solo archivo. Se editan por separado en assets/; aquí se juntan al compilar.
# Cada uno va en su try: si uno falla, los demás siguen y el error sale igual en la consola.
---
{% capture partes %}
try {
{% include_relative links.js %}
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
{% include_relative copiar.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative descarga.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative aviso.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative buscar.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative indice.js %}
} catch (e) { setTimeout(function () { throw e; }); }
try {
{% include_relative duda.js %}
} catch (e) { setTimeout(function () { throw e; }); }
{% endcapture %}{% include js.html codigo=partes %}
