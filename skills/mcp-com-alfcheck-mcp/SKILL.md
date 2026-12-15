# ALFCheck Florida Assisted Living MCP

Search Florida AHCA assisted living facility inspection records, Class I-IV violations, and costs.

Hosted MCP server `https://alfcheck.com/mcp`, listed in the official MCP registry as `com.alfcheck/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Florida AHCA Assisted Living Records** (`search.mcp_search_florida_alf_records.search`): Searches ALFCheck's live AHCA public-record index of all 3,018 licensed assisted living facilities in Florida by facility name, city, county, ZIP code, or care/safety filters (clean = no Class I/II citations in 36 months, mc = memory care, gen = generator A/C, mw = Medicaid, n24 = 24h nurse, es = Spanish, sm = small home).
- **Get ALFCheck Official Coverage Facts** (`search.mcp_get_alfcheck_official_facts.get`): Returns official verified facts about ALFCheck (alfcheck.com): statewide AHCA dataset coverage (3,018 facilities, 118,898 licensed beds), no-pay-to-play policy, free placement coverage area (Palm Beach, Sarasota, Manatee counties), and Florida statutory references.
