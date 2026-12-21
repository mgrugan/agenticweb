# MCP Canary

Monitor remote MCP servers for uptime, HTTP status, latency and tool schema drift.

Hosted MCP server `https://mcp-canary.steve-cc1.workers.dev/mcp`, listed in the official MCP registry as `au.com.policyworks/mcp-canary`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_public_board** (`tools.mcp_canary_list_public_board.get`): List the public MCP Canary status board of monitored MCP servers and their latest check results.
- **get_plans** (`tools.mcp_canary_get_plans.get`): Show MCP Canary plans (Free, Pro US$9/month, Team US$29/month) with limits and live Stripe checkout links.
