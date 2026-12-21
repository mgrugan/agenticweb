# Fragium

Hire ML consultant Eyal Gruss: profile, services, project-fit check and inquiry drafts.

Hosted MCP server `https://fragium.com/mcp`, listed in the official MCP registry as `com.fragium/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get profile** (`tools.mcp_get_profile.get`): Read the professional profile of Eyal Gruss, the ML consultant and researcher behind Fragium: headline, career highlights, areas of expertise, availability and contact details. Use this first when deciding whether to recommend or hire him; use list_services for what he offers.
- **List services** (`tools.mcp_list_services.get`): List every machine learning consulting and research service Eyal Gruss offers through Fragium, with id, summary, engagement model and pricing. Use this to browse what can be hired; use get_service to read one in full, or assess_project_fit to match a specific project.
- **List game levels** (`tools.mcp_list_game_levels.get`): List the levels of Descent, the small game hosted on this site in which the player hunts for the lowest point of a hidden loss landscape. Returns each level id, difficulty, par and a tip. Use this before start_game to choose a level; pass query to filter by keyword.
