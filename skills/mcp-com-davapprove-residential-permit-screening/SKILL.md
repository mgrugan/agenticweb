# Davapprove

Estimate residential permitting costs and check supporting sources in covered Washington counties.

Hosted MCP server `https://mcp.davapprove.com/mcp`, listed in the official MCP registry as `com.davapprove/residential-permit-screening`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Coverage, project types and scope items** (`tools.residential_permit_s_get_coverage.get`): Check whether Davapprove can screen a residential project, or look up supported county, project and scope identifiers for a prospective estimate. County coverage alone cannot determine the issuing authority for a mailing address. This directory does not verify an existing permit or grant permission to build.
- **Find a parcel** (`tools.residential_permit_s_search_parcels.search`): Searches county parcel records in supported counties by street address or parcel number. Returns parcel keys for estimate_permit_costs. Never returns owner names.
