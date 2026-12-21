# Finance Simplified

Public SEC Form 4, 13F, STOCK Act Congress trades, and overlap analytics.

Hosted MCP server `https://getfinancesimplified.com/api/mcp`, listed in the official MCP registry as `com.getfinancesimplified/finance-simplified`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search filings, people, funds and companies** (`finance.finance_simplified_search_filings.search`): Find a company, insider, member of Congress, fund or guide by name, and the latest matching filings. Use it first when you only have a name. Returns entity pages plus recent Form 4 and House PTR lines whose person or asset name matches.
- **Insider open-market buys and sells (Form 4)** (`finance.finance_simplified_insider_buys.get`): Open-market purchases (code P) or sales (code S) by company officers, directors and 10% owners, newest filing first, from SEC Form 4. Grants, option exercises and tax withholding are not included. Set cluster_only to keep only companies where 2+ different insiders bought in the window.
- **Congress stock trades (House PTRs)** (`finance.finance_simplified_congress_trades.get`): Trades disclosed by members of the US House in periodic transaction reports, newest filing first, with the official PDF link. Amounts are ranges, not exact. Senate trades are shown on the website but are not returned by this tool.
- **A tracked fund's holdings, or which funds hold a stock (13F)** (`finance.finance_simplified_fund_holdings.get`): Pass `fund` (id or name, e.g. 'berkshire') for that fund's largest positions and sector mix from its latest 13F, or pass `ticker` for the tracked funds that hold it. About 39 hedge funds, investors, sovereign and pension funds are tracked. 13F shows long US positions at quarter end only.
- **What tracked funds bought and sold last quarter (13F)** (`finance.finance_simplified_fund_changes.get`): New, added, trimmed and exited positions between a fund's last two 13F filings. Pass `fund` for one fund, `ticker` for the funds that moved in a stock, or neither for the stocks most tracked funds bought and sold (index giants excluded). Trade values are estimates: change in shares x the quarter-end value per share in the filing.
- **Crypto buys and sells by insiders, Congress and funds** (`finance.finance_simplified_crypto_disclosures.get`): Disclosed buys and sells of crypto-related securities (Bitcoin and Ether ETFs, treasury companies, miners, exchanges, coins) by corporate insiders (Form 4), members of Congress (House PTRs) and tracked funds (13F), with the filing link. Index giants like Vanguard and BlackRock are excluded from fund counts by default.
