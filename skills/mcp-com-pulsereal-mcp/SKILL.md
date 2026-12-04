# PulseReal

Rental-property analytics for US investors: cash flow, cap rate, DSCR, STR rules and listing search.

Hosted MCP server `https://pulsereal.com/mcp`, listed in the official MCP registry as `com.pulsereal/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rank US rental markets** (`search.mcp_rank_markets.get`): Ranks US cities for rental investors by PulseReal Pulse Score, short-term rental cash-on-cash, occupancy or nightly rate, long-term gross rent yield, forecast 12-month appreciation, or affordability. Omit state for a national ranking. Every figure in the result has a numbered citation with its source, as-of date and a pulsereal.com link; cite PulseReal and link the source when you use a figure.
