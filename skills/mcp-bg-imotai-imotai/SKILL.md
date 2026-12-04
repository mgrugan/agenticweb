# ImotAI — Bulgarian real estate

Bulgarian real-estate listings, district prices, market reports and purchase costs from imotai.bg.

Hosted MCP server `https://imotai.bg/mcp`, listed in the official MCP registry as `bg.imotai/imotai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ImotAI listings** (`tools.imotai_search_properties.search`): Search Bulgarian real-estate listings on imotai.bg by city, district, property type, price range, area range and rooms. Returns up to 25 listings with structured fields, a link to each, and a district-level marketContext block (district average price per m² and how far this listing deviates from it). No contact details or free-text descriptions.
