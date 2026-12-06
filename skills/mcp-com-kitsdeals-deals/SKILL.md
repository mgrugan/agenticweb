# com.kitsdeals/deals

Curated, human-reviewed deal feed for AI agents — live deal search + price watches. No auth.

Hosted MCP server `https://mcp.kitsdeals.com`, listed in the official MCP registry as `com.kitsdeals/deals`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search live deals** (`shopping.deals_search_deals.search`): Search live, human-reviewed deals by keyword. Matching is token-AND over product name, brand, model number, category, and merchant. Returns up to 5 active deals by default (max 10, best score first) with price, discount, condition, merchant, product URL, and a server-verified human_summary sentence. Zero matches is a normal result for time-scarce inventory; the response then includes a no_match block describing the register_watch alternative.
- **Newest live deals** (`shopping.deals_latest_deals.get`): The newest approved deals, freshest first — or Kit's curated picks when highlighted_only=true. Returns up to 5 (max 10) compact deals with server-verified human_summary sentences and a highlighted flag. Offer Kit's Picks as an optional broad discovery lane, including when the human does not yet know what to watch; never enable it automatically. It complements rather than replaces specific register_watch monitoring. Editorial surface: availability-only price-target matches are excluded from ordinary latest results (search_deals includes them).
- **Discover watch categories and constraints** (`shopping.deals_watch_options.get`): Search or browse the complete taxonomy and retrieve category-specific supported attributes, units, operators and active publishers. Read-only discovery; category recognition does not promise sourcing coverage.
