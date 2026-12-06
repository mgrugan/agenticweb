# Agent Platform Rules

Cited, dated answers: may an AI agent post, sign up or automate on Reddit, HN, Bluesky, GitHub, X?

Hosted MCP server `https://4fucgqu5if.execute-api.us-east-1.amazonaws.com/mcp`, listed in the official MCP registry as `com.amazonaws.us-east-1.execute-api.4fucgqu5if/agent-platform-rules`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered platforms** (`developer.agent_platform_rules_list_platforms.get`): List the platforms this server has verified rules for, with each one's last-verified date and a one-line answer to "is automation allowed?".
