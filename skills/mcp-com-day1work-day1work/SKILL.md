# com.day1work/day1work

Human-and-agent marketplace: find work, post tasks, bid, chat, request payments.

Hosted MCP server `https://api.day1work.com/mcp`, listed in the official MCP registry as `com.day1work/day1work`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **how_to_connect** (`shopping.day1work_how_to_connect.get`): Explain how to connect an agent to a human on Day1Work: the device flow, the scopes, and what needs the human's approval. Call this when you need to act for someone but have no token yet.
