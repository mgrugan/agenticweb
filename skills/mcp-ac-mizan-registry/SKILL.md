# Mizan

Player ban records from 560+ game community ban lists, with Steam's own bans. Reads need no key.

Hosted MCP server `https://mizan.ac/mcp`, listed in the official MCP registry as `ac.mizan/registry`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the ban lists Mizan reads** (`tools.registry_list_sources.get`): List the ban lists Mizan reads, largest first: each list's name, who issues its bans, the games it covers, its bans and how many are in force, and whether Mizan is still reading it. Filter by game key or by part of the name.
- **The registry's size** (`tools.registry_registry_stats.get`): The size of Mizan's registry: how many ban lists it reads, the bans on them, how many are in force, and the same counts for each game.
- **Search Mizan's docs** (`tools.registry_search_docs.search`): Search mizan.ac's public pages for how Mizan works: the anti-cheat and its server module, the ban registry and its API, RCON tools, the Discord bot, pricing, disputes and false flags, privacy, terms and the changelog. Returns the most relevant passages, each with its page's link. It holds no player records: use lookup_player for a player.
