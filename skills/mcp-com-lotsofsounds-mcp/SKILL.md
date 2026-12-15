# Lots of Sounds

CC0 sound effects API for AI agents — search, preview, and download via MCP.

Hosted MCP server `https://api.lotsofsounds.com/mcp`, listed in the official MCP registry as `com.lotsofsounds/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse free sample sounds** (`search.mcp_browse_samples.get`): Return a few curated free CC0 sample sounds. No account is required. To find a specific sound, use search_sounds: it also works with no key.
- **Search sound effects** (`search.mcp_search_sounds.search`): Search more than 18,000 CC0 sound effects (free for commercial use, no credit) by keyword, tags, category, and duration. Works with no API key: up to 12 results with preview links. With a Pro API key: up to 100 results a page, paging, and download_sound. Each word in the query must match the sound name, description or a tag, so use short keywords and narrow the search with tags or max_duration. Results include timing (onset, peak and tail in milliseconds) and loudness (LUFS and true peak) when the sound has been analysed.
