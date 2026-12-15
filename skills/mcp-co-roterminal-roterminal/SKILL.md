# RoTerminal

Live Roblox charts, game research, prototype briefs and connected analytics with role-based access.

Hosted MCP server `https://roterminal.co/mcp`, listed in the official MCP registry as `co.roterminal/roterminal`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a game** (`data.roterminal_search.search`): Find Roblox games by name: up to 8 matches with their universe id, developer, genre and players now, the most played first.
- **Rising** (`data.roterminal_rising.get`): The Roblox games gaining players fastest, against a day ago (range 24h) or a week ago (range 7d), each with its players now and then, the change, genre, when it came out and a line of its players. Optionally one genre.
- **Most played** (`data.roterminal_top.get`): A ranked list of Roblox games now. most_played: the most players right now. new: the most played games that came out in the last 30 days. Optionally one genre.
- **RoTerminal 100** (`data.roterminal_hundred.get`): The RoTerminal 100: RoTerminal’s weekly chart of Roblox’s 100 biggest games, Monday to Sunday in New York, out every Monday at 9 AM New York and never re-ranked. Games rank by units, and a unit is an hour of play: a game’s units are the average of its hours played and its visits counted at a quarter hour each, with visits counting up to 30 for each hour played; a game charts at 250,000 units or more. Each game: its place, units, visits, hours played, last week’s place (null when new), best place, weeks on it and weeks at #1; and the week’s awards (No. 1, top debut, biggest gainer, biggest clim
