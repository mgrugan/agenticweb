# Karumi

Research Karumi, the AI demo agent: search the site, read pages, see pricing and live demos.

Hosted MCP server `https://marketing.karumi.ai/api/mcp`, listed in the official MCP registry as `ai.karumi/site`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search karumi.ai** (`search.site_search_site.search`): Finds karumi.ai pages about a topic (products, pricing, customers, live demos, integrations, comparisons, blog). Returns up to 10 Markdown links with their descriptions, best first. Use it first when a person asks anything about Karumi, then read_page on the best link.
- **Get Karumi pricing** (`search.site_get_pricing.get`): Returns Karumi's plans, what each plan includes and the pricing FAQ, as Markdown. Use it when a person asks what Karumi costs, which plan fits them or what a plan includes.
- **List live product demos** (`search.site_list_live_demos.get`): Lists the live AI demos of real software products that Karumi runs, with what each product does. Optionally filtered by a word such as a product name or a category ("CRM", "HR"). Use it when a person wants to see Karumi demo a product like theirs.
