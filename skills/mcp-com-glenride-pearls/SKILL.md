# Pearls

Drug shortage intelligence from FDA + ASHP public data, with attested weekly snapshots.

Hosted MCP server `https://pearls-mcp.glenride.com/mcp`, listed in the official MCP registry as `com.glenride/pearls`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search drug shortages** (`data.pearls_search_shortages.search`): Search the latest weekly drug shortage snapshot for medications whose generic name contains the query text. Matching is a case-insensitive substring match on generic name only — no fuzzy matching, no brand-name or ingredient expansion. Use this when the user asks whether a medication has a reported shortage record, wants to find drugs in the dataset, or needs candidate records before retrieving one in full. Parameters: query (required) — medication name text to match, e.g. 'atropine'; status (optional) — restrict results to one status value: currently_in_shortage, resolved, or to_be_discontinu
- **Get drug shortage overview** (`data.pearls_get_shortage_snapshot.get`): Retrieve the latest available weekly drug shortage snapshot and its aggregate statistics. Takes no parameters: it always reads the newest valid weekly snapshot, and its comparison is always that snapshot versus the immediately previous weekly snapshot, matched by event_id — there is no way to select a different date or snapshot pair. Use when the user asks how many drugs are reported in shortage, wants an overall shortage overview, requests weekly totals, or asks what changed since the previous snapshot. Returns totals (event_count; openFDA total_records, by_status counts, and presentation_cou
