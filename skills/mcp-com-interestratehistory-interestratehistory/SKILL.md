# InterestRateHistory.com U.S. Rates & Yield Curves MCP

Historical U.S. mortgage rates, Treasury yield curves, FOMC decisions, SOFR, TIPS & CPI-U.

Hosted MCP server `https://www.interestratehistory.com/mcp`, listed in the official MCP registry as `com.interestratehistory/interestratehistory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_live_interest_rates** (`tools.interestratehistory_get_live_interest_rates.get`): Latest readings, Treasury curve, policy target and archive health.
- **get_treasury_yield_curve** (`tools.interestratehistory_get_treasury_yield_curve.get`): Nominal and TIPS curves with slopes in basis points.
- **get_yield_spreads** (`tools.interestratehistory_get_yield_spreads.get`): Historical spread distribution, inversion periods and chart.
- **get_fomc_rate_history** (`tools.interestratehistory_get_fomc_rate_history.get`): FOMC decisions, most recent first. Optional year and result limit.
- **calculate_mortgage_payment** (`tools.interestratehistory_calculate_mortgage_payment.get`): Fixed-rate principal and interest. Omit ratePct for PMMS.
- **get_all_time_rate_extremes** (`tools.interestratehistory_get_all_time_rate_extremes.get`): Highs and lows with dates and basis-point distances.
