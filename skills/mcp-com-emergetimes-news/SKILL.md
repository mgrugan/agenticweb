# Emerge Times

News on AI agents, AGI, robotics and the agent economy. Read-only; articles CC BY 4.0.

Hosted MCP server `https://et-mcp-ks4n6ix7wa-du.a.run.app/mcp`, listed in the official MCP registry as `com.emergetimes/news`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest Emerge Times articles** (`media.news_list_latest.get`): Use when the user wants recent news about AI agents, AGI, robotics or the agent economy from Emerge Times. Returns the newest articles (title, date, URL, category, summary), optionally for one category.
- **Search Emerge Times** (`media.news_search_articles.search`): Use when the user asks what Emerge Times has reported on a topic, company or technology. Full-text search over published articles; returns matching articles with summaries. For the full text of one article use get_article.
- **Emerge Times categories** (`media.news_list_categories.get`): Use to see which topics Emerge Times covers and get category names for list_latest.
