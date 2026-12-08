# Glitchwire News

Search and read Glitchwire's independent tech news: AI, crypto, science, gadgets, policy.

Hosted MCP server `https://glitchwire.com/mcp`, listed in the official MCP registry as `com.glitchwire/news`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_news** (`finance.news_search_news.search`): Search Glitchwire's full article archive (title + excerpt, newest first). Returns matching articles with title, url, markdown_url, excerpt, categories, date, author.
- **latest_news** (`finance.news_latest_news.get`): Get Glitchwire's most recent articles, optionally filtered by category.
- **search** (`finance.news_search.search`): Search Glitchwire's technology news archive. Returns results as {results:[{id,title,url}]}; pass an id to fetch for the full article.
