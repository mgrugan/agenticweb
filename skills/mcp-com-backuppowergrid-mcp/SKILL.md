# BackupPowerGrid MCP Server

Calculate real outage watts, surge draw, and LiFePO4 runtime across 16 portable power stations.

Hosted MCP server `https://backuppowergrid.com/mcp`, listed in the official MCP registry as `com.backuppowergrid/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Portable Power Station Hardware Specs** (`tools.mcp_get_station_specs.get`): Retrieve full electrical, battery chemistry, UPS switchover, solar MPPT, and weight specifications for any of the 16 power stations in the BackupPowerGrid database. Read-only.
- **List Outage Backup Sizing Playbooks** (`tools.mcp_list_outage_playbooks.get`): Return the 6 real-world outage backup playbooks (CPAP, 24h refrigerator, Starlink, sump pump, RV AC, 30A transfer switch) with minimum wattage and Wh thresholds. Read-only.
- **BackupPowerGrid Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for BackupPowerGrid (backuppowergrid.com). Read-only.
