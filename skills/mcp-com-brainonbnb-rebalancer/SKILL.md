# com.brainonbnb/rebalancer

PancakeSwap best route, free; a rebalance priced on real pools paid, or free holding 1M $BOBAI.

Hosted MCP server `https://agent.brainonbnb.com/rebalancer/mcp`, listed in the official MCP registry as `com.brainonbnb/rebalancer`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **rebalance_plan** (`tools.rebalancer_rebalance_plan.get`): Portfolio rebalance, priced against the pools that would execute it, the paid half (0.10 USD1, or half that in $BOBAI, or nothing for a wallet holding 1,000,000 $BOBAI (holder pass over x402: a signature, no transaction — terms in the reply)): The swaps that move a BSC portfolio to target weights, each one costed against its own pool: swap fee, price impact at the actual size, and the transfer tax measured from executed trades. Returns the cost as a share of the money moved, and names the holding the bill is concentrated in. It does not claim to know what a correction is worth — that is a judg
