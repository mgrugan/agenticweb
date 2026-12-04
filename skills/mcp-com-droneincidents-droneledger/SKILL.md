# DroneLedger

Source-backed drone incident dossiers worldwide: search incidents, evidence states, sources, trends.

Hosted MCP server `https://droneincidents.com/mcp`, listed in the official MCP registry as `com.droneincidents/droneledger`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search drone incident dossiers** (`search.droneledger_search_incidents.search`): Search published dossiers. Filters are combined. Returns short summaries with URL and citation.
- **Counts per period** (`search.droneledger_get_trends.get`): Dossiers per period (today, 7, 30, 90, 365 days) by incident date, with the previous period of the same length. Reflects archive coverage, not all incidents worldwide.
- **List drone types** (`search.droneledger_list_drone_types.get`): Catalogue of drone types with category, origin, operators and published unit-cost estimates (third-party figures with source, year and price basis).
- **How DroneLedger assesses evidence** (`search.droneledger_get_methodology.get`): Evidence states, attribution rules, source families and how to cite.
