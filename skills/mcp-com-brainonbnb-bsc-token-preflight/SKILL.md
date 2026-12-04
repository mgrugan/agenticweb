# com.brainonbnb/bsc-token-preflight

Honeypot and rug-pull check for any BNB Chain token before a trade, measured on chain, free

Hosted MCP server `https://brainonbnb.com/mcp/preflight`, listed in the official MCP registry as `com.brainonbnb/bsc-token-preflight`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **bsc_token_preflight** (`tools.bsc_token_preflight_bsc_token_preflight.get`): START HERE for any BSC token. Honeypot and rug-pull pre-trade check, measured not labelled (a token read for the first time takes about 5-15 s - it simulates a buy and a sell on the chain - then about a second while the same block range is cached; give the call a 30 s timeout): For an agent about to trade ANY token on BNB Smart Chain: the check to run before every trade, in one call and at YOUR size. Answers the two questions that matter before signing - can I get in, and can I get out again - and what the trip costs. Returns stop[] (facts that end an automated trade: the sell does not go thro
- **bsc_pool_scan** (`tools.bsc_token_preflight_bsc_pool_scan.get`): The full honeypot / rug-pull / liquidity read behind bsc_token_preflight, every figure and its source. Use it when the preflight’s short answer is not enough (an audit, a dashboard, a second look at one figure); for the go/no-go before a trade call bsc_token_preflight, and for the route alone pancakeswap_best_route. Measure what a trade on BNB Smart Chain would actually cost, for ANY token or pool — before placing it. Reads the pool live from the chain and returns: real cost per trade size (price impact + swap fee + transfer tax together, not the headline slippage a router shows), the USD size
