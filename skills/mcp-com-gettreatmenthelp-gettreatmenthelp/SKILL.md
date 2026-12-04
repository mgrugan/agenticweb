# GTH Intelligence - Substance Abuse Treatment Finder

Search 12,338 curated, SAMHSA-sourced addiction treatment facilities across all 50 US states.

Hosted MCP server `https://gth-mcp-server.pages.dev/mcp`, listed in the official MCP registry as `com.gettreatmenthelp/gettreatmenthelp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List States with Coverage** (`search.gettreatmenthelp_list_states.get`): List every US state that has treatment facility data in this directory, with per-state facility counts. Returns an array of {state, stateAbbr, count}. Use as a first step when the user's location is unclear, or to discover where coverage exists before calling search_facilities.
- **Get Treatment Type Definitions** (`search.gettreatmenthelp_get_treatment_types.get`): Get definitions of all treatment program types (Inpatient Rehab, Detox, PHP, IOP, Outpatient, MAT, Counseling, Sober Living) with duration, intensity, and typical fit. Returns markdown-formatted explanations. Use when the user is uncertain which treatment_type to pass to search_facilities, or asks 'what's the difference between X and Y'.
