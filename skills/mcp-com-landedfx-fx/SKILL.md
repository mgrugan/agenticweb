# LandedFX

All-in FX quotes and routes between 25 local currencies and stablecoins, after every fee.

Hosted MCP server `https://api.landedfx.com/mcp`, listed in the official MCP registry as `com.landedfx/fx`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Coverage and live rates** (`tools.fx_list_currencies.get`): Without `code`: every covered local currency with its rails. With `code` (e.g. "NGN"): the live mid rate against USDT and the payment rails available.
- **Cost of every corridor** (`tools.fx_market_overview.get`): The live all-in cost to buy and sell USDT in every covered currency at a standard size, for benchmarking corridors. With `code`, returns that corridor's history instead.
- **Swappable assets** (`tools.fx_list_swap_assets.get`): Tokens and chains the swap layer routes, as asset keys like "USDC:sol".
- **Naira futures and options** (`tools.fx_naira_derivatives.get`): The cNGN index, futures curve and options chain on Numo: what the market prices the naira at for future dates.
- **Naira risk today** (`tools.fx_naira_risk.get`): The naira risk watchdog: calm, watch or step_aside, with reasons, market signals (24-hour move, street premium over the official index, futures-implied fall) and the recent headlines TypeSafe Jev judged. The Carry vault steps out of naira exposure at step_aside.
- **Search the LandedFX docs** (`tools.fx_search_docs.search`): Search the LandedFX documentation and API reference. Returns the most relevant sections with links. Use for integration questions: auth, notation, errors, guides, endpoints.
