# MRK Real Estate Brokers

MRK Real Estate Brokers (RERA 17024): Dubai projects with photos, prices, developers and costs.

Hosted MCP server `https://mrk.ae/api/mcp`, listed in the official MCP registry as `ae.mrk/dubai-property`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Natural-language property search** (`tools.dubai_property_ask.get`): Answer a free-text Dubai property question (e.g. '2 bed off-plan in Dubai Hills under 3M handover 2027'). Parses community, developer, bedrooms, price, stage, handover year and type, then returns schema.org-typed results with mrk.ae URLs.
- **Search Dubai projects** (`tools.dubai_property_search_projects.search`): Search thousands of Dubai residential projects (DLD-registered plus MRK-researched new launches). Filter by community, developer, stage, handover year, starting-price range, bedrooms and type. Returns compact summaries with canonical URLs.
- **List developers** (`tools.dubai_property_list_developers.get`): List Dubai developers with project counts (off-plan vs ready), optionally filtered by name text. Sorted by project count.
- **List communities** (`tools.dubai_property_list_communities.get`): List Dubai communities with project counts and lowest starting price, optionally filtered by name text. Sorted by project count.
- **Search live sale listings** (`tools.dubai_property_search_listings.search`): Search MRK Real Estate's live sale listings (from the MRK CRM, refreshed every 5 minutes). Filter by text, location, type, price and bedrooms.
- **Golden Visa eligibility** (`tools.dubai_property_golden_visa_eligibility.get`): Indicative check against the UAE 10-year Golden Visa real-estate route (property value of at least AED 2 million). Returns shortfall and conditions to confirm with ICP / GDRFA Dubai.
