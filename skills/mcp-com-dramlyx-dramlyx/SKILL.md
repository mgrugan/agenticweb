# Dramlyx

Search the Dramlyx library of vertical short dramas and get links that open episode 1.

Hosted MCP server `https://dramlyx.com/mcp`, listed in the official MCP registry as `com.dramlyx/dramlyx`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Dramlyx short dramas** (`search.dramlyx_search_dramas.search`): Use this when the user wants to find short dramas on Dramlyx by title, plot, trope, mood or genre, or asks where to watch a particular short drama. Not for downloading videos, questions about a Dramlyx account, or films and TV shows outside Dramlyx. Returns up to 10 vertical AI short dramas, each with the number of episodes, how many are free (for a drama with vip true, only those episodes are free, even after signing in), whether it is completed, genres, a one- or two-sentence intro from the synopsis and a url that opens episode 1 on dramlyx.com. The matched field is true when every result ma
