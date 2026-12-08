# Country Calling Codes

Calling codes, phone analysis, dialing guidance, batch normalization and calling windows.

Hosted MCP server `https://www.countrycalling.codes/api/mcp`, listed in the official MCP registry as `codes.countrycalling/countrycallingcodes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Phone capabilities** (`tools.countrycallingcodes_get_phone_capabilities.get`): Discover supported countries, per-operation review coverage, evidence, dataset versions and request limits before choosing a phone workflow.
- **Lookup Country Calling Code** (`tools.countrycallingcodes_lookup_country_calling_code.search`): Look up international country calling codes by free text, ISO code, dial code, or region. Optionally return reviewed, source-linked dialing examples. This tool does not verify live subscriber numbers.
