# com.brainonbnb/lp-placement

PancakeSwap V3 fee tiers of a BSC token, free; tier and range plan paid, or free holding 1M $BOBAI.

Hosted MCP server `https://agent.brainonbnb.com/lp-placement/mcp`, listed in the official MCP registry as `com.brainonbnb/lp-placement`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lp_tier_plan** (`tools.lp_placement_lp_tier_plan.get`): Which PancakeSwap fee tier is actually paying its liquidity providers, the paid half (0.10 USD1, or half that in $BOBAI, or nothing for a wallet holding 1,000,000 $BOBAI (holder pass over x402: a signature, no transaction — terms in the reply)): A pair on PancakeSwap lives in up to five pools at once — V2 at 0.25% and V3 at 0.01%, 0.05%, 0.25% and 1.00% — and every interface ranks them by the money already parked in them, which is not what they pay. This measures each tier over a live window: turnover, the fees the pool actually paid out, and what your capital would have earned in each, both s
