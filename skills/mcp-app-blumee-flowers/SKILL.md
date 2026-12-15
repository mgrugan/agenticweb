# Blumee — flower delivery comparison (Germany)

Compare flower delivery in Germany: find bouquets by text or photo, order at partner florists.

Hosted MCP server `https://api.blumee.app/mcp`, listed in the official MCP registry as `app.blumee/flowers`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search flower offers** (`search.flowers_search_flower_offers.search`): Find real flower bouquets and potted plants for sale, from a description. Use this whenever the user asks for flowers in words: a flower type, colour, occasion, recipient, budget or delivery deadline (e.g. 'red roses under 40 EUR for tomorrow', 'something cheerful for a colleague'). Pass the request as `query` in any language; add structured fields when you know them. Seasonal questions work too ('what blooms in winter?', 'winter flowers for the garden', 'Blumen im Dezember'): pass them as `query` without inventing plant names; the result then leads with plants that really bloom then and adds 
- **Browse catalog** (`search.flowers_browse_catalog.get`): List offers by exact attributes: flower, colour, occasion, shop, price range, delivery time, with sorting and paging. Use this to answer "what does shop X have", "cheapest tulips", or to page through everything matching a filter. The first call (no cursor) also returns available_values — the valid flower, colour, occasion and shop values. For free-form wishes use search_flower_offers.
