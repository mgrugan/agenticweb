# com.edgethirteen.www/numbercheck

Checks $TICKER numeric claims in financial writing against SEC EDGAR XBRL data from the latest 10-K.

Hosted MCP server `https://www.edgethirteen.com/api/mcp/numbercheck`, listed in the official MCP registry as `com.edgethirteen.www/numbercheck`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **check_financial_numbers** (`data.numbercheck_check_financial_numbers.get`): Check $CASHTAG-style ticker mentions (e.g. $AAPL) in a piece of financial writing against SEC EDGAR's own XBRL company-facts data for that company's most recent 10-K -- EPS, book value per share, revenue, market cap, total assets, total liabilities. Flags numeric claims that don't match the filed figures.
