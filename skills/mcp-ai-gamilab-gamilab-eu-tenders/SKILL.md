# Gami Lab: European Public Tenders Feed (30 Countries: 27 EU + NO + CH + UK)

Public read-only MCP server for European tenders across 30 countries. 0% PII, no login.

Hosted MCP server `https://mcp.gamilab.ai/tenders/mcp`, listed in the official MCP registry as `ai.gamilab/gamilab-eu-tenders`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List 20 European Tender Industries** (`tools.gamilab_eu_tenders_list_eu_industries.get`): Returns all 20 monitored European public procurement industries from the Gami Lab feed across 30 countries (27 EU + Norway + Switzerland + United Kingdom): live open tender counts, CPV prefixes, country breakdown, median days to deadline, and URLs on gamilab.ai/tenders/. Strictly read-only, 0% PII.
- **Search Live European Public Tenders (30 Countries)** (`tools.gamilab_eu_tenders_search_eu_tenders.search`): Searches open European public procurement notices across 30 countries (all 27 EU states + NO, CH, UK, plus backward-compatible EN filter) and 20 industries. Supports filtering by industry, country, search query, and maximum days to deadline. Returns clean, PII-free records with official TED / UK Contracts Finder source_url and canonical_id.
- **Live European Public Tenders Market Pulse (30 Countries)** (`tools.gamilab_eu_tenders_get_eu_market_pulse.get`): Returns a live summary of open European public tenders across 30 countries (27 EU + NO + CH + UK): total open tenders, tenders expiring within 7 days, country breakdown, top 5 most active industries, and data freshness timestamp.
