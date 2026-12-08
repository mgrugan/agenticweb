# hypsh fashion stylist

Natural-language fashion search and complete outfits from real shop pieces. Anonymous, read-only.

Hosted MCP server `https://mcp.hypsh.com/mcp`, listed in the official MCP registry as `com.hypsh/fashion`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fashion products** (`shopping.fashion_semantic_search.search`): Use this when the user wants to find specific fashion products (clothing, footwear, accessories) by text, optionally guided by images. Pass `gender` when you know who the clothes are for. Do not use this for full outfit generation or visualization-only requests. The result's `content` is a plain-text list of the products (brand, price); `structuredContent.products` holds the same products with ids and shop links.
- **Put together an outfit** (`shopping.fashion_generate_outfit.get`): Use this when the user wants a complete outfit. Primary chat path is prompt-based generation; widget actions may call this with product_id for item-based outfit generation. Pass `gender` when you know who the outfit is for. Do not use this for single-item product search. The result's `content` is a plain-text summary of the outfit (each piece with brand and price); `structuredContent.outfit` holds the same pieces with product ids and shop links.
