# CitizensOS

Plan a move abroad: compare residency and citizenship options in 140+ countries for your family.

Hosted MCP server `https://app.citizensos.ai/mcp`, listed in the official MCP registry as `ai.citizensos/citizensos`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search residency and citizenship options** (`tools.citizensos_search_options.search`): Find CitizensOS options by country, region, kind, family cover, investment or days a year, with today's price and the main requirement.
- **Rank options by Program Value** (`tools.citizensos_rank_options.get`): Orders options by Program Value, CitizensOS's 0 to 100 score for rights, settlement reach and program features. Can be narrowed by country, region or kind.
- **See what changed in price** (`tools.citizensos_get_price_changes.get`): Options whose CitizensOS price moved in the last 7 or 30 days, biggest move first. Doesn't cover changes in government rules.
