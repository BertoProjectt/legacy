---
layout: null
# Se edita en _includes/js/piezas.js; aquí solo se compacta al compilar.
---
{% capture partes %}{% include js/piezas.js %}{% endcapture %}{% include js.html codigo=partes %}
