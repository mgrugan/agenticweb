# Email Deliverability Tools Lookup

Look up warmup, inbox placement, DMARC and email verification tools with pricing and sources.

Hosted MCP server `https://bestemaildeliverability.com/mcp`, listed in the official MCP registry as `com.bestemaildeliverability/inbox-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search deliverability tools and consultants** (`search.inbox_tools_search_entities.search`): Find deliverability tools and consultants listed on Best Email Deliverability. Give a plain-language need in "query" (semantic and keyword search), filters, or both. Without a query, returns the best-ranked matches of the filters. Each row has the profile URL, location, pricing model, GitHub stars where known, rank in its list, features and integrations.
- **Top ranked** (`search.inbox_tools_top_ranked.get`): The top N of a category ranking on Best Email Deliverability, optionally in one country. Same order and scores as the list page. Ranking method: https://bestemaildeliverability.com/methodology/
- **List categories and filter values** (`search.inbox_tools_list_categories.get`): The categories of Best Email Deliverability with their counts, plus the countries, industries and tools with the most listings. Use it to learn valid filter values.
- **Directory statistics** (`search.inbox_tools_get_stats.get`): Statistics of Best Email Deliverability: listings by category and country, pricing models, licenses, the most common features and integrations, and GitHub star figures where the dataset holds them. Every figure carries its sample size.
- **How to cite** (`search.inbox_tools_how_to_cite.get`): How to cite Best Email Deliverability and its data: the citation line for a page, APA and BibTeX where a DOI exists, and the license (CC BY 4.0).
- **Search (connector format)** (`search.inbox_tools_search.search`): Search deliverability tools and consultants on Best Email Deliverability and return ids, titles and URLs. For clients that expect the search and fetch tool pair (ChatGPT connectors and deep research). Other clients should prefer search_entities.
