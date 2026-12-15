# com.brainonbnb/bsc-token-preflight

Honeypot and rug-pull check for any BNB Chain token before a trade, measured on chain, free

Hosted MCP server `https://brainonbnb.com/mcp/preflight`, listed in the official MCP registry as `com.brainonbnb/bsc-token-preflight`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Token check before a trade (honeypot, rug, tax)** (`tools.bsc_token_preflight_bsc_token_preflight.get`): START HERE for any BSC token. Honeypot and rug-pull pre-trade check, measured not labelled: can I get in, can I get out again, and what does the trip cost at YOUR size (usd, default 250). Returns gate, the verdict in one word to branch on (stop, weigh or no_known_stop), stop[] (facts that end an automated trade, such as a sell that does not go through) and caution[] (facts to weigh, each with value, line and unit: tax, depth, withdrawable LP, liquidity leaving, holders, insiders selling, owner powers), then the figures: price, best PancakeSwap route, the slippage in bps each side needs from th
- **Full pool scan behind the token check** (`tools.bsc_token_preflight_bsc_pool_scan.get`): The full honeypot / rug-pull / liquidity read behind bsc_token_preflight, every figure and its source. Use it when the preflight's short answer is not enough; for the go/no-go call bsc_token_preflight, for the route pancakeswap_best_route. For ANY BSC token or pool, read live: the real cost per trade size (price impact + swap fee + transfer tax), the USD size that moves the price 1% each way, the transfer tax measured from executed trades (simulated when none, flagged measured:false), sellability, LP burned or withdrawable and who holds it, holders, age, activity, flow (who sold), other venues
