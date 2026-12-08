# Feel tokenized stocks

Live buy and sell prices of tokenized US stocks compared across issuers and chains. Read-only.

Hosted MCP server `https://api.feel.cash/mcp`, listed in the official MCP registry as `cash.feel/tokenized-stocks`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search tokenized stocks** (`tools.tokenized_stocks_search_tokenized_stocks.search`): Find US stocks and funds that trade on-chain by ticker, company name or token symbol. Without a query, the largest market cap first. Each result has its share price, issuers, chains, liquidity, 24h volume and the best token to buy and sell at each size.
- **Tokenized stock issuers compared** (`tools.tokenized_stocks_list_tokenized_stock_issuers.get`): The issuers of tokenized stocks (Coinbase, Robinhood, xStocks, Backpack, Ondo, bStocks) from their own documents: the legal entity, what a holder owns, what backs the tokens and who proves it, redemption, dividends, fees, excluded countries, and the value, volume and holders on-chain, with sources.
