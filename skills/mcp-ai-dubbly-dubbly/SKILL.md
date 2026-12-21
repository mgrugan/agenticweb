# Dubbly

English podcasts in your language: find episodes, dubbed languages, bilingual transcripts.

Hosted MCP server `https://dubbly.ai/api/mcp`, listed in the official MCP registry as `ai.dubbly/dubbly`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search podcasts** (`search.dubbly_search_podcasts.search`): Search English podcasts and episodes by show name, guest or topic. Returns shows (podcast_id) and episodes (episode_id) with links on dubbly.ai and the languages each episode is already dubbed into.
- **List dub languages** (`search.dubbly_list_languages.get`): Languages Dubbly dubs English podcasts into, with their codes.
