# RWA LP Pools API & Remote MCP Server

Free RWA LP pools API & MCP: live on-chain tokenized stock yields, dilution audits & simulator.

Hosted MCP server `https://rwalp.app/mcp`, listed in the official MCP registry as `app.rwalp/rwalp-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_stock_lp_pools** (`finance.rwalp_mcp_find_stock_lp_pools.search`): Search and rank live on-chain tokenized stock & ETF liquidity pools across Ethereum, Solana, Base, BSC, and Robinhood Chain with Net LP Fees (after on-chain protocol fee switches), active concentration (activeConc), and AMM mechanism classification.
- **inspect_pool_risks** (`finance.rwalp_mcp_inspect_pool_risks.get`): Audit protocol fee tax, active liquidity dilution (activeConc), Aero ve(3,3) gauge staking share, LVR fee-tier buffer, and Metric adverse-selection markout for a specific pool (chain + pool_id), top pools of a ticker, or top 3 pools by TVL when omitted.
- **get_rwa_market_summary** (`finance.rwalp_mcp_get_rwa_market_summary.get`): Get the live cross-chain macro summary of tokenized stocks & ETFs across Ethereum, Solana, Base, BSC, and Robinhood Chain: total TVL, 24h swap volume, 24h & 7d Net LP Fees, mechanism breakdown, and top stocks.
