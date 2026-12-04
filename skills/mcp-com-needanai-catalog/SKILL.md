# NeedAnAI — AI tool catalogue

Search, compare and watch 15,000+ AI tools: pricing, alternatives, liveness. Free, no auth.

Hosted MCP server `https://mcp.needanai.com/mcp`, listed in the official MCP registry as `com.needanai/catalog`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI tools** (`search.catalog_search_tools.search`): Search the NeedAnAI catalogue of 15,000+ AI tools by free text, pricing model, category or task. Returns ranked hits with pricing, status, freshness (when the site was last confirmed alive) and canonical URLs, plus facet counts, a separate, labelled sponsored block and a separate "fromNeedAnAI" block of the tools and services NeedAnAI runs itself (not paid placements). Use list_taxonomy for valid category and task slugs.
- **List categories or tasks** (`search.catalog_list_taxonomy.get`): All category or task slugs with names and live tool counts. Use the slugs as filters for search_tools and recommend_for_task.
- **Search articles** (`search.catalog_search_articles.search`): Search 660+ editorial articles (reviews, comparisons, alternatives round-ups, guides) by keywords and optional category.
