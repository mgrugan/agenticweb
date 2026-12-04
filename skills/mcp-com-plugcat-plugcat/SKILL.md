# PlugCat

Check if a US bank, credit union or brokerage connects to Monarch, YNAB and other finance apps

Hosted MCP server `https://plugcat.com/mcp`, listed in the official MCP registry as `com.plugcat/plugcat`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search institutions** (`finance.plugcat_search_institutions.search`): Search 8,500+ US banks, credit unions and brokerages by name (and optionally city). Returns matches with their Plaid status and page URLs, largest institutions first.
- **List finance apps** (`finance.plugcat_list_apps.get`): The finance apps PlugCat tracks: budgeting apps and accounting tools, the bank-data providers each uses, prices and whether they link investment accounts.
