# Taiwan Market Recap

Daily Taiwan stock market recap: TAIEX move, stocks and sectors behind it, breadth, turnover.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-market-recap`, listed in the official MCP registry as `com.cubelv/taiwan-market-recap`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get today's market recap** (`finance.taiwan_market_recap_get_market_recap.get`): Answers what happened in the Taiwan stock market today, or on a past trading day, in one call. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-market-recap/): each call names a method and passes its arguments in args.
