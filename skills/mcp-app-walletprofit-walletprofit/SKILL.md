# WalletProfit

Analyse crypto wallets (EVM, Solana, Bitcoin) and compare DeFi lending, borrowing and pool rates.

Hosted MCP server `https://walletprofit.app/mcp`, listed in the official MCP registry as `app.walletprofit/walletprofit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current rates on a DeFi venue** (`finance.walletprofit_get_venue_rates.get`): Today's rates on one venue, as its walletprofit.app page ranks them: lending (supply APY, by asset class), borrowing costs, isolated borrow markets, and liquidity pools (fee APR, TVL, 24h volume). Lending rates on feed-driven venues are the lowest of recent readings; each table names the window it shows. Updated daily.
- **Market prices** (`finance.walletprofit_get_market_prices.get`): BTC, ETH and SOL, the S&P 500 and Nasdaq, the US 10-year yield, gold, Brent crude, EUR/USD and USD/CNY, with their change over the last hour and day. Read once a minute.
