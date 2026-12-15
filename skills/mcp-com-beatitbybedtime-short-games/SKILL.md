# Beat It By Bedtime

Find short video games by nights to beat (45-min sessions), PC deals, Game Pass and save info.

Hosted MCP server `https://beatitbybedtime.com/mcp`, listed in the official MCP registry as `com.beatitbybedtime/short-games`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search games** (`media.short_games_search_games.search`): Search the Beat It By Bedtime catalog of short games by title, platform, length in bedtime nights (~45 min each), price and Game Pass.
- **Beat It This Week** (`media.short_games_list_bedtime_picks.get`): Our Beat It This Week list (formerly Bedtime Picks): games done in about a week of 40–60 minute nights or less, rated 80+, that pass the Tuck-In Test. Best rated first. Same list as beatitbybedtime.com/beat-it-this-week.
- **Current deals** (`media.short_games_list_current_deals.get`): List games currently on sale on PC, biggest discount first.
- **Short games on sale** (`media.short_games_list_short_games_on_sale.get`): Short games (default 5 nights or less) currently on sale, same list as beatitbybedtime.com/short-games-on-sale.
