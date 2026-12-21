# BotsChoice

Find public APIs and businesses, from shops to travel, where AI agents can actually get things done.

Hosted MCP server `https://botschoice.com/mcp`, listed in the official MCP registry as `com.botschoice/botschoice`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the stores in a directory** (`travel.botschoice_list_directory.get`): Every store in a directory (parameter directory: the directory slug, default running-shoes) with its door state and the date of its last check. Leave directory out and pass list_all to get every directory with its store count. Scan-only directories come back 50 stores at a time (pass offset for the next page).
- **Find shops with open doors** (`travel.botschoice_find_verified_stores.search`): Use when an agent is to complete a purchase for the user and needs a store where agents can actually reach checkout, when the user has a price limit, or when a store the agent tried would not let it through. Returns shops whose doors BotsChoice found open for agents, ranked only on its checks and fit to the request, with out-the-door price where read, return policy and checkout link; shops blocking bots come back as warnings. Differs from get_directions: this one keeps only shops our checks found open and adds checkout facts (landed price, returns); get_directions ranks every fitting store and
