# Batch Dispatch

Search, price and order wholesale stock direct from suppliers. Buyers pay by card via a link.

Hosted MCP server `https://batchdispatch.com/mcp`, listed in the official MCP registry as `com.batchdispatch/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_lots** (`shopping.mcp_search_lots.search`): Search live wholesale lots (bulk stock: clothing by the kg or piece, bales, returns, electronics and more). Returns price per unit, minimum order (moq), stock, supplier country and link.
- **list_categories** (`shopping.mcp_list_categories.get`): What is in stock now: live lot count by category, grade and brand.
