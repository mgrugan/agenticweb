# com.boothcheck/boothcheck

Company facts from SEC filings, and the profit growth or return on equity a share price implies.

Hosted MCP server `https://boothcheck.com/api/mcp`, listed in the official MCP registry as `com.boothcheck/boothcheck`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Discover companies across filings** (`shopping.boothcheck_discover_filings.get`): Keyword search across companies: SEC full-text search over the newest annual reports (10-K, 20-F, 40-F) of every filer. Use it to find which companies mention a topic, and use the words a filing would use: every word of the question has to appear, and words are matched, not meaning. It returns up to 25 listed companies, each with its filing and SEC link. These are filings that hold the words, not quoted sentences, and a company that is not listed may still say the same in other words.
- **Coverage list** (`shopping.boothcheck_list_coverage.get`): How many companies the site covers, and the list of those with a record of what the share price implies. The site has pages for about 2,800 US-listed companies (the companies field gives the count); the list, 100 a page, holds the about 2,000 with a record, how each was worked out (for the whole company, by segment, as a bank, as a property trust) and the date of its price. A record does not always give a figure that can be shown. The list is made anew once an hour.
