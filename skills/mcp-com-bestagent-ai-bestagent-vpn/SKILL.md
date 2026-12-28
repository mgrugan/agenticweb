# BestAgent VPN MCP

Check Android app and domain routing, explain VPN errors and interpret anonymous usage counters.

Hosted MCP server `https://bestagent-ai.com/vpn/mcp`, listed in the official MCP registry as `com.bestagent-ai/bestagent-vpn`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_route_groups** (`tools.bestagent_vpn_list_route_groups.get`): List bundled domain groups, exit codes, example suffixes and rule counts.
- **get_policy_version** (`tools.bestagent_vpn_get_policy_version.get`): Return the signed rule release metadata, checksum and update URL.
- **diagnose_connection** (`tools.bestagent_vpn_diagnose_connection.get`): Interpret anonymous values copied from Diagnostics. No phone connection, probing or changes.
- **analyze_app_usage** (`tools.bestagent_vpn_analyze_app_usage.get`): Compare Android network usage and background share using only anonymous byte counts. This cannot establish a leak.
