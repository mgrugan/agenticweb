# Car Repair Cost Estimator

Car repair cost estimates by make, model and repair type. 31 cost guides, VIN decode. Free.

Hosted MCP server `https://carrepaircostestimator.com/mcp`, listed in the official MCP registry as `com.carrepaircostestimator/cost-estimator`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Repair Types** (`tools.cost_estimator_list_repair_types.get`): List the repair job types available for cost estimates (slugs, typical parts cost, labor hours). Pass a make_slug to get only the jobs applicable to that make (EVs skip ICE-only jobs).
- **List Makes and Models** (`tools.cost_estimator_list_makes_models.get`): List all supported car makes and their models (slugs, EV flag, price multiplier). Use the make_slug values with get_repair_cost_estimate and list_repair_types.
- **List Repair Cost Guides** (`tools.cost_estimator_list_repair_guides.get`): List all editorial repair cost guides (slug, title, category, price range). Optionally filter by category: body, mechanical, glass-wheels, or electrical.
