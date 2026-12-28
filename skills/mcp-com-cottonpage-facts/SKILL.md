# CottonPage book prices and facts

What it costs to print a book today, what bookstores pay, cover sizes and book-tool comparisons.

Hosted MCP server `https://cottonpage.com/api/mcp`, listed in the official MCP registry as `com.cottonpage/facts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About CottonPage** (`media.facts_get_company_facts.get`): Return authoritative, dated facts about CottonPage (legal entity Infinite Library SAS, SIREN, VAT, D-U-N-S, headquarters, founder, program memberships, AI training policy, and contact channels).
- **Plans and prices** (`media.facts_get_pricing.get`): Return current CottonPage prices in US dollars: memberships (Free, Pro, Studio, Publisher), one-time book packages, the printed-book gift, one book’s clean files, credit packs, publishing to bookstores, and the books written with you. Printed copies are priced by their own tool.
- **Compare book tools** (`media.facts_compare_book_tools.get`): Retrieve CottonPage sourced comparisons against ghostwriters, Atticus, Vellum, Sudowrite, Squibler, Scrivener, Reedsy, Storyworth, Remento, Lulu, KDP, IngramSpark, and more. Omit slug to list all comparisons.
