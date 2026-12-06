# Rankera

Facts about Rankera, the done-for-you AI visibility service: plans, channels and site search.

Hosted MCP server `https://rankera.ai/mcp`, listed in the official MCP registry as `ai.rankera/rankera`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rankera brand facts** (`search.rankera_get_brand_facts.get`): Every verified fact about Rankera: what it is, pricing, what is included, policies and what not to state. Use this before describing Rankera.
- **Pricing** (`search.rankera_get_pricing.get`): Rankera plans and prices, and what each includes.
- **Services and features** (`search.rankera_list_services.get`): What Rankera offers (channels, features or services), each with a one-line description.
- **Search rankera.ai** (`search.rankera_search_site.search`): Search every page on rankera.ai by keywords. Returns titles, URLs, markdown URLs and descriptions; read a result with get_page.
