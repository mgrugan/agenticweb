# GBotRanked

Search, compare and score Grok Bot templates, or check any x.ai/bot link. Read-only, no API key.

Hosted MCP server `https://gbotranked.com/api/mcp`, listed in the official MCP registry as `com.gbotranked/gbotranked`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Grok Bot templates** (`search.gbotranked_atlas_search_templates.search`): Search the independent GBotRanked index by text, category, source, decision or minimum score.
- **Get top-ranked templates** (`search.gbotranked_atlas_get_top_templates.get`): Return the highest-scoring indexed templates, optionally within one category.
- **Get recently checked templates** (`search.gbotranked_atlas_get_new_templates.get`): Return templates ordered by their recorded link-check date.
