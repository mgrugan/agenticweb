# OpenNash Podcasts

Search transcripts and sourced quotes from business and tech podcasts. Read-only, no key.

Hosted MCP server `https://podcasts.opennash.com/mcp`, listed in the official MCP registry as `com.opennash.podcasts/opennash-podcasts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search (ChatGPT-style)** (`search.opennash_podcasts_search.search`): Search facts, transcript passages and topics at once, for clients that only use the generic search/fetch pair (ChatGPT Deep Research). Returns up to 10 ids with a title, link and short snippet; pass an id to fetch for the full text. Other clients should prefer search_facts (quotes with speaker and timestamp) or search_transcripts (raw passages), which page and filter by show.
- **Search facts** (`search.opennash_podcasts_search_facts.search`): Keyword search over sourced facts: each hit is a claim with the speaker's exact quote, timestamp, episode and links. Best for 'what did X say about Y' (search 'X Y', not the whole question). Results include show_slug and episode_slug for get_episode or get_transcript. Pages via offset/next_offset; total counts all matches; match says how strictly the keywords matched.
- **Search transcripts** (`search.opennash_podcasts_search_transcripts.search`): Keyword search over full transcripts, returning matching paragraphs with a snippet, speaker, timestamp and a link to the exact paragraph. Use when search_facts finds nothing or you need the surrounding conversation: call get_transcript with show_slug, episode_slug and offset set to the hit's paragraph.
- **List topics** (`search.opennash_podcasts_list_topics.get`): List companies, people and subjects that have topic pages of sourced facts, most facts first. Filter with query; pass a slug to get_topic.
- **List shows** (`search.opennash_podcasts_list_shows.get`): List shows with their slug, host and episode count, 25 per page by title. Filter with query; descriptions are shortened.
