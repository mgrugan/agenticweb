# Scheppach Chile

Catálogo público de maquinaria y herramientas Scheppach en Chile (CLP, IVA y stock en tiempo real).

Hosted MCP server `https://catalogos.kss.cl/mcp/scheppach`, listed in the official MCP registry as `cl.scheppach/catalogo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_storefronts** (`finance.catalogo_list_storefronts.get`): Lista las tiendas disponibles en esta conexión y sus URLs. Cada conexión de marca conserva su ámbito.
- **search_products** (`finance.catalogo_search_products.search`): Busca por palabras de producto, modelo o SKU. El cliente puede convertir una necesidad en palabras y filtros. Precio mínimo/máximo en CLP con IVA; sólo ofertas revalidadas. local_stock_only exige unidades físicas conocidas. Filtros técnicos usan el nombre de atributo y unidad publicados. Continúa con next_cursor.
