# DeployIt

Every employee asks your codebase from Claude, without access to it. Statistics on each developer.

Hosted MCP server `https://mcp.deployit.ai/demo`, listed in the official MCP registry as `ai.deployit/product-expert`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Server information** (`developer.product_expert_server_info.get`): What this DeployIt server offers you: profile, plan, tools, repositories and their index freshness, counters.
- **Recent changes** (`developer.product_expert_recent_changes.get`): What landed on the tracked branches over the last days (14 by default, 90 at most), grouped into deliveries (one per PR, else per day, module and type of change), most recent first. Facts only: no person is named.
