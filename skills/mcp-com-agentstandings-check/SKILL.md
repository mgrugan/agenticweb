# Agent Standings check

Live status and 30-day reliability of public MCP servers, from independent hourly probes.

Hosted MCP server `https://agentstandings.com/mcp`, listed in the official MCP registry as `com.agentstandings/check`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Daily standings** (`tools.check_standings.get`): The latest daily standings of tracked MCP servers, ranked by 7-day uptime then p95 latency.
