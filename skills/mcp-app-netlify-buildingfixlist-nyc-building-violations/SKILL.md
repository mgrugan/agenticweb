# Building Fix List

Look up open HPD and DOB violations for a New York City building, or count them by borough.

Hosted MCP server `https://buildingfixlist.netlify.app/mcp`, listed in the official MCP registry as `app.netlify.buildingfixlist/nyc-building-violations`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Count buildings with violations** (`tools.nyc_building_violati_count_buildings.get`): How many New York City or St. Louis buildings have a given kind of violation, by borough: written up in the last 30 days, still open and past the deadline for housing violations, or open now for Buildings Department ones such as Local Law 152, Local Law 97, elevators and boilers. Counts only: addresses are never in here.
- **What to do after a violation** (`tools.nyc_building_violati_after_a_violation.get`): For a New York City building owner who just got a violation: the deadline, what to do first, who can do the work, and how it’s cleared.
- **Search the lists** (`tools.nyc_building_violati_search.search`): Find counts by borough and kind of violation. Returns ids to use with fetch.
