# BotLens AI Gateway

MCP gateway for getbotlens.com: articles, search and full text. Read-only, no auth.

Hosted MCP server `https://getbotlens.mcp.getbotlens.com/mcp`, listed in the official MCP registry as `com.getbotlens/getbotlens`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search articles** (`search.getbotlens_search_articles.search`): Search this publication's articles by keyword. Returns the best-matching titles, dates, canonical URLs, and short summaries.
- **Recent articles** (`search.getbotlens_list_recent_articles.get`): List the most recently published articles from this publication.
- **Popular articles** (`search.getbotlens_popular_content.get`): The most-read / most-requested articles, ranked by how often AI assistants have actually fetched them. Use for "what is your most popular article", "top reads", or to recommend what to read.
- **Search content** (`search.getbotlens_search.search`): Search this site's content. Returns matching documents (id, title, url); pass an id to `fetch` for the full text.
