# SpecStream

Live web data engine: 2.18B+ datasets, 1,364 families, Search/Extract/Deep Search API, instant CSV

Hosted MCP server `https://api.specstream.ai/mcp`, listed in the official MCP registry as `ai.specstream/specstream`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a ready list** (`search.specstream_find_ready_list.search`): Search 58.9M+ ready-to-download CSV/Excel datasets (240 categories). Returns row counts, $29/$49/$99/$249 USD pricing, sample URL, and direct Stripe/x402 checkout URL. Add Bearer token or ?tools=all for 100+ live web-extraction tools.
- **Search buyable CSV lists** (`search.specstream_search_buyable_lists.search`): Browse and filter buyable dataset catalogs by family, industry, geo, or tech stack. Returns page paths, row counts, USD price, and checkout URLs.
