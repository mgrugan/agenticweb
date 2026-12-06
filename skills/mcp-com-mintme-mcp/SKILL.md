# MintMe

MintMe exchange data (markets, prices, order books, trades, tokens) and free token creation links.

Hosted MCP server `https://mintme.com/mcp`, listed in the official MCP registry as `com.mintme/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Markets** (`data.mcp_get_markets.get`): All MintMe markets with 24 h data: last price, best bid and ask, base and quote volume, estimated USD volume, change, high and low. Sorted by 24 h USD volume, highest first. traded_only=true returns only markets with trades in the last 24 h. Paginated; next_offset is null on the last page.
- **Assets** (`data.mcp_get_assets.get`): Cryptocurrencies and deployed tokens on MintMe with deposit/withdraw status, minimum withdrawal, maker/taker fees, and for tokens the blockchain (type_of_token) and contract address. Filter by symbols, or page through the full list (about 2000 entries).
- **Search tokens** (`data.mcp_search_tokens.search`): Find MintMe tokens whose name starts with the query (up to 10, by name). Also finds tokens not deployed to a blockchain. Returns deployment status, blockchains, Telegram and Discord links and the token page.
