# Merlonix Monitoring

Agency monitoring: uptime, SSL, DNS, blocklists, AI visibility, MCP health. 16 tools, 8 no-auth.

Hosted MCP server `https://api.merlonix.com/mcp`, listed in the official MCP registry as `com.merlonix/monitoring`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_vendor_status** (`tools.monitoring_list_vendor_status.get`): List the current operational status and recent incidents of every third-party vendor Merlonix monitors (e.g. Cloudflare, GitHub, Stripe). Returns each vendor's slug, current status, and 24h incident count.
- **list_plans** (`tools.monitoring_list_plans.get`): List Merlonix subscription plans and pricing (Starter, Team, Agency, Compliance) with their monitoring limits.
