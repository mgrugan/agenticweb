# NewVSTs

New audio plugin releases and intro deals: live prices, deal end dates, format/OS filters.

Hosted MCP server `https://newvsts.com/mcp`, listed in the official MCP registry as `com.newvsts/newvsts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search new audio plugins** (`shopping.newvsts_search_plugins.search`): Search NewVSTs' tracker of recently released audio plugins (VST3/AU/AAX/CLAP) with live prices and intro deals. Filter by keyword, type, format, OS, price. Returns links to newvsts.com.
- **Intro deals ending soon** (`shopping.newvsts_get_deals_ending_soon.get`): Active audio plugin intro/launch deals sorted by soonest end date, with sale price, regular price, discount and days left.
- **New plugin releases** (`shopping.newvsts_get_new_releases.get`): Audio plugins announced/released in the last N days (default 7 = this week), newest first.
- **Find alternative plugins** (`shopping.newvsts_find_alternatives.search`): Find similar or alternative plugins to a given plugin (by NewVSTs slug or name), optionally filtered by format/OS/price.
