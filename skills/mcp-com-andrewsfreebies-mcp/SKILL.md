# Andrew's Freebies

Find evidence-backed U.S. free trials and savings; public benefits are available by explicit scope.

Hosted MCP server `https://andrewsfreebies.com/api/mcp`, listed in the official MCP registry as `com.andrewsfreebies/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Andrew’s Freebies** (`search.mcp_search.search`): Use this when the user wants to find, compare, or answer a question about current U.S. free trials, rebates, bonuses, cash back, or other actionable savings. It returns citable answer guides and normalized records. A checklist is for planning only and cannot establish a current offer. Fetch the best returned id before giving detailed terms. Do not use it for purchases, account access, or guaranteed eligibility.
- **Search freebies with scope controls** (`search.mcp_search_freebies.search`): Use this when the user needs explicit corpus scope, result limits, or a rich normalized list rather than the standard citable search/fetch flow. It is read-only: the default uses site-controlled actionable U.S. trials and savings, while only an explicit open-source scope reads public GitHub. Use public-benefits only for eligibility-based services. Auto and software may return informational checklists when no current match exists. Do not use it for purchases, account access, or guaranteed eligibility.
- **Get catalog freshness** (`search.mcp_get_freshness.get`): Use this when the user asks about verification freshness for the actionable-candidate corpus, overdue coverage, scheduler liveness, records sharing an audit outcome, or whether one exact non-directory record is still inside cadence. Directory-only leads and public services remain inspectable elsewhere but are excluded from this denominator. For one record, provide both record_type and record_id; its audit outcome still proves only the fields checked. Blocked or unknown never means expired.
