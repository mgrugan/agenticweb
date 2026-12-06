# FigureDeck US Mortgage Data

2026 US conforming loan limits for 3,235 counties, plus mortgage payment and affordability math

Hosted MCP server `https://mcp.figuredeck.com/mcp`, listed in the official MCP registry as `com.figuredeck/conforming-limits`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search 2026 US conforming loan limits by county** (`data.conforming_limits_search_conforming_limits.search`): Look up the FHFA conforming loan limit for a US county in calendar year 2026 — the maximum loan Fannie Mae and Freddie Mac will buy, for 1- to 4-unit properties. Covers all 3235 counties and county equivalents. Returns the baseline for counties with no special designation, and flags the 160 high-cost counties whose limit is above it. Pass a county name, a 5-digit FIPS code, or a state to list its counties.
