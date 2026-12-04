# CampWatch

Australian campground search, availability and phone-linked alerts using existing credits.

Hosted MCP server `https://www.campwatch.com.au/mcp`, listed in the official MCP registry as `au.com.campwatch/campwatch`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find campgrounds** (`search.campwatch_find_campgrounds.search`): Search CampWatch's supported Australian campground catalogue. Use returned provider and slug for alerts.
- **List booking providers** (`search.campwatch_list_providers.get`): List supported booking systems and regions.
