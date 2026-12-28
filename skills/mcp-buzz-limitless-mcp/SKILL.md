# Limitless

Solana market data, mainnet bonding-curve quotes and unsigned buy/sell transactions. No wallet keys.

Hosted MCP server `https://mcp.limitless.buzz/mcp`, listed in the official MCP registry as `buzz.limitless/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search coins** (`finance.mcp_get_tokens.get`): Search and list public Solana coins on Limitless by name, ticker, market cap, volume, or newest (read-only, no wallet needed). Includes pending launches; pagination is upstream and status is not proof of tradeability.
- **What is trending** (`finance.mcp_get_trending.get`): Show trending Solana coins on Limitless right now (read-only, no wallet needed). Returns the public discovery feed sorted by trending score, including pending launches.
- **Check coin prices** (`finance.mcp_get_prices.get`): Check current SOL/USD and display prices for up to 20 Solana coins on Limitless (read-only, no wallet needed). Display prices are indicative, not executable trade quotes.
- **See listing directories** (`finance.mcp_list_listing_targets.get`): Show tracking sites and directories available in Limitless Get listed (read-only, no payment or submission).
