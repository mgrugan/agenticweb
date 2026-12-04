# PermitStack

U.S. building permits, permit histories by address and contractors from city and county records.

Hosted MCP server `https://mcp.permit-stack.com/mcp`, listed in the official MCP registry as `com.permit-stack/permits`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Data coverage** (`places.permits_get_coverage.get`): Describe PermitStack's coverage: total permits, jurisdictions (active, archive, frozen) and states. On a signed-in connection it also lists covered jurisdictions with their permit counts, county and `data_through` (the date of the newest permit held), filterable by state and by name, up to 25 per call, largest first. Without sign-in it returns the platform totals only.
