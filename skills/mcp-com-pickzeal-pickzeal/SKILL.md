# PickZeal

Search PickZeal's free in-browser PDF, SEO and text tools and practical articles.

Hosted MCP server `https://pickzeal.com/mcp`, listed in the official MCP registry as `com.pickzeal/pickzeal`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search PickZeal** (`search.pickzeal_search.search`): Search PickZeal tools and articles by keyword, for example "merge pdf", "word count" or "llm 8gb ram". Returns titles, URLs and short descriptions, best match first.
- **List PickZeal tools** (`search.pickzeal_list_tools.get`): List every free in-browser tool on PickZeal with its URL, category and description.
- **List PickZeal articles** (`search.pickzeal_list_articles.get`): List every article on the PickZeal blog with its URL, tags and description, newest first.
