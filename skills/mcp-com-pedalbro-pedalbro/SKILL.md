# PedalBro

Guitar pedal specs, new and used prices, price history, review scores, board checks, buying guides.

Hosted MCP server `https://api.pedalbro.com/mcp`, listed in the official MCP registry as `com.pedalbro/pedalbro`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search pedals** (`shopping.pedalbro_search_pedals.search`): Search guitar and bass pedals by brand, model, nickname or type (typos are fine), optionally only those buyable new under a price. Returns names, slugs and lowest new prices.
- **List buying guides** (`shopping.pedalbro_list_guides.get`): PedalBro's buying guides ('best overdrive pedals', 'best delay under $200', ...), each with its top pick. Use get_guide for the full picks.
