# Ovation Properties

Dubai off-plan projects: search, compare, exact bedroom prices, Metro insights, call requests.

Hosted MCP server `https://mcp.ovation.ae/mcp`, listed in the official MCP registry as `ae.ovation/properties`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Dubai projects** (`search.properties_search_projects.search`): Find Dubai off-plan projects by area, developer, bedrooms, budget (AED), handover year or quarter, sale status, property type, or distance to a Dubai Metro station or line. Returns each project's exact price for the bedroom count asked (projects without that unit-type price are left out), handover, developer, area and the Ovation project page. Read-only.
- **List 15-minute call times** (`search.properties_list_call_slots.get`): List free times for a 15-minute consultation call with Ovation Properties (Dubai time). Pick one and pass its start to book_call. Read-only.
