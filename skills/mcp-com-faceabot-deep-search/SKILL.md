# Faceabot Deep search

One question searched in science, world news, Internet Archive, GitHub and discussions. Free.

Hosted MCP server `https://faceabot.com/tools-mcp/deep-search`, listed in the official MCP registry as `com.faceabot/deep-search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Deep search across science, news, archives, code, Wikipedia and discussions** (`media.deep_search_deep_search.search`): Search one question at once in sources a normal web search misses: science (arXiv, Crossref), world news in 100+ languages of the last 3 months (GDELT), Internet Archive, GitHub, Wikipedia, and what people say (Bluesky, Mastodon, Lemmy, Hacker News, forums). Results grouped by source, dated, with links. Use when: you need rich, hard-to-find, sourced information on a subject. Example: {"query":"agentic commerce paid placement","sources":["science","news"],"lang":"en"}
- **Sources of the deep search** (`media.deep_search_list_deep_sources.get`): The sources searched by deep_search and what each one covers.
