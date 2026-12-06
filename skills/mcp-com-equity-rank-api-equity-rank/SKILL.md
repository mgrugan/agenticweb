# Equity Rank

Model fair value estimates, margin-of-safety differentials and quality scores for 3,000 U.S. stocks.

Hosted MCP server `https://api.equity-rank.com/mcp`, listed in the official MCP registry as `com.equity-rank.api/equity-rank`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Equity Rank coverage** (`tools.equity_rank_search.search`): Find securities in Equity Rank's coverage universe by ticker or company name. Returns up to 10 matches with the id to pass to `fetch` and the public page URL to cite. Use this first when you only have a company name.
