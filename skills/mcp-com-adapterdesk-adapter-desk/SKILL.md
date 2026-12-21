# Adapter Desk

Multi-site deploy and hosting for agencies with flat pricing and per-site rollback.

Hosted MCP server `https://adapterdesk.com/api/mcp`, listed in the official MCP registry as `com.adapterdesk/adapter-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.adapter_desk_get_pricing.get`): Adapter Desk pricing and waitlist status
- **Run check** (`tools.adapter_desk_run_check.get`): Plan fit and savings from connectors and linked accounts
- **Connect status** (`tools.adapter_desk_connect_status.get`): Starter and approval-clock connector status
- **Get sample** (`tools.adapter_desk_get_sample.get`): Labeled normalized schema sample
- **Get analytics** (`tools.adapter_desk_get_analytics.get`): Labeled sample analytics
- **Ai cost estimate** (`tools.adapter_desk_ai_cost_estimate.get`): AI gateway monthly cost estimate vs naive standard-model spend
