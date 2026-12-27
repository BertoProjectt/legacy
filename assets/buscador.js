---
layout: null
# Se edita en _includes/js/buscador.js; aquí solo se compacta al compilar.
---
{% capture partes %}{% include js/buscador.js %}{% endcapture %}{% include js.html codigo=partes %}
