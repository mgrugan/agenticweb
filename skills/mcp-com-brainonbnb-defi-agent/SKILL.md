# com.brainonbnb/defi-agent

PancakeSwap V3 range check for any position, free; re-centre plan paid, or free holding 1M $BOBAI.

Hosted MCP server `https://agent.brainonbnb.com/defi-agent/mcp`, listed in the official MCP registry as `com.brainonbnb/defi-agent`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lp_position_look** (`tools.defi_agent_lp_position_look.get`): Rebalancing, the free half: look at a PancakeSwap V3 liquidity position on BNB Chain, read from the chain now — in range or not and how much room is left to each edge, what it holds and is worth in BNB, the fees it is owed and whether collecting them pays for the gas. Give a position id or a wallet that holds one; with neither, it reads the position this agent runs itself (wallet 0xbFAA69233741924eD5b9d5DAA9B4Bf7B84567F0A). Reads only, signs nothing.
- **lp_position_plan** (`tools.defi_agent_lp_position_plan.get`): The DeFi agent, on your position, the paid half (0.10 USD1, or half that in $BOBAI, or nothing for a wallet holding 1,000,000 $BOBAI (holder pass over x402: a signature, no transaction — terms in the reply)): What the agent that runs this project's own PancakeSwap V3 position would decide about yours, from the same code: whether it is in range and how much room is left to each edge, what it holds and is worth in BNB, what it is owed in fees and whether collecting pays for its own gas, whether a re-set is due and in which width — the width that ended the most ahead against simply holding over t
