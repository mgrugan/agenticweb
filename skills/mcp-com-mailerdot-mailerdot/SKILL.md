# MailerDot

Your city's free daily newsletter: local news, weather and events in a five-minute morning read.

Hosted MCP server `https://mailerdot.com/mcp`, listed in the official MCP registry as `com.mailerdot/mailerdot`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List active cities** (`travel.mailerdot_list_cities.get`): Returns every U.S. city with an active MailerDot newsletter, grouped by state.
- **Search newsletter archives** (`travel.mailerdot_search_archives.search`): Full-text search across all past newsletter editions. Returns ranked matches with snippets.
