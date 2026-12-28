# Charleston Locksmith

Read-only search and full text of the articles and website pages of Charleston Locksmith.

Hosted MCP server `https://agents.charlestonlocksmithpro.com/mcp`, listed in the official MCP registry as `com.charlestonlocksmithpro/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Charleston Locksmith** (`search.mcp_search_site.search`): Find articles and website pages of Charleston Locksmith by words or a short question. Returns the best matches first, each with its title, summary, public address and the slug or path to read it in full. Start here when you have a question; use list_articles or list_topics to browse.
- **List articles** (`search.mcp_list_articles.get`): List the articles of Charleston Locksmith, newest first, with title, summary, dates and public address. Can be limited to one topic or one tag. Use it to browse or to see what is new; use search_site when you have a question.
- **List topics** (`search.mcp_list_topics.get`): List the topics that the articles of Charleston Locksmith cover, each with its description and the number of articles. Use it to see what the articles are about, and to get a topic for list_articles.
- **Facts about Charleston Locksmith** (`search.mcp_get_business_info.get`): Return the facts people ask for first about Charleston Locksmith: address, opening hours, phone number, email address, contact page, how to book, services and prices. Use it for these questions before search_site. What it does not hold is named in notHere.
