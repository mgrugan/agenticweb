# dosvirgos · Tienda de coleccionables

Coleccionables usados de Argentina: buscar productos, cotizar envío y armar el link de compra.

Hosted MCP server `https://mcp.dosvirgos.com/mcp`, listed in the official MCP registry as `com.dosvirgos/tienda`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar productos** (`tools.tienda_search_products.search`): Usala para encontrar qué vende dosvirgos, tienda de coleccionables usados de Córdoba, Argentina (CDs, vinilos, artbooks, figuras, maquetas; mayormente ediciones japonesas de anime y videojuegos), por texto, categoría, precio o estado. Devuelve el total y una lista con código, título, precio en pesos argentinos, estado (S nuevo/sellado a J para repuestos), unidades y link. Sin filtros devuelve todo lo publicado. Seguí con get_product para el detalle.
