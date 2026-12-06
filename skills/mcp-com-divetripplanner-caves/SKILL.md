# DiveTripPlanner

Cave diving sites worldwide: depths, required level, warnings, guides, fills and current conditions.

Hosted MCP server `https://divetripplanner.com/mcp`, listed in the official MCP registry as `com.divetripplanner/caves`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List regions** (`tools.caves_list_regions.get`): All cave diving regions with their country, number of caves, maximum depth and page address. Filter by country (ISO code or name).
- **Search caves** (`tools.caves_search_caves.search`): Find caves by name (also other spellings), region, country, kind (cave, cavern, sea-cave, mine, sinkhole, spring), maximum depth or the certification level a team has. Returns a short line per cave with its page; use get_cave for the details and warnings.
