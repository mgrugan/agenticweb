# CapitalSnitch

SEC insider trades, Congress trades, 13F funds, earnings and 8-K filings for AI, with SEC links.

Hosted MCP server `https://capitalsnitch.com/mcp`, listed in the official MCP registry as `com.capitalsnitch/insider-trading`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Market-wide insider buying scan** (`tools.insider_trading_find_insider_buying.search`): Scan ALL U.S. companies for insider open-market PURCHASES — the strongest insider signal. Ranks companies by total value bought, number of distinct insiders buying ('cluster buying'), or recency. Use for 'which insiders are buying right now?', 'CEO purchases this month', 'companies where 3+ insiders bought'.
- **Find a company / ticker** (`tools.insider_trading_search_companies.search`): Look up tickers and official company names (with SEC CIK) from recent insider filings. Use when the user names a company but not its ticker, or a ticker returns no results.
- **Data coverage and freshness** (`tools.insider_trading_get_data_status.get`): Report what data CapitalSnitch covers, how fresh it is, update schedule, sources, and known limitations. Use when asked 'how current is this?', 'what data do you have?', or before making time-sensitive claims.
