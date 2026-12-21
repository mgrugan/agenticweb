# Tender Radar

Search UK and EU public contract award notices by sector, buyer and CPV code. Read-only.

Hosted MCP server `https://radar.blackforgeworks.com/mcp/public`, listed in the official MCP registry as `com.blackforgeworks/tender-radar`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search public tenders** (`search.tender_radar_search_tenders.search`): Search open public tenders and published contract award notices from EU TED, UK Find a Tender and UK Contracts Finder by stage, keyword, country, sector or CPV code. Returns stage, buyer, value, contract term, deadline or contract end date, readiness link, and the official source link. contract_end_date is the official contract end date, present only when the notice states it.
