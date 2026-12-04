# MacProof

Search indie Mac apps with checked facts: signature, notarization, malware scan, real prices.

Hosted MCP server `https://macproof.com/mcp`, listed in the official MCP registry as `com.macproof/macproof`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Mac apps** (`search.macproof_search_apps.search`): Search MacProof, a marketplace of indie Mac apps sold from the maker's own site, each one opened and checked (code signature, Apple notarization, malware scan). Filter by category, price model, price ceiling and checks. Returns apps with their checked facts.
- **Charts of indie Mac apps** (`search.macproof_list_charts.get`): The MacProof charts. "week" and "month" rank by verified sales read from makers' payment providers, then votes; "today" is today's launches by votes. Nobody can pay for a place.
- **Today's launches and app of the day** (`search.macproof_todays_launches.get`): The indie Mac apps launching on MacProof today (the day runs midnight to midnight UTC) and the current app of the day.
