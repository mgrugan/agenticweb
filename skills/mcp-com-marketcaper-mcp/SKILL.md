# Marketcaper MCP

Cited market comparisons and heatmap images for AI agents.

Hosted MCP server `https://marketcaper.com/api/mcp`, listed in the official MCP registry as `com.marketcaper/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get stock heatmap** (`tools.mcp_get_stock_heatmap.get`): Return a Marketcaper stock heatmap summary with reported observation and update times, plus a hosted dark-theme PNG image URL. Supports US or global universes, classic or bubble views, optional sector/category filtering, and capped summary rows. Hosted images share a 10 images/day/IP limit. This is not a bulk feed extraction tool.
