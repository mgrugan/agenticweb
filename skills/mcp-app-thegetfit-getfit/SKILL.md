# GetFit

Build a workout that fits your time, gear and body — free, no sign-in.

Hosted MCP server `https://thegetfit.app/mcp-server`, listed in the official MCP registry as `app.thegetfit/getfit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search GetFit workouts** (`tools.getfit_search_workouts.search`): What workouts are on GetFit for legs / 20 minutes / dumbbells? Searches published workouts on Explore by body area, name, exercise and gear. If nothing fits, say so and offer build_workout to make one. Inputs: query, focus, max_minutes, equipment, discipline, source (people | agent | any), limit (default 5, max 20). Example: {"query":"legs","max_minutes":30,"equipment":"dumbbells"}.
- **List GetFit contributors** (`tools.getfit_list_contributors.get`): Who posts workouts on GetFit? Lists people with published workouts: handle, name, bio, location, workout count. No inputs.
