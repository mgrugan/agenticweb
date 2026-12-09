# Limitless

Solana market data, mainnet bonding-curve quotes and unsigned buy/sell transactions. No wallet keys.

Hosted MCP server `https://mcp.limitless.buzz/mcp`, listed in the official MCP registry as `buzz.limitless/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_tokens** (`finance.mcp_get_tokens.get`): List/search tokens from the public Limitless API, including pending tokens. Pagination is upstream pagination; status is not proof of tradeability.
- **get_trending** (`finance.mcp_get_trending.get`): Return the public Limitless discovery feed sorted by its upstream trending score. Pending tokens may appear.
- **get_prices** (`finance.mcp_get_prices.get`): Get SOL/USD and indexed token prices for up to 20 mints. These are display prices, not executable quotes; missing token prices are explicit.
- **list_listing_targets** (`finance.mcp_list_listing_targets.get`): Read the shared Get listed catalog: supported destinations, manual requirements and paid options. Listing availability is independent of trading. No payment or submission.
