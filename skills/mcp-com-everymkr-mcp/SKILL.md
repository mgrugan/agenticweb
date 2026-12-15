# EveryMkr — Custom Manufacturing Specs & Quotes

Search custom manufacturing blanks, load print/CAD specs, preflight files, and compare quotes.

Hosted MCP server `https://mcp.everymkr.com/mcp`, listed in the official MCP registry as `com.everymkr/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Product Blanks** (`search.mcp_search_blanks.search`): Search custom-manufacturable blanks across apparel, drinkware, stickers, prints, books, boxes, CNC, PCBs, and 3D parts, returning canonical_blank_id and floor prices in results[]. For a retail URL use analyze_listing_url; for one blank's zones or variants use get_maker_spec. Filters combine with AND (OR within print_methods), and max_landed_usd applies after the min_qty volume discount. include_extended=false stays on core blanks unless query names an extended workwear brand, region keeps local/EU/GLOBAL hubs, and cursor requires identical filters. Multi-word queries match all terms first then
