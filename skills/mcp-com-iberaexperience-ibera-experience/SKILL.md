# Iberá Experience

Iberá Wetlands (Argentina) travel guide: gateways, routes, 500+ local providers, bookable trips.

Hosted MCP server `https://mcp.iberaexperience.com/mcp`, listed in the official MCP registry as `com.iberaexperience/ibera-experience`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar experiencias con precio** (`travel.ibera_experience_buscar_experiencias.get`): Busca en el catálogo vendible de Iberá Experience: experiencias, alojamientos, traslados y guías de los Esteros del Iberá que el prestador aceptó distribuir, y viajes de varios días armados por Iberá Experience, con su precio público y reserva por solicitud. Filtra por portal, tipo, cantidad de personas, presupuesto, idioma o texto libre. Devuelve hasta 20 productos (id, prestador, portal, tipo, precio con vigencia, capacidad, idiomas, cancelación y link a la ficha) y el total encontrado. Si el catálogo no tiene productos publicados, devuelve una lista vacía con el aviso "catálogo vacío".
- **Listar los portales del Iberá** (`travel.ibera_experience_listar_portales.get`): Devuelve los 10 portales de acceso a los Esteros del Iberá con su pueblo, qué los distingue, mejor época, alertas vigentes, entrada al parque, cuántos prestadores tiene cada uno por rubro, cuántos productos con precio hay en el catálogo y el link a su guía.
- **Buscar en el directorio (sin precio garantizado)** (`travel.ibera_experience_buscar_prestadores.get`): Busca en el directorio completo de la guía (más de 500 alojamientos, excursiones, guías, gastronomía, traslados, artesanos y agencias) por portal, categoría o texto. Devuelve hasta 20 prestadores (nombre, rubro, pueblo, precio orientativo o Consultar, puntaje, reseñas y link a la ficha, donde está su contacto) y el total encontrado. No da teléfonos ni mails, y estos prestadores no se reservan a través de este servidor.
