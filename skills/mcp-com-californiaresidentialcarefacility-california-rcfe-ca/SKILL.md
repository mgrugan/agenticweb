# California RCFE Catalog

California RCFE senior care licensing, Title 22 citations, PostGIS search & Medi-Cal ALW data.

Hosted MCP server `https://californiaresidentialcarefacility.com/mcp`, listed in the official MCP registry as `com.californiaresidentialcarefacility/california-rcfe-catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search California Senior Care Homes (RCFEs)** (`shopping.california_rcfe_cata_search_rcfes.search`): Use this when the user wants to find, filter, or check California senior care homes, assisted living facilities, small board-and-care homes (1–6 beds), memory care, CCRCs, or Medi-Cal Assisted Living Waiver (ALW) homes by city, county, ZIP code, radius, bed capacity, license status, or Title 22 citation history. Queries live CDSS Community Care Licensing and DHCS ALW records and returns canonical_url (interactive compliance dossier) and provenance.source_url (official CDSS record) for every match.
- **Get California RCFE Statewide or County Stats** (`shopping.california_rcfe_cata_get_california_rcfe_stats.get`): Use this when the user asks for statewide or county-level California RCFE catalog statistics, including Licensed vs. Probation/Pending/Closed counts, small 1–6 bed board-and-care vs. assisted living breakdowns, Medi-Cal ALW participant counts, and the latest CDSS sync timestamp.
