# GSA Per Diem

GSA Per Diem access readiness, lodging, and meals and incidental expense rates. 7 tools.

Hosted MCP server `https://gsa-perdiem.1102tools.com/mcp`, listed in the official MCP registry as `com.1102tools/gsa-perdiem-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Per Diem Data Status** (`tools.gsa_perdiem_mcp_get_data_status.get`): Report which fiscal years are bundled, their GSA source files, and which tools call the GSA API. ZIP, state, and M&IE lookups for bundled fiscal years are answered from GSA's published files with no network call. City requests with a supplied county for a bundled year also need no key or network call. City-name requests without a county, and unbundled years, use the live GSA Per Diem API. Credential presence is reported without revealing or validating any value.
- **Get M&IE Breakdown** (`tools.gsa_perdiem_mcp_get_mie_breakdown.get`): Get the M&IE (meals and incidental expenses) tier breakdown table. Returns all M&IE tiers with breakfast, lunch, dinner, incidental, and first/last day (75%) amounts, for showing the meal component of a per diem estimate. Bundled fiscal years come from GSA's published M&IE breakdown with no API call. M&IE does NOT vary seasonally (unlike lodging). The tier is set per location and applies year-round.
