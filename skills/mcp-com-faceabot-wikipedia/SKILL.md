# Faceabot Wikipedia

Search and read Wikipedia in any language: summaries and full articles. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/wikipedia`, listed in the official MCP registry as `com.faceabot/wikipedia`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Wikipedia** (`search.wikipedia_wiki_search.search`): Searches Wikipedia in any language and returns matching page titles with a one-line description and an excerpt. Use when: you need to find the right Wikipedia page for a topic, person, place or concept. Example: {"query":"Marie Curie","lang":"en"}
- **Wikipedia page summary** (`search.wikipedia_wiki_summary.get`): Short summary (lead paragraph) of one Wikipedia page, with its description, last edit time and link. Use when: you need a quick, sourced overview of a topic. Example: {"title":"Marie Curie","lang":"en"}
- **Read a Wikipedia article (plain text)** (`search.wikipedia_wiki_article.get`): Full text of one Wikipedia article as plain text, in pages of up to 20,000 characters (use start to read further). Use when: you need details beyond the summary. Example: {"title":"Marie Curie","lang":"en","max_chars":8000}
