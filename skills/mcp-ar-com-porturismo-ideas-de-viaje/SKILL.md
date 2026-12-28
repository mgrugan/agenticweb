# Por Turismo · ideas de viaje

Ideas de viaje de una agencia de Buenos Aires: destinos, recorridos y precios de ejemplo.

Hosted MCP server `https://porturismo.com.ar/mcp`, listed in the official MCP registry as `ar.com.porturismo/ideas-de-viaje`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar ideas de viaje** (`tools.ideas_de_viaje_buscar_ideas.get`): Busca viajes que propone Por Turismo, una agencia de viajes de Buenos Aires (Argentina), según lo que quiere la persona: región, tema (playa, nieve, chicos, familia, ciudad, historia, comida, naturaleza), tipo de viaje, cantidad de días o presupuesto orientativo. Devuelve de 1 a 10 ideas con la nota de la agencia sobre cada viaje, qué incluye, los días y un precio orientativo de ejemplo. Todo en español rioplatense. Sin argumentos devuelve las recomendadas.
- **Ciudades para sumar al recorrido** (`tools.ideas_de_viaje_ciudades_cercanas.get`): Para quien arma un viaje por Europa (y Estambul): dada una ciudad, devuelve las cercanas que Por Turismo recomienda sumar, con un consejo y cómo conviene moverse. Sin argumento, devuelve la lista de ciudades conocidas y las más pedidas.
- **Cómo seguir con Por Turismo** (`tools.ideas_de_viaje_como_seguir.get`): Cuando a la persona le gusta una idea: devuelve el link para diseñar el viaje en la web de Por Turismo y pedir la cotización ahí (opcionalmente con una idea ya cargada). Por acá no se comparten datos de contacto ni se toman pedidos: todo se hace en la web.
