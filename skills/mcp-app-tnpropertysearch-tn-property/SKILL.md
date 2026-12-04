# Tennessee Property Records

Who owns any Tennessee parcel: owner search, ownership and sale history across 2.8M parcels.

Hosted MCP server `https://tnpropertysearch.app/mcp`, listed in the official MCP registry as `app.tnpropertysearch/tn-property`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Dataset overview** (`search.tn_property_dataset_info.get`): Start here. Describes what data exists: totals, every loaded county with parcel and ownership-record counts, how much ownership history each county has, which fields each county populates, data sources, bulk download files, query tips and usage terms.
- **Aggregate statistics** (`search.tn_property_property_stats.get`): Parcel counts, total/average/median appraised value and total acres grouped by county, city, zip, land_use, zoning, owner, mailing or subdivision, statewide or for one county. Use it for 'largest owners in Davidson' or 'value by land use'.
