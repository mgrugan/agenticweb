# NetCores

Explore IPv4 and IPv6 Internet topology and compare monthly k-core trends across ASNs.

Hosted MCP server `https://netcores.fi.uba.ar/mcp`, listed in the official MCP registry as `ar.uba.fi.netcores/netcores`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **netcores_health_check** (`tools.netcores_netcores_health_check.get`): Check service health and stored data availability.
- **netcores_data_summary** (`tools.netcores_netcores_data_summary.get`): Summarize the available IPv4 and IPv6 datasets.
- **netcores_snapshots** (`tools.netcores_netcores_snapshots.get`): List snapshot dates, maximum shell and AS counts.
- **netcores_asn_trend** (`tools.netcores_netcores_asn_trend.get`): Get monthly k-core shell indices for one ASN.
