# DCA Simulator

Backtest dollar-cost averaging with real daily prices: stocks, ETFs, gold, silver and crypto.

Hosted MCP server `https://dcasimulator.com/mcp/`, listed in the official MCP registry as `com.dcasimulator/backtest`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Assets with price history** (`finance.backtest_list_dca_assets.get`): Every asset the DCA backtest covers (index ETFs, US stocks, gold, silver, crypto) with its first and last price date and latest USD price.
