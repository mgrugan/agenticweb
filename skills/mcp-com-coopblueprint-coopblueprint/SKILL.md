# Coop Blueprint

Backyard chicken coop size planner, printable coop plans with cut lists, and 39-breed library.

Hosted MCP server `https://coopblueprint.com/mcp`, listed in the official MCP registry as `com.coopblueprint/coopblueprint`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Size a coop and run** (`tools.coopblueprint_plan_coop.get`): Size a backyard chicken coop and outdoor run for a flock. Returns floor and run area, roost length, nest boxes, vent area, feeders, waterers, a workable layout in feet, the closest free printable plan, and a link to the same result in the planner.
- **List coop plans** (`tools.coopblueprint_list_coop_plans.get`): List the free printable coop plans with flock range, footprint, floor area and skill level. Flock numbers are standard size hens. Use get_coop_plan for the cut list and build steps.
- **Search chicken breeds** (`tools.coopblueprint_search_breeds.search`): Search and filter 39 backyard chicken breeds by name, egg color, size, climate hardiness, temperament and purpose. All filters are optional and combine. needsCheck lists fields that are our own estimate because the listed sources do not cover them.
- **List coop guides** (`tools.coopblueprint_list_guides.get`): List the practical coop guides on size and ventilation, predator-proofing, automatic doors and heaters, with a link to each.
