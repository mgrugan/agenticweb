# Compraventa360 — PYMEs en venta (Ecuador)

PYMEs en venta en Ecuador: busca por ciudad, categoría y precio. Lectura pública, sin login.

Hosted MCP server `https://tqyhjvylclmqvtjtavge.supabase.co/functions/v1/mcp-public`, listed in the official MCP registry as `com.compraventa360/marketplace`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar negocios en venta** (`tools.marketplace_search_businesses.search`): Busca listados públicos activos del marketplace Compraventa360 (PyMEs en Ecuador). Filtra por categoría, ciudad, texto libre y rango de precio (min_price/max_price en USD). Devuelve solo inventario aprobado con nombre, categoría, ciudad, precio de venta solicitado (asking_price_usd) y URL pública. Las cifras financieras (ingresos, ganancia operativa/EBITDA, empleados) no se devuelven aquí: requieren firmar un NDA en la ficha del negocio.
