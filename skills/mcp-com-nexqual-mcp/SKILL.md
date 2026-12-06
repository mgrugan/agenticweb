# Nexqual

US stock quotes, analyst targets, superinvestor 13F, insider buys and earnings from SEC filings

Hosted MCP server `https://mcp.nexqual.com/mcp`, listed in the official MCP registry as `com.nexqual/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Insider trades (Form 4)** (`finance.mcp_get_insider_trades.get`): Insider buys and sells from SEC Form 4 at US companies ~$1B+. Buys: open-market purchases (code P, $250K+; excludes private placements, IPO allocations, ESPP, DRIP), cluster buying flagged. Sells: open-market sales (code S, $1M+) with Rule 10b5-1 plan flag and plan adoption date. Each trade also carries insider_type: routine (traded the stock in the same calendar month in each of the past 3 years), opportunistic (traded every year, no such pattern) or not_enough_history, with the evidence; method of Cohen, Malloy & Pomorski (Journal of Finance, 2012), where opportunistic trades predicted retur
- **Reported earnings** (`finance.mcp_get_earnings_results.get`): Reported EPS and revenue (plus stated guidance) captured from 8-K filings and press releases at publication; US companies ~$300M+ market value (~$10B+ before 28 Oct 2026). Actuals only, no estimates. Omit symbol for the latest across all.
