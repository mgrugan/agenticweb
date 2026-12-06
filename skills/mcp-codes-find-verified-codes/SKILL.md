# codes.find/verified-codes

Verified discount & referral codes for crypto exchanges, cards and more — tested first-hand.

Hosted MCP server `https://find.codes/api/mcp`, listed in the official MCP registry as `codes.find/verified-codes`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List all brands with verified codes** (`finance.verified_codes_list_brands.get`): Returns a brands array with each brand's category, offer and code (if any). Optionally filter by category: crypto-exchange, crypto-card, hardware-wallet, trading-tools, travel-esim, creator-tools, dining, home-design, ai-tools.
- **Search codes by free text** (`finance.verified_codes_search_codes.search`): Free-text search across brands, categories and offers, e.g. 'stock perps discount', 'esim', '20% off exchange'. Returns matching verified-code records.
