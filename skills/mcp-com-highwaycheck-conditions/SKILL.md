# HighwayCheck

California highway visibility, pass conditions, camera coverage and archive provenance. Read-only.

Hosted MCP server `https://api.highwaycheck.com/mcp`, listed in the official MCP registry as `com.highwaycheck/conditions`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Summarize California road conditions** (`tools.conditions_get_california_summary.get`): Get live California highway camera coverage, reporting totals, corridor snapshot, DigiCert RFC 3161 ChronoVault archive counts, and official caveats.
- **Check corridor conditions** (`tools.conditions_get_corridor_conditions.get`): Get live conditions, reporting camera counts, visibility/hazard status, posted chain controls, and alert/dispatch options for one or all California corridors (e.g. i80-donner-pass, i5-grapevine, sr99-central-valley, us50-echo-summit, i15-cajon-pass).
- **Inspect archive provenance** (`tools.conditions_get_archive_provenance.get`): Get live ChronoVault cryptographic archive metrics (DigiCert RFC 3161 TSA-anchored days, total polls, confirmed events, official agency records), independent verification URLs, and signed weather record options.
- **Compare HighwayCheck plans and pricing** (`tools.conditions_get_plans_and_pricing.get`): Get HighwayCheck's USD plans, limits, and links to available options for drivers, commercial fleets/dispatch, API developers, and legal/insurance claims teams.
