# CON, Central Operating Network

Solana launch records and memecoin checks against devs, wallets and flags. Information only.

Hosted MCP server `https://www.centralonet.com/mcp`, listed in the official MCP registry as `com.centralonet/con`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Solana Launch Index** (`tools.con_launch_index.get`): The CON Launch Index: per day, Solana coins rated by CON and the share that stood 70 % or more lower one hour later, overall, per risk class and per finding. Without a date: the latest day and the last 14 days.
- **Public rating log** (`tools.con_rating_log.get`): State of CON's hash-chained public rating log: closing hash per day, entries, and how High ratings fared one hour later (misses included). With the link to the verify script.
- **CON systems** (`tools.con_list_systems.get`): The six systems behind every CON check, one line each, with their pages.
