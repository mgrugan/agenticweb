# Comet Invest ShariahGrade

Ask if a U.S. stock is halal. Verdict, grade, reasoning and SEC filing sources (AAOIFI SS 21).

Hosted MCP server `https://cometinvest.com/mcp`, listed in the official MCP registry as `com.cometinvest/shariahgrade`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the screen** (`finance.shariahgrade_search_stocks.search`): Find stocks in the Comet screen by company name or ticker, optionally filtered by verdict, ShariahGrade, sector or index. Returns up to 50 matches with verdict and grade. Results are ordered alphabetically by ticker, not ranked, and are not recommendations.
- **Screening methodology** (`finance.shariahgrade_get_methodology.get`): Explain how Comet screens a stock: the standard applied, the business-activity screen, the three financial ratios and their limits, how the ShariahGrade letter is assigned, what the Clean Hands Grade is, and where scholars and other screeners differ. Use this to explain a result or the concepts behind Shariah stock screening.
- **Comet Halal 500 constituents** (`finance.shariahgrade_get_halal_500.get`): List constituents of the Comet Halal 500, a rules-based index of the largest U.S. companies that pass the Comet screen, with weights, sector mix and the reconstitution schedule. Returns holdings and rules only; it does not return or imply performance. You cannot invest directly in an index.
