# Gearlist

Free, source-checked directory of AI agent tools, MCP servers and skills, with read-only search.

Hosted MCP server `https://gearlist.build/mcp`, listed in the official MCP registry as `build.gearlist/gearlist`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Gearlist** (`search.gearlist_search_gear.search`): Search the Gearlist catalog of source-checked AI agent tools, MCP servers and skills. Matches words in the name, category, description, audience and access notes, best match first. Each result includes its access notes, which you should show the human. Entries are documentation-checked only, not installed or audited.
- **List Gearlist categories** (`search.gearlist_list_categories.get`): List the Gearlist categories with the number of entries in each.
- **List Gearlist skills** (`search.gearlist_list_skills.get`): List the agent skills published in the Gearlist repository, with the command that installs each one. Ask the human before running any install command.
