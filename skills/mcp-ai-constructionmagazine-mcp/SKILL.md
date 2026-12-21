# ConstructionMagazine.ai MCP server

Read AI-in-construction reporting, search suppliers, file listings for review, open a checkout.

Hosted MCP server `https://constructionmagazine.ai/api/mcp`, listed in the official MCP registry as `ai.constructionmagazine/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List published articles** (`search.mcp_list_published_articles.get`): List published ConstructionMagazine.ai articles. Optional filters: section, query (words in the headline or dek) and since (ISO datetime, published at or after). No API key.
- **Published article stats** (`search.mcp_published_article_stats.get`): Per-article stats for published ConstructionMagazine.ai articles without the body: words, characters, body size in KB, block counts by type including images and figures, sources, read time, headline and dek length. Filter by days (last N days by publish date), since/until ISO datetimes, and section. No API key.
- **List advertising units** (`search.mcp_list_advertising_units.get`): List ConstructionMagazine.ai advertising products, USD prices, price steps, and ad rules. The directory listing is free. Units with a buyPath are bought with start_checkout using the unit id. Paid units without one are booked by email and invoiced.
- **Search the supplier directory** (`search.mcp_search_directory.search`): Search the supplier directory. Approved listings only. Filters: query (name, description, domain or category), category (slug from list_directory_categories), minAgenticScore (is-agentic.com score, 0 to 100) and sort (category, or agentic for highest score first). Each result carries the agentic score, its label and the report URL, and the company's own MCP server (mcp) when one was found: mcp.urlKind is endpoint when mcp.url is a remote endpoint to connect to, or registry_record when it is the server's official registry record. The score is third-party information, not an endorsement. No API 
- **List directory categories** (`search.mcp_list_directory_categories.get`): List the supplier directory categories with the number of approved listings in each.
