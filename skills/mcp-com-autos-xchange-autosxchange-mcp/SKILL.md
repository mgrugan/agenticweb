# AutosXchange Automotive & Motorcycle Marketplace MCP

Live US, UK & France cars & bikes, VIN price history, OTD quotes & local dealer AI agents.

Hosted MCP server `https://autos-xchange.com/api/mcp`, listed in the official MCP registry as `com.autos-xchange/autosxchange-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search vehicle listings** (`shopping.autosxchange_mcp_search_listings.search`): Search current AutosXchange vehicle listings across the U.S. (autos, motorcycles & powersports), United Kingdom (market GB, GBP), and France (market FR, EUR, autos + motorcycles/scooters). Each result includes deal_tier (great | good | fair | high: asking price vs market value; null with fewer than 3 comparable prices, call for price, or flagged data), market_value, delta_usd / delta_pct, comparable_n, cuts_30d, and last_price_cut, plus canonical listing and VIN history URLs. Filters: market (US, GB, FR), vehicle_type (auto or motorcycle), make, model, year range, price range, max miles/km, co
- **Find local dealership AI agents** (`shopping.autosxchange_mcp_find_local_dealer_agents.search`): Discover local dealerships and their public agent cards across the US, UK (market GB), or France (market FR) for autos and motorcycles. Returns each dealership's agent card URL (/dealers/{id}/agent.json, /uk/dealers/{id}/agent.json, or /fr/concessionnaires/{id}/agent.json), dealership-scoped MCP endpoint (/api/mcp?dealer={id}), matching live vehicle count, price range, and distance.
- **Local ZIP, city, state or metro inventory snapshot** (`shopping.autosxchange_mcp_local_market_inventory.get`): Complete live local automotive & motorcycle inventory packet across the US, UK (market GB, GBP), or France (market FR, EUR). Returns total live vehicles and dealerships, median asking price, top local makes & body styles, active price drops, and local dealership AI agents. Built for AI search, shopping conversations, and commercial apps.
