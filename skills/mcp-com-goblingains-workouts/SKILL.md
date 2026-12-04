# goblingains

Conditioning workouts from a coached library: suggest, vary or invent one for your kit and time.

Hosted MCP server `https://api.goblingains.com/mcp`, listed in the official MCP registry as `com.goblingains/workouts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List workout types** (`tools.workouts_list_archetypes.get`): The workout archetypes the generator makes, one per line: key, name, formats, minutes, line count, and the session slots it serves.
- **List equipment** (`tools.workouts_list_equipment.get`): The equipment generate_workouts' `equipment` takes, one per line: key: name, with "(machine)" on ergometers (rower, ski erg, bikes). Keys, names and common names ("echo", "row erg", "DB", "kb") all work.
- **Find movements** (`tools.workouts_find_movements.search`): Movement slugs whose name holds `query` (e.g. "row", "sled"), for generate_workouts' include and exclude, machines and runs first.
- **Generate new workouts** (`tools.workouts_generate_workouts.get`): New workouts from our generator (no AI), as text: built from patterns counted in thousands of real workouts, for a training style, minutes, kit and who trains. Nothing is saved; other ones each call. Example, two people with an echo bike, rower and ski erg, 40-60 min: generate_workouts(count=5, people=2, partner=True, minutes_min=40, minutes_max=60, equipment=["echo-bike", "row-ergometer", "ski-erg"]) A shortfall says what blocked it.
