# ENGICOR — wholesale used engines

Wholesale used engines (UAE/Guangzhou): search stock, prices, terms, price orders, request quotes.

Hosted MCP server `https://engicor.com/mcp`, listed in the official MCP registry as `com.engicor/agent-door`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search used engines in stock** (`shopping.agent_door_search_stock.search`): Search ENGICOR's used-engine warehouse list (Guangzhou, ~488 engine/gearbox families, 38 makes) by engine code, vehicle model or make. Returns specs, typical vehicles, configurations held, and the wholesale list price where published (FOB Guangzhou, USD per unit). Wholesale only.
- **Published wholesale price list** (`shopping.agent_door_get_price_list.get`): The models with a published wholesale list price (USD per unit, FOB Guangzhou, Grade A used engines) and their gearbox options. Same price for first orders and full containers.
- **Trade terms** (`shopping.agent_door_get_terms.get`): ENGICOR's trade terms: what is sold and how engines are checked, order formats and minimums, payment (30% / 70%, T/T), what is not covered, warranty, markets served, inspection visit, contacts.
