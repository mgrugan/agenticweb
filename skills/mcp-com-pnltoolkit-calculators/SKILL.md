# PNL Toolkit

Eight free investment and trading calculators with PNG charts and editable result links.

Hosted MCP server `https://pnltoolkit.com/mcp`, listed in the official MCP registry as `com.pnltoolkit/calculators`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **historical_return** (`tools.calculators_historical_return.get`): Historical investing. Value a single historical purchase using installed monthly closes. Use a USD budget or historical units, total or price return, and an optional benchmark. Returns dated coverage and sources. Returns numbers, assumptions, an editable link, share page and PNG.
- **dca_backtest** (`tools.calculators_dca_backtest.get`): Historical investing. Backtest recurring purchases at month-end. The monthly field is USD per purchase, frequency is 1, 3 or 12 months. Uses installed monthly closes and returns dated coverage and sources. Daily historical fills are unavailable. Returns numbers, assumptions, an editable link, share page and PNG.
- **compound_interest** (`tools.calculators_compound_interest.get`): Account growth. Project an account with monthly deposits, assumed gross annual return, fees, inflation and annual deposit increases. Uses USD and whole years. Returns numbers, assumptions, an editable link, share page and PNG.
- **daily_growth_scenario** (`tools.calculators_daily_growth_scenario.get`): Account growth. Illustrate daily end-of-day deposits between two inclusive calendar dates under an assumed effective annual return. Optionally stress the account with a one-time loss. No historical prices or ticker. Returns numbers, assumptions, an editable link, share page and PNG.
- **savings_goal** (`tools.calculators_savings_goal.get`): Account growth. Solve for the constant monthly USD deposit needed to reach a target in today’s dollars. Specify years, return, inflation, fees and deposit timing. Returns numbers, assumptions, an editable link, share page and PNG.
- **gbp_investment_return** (`tools.calculators_gbp_investment_return.get`): Account growth. Calculate an unhedged USD investment’s return in GBP. Supply an opening GBP budget, the whole-period USD return in percent and entry/exit exchange rates in USD per GBP. Optional FX fees are percentages on each conversion. Uses illustrative or supplied rates. Returns numbers, assumptions, an editable link, share page and PNG.
