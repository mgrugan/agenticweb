# Afiliora

Fishing, wargames, climbing and airsoft gear: price comparison across Spanish shops, with shipping.

Hosted MCP server `https://afiliora.com/mcp`, listed in the official MCP registry as `com.afiliora/precios`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar productos en los comparadores** (`shopping.precios_search_products.search`): Busca productos en los comparadores de Afiliora (tiendas de España). Sin `niche`, busca en todos y devuelve los resultados de cada uno. Cada producto se vende en 2 o más tiendas: precio más bajo, cuántas tiendas lo tienen y enlace a la comparativa. Para ver tiendas y precios de uno, usa get_product con su `product`.
- **Tiendas de un comparador** (`shopping.precios_list_stores.get`): Tiendas que compara un comparador de Afiliora, con sus gastos de envío y sus tiendas físicas. Con `province` devuelve solo las que tienen tienda física en esa provincia.
