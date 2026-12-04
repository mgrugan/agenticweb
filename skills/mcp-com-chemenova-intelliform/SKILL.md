# IntelliForm by ChemeNova

Green chemical formulation: Pareto optimization, digital twin scale-up, ISO 14067 carbon footprints.

Hosted MCP server `https://intelliform-mcp.chemenova.workers.dev/mcp`, listed in the official MCP registry as `com.chemenova/intelliform`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List verticals** (`tools.intelliform_list_verticals.get`): List the industry verticals ChemeNova's IntelliForm formulates for.
- **Find Pareto-optimal formulations** (`tools.intelliform_find_pareto_formulations.search`): Find Pareto-optimal green formulations with ChemeNova's IntelliForm NSGA-III optimizer, trading off cost (USD/kg), bio-based content (%) and performance score (0-100) over IntelliForm's curated ingredient database. With target_function set (e.g. emulsifier, surfactant, thickener), every ingredient in each blend performs that function, giving a functional system; without it, blends are finished-product formulations within the vertical's function limits. Returns the Pareto frontier, a balanced 'recommended' solution, eco scores, and 'notes' listing the constraints applied.
