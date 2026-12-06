# Machine Schema

Cited specs for industrial robots, CNC machines, PLCs, drives, protocols and alarm codes.

Hosted MCP server `https://machineschema.com/mcp`, listed in the official MCP registry as `com.machineschema/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the registry** (`tools.mcp_search_entries.search`): Full-text search across hardware, controllers, protocols, standards, alarm codes, terms and manufacturers. Returns ids to pass to get_entry.
- **Filter hardware by spec** (`tools.mcp_find_hardware.search`): Find hardware matching numeric limits, manufacturer, controller and supported protocols, e.g. cobots with payload >= 10 kg that speak PROFINET.
- **List filter values** (`tools.mcp_list_facets.get`): Valid values, with counts, for find_hardware filters: categories, manufacturers, controllers and protocols.
- **Get a type's JSON Schema** (`tools.mcp_get_schema.get`): Return the JSON Schema every entry of a type conforms to. Use it to validate generated configs or to build a submission.
