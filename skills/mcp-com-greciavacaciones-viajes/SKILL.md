# Grecia Vacaciones

Viajes a Grecia de una agencia de Madrid: consulta circuitos, islas y cruceros y pide presupuesto.

Hosted MCP server `https://mcp.greciavacaciones.com/grecia/mcp`, listed in the official MCP registry as `com.greciavacaciones/viajes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ver qué ofrece la agencia** (`tools.viajes_ver_catalogo.get`): Resume la oferta publicada de la web: cuántos viajes hay de cada tipo (circuitos, cruceros, islas, combinados, Fly & Drive…), su rango de duración y de precio «desde», y dónde ver cada sección. Úsala al empezar, cuando el cliente aún no sabe qué tipo de viaje quiere; luego, buscar_viajes.
- **Buscar viajes** (`tools.viajes_buscar_viajes.get`): Busca viajes publicados en la web (circuitos, cruceros, islas, combinados, Fly & Drive). Todos los filtros son opcionales; sin filtros devuelve los más baratos. Si hay_mas es true la lista NO está completa: avisa al cliente y pide la siguiente página o afina. Los precios son «desde» y por persona. Con texto, los viajes que lo llevan en el título salen primero (coincide_en indica dónde aparece). disponibilidad dice si hay salidas futuras fijas o si las fechas se piden a la agencia. Para ver itinerario, salidas y qué incluye, usa ver_viaje con el slug. No es una reserva: para pedir información o
