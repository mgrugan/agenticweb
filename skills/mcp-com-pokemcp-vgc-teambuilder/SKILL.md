# VGC Teambuilder

Read-only Pokémon Champions VGC data: legality, usage stats, type analysis and matchup calcs.

Hosted MCP server `https://api.pokemcp.com/mcp`, listed in the official MCP registry as `com.pokemcp/vgc-teambuilder`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List supported formats** (`data.vgc_teambuilder_list_formats.get`): List the Pokémon Champions regulations this connector supports, with each one's id, dates, whether it is current, team rules, number of legal Mega Evolutions and whether usage statistics are available. Use it to find the `format` value other tools accept and to see which format they use by default.
- **Get the most-used Pokémon** (`data.vgc_teambuilder_get_top_usage.get`): Rank the most-used Pokémon in a regulation by the share of ladder teams they appear on, from the most recent month of usage statistics loaded for that regulation (the month itself is not reported; get_usage_trend shows dated history). Use it to see what a team should expect to face. Mega Evolutions are ranked as separate entries.
- **Compare usage between two months** (`data.vgc_teambuilder_get_meta_shifts.get`): Compare a regulation's usage between two months: the biggest risers and fallers, Pokémon that newly reached meaningful usage and Pokémon that dropped out. Use it to see how the metagame changed. Needs at least two months of history.
- **Find rising and falling Pokémon** (`data.vgc_teambuilder_get_usage_momentum.get`): Fit a trend to each Pokémon's monthly usage across a range and list the fastest rising, fastest declining and most volatile. These are descriptive trends, not forecasts. Works best with three or more months of history in the range. With only two (common early in a regulation) it reports the straight change between them, leaves the volatile list empty and says so in `note`. Treat the result as a direction, not a measurement.
