# Celebex

Search and price 600+ X creators in AI, crypto and tech; plan a sponsored post campaign by budget.

Hosted MCP server `https://celebex.notpeople.ai/mcp`, listed in the official MCP registry as `ai.notpeople/celebex`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Filter codes** (`shopping.celebex_celebex_refs.get`): Codes for the filters: categories, markets, tags, countries, languages and brand audiences. Pass codes (not labels) to category / market / tag / country / audience. An audience expands into its categories and tags.
- **Search creators** (`shopping.celebex_celebex_catalogue.get`): The open Celebex showcase: search and filters, like /celebs. q is a substring of name, handle, bio, feed topics or tags. categories / markets / countries take codes from celebex_refs (any of the listed). countries: the account has at least 10% of its audience there — audience geography is known for few accounts, so this filter drops everyone without data. max_price_usd: the creator has a service at or under this price. Page through with offset while offset + returned < total.
