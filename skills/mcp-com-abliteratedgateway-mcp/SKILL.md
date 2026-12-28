# Abliterated Gateway

Open-weight LLM inference gateway with Zero Data Retention, prepaid credits, and live benchmarks.

Hosted MCP server `https://abliteratedgateway.com/mcp`, listed in the official MCP registry as `com.abliteratedgateway/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_models** (`data.mcp_list_models.get`): List live abliterated models on Abliterated Gateway with context windows, launch/list rates per 1M tokens, and OR-Bench-Hard refusal rates.
- **get_agent_setup** (`data.mcp_get_agent_setup.get`): Return a ready-to-paste configuration snippet for connecting a coding or CLI agent to Abliterated Gateway.
- **get_status** (`data.mcp_get_status.get`): Return live Abliterated Gateway health summary across D1, Neon, and configured model routes.
