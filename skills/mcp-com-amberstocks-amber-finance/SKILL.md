# Amber Finance

SEC filings, stock-based compensation, cash flow, and valuation data for US companies.

Hosted MCP server `https://amberstocks.com/api/mcp`, listed in the official MCP registry as `com.amberstocks/amber-finance`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **amber_screen_companies** (`finance.amber_finance_amber_screen_companies.get`): Use to filter and rank Nasdaq and NYSE companies by custom financial thresholds (True FCF margin, SBC % of revenue, 4Y share dilution, Reverse DCF implied growth, market cap, sector, or lens). Returns matching tickers with dated fair-value estimates when available.
- **amber_get_lenses** (`finance.amber_finance_amber_get_lenses.get`): Use to list Amber's curated discovery lenses (Cash Machines, Buybacks, Underpriced, Rule of 40, High SBC, Insider Buys, Material Events) or fetch one lens's companies in that lens's own ranking with criteria and canonical links. Omit lens to list all curated lenses.
- **amber_get_sector_benchmarks** (`finance.amber_finance_amber_get_sector_benchmarks.get`): Use to compare a company against its sector medians (True FCF margin, stock-based compensation, 4Y share change, priced-in 10Y revenue growth) or inspect a sector's covered peers. Pass a ticker to place that company against its sector median, or omit both arguments to list every sector.
- **amber_get_recent_signals** (`finance.amber_finance_amber_get_recent_signals.get`): Use to fetch recent high-signal SEC 10-K/10-Q filing prose diffs, Form 8-K material events, and open-market Form 4 insider purchases across the market or for a specific ticker.
