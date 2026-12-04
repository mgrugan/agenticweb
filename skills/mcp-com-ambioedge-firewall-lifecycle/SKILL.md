# FortiGate Lifecycle Lookup by Ambio Edge Networks

Lifecycle dates (end of order, end of support, last renewal) for Fortinet firewall appliances

Hosted MCP server `https://mcp.ambioedge.com/mcp`, listed in the official MCP registry as `com.ambioedge/firewall-lifecycle`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Upcoming firewall lifecycle milestones** (`search.firewall_lifecycle_firewall_upcoming_milestones.get`): List FortiGate, FortiWiFi and FortiGate Rugged firewall appliances whose end of order (EOO), last service extension date (last day for a support renewal) or end of support (EOS, end of life, EOL) falls within the next N days (1-365, default 90), from Fortinet's public hardware lifecycle feed. Sorted by date, then product. Paginated, at most 50 per page; pass next_cursor back to continue. Use milestone to restrict to one date type. Answers questions like "which models reach end of support in the next 90 days".
