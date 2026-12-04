# Shreddy

Measured mountain bike jumps and speeds at bike parks: public clips, read-only.

Hosted MCP server `https://api.shreddy.ai/mcp`, listed in the official MCP registry as `ai.shreddy/shreddy`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List bike parks** (`tools.shreddy_list_venues.get`): List the bike parks (venues) that have public Shreddy clips: name, city, state, how many clips and how many measured rides, the runs and features there, and a link. Filter by `query` (matches name, city or state) or sort nearest first with `near` (coordinates; for a place name like "San Diego", pass its approximate latitude and longitude). Distances come in km and miles. Use it for "what parks do you have" and to learn valid venue names.
- **Search clips** (`tools.shreddy_search_clips.search`): Search public clips. Newest first by default; sort "biggest" or "smallest" with a `metric` for the biggest jumps, most airtime or fastest runs (ranked results list each rider of a group clip on their own, and leave out rides with no value for that metric). Filter by `venue`, `feature` (a feature or a run at the venue, e.g. "double black" or "jump 2"), `rider`, and time (`when`, or `since`/`until`). A newest search includes clips with no measurements (normal: no calibration). Every clip has a link to give the viewer and its lap time (`lap_time_s`) when it has one; laps are not a ranking metric 
