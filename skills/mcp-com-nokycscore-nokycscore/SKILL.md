# NoKYC Score

Search no-KYC exchanges, swaps, wallets and VPNs with privacy and safety grades.

Hosted MCP server `https://nokycscore.com/mcp`, listed in the official MCP registry as `com.nokycscore/nokycscore`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`search.nokycscore_search_services.search`): Find no-KYC services by name, website domain or description, optionally within one category. Returns each match with its KYC level, Privacy and Safety grades and incident count.
- **Rank a category** (`search.nokycscore_rank_category.get`): The best-graded services in one category, sorted by Safety (default) or Privacy, with services that never or rarely ask for ID first and those whose terms let them demand ID (KYC level 3) after them. Services that require ID from every user are left out, as on the site. Optionally keep only services with given features.
- **List incidents** (`search.nokycscore_list_incidents.get`): Recorded incidents (held funds, hacks, exit scams, shutdowns, policy changes), newest first, each with its public source. Optionally for one service.
- **List categories** (`search.nokycscore_list_categories.get`): Every category with its key, page, number of live listings and the feature keys rank_category accepts for it.
