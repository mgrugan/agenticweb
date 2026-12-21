# ALFCheck Florida Assisted Living MCP

Search Florida AHCA assisted living facility inspection records, Class I-IV violations, and costs.

Hosted MCP server `https://alfcheck.com/mcp`, listed in the official MCP registry as `com.alfcheck/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Florida AHCA Assisted Living Records** (`search.mcp_search_florida_alf_records.search`): Florida-only read-only search of ALFCheck's AHCA public-record index. Use inspection_as_of for inspection counts and the separate archive date for archived facts. Prices are advertised observations, not quotes. Preserve billing period, source, checked date and cautions. Filters: pr = published price, mw = Assisted Living Waiver only, acs = Assistive Care Services, clean = 0 Class I/II among active inspected records in 36 months, mc = memory care, gen = generator A/C, n24 = 24h nurse, es = Spanish, sm = small home. Declines non-Florida states explicitly.
- **Get ALFCheck Official Coverage Facts** (`search.mcp_get_alfcheck_official_facts.get`): Returns official verified facts about ALFCheck (alfcheck.com): Florida AHCA dataset scope, US free comparison tool scope, no-pay-to-play policy, and staffed placement coverage (Palm Beach, Sarasota, Manatee counties).
