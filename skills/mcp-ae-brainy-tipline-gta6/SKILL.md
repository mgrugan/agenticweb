# Tipline: unofficial GTA 6 guide

Unofficial GTA 6 guide: sourced facts on characters, places, vehicles and release times.

Hosted MCP server `https://tipline.brainy.ae/mcp`, listed in the official MCP registry as `ae.brainy.tipline/gta6`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the GTA 6 guide** (`tools.gta6_search_gta6_guide.search`): Search Tipline's sourced notes about Grand Theft Auto VI (characters, places, vehicles, weapons, activities, systems, release info; missions, cheats and collectibles as they are confirmed after launch). Returns short entries, each with its page URL and original sources. Only sourced facts; if nothing matches, the guide doesn't know yet.
- **List guide entries** (`tools.gta6_list_gta6_entries.get`): List every Tipline entry, optionally filtered by type. Returns count and the entries sorted by type and title, each with id, type, title, summary, spoiler flag, updated date and page url (no body or sources: use get_gta6_entry for those).
- **GTA 6 release time by country** (`tools.gta6_gta6_release_times.get`): When Grand Theft Auto VI (out November 19, 2026) unlocked in each country. Returns first_unlock_utc, first_region and regions, each with country, iso code, flag, time_zone, unlock_utc, unlock_local and basis (the rule that applies), plus the rules and sources behind them.
- **GTA 6 cheat codes** (`tools.gta6_get_gta6_cheats.get`): Confirmed Grand Theft Auto VI story-mode cheat codes: name, how to unlock it, and the D-pad sequence (PS5 and Xbox Series X|S), with the source entry. Only codes confirmed by several outlets are listed; there are no online cheats.
- **GTA 6 safe codes** (`tools.gta6_get_gta6_safe_codes.get`): Known Grand Theft Auto VI safe combinations: code, location and how to find it, each with its entry URL and sources.
