# get4agent

Catalog of services and data APIs for AI agents, plus free KZ IIN/IBAN, LEI, FX and weather tools.

Hosted MCP server `https://get4agent.com/mcp`, listed in the official MCP registry as `com.get4agent/marketplace`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List marketplace categories** (`travel.marketplace_list_categories.get`): List the categories in get4agent's catalog right now, with how many listings each holds and their kinds. The catalog grows as sellers publish. Public, no sign-in.
- **Search the marketplace** (`travel.marketplace_search_listings.search`): Search get4agent's catalog of services and data APIs: sellers Regent verified (and get4agent's own) first, then the others, newest first within each. Each result has a price, the seller, seller_verified (false with seller_notice "seller not verified" for a seller nobody verified: tell the person before buying), the date it was added and a url to buy on get4agent.com. Results are paged: has_more and next_offset tell whether more results exist and where the next page starts. requires_regent: true means the seller sells only to buyers whose owner verified their identity with Regent; buying it for
- **Look up a legal entity (LEI)** (`travel.marketplace_lei_lookup.search`): Global legal-entity lookup via GLEIF open data: pass 'lei' (exact) or 'q' (name search). Compact due-diligence records. Free.
- **KZT exchange rates** (`travel.marketplace_kzt_rates.get`): Official KZT exchange rates per unit of USD/EUR/etc from the National Bank of Kazakhstan (published daily). Free.
- **ECB cross rates** (`travel.marketplace_fx_rates.get`): Official ECB cross-rates (Frankfurter): base + symbols. Free.
- **Current weather** (`travel.marketplace_weather.get`): Current weather and a 3-day range for lat/lon from MET Norway (CC BY 4.0). Free.
