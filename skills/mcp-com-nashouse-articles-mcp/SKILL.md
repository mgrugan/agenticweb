# Nas House Articles

Read-only search and full text of Nas House guides: stays, coworking, events and retreats in Dubai.

Hosted MCP server `https://agents.nashouse.com/mcp`, listed in the official MCP registry as `com.nashouse.articles/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Nas House articles** (`search.mcp_search_articles.search`): Find Nas House articles by keywords (for example "day pass price", "garden event capacity", "check-in time"). Returns up to `limit` matching articles with slug, summary, topic, tags, dates and URLs, best match first. Start here; then call get_article with a slug to read one in full.
- **List Nas House article topics** (`search.mcp_list_topics.get`): List every topic (Stay, Membership and coworking, Events, Retreats, Health, Dubai guides) with its description, article count and the slugs and titles of its articles. Use it to browse when you have no keywords, or to pick a topic filter for search_articles.
- **List Nas House article tags** (`search.mcp_list_tags.get`): List every tag used by published articles (for example "Events", "Al Barsha", "first visit"), most used first, with its slug, article count, page URL and the slugs and titles of its articles. Use it to browse when you have no keywords, or to pick a tag filter for search_articles.
