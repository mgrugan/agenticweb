# GlobalWay (出海通)

Guides for brands selling overseas via creators, plus creator post price and budget reach estimates.

Hosted MCP server `https://app.globalway.ai/mcp`, listed in the official MCP registry as `ai.globalway/globalway`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search GlobalWay guides** (`shopping.globalway_search_guides.search`): Search GlobalWay’s guides for brands selling abroad and the creators they work with: sponsorship prices on YouTube, Instagram and X, finding creators, selling without an overseas store, Amazon Brand Registry and Attribution, and more. Returns the best matches, each with its title, summary and page URL; get_guide returns the full text.
- **List GlobalWay guides** (`shopping.globalway_list_guides.get`): List every GlobalWay guide with its summary and link.
- **List content niches** (`shopping.globalway_list_niches.get`): The content niches (IAB category ids) the estimators price by, with English and Chinese names.
