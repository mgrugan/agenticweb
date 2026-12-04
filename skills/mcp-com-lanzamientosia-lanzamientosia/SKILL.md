# Lanzamientos IA

Tabla diaria de herramientas de IA recién lanzadas, con fechas reales e ingresos verificados.

Hosted MCP server `https://lanzamientosia.com/api/mcp/mcp`, listed in the official MCP registry as `com.lanzamientosia/lanzamientosia`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI tools** (`tools.lanzamientosia_search_tools.search`): Search the Lanzamientos IA catalog of live, published AI tools by a free-text query. Matches on tool name, tagline, or category name (case-insensitive substring). Call this first when a user asks to find, discover, or compare AI tools by keyword, use-case, or category (e.g. 'agents', 'writing assistants'). Returns up to 20 results.
- **List paid add-ons (offers)** (`tools.lanzamientosia_list_offers.get`): List the optional paid add-ons a maker can buy to promote their listing (name, one-sentence effect, price in USD). Listing is always free; these only ADD reach and are always labeled 'Sponsored'. Call this to see what's purchasable before create_checkout. During free early access (early-bird), offers are not yet purchasable and this says so (purchasable=false).
