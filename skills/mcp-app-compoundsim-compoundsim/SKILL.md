# compoundsim

Compound interest and Monte Carlo simulators for investing, retirement and past asset returns.

Hosted MCP server `https://compoundsim.app/mcp`, listed in the official MCP registry as `app.compoundsim/compoundsim`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compound interest at a fixed rate** (`tools.compoundsim_simulate_fixed_rate.get`): Deterministic compound growth of monthly contributions (plus an optional starting sum) at a fixed annual return. Returns contributions, gains and total by year, and a compoundsim.app url. Use simulate_portfolio for the range of outcomes of real assets.
- **Past annualised returns of assets** (`tools.compoundsim_get_asset_returns.get`): Annualised past returns of the assets compoundsim simulates, over the last 5, 10 or 20 years, all the data, or a calendar span: total return with dividends reinvested, price return, the dividends' share, volatility, and the return after US inflation (in USD) or the exchange rate's share of the return (in another currency).
