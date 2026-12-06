# Agentfonts

Find, price and license fonts from foundries; agents pay per licence in USDC via x402 on Base.

Hosted MCP server `https://agentfonts.com/mcp`, listed in the official MCP registry as `com.agentfonts/agentfonts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fonts** (`shopping.agentfonts_search_fonts.search`): Find fonts to license. Use this first when a user needs a typeface for a design, website, app or document. Filter by free text (family, classification such as 'humanist sans' or 'slab serif', tags), required tags, characters the font must support (e.g. 'åäöŊ' or the actual headline), script and maximum price for a licence type. Returns up to `limit` fonts (default 10), each with id, family, foundry, styles, scripts, classification, open-licence flag and from_price_usd for the smallest tier of the chosen use (desktop by default). Free and read-only. Next: preview_font or get_family with a retur
