# rco.wefetch.ai

Every receipt wefetch issues. Anyone can verify one.

Hosted MCP server `https://rco.wefetch.ai/mcp`, listed in the official MCP registry as `ai.wefetch/rco`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Receipts** (`tools.rco_list_receipts.get`): List receipts, newest first, by barcode (subject), country (market) or date (since, YYYY-MM-DD); up to 500.
- **Get Statement** (`tools.rco_get_statement.get`): The signed statement for a month (YYYY-MM): receipts issued, by result, by country and by key id, the receipts that supersede earlier ones, and the chain tip.
