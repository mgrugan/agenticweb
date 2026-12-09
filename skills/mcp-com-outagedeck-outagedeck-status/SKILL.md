# OutageDeck

Live status for 172 cloud and SaaS vendors from their official feeds. Is it you, or is it them?

Hosted MCP server `https://outagedeck.com/api/mcp`, listed in the official MCP registry as `com.outagedeck/outagedeck-status`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List active incidents** (`tools.outagedeck_status_list_active_incidents.get`): Every incident currently open across all tracked providers, most severe first. Optionally filter by severity (critical, major, minor, maintenance). Use to answer "what is down right now?" across the whole cloud landscape.
- **Get the cross-vendor outage report** (`tools.outagedeck_status_get_outage_report.get`): A reliability summary across every tracked provider over a trailing window (7-90 days, default 30): incident totals, severity and category breakdowns, the providers hit hardest by major outages, and the longest-running severe incidents. Use to answer "which vendors had outages recently?" or to compare vendor reliability.
- **Search tracked providers** (`tools.outagedeck_status_search_providers.search`): Find tracked providers by name, product name, or fragment ("postgres", "auth", "claude"). Returns slugs to use with the other tools plus each match's current status. Use when a provider argument did not resolve or to discover what OutageDeck tracks.
- **Search OutageDeck** (`tools.outagedeck_status_search.search`): Search everything OutageDeck tracks: cloud and SaaS providers, and their incident history. Returns citable results with stable ids for the fetch tool. Use for open questions like "who had outages last week" or "find the GitHub Actions incident"; use get_provider_status when the question is simply whether one named vendor is down right now.
