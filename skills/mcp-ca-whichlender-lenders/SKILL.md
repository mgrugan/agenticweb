# WhichLender

Find Canadian mortgage lenders by what they publish. Read-only, with sources. No rates.

Hosted MCP server `https://whichlender.ca/mcp`, listed in the official MCP registry as `ca.whichlender/lenders`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find lenders for a deal** (`search.lenders_find_lenders.search`): Lists Canadian mortgage lenders (mostly Ontario private and commercial lenders) whose own published criteria cover a described deal. Give what you know: type of loan, amount, loan-to-value, place, borrower, how the borrower applies, kind of lender. Returns each lender with why it matches, its stated limits, the source page and the day it was checked. Fit means inside the lender’s stated criteria, never an approval. No rates are returned and the order is not a ranking.
- **List financings lenders have published** (`search.lenders_list_published_deals.get`): Lists financings lenders have published about loans they made (amount, type, place, date), newest first, each with its source. Filter by lender, province, city, loan type or amount. A published financing says nothing about how the loan performed.
