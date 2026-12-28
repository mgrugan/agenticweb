# Singularity Weekly podcast

Read-only Singularity Weekly podcast: episodes, show notes, credited sources, audio and RSS.

Hosted MCP server `https://api.geoffreyemerson.ai/mcp`, listed in the official MCP registry as `ai.geoffreyemerson/singularity-weekly`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get podcast info** (`media.singularity_weekly_get_podcast_info.get`): Describe the Singularity Weekly podcast: publisher, website, RSS feed URL, how to subscribe, the source credit, episode count and the latest episode.
- **List episodes** (`media.singularity_weekly_list_episodes.get`): List published Singularity Weekly episodes, newest first, with title, date, duration, summary, credited sources and audio URL. Use limit and offset to page. Optional since and until (YYYY-MM-DD) filter by publish date.
- **Search episodes** (`media.singularity_weekly_search_episodes.search`): Keyword search across published episode titles, show notes and credited sources. Returns the best matches first. Searches published summaries only, never transcripts.
