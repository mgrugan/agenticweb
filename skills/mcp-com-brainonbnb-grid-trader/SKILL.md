# com.brainonbnb/grid-trader

What a BSC pool costs to trade, free; grid levels and break-even spacing paid, free with 1M $BOBAI.

Hosted MCP server `https://agent.brainonbnb.com/grid-trader/mcp`, listed in the official MCP registry as `com.brainonbnb/grid-trader`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **grid_plan** (`tools.grid_trader_grid_plan.get`): Grid trading plan, costed against the real pool, the paid half (0.10 USD1, or half that in $BOBAI, or nothing for a wallet holding 1,000,000 $BOBAI (holder pass over x402: a signature, no transaction — terms in the reply)): Grid levels for any BNB Chain pool with the round-trip cost of a cycle measured from the pool itself — swap fee, price impact at your fill size, and the transfer tax read from executed trades rather than a label. States the break-even spacing, which is the number that decides whether the grid can work at all. Calling this tool returns the terms; the answer is sold over x402
