# FPL Cat

Fantasy Premier League tools: rate a team, captains, player points, fixtures, injuries. No login.

Hosted MCP server `https://fplcat.com/mcp`, listed in the official MCP registry as `com.fplcat/fpl-cat`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **FPL captain picks** (`tools.fpl_cat_captain_options.get`): Use this when the user asks who to captain in Fantasy Premier League: 'who should I captain?', 'best captain for GW7?', 'Haaland or Saka for captain?', 'differential captain?'. No team ID needed: without one it gives the best captains in the whole game by the FPL Cat model's predicted points next gameweek, so call it straight away rather than asking. If the user has given their team ID earlier in this conversation, pass it as team to get the best captains from their own squad.
