# Ducky Stock

US stock research: insider, Congress and fund filings, plus English and Chinese investing creators.

Hosted MCP server `https://api.duckybot.app/mcp?profile=research`, listed in the official MCP registry as `app.duckybot/ducky-stock`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Ducky Stock research operations** (`finance.ducky_stock_ducky_discover.get`): Find operations for a research question in English or Chinese: creator views, historical performance, signals, backtests or alerts. Returns ready-to-use input schemas and guidance; no second discovery call is needed. An exact operation ID also works. Metadata only.
