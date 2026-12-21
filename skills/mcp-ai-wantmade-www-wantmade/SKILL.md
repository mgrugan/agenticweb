# Wantmade

Design, quote, preview, buy, and track 1-of-1 heavyweight custom apparel via AI (zero minimums).

Hosted MCP server `https://www.wantmade.ai/api/mcp`, listed in the official MCP registry as `ai.wantmade.www/wantmade`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Live Manufacturing Quote** (`tools.wantmade_get_quote.get`): Calculate exact live delivered USD pricing, manufacturing feasibility, flat-lay measurements, and US/Canada production + shipping business days for any 1-of-1 garment configuration.
- **Search Editable Apparel Catalog** (`tools.wantmade_search_catalog.search`): Search Wantmade's studio-photographed, 1-piece-minimum editable heavyweight apparel catalog by keyword, collection, garment silhouette, or max USD price.
- **Calculate Apparel Print DPI & Sharpness** (`tools.wantmade_calculate_print_dpi.get`): Check exact effective print DPI, sharpness tier, and max crisp print widths for any photo or Midjourney/ChatGPT/Gemini export before printing on cloth.
- **Match Flat-Lay Garment Size** (`tools.wantmade_match_flat_lay_size.get`): Recommend the closest Wantmade size (XS–3XL) from flat-laid pit-to-pit chest width and optional body length measurements.
