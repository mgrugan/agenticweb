# exascale.build

US ISO interconnection queues and cited energy data. 25 free queries, then $49/mo or $490/yr.

Hosted MCP server `https://api.exascale.build/mcp`, listed in the official MCP registry as `build.exascale/osint`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Capabilities** (`data.osint_list_capabilities_v1.get`): List available exascale.build data capabilities for agent discovery before querying. Also call this BEFORE stating that a capability is not available — client tool lists are cached and this surface grows; anything listed here is reachable via query_capability_v1 even if your tool list predates it.
- **Describe Power Capacity** (`data.osint_describe_power_capacity_v1.get`): Describe valid filters, groupings, metrics, detail fields, and citation fields for power.capacity.
- **Query Power Capacity** (`data.osint_query_power_capacity_v1.search`): Query verified U.S. generator-level operating, planned, retired, or canceled power capacity from EIA-860M. Use this for capacity questions by state/jurisdiction, county FIPS, source-reported balancing authority code, fuel, prime mover, technology, lifecycle, or year. Pass filters inside the `params` object. The operating/planned/retired/canceled selector is `lifecycle` (e.g. `lifecycle: "operating"`, the default) — there is no `status` or `status_group` parameter. Returns JSON aggregates with citations and optional generator-level records when `include_records` is true. Does not determine elec
- **Describe Power Generation** (`data.osint_describe_power_generation_v1.get`): Describe valid filters, groupings, atoms, metrics, detail fields, and citation fields for power.generation.
- **Query Power Generation** (`data.osint_query_power_generation_v1.search`): Query verified U.S. monthly net electricity generation (MWh) from EIA-923. Use this for "how much was generated" questions by state, source-reported balancing authority code, fuel, prime mover, sector, plant, or generator, for a given month. For a fuel total or a fuel mix (e.g. "coal generation", "top fuels"), filter or group by `fuel_group` — it sums the several energy_source_code values a fuel spans (coal alone is 6 codes), so a total is correct-by-construction; use the raw `energy_source_code` only when you want one exact as-reported code, since it splits coal/biomass across sub-codes. Sele
