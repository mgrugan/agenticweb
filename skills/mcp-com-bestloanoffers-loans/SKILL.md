# BestLoanOffers

Find the right loan (mortgage, DSCR, hard money, commercial, SBA) and request offers from a broker.

Hosted MCP server `https://bestloanoffers.com/mcp`, listed in the official MCP registry as `com.bestloanoffers/loans`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find loans** (`search.loans_find_loans.search`): Find which of the 76 loan types BestLoanOffers arranges fits what the person wants to do, e.g. "buy a rental with no tax returns", "flip a house", "buy my own building", "SBA loan to buy a business". Returns each match with where it is available and its page. Leave need empty to list every loan type.
