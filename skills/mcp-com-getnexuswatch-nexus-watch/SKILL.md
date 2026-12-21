# Nexus Watch

Nexus Watch tracks your sales by state against the economic nexus thresholds in our 19-state.

Hosted MCP server `https://getnexuswatch.com/api/mcp`, listed in the official MCP registry as `com.getnexuswatch/nexus-watch`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.nexus_watch_get_pricing.get`): Get pricing summary and pricing page URL for Nexus Watch
- **Get sample** (`tools.nexus_watch_get_sample.get`): Get free sample/checker link for Nexus Watch
- **Run check** (`tools.nexus_watch_run_check.get`): Search published Nexus Watch pages by keyword, or get the free checker link.
- **Get checkout** (`tools.nexus_watch_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.nexus_watch_get_analytics.get`): Public catalog analytics: Published Nexus Watch pages catalog (32 live files).
