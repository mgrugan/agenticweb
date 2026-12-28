# Dea Moneta

Search active numismatic auctions, coin lots and specialist books. Read-only, no login.

Hosted MCP server `https://api.deamoneta.com/mcp/public`, listed in the official MCP registry as `com.deamoneta/numismatics`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_auctions** (`search.numismatics_list_auctions.get`): List ordinary numismatic auctions with active lots. Returns auction IDs, names and catalogue links.
- **search_lots** (`search.numismatics_search_lots.search`): Find active coin or medal lots by catalogue keywords, e.g. Augustus. Up to eight matches. Use returned IDs with get_lot.
- **search_books** (`search.numismatics_search_books.search`): Find available numismatic books by title, author or ISBN. Up to eight matches with shop links and prices in EUR.
