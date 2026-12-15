# CON, Central Operating Network

Solana memecoin checks, launch records, case files and network signals for AI agents.

Hosted MCP server `https://www.centralonet.com/mcp`, listed in the official MCP registry as `com.centralonet/con`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Solana Launch Index** (`tools.con_launch_index.get`): The CON Launch Index: per day, Solana coins rated by CON and the share that stood 70 % or more lower one hour later, overall, per risk class and per finding. Without a date: the latest day and the last 14 days.
- **Network day briefs** (`tools.con_daily_brief.get`): The network's day briefs of the last 7 days: coins rated, share that fell 70 % or more within an hour, new case files, the flag that held up best. A look back, not a forecast.
- **Weekly Rug Report** (`tools.con_rug_report.get`): CON's weekly Rug Report: what fell that week and which flags showed before. Without a date: the list of issues and the latest one.
- **Public rating log** (`tools.con_rating_log.get`): State of CON's hash-chained public rating log: closing hash per day, entries, and how High ratings fared one hour later (misses included). With the link to the verify script.
- **CON systems** (`tools.con_list_systems.get`): The six systems behind every CON check with their capabilities, and for each capability the MCP tools that reach it. Start here to find the right tool.
