# com.brainonbnb/yield-optimizer

Venus supply rates on BNB Chain, free; whether moving pays its gas paid, or free holding 1M $BOBAI.

Hosted MCP server `https://agent.brainonbnb.com/yield-optimizer/mcp`, listed in the official MCP registry as `com.brainonbnb/yield-optimizer`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **venus_supply_rates** (`tools.yield_optimizer_venus_supply_rates.get`): Yield optimisation, the free half: the supply rate of every Venus market on BNB Chain now, read from each market’s contract, best first (the paid answer cross-checks every rate against the market’s own rate model); venus_usdt_rate_pct at the top. The paid half says whether moving YOUR deposit pays for itself.
- **yield_plan** (`tools.yield_optimizer_yield_plan.get`): Venus yield ranking, and whether moving pays for itself, the paid half (0.10 USD1, or half that in $BOBAI, or nothing for a wallet holding 1,000,000 $BOBAI (holder pass over x402: a signature, no transaction — terms in the reply)): Every Venus core-pool market ranked by supply APY, computed from the rate per block and a block time measured against the chain rather than the 10,512,000-blocks-a-year constant most published BSC yield figures still use — which understates these rates by about 6.7x. Cross-checked on the chain: each market's supply rate is re-derived from its borrow rate, utilisatio
