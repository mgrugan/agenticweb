# Sagashi

Checks Sydney homes for sale against a buyer's budget, school zone, commute and area, with reasons.

Hosted MCP server `https://app.sagashi.au/mcp`, listed in the official MCP registry as `au.sagashi/sagashi`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a suburb** (`tools.sagashi_find_suburb.search`): Finds Sydney suburbs by name, spelled as find_homes takes them in profile.about.suburbs.
- **Find a public school** (`tools.sagashi_find_school.search`): Finds NSW public schools that have an intake zone, by name, with the four-digit codes find_homes takes in profile.schools.zoneSchools.
- **Find a place to travel to** (`tools.sagashi_find_place.search`): Finds a place in Sydney a buyer travels to, such as a hospital, university or station, with the position find_homes takes in profile.commute. Answers from Sagashi's own list of places.
