# CostBench

Verified pricing, hidden costs, negotiation data, price changes & TCO for 3,390+ software products.

Hosted MCP server `https://costbench.com/mcp`, listed in the official MCP registry as `com.costbench/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **discover_software** (`shopping.mcp_discover_software.get`): Find software products by name search or criteria (category, max price, free tier). Returns matching slugs to look up — use "query" to find the slug for a product name.
- **get_price_changes** (`shopping.mcp_get_price_changes.get`): Recent software pricing changes CostBench detected against vendor pricing pages (increases, decreases, plan restructures) — dated, with before/after price bands and a source link. Filter by product slug, category, or lookback window. The "what changed lately" answer; each item links to the sourced record.
