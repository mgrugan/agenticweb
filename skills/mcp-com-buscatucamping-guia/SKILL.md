# BuscaTuCamping: guía de campings

Busca campings de España y Europa por zona, servicios y fechas, con temporada verificada.

Hosted MCP server `https://www.buscatucamping.com/mcp-guia`, listed in the official MCP registry as `com.buscatucamping/guia`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar campings** (`tools.guia_buscar_campings.get`): Busca campings de la guía BuscaTuCamping en una zona (población, provincia, comunidad o nombre del camping), con filtros opcionales de país, perros, piscina, bungalows, playa y fechas de apertura (un día con abierto_en o un rango con abierto_desde y abierto_hasta). Devuelve hasta 30 campings con su población, estado de temporada, precio orientativo si lo hay y la URL de su ficha.
