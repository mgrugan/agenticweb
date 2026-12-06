# com.petabloom/podcasts

An MCP server that provides tools to discover and retrieve podcast episodes transcripts.

Hosted MCP server `https://podcasts.petabloom.com/mcp`, listed in the official MCP registry as `com.petabloom/podcasts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Latest Episodes** (`media.podcasts_get_latest_episodes.get`): Return the most recent transcript-ready episodes across the full podcast catalog.
- **Search Episodes by Topic** (`media.podcasts_search_episodes_by_topic.search`): Semantic topic search across the podcast catalog. Unlike `search_episodes` (which does lexical/keyword matching), this tool understands meaning: a query for 'AI safety' will match episodes about 'AI alignment', 'AGI risk', or 'frontier model evaluation' even if they don't contain the exact phrase. Returns ranked episodes with the matched topic phrases so you can explain *why* each result is relevant before fetching the transcript. Best for conceptual or thematic queries — use `search_episodes` instead when the user is looking for a specific person, product, or verbatim phrase.
