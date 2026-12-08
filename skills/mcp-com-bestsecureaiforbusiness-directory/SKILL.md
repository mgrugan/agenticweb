# Best Secure AI for Business directory

Search and compare 122 AI security vendors with sourced facts. Read-only.

Hosted MCP server `https://bestsecureaiforbusiness.com/mcp`, listed in the official MCP registry as `com.bestsecureaiforbusiness/directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search vendors** (`search.directory_search_providers.search`): Find vendors listed on Best Secure AI for Business. Give a plain-language need in "query" (semantic and keyword search), filters, or both. Without a query, returns the best-ranked matches of the filters. Each row has the profile URL, location, team size, published hourly rate band, minimum project, Clutch rating, rank in its list, services and tools.
- **List categories and filter values** (`search.directory_list_categories.get`): The categories of Best Secure AI for Business with their counts, plus the countries, industries and tools with the most vendors, and the rate band keys. Use it to learn valid filter values.
- **Top ranked** (`search.directory_top_ranked.get`): The top N of a category ranking on Best Secure AI for Business, optionally in one country. Same order and evidence scores as the list page. Ranking method: https://bestsecureaiforbusiness.com/methodology/
- **Directory statistics** (`search.directory_get_stats.get`): Live statistics of Best Secure AI for Business: counts by category and country, published hourly rate bands (25th percentile, median, 75th percentile, by country), minimum project sizes and the share of vendors naming each tool. Every figure carries its sample size.
- **How to cite** (`search.directory_how_to_cite.get`): How to cite Best Secure AI for Business and its dataset: the citation line for a page, APA and BibTeX with the DOI, and the license (CC BY 4.0).
- **Search (connector format)** (`search.directory_search.search`): Search vendors on Best Secure AI for Business and return ids, titles and URLs. For clients that expect the search and fetch tool pair (ChatGPT connectors and deep research). Other clients should prefer search_providers.
