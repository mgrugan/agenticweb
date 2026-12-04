# GovGazette

Find federal contracting opportunities, research awards and vendors, and review exclusion evidence.

Hosted MCP server `https://govgazette.com/api/v1/mcp`, listed in the official MCP registry as `com.govgazette/govgazette`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check source dates** (`search.govgazette_freshness.get`): Report actual source dates, coverage, record counts and SHA256 provenance.
- **Search exclusions** (`search.govgazette_search_exclusions.search`): Filter active exclusion records by agency, program, classification, geography and dates. Limit is a maximum; large records can produce a smaller page with page_size_limited true. Continue with next_cursor and unchanged filters and limit. Preserve generation and read coverage.freshness for source age and warnings; results are dated evidence, not clearance.
- **Find federal opportunities** (`search.govgazette_search_opportunities.search`): Find official opportunity records by keywords, industry, set-aside, state, agency and source status. Active does not imply the deadline is open.
