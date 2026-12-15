# Ducky Stocks

US equity and market insights: filings, institutional holdings, daily briefs, and Signal Studio.

Hosted MCP server `https://api.duckystocks.ai/mcp?profile=research`, listed in the official MCP registry as `app.duckybot/ducky-stock`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Ducky Stocks research operations** (`tools.ducky_stock_ducky_discover.get`): Find operations for a research question in English or Chinese: financial influencer views and stance changes, filed disclosures, options, the market day, oversold lists, signal backtests or alerts. Returns ready-to-use input schemas and guidance; no second discovery call is needed. An exact operation ID also works. Metadata only.
