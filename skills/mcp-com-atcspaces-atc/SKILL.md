# ATC, All Things Crypto

Search and quote every ATC show on X Spaces: crypto, markets and AI talk, with speakers and links.

Hosted MCP server `https://mcp.atcspaces.com/mcp`, listed in the official MCP registry as `com.atcspaces/atc`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Show info** (`finance.atc_show_info.get`): When ATC is live, who hosts it, the regular panel, how to come on the show, and archive coverage.
- **Search ATC** (`finance.atc_search.search`): Search every ATC show for a topic, project, person or claim. Returns matching show segments (id, title, url). Use fetch with an id for the summary and a transcript excerpt.
- **Search show segments** (`finance.atc_search_segments.search`): Find the moments in ATC shows where a subject was discussed, ranked by relevance, with date, timestamp, speakers, summary and link. Filter by date range or speaker.
- **Search transcripts for exact words** (`finance.atc_search_transcripts.search`): Exact-word search across every ATC transcript line. Returns quotes with speaker, X handle, timestamp, surrounding lines and episode link. Best for 'who said X' and quotes.
- **List episodes** (`finance.atc_list_episodes.get`): List ATC shows, newest first, optionally filtered by date range, tag (e.g. 'btc', 'stablecoins', 'nfts') or speaker.
- **Topic timeline** (`finance.atc_topic_timeline.get`): How a subject came up on ATC over time: every matching segment in date order (oldest first) with what was said, who said it and links. Good for 'how has the show's view on X changed'.
