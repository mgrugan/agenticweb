# IPOGrid IPO Calendar & Filing Research

IPO calendar, SEC filings, deal terms, and IPO news research via the IPOGrid MCP server.

Hosted MCP server `https://ipogrid.com/mcp`, listed in the official MCP registry as `com.ipogrid/ipogrid`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Chart** (`shopping.ipogrid_get_chart.get`): Build an aggregated IPO chart and return its data plus canonical embed, page, and API URLs. Use this instead of hand-building chart URLs. Anonymous requests are quota-limited and may clamp a 52-week range to 26 weeks or a daily bucket to weekly unless the explicit date window is at most 31 days.
- **List Companies** (`shopping.ipogrid_list_companies.get`): Discover IPOGrid companies and active deals with cursor pagination and filters for issuer name prefix, market, issuer kind, freshness, or proceeds. Use get_company after selecting an issuer. Anonymous requests return at most 10 rows and omit consensus enrichment.
- **List News** (`shopping.ipogrid_list_news.get`): List recent IPO-company news, optionally filtered by SEC CIK. Use this for a news feed; use get_company with news for broader issuer context. Anonymous requests return at most 10 rows and omit full content.
