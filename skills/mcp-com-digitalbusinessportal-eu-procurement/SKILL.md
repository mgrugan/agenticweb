# EU Tender Radar (TED)

Free, read-only: open EU public tenders and single-bid EU contract awards from TED.

Hosted MCP server `https://digitalbusinessportal.com/mcp/eu-tenders`, listed in the official MCP registry as `com.digitalbusinessportal/eu-procurement`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_eu_open_tenders** (`tools.eu_procurement_search_eu_open_tenders.search`): Open EU public tenders (TED contract notices whose deadline has not passed), newest first. Filters: EU/EEA countries (ISO alpha-3), CPV prefix, keyword, days back. Source: TED (c) European Union, reused under Commission Decision 2011/833/EU. Not affiliated with the EU.
- **search_eu_single_bidder_awards** (`tools.eu_procurement_search_eu_single_bidder_awar.search`): EU contracts awarded after only ONE tender was received (single-lot TED contract award notices), newest first, with the winning company and value. Looks at the newest 100 matching award notices only. Source: TED (c) European Union, reused under Commission Decision 2011/833/EU. Not affiliated with the EU.
