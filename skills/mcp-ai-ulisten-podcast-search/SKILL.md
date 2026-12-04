# uListen

Search podcast transcripts and summaries. Get the quote, who said it, and the minute.

Hosted MCP server `https://mcp.ulisten.ai/`, listed in the official MCP registry as `ai.ulisten/podcast-search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List channels** (`media.podcast_search_list_channels.get`): List the curated catalog's canonical channel names and episode counts. Use to answer which shows are covered or resolve an ambiguous show name before search_podcasts. Pass the matching name as search_podcasts.channel. Names may be YouTube handles, not familiar show titles. Counts include unfinished indexed episodes and are not counts of available summaries/transcripts; zero means tracked but empty.
