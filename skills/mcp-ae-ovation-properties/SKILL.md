# Ovation Properties

Dubai real estate by Ovation Properties: off-plan projects, prices, launches and guides.

Hosted MCP server `https://mcp.ovation.ae/mcp`, listed in the official MCP registry as `ae.ovation/properties`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search UAE off-plan projects** (`tools.properties_search_projects.search`): Find UAE off-plan projects across Dubai, Abu Dhabi and Ras Al Khaimah by area or emirate, developer, bedrooms, budget (AED), handover year or quarter, sale status, property type, or distance to a Dubai Metro station or line. Returns each project's exact price for the bedroom count asked (projects without that unit-type price are left out), handover, developer, area, emirate, and Ovation project/map links. Read-only.
- **List 15-minute call times** (`tools.properties_list_call_slots.get`): List free times for a 15-minute consultation call with Ovation Properties (Dubai time). Pick one and pass its start to book_call. Read-only.
- **Get latest Dubai launches** (`tools.properties_get_latest_launches.get`): List Dubai's newest off-plan launches tracked by Ovation Properties, newest verified launch date first: project, developer, area, launch date, starting price, handover, payment plan, sale status, and the Ovation page, map link and share page. Optionally filter by area. Read-only.
- **List Ovation market guides and blog posts** (`tools.properties_list_market_guides.get`): List Ovation Properties' latest Dubai real estate blog posts and area guides on ovation.ae, newest first, with title, date, short summary and link. Optionally search by keyword, e.g. 'payment plan', 'Blue Line' or 'Business Bay'. Read live from ovation.ae, so new blogs appear straight away. Read-only.
