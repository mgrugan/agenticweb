# CompBasis

Comp-supported value range, post-sale tax and risks for a US home (IL, MI, MO, NY, TX, NC, NJ, FL).

Hosted MCP server `https://mcp.housingcomps.com/mcp`, listed in the official MCP registry as `com.housingcomps/compbasis`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up public data** (`tools.compbasis_lookup.search`): Look up public data directly, with no model in between: flood zones, radon, school district outcomes, tax rates and parcel records, crime counts, permits, transit, hazards, amenities, mortgage rates, closing-cost estimates and more (the same data sources the report and ask_about_property use; no vendor data). Use this for facts the report does not carry, then reason over the data yourself. Call with no arguments for the catalog (about 125 lookups, one line each; narrow it with state='TX' and/or search='flood'). Call with just name to see one lookup's full description and input schema. Call wit
- **Covered states and limits** (`tools.compbasis_list_coverage.get`): List the states CompBasis covers (with whether each is live, and its caveats), the call limits for keyless and keyed use, and whether a new analysis can start now. Useful when an address is rejected as out of scope or a limit is reached.
