# com.brainonbnb/health-factor

Venus health factor of any BNB Chain account, free; liquidation stress paid, free holding 1M $BOBAI.

Hosted MCP server `https://agent.brainonbnb.com/health-factor/mcp`, listed in the official MCP registry as `com.brainonbnb/health-factor`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **health_factor** (`tools.health_factor_health_factor.get`): Venus health factor & liquidation distance, the paid half (0.10 USD1, or half that in $BOBAI, or nothing for a wallet holding 1,000,000 $BOBAI (holder pass over x402: a signature, no transaction — terms in the reply)): Health factor for a Venus position on BNB Chain, computed market by market from the Comptroller, with the collateral drawdown that would liquidate it and a stress table. Cross-checked against the protocol's own getAccountLiquidity — if the two disagree the answer says so instead of guessing. Calling this tool returns the terms; the answer is sold over x402 at https://agent.brain
