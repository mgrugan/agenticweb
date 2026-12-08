# Vaeo AI Discovery Reports

How often AI assistants name a local Australian business, and which pages they read.

Hosted MCP server `https://vaeo.com.au/mcp`, listed in the official MCP registry as `au.com.vaeo/reports`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Trades we report on** (`tools.reports_list_trades.get`): The kinds of business Vaeo makes reports for. A business of another kind cannot be ordered yet.
- **Find a business** (`tools.reports_find_business.search`): Search Google Maps for an Australian business by name and suburb, for example "Corner Dental Newtown". Gives each match's place_id for get_questions and order_report.
