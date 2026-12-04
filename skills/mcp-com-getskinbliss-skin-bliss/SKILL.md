# Skin Bliss

Look up skincare products: what the formula offers, which skin it suits, what to watch out for.

Hosted MCP server `https://mcp.skinbliss.app/mcp`, listed in the official MCP registry as `com.getskinbliss/skin-bliss`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Skin Bliss products** (`tools.skin_bliss_search_products.search`): Search the Skin Bliss skincare catalog by product name or brand, or by need: category, skin type, a skin concern the formula targets, ingredients to avoid, formula strengths such as barrier support or hydration, and brand type. Returns up to 5 products with what they suit, what their formula offers, and what to watch out for: the best matches, not every match. Use get_product for one product's details. Not for identifying a rash, symptom or skin condition, or for choosing a treatment.
