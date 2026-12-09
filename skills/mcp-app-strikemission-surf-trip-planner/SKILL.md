# app.strikemission/surf-trip-planner

Surf trip planner: live 0-100 Strike Scores, 10-day forecasts, and trip picks for 1,100+ spots.

Hosted MCP server `https://www.strikemission.app/api/mcp`, listed in the official MCP registry as `app.strikemission/surf-trip-planner`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend surf trip destinations** (`travel.surf_trip_planner_recommend_surf_trip_destinat.get`): Use this when a user asks where to surf, where to fly for surf, how to plan a landlocked surfer trip, or which destinations fit their ability. Returns Strike Mission destination candidates with ability fit, season, travel, hazards, and dashboard links. For near-term trips (this month), candidates are ranked by live 10-day Strike Scores.
- **Find surf trip planning guides** (`travel.surf_trip_planner_find_surf_trip_guides.search`): Use this when the user wants surf trip planning guidance, such as landlocked surfer planning, where to surf next, avoiding flat trips, cheap surf flights, or Surfline alternatives.
