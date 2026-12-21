# 100 Mile Supply: ultramarathon race finder

Find 2027 ultramarathons by month, state and distance, with registration status and race facts.

Hosted MCP server `https://qgwbrwqyeyvrilwemtvy.supabase.co/functions/v1/races-cal/mcp`, listed in the official MCP registry as `cc.ai-systems.100mile/race-finder`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find ultramarathons** (`search.race_finder_find_races.search`): Search upcoming 2027 ultramarathons (100-milers, 100Ks, 50-milers and more) by month, US state or country, distance and registration status. Returns dates, locations and registration status with a link to each race guide.
- **Registration openings and closings** (`search.race_finder_registration_deadlines.get`): Races whose registration or lottery opens or closes in the next N days (default 30).
