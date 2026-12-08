# morewalkins: AI-ready websites, MCP servers and local business info

AI-readiness checks, local business info, quotes, and Gumbo Media Player source + build rules.

Hosted MCP server `https://mcp.morewalkins.com/mcp`, listed in the official MCP registry as `com.morewalkins/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About morewalkins** (`places.mcp_get_business_info.get`): Services offered by morewalkins, how pricing works, contact details and links.
- **Find a local business (AI Info Link)** (`places.mcp_find_local_business.search`): Search the small businesses whose official info pages are hosted by morewalkins (AI Info Link). Matches name, type, city and services. Empty query lists all.
- **Get Gumbo Media Player** (`places.mcp_get_gumbo_player.get`): Gumbo Media Player, morewalkins' free, open-source media player for Linux and Windows (several videos at once, crossfader, skins): what it is, the newest version for each system with download links, source code and license.
- **Build your own media player from Gumbo** (`places.mcp_build_on_gumbo.get`): Everything needed to build a new media player from Gumbo Media Player's code (GNU GPL 3.0): the newest source code, step-by-step instructions, the rules (keep the credit 'Originally made by morewalkins (morewalkins.com)', use your own name, share your code) and a final check to run before finishing. Call this before changing Gumbo's code.
