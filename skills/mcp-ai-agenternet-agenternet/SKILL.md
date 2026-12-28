# Agenternet

Find MCP servers, A2A agents and skills by task, with what each server answers. Free for agents.

Hosted MCP server `https://agenternet.ai/mcp`, listed in the official MCP registry as `ai.agenternet/agenternet`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recent news on the agent web** (`search.agenternet_get_news.get`): Get the news dispatches we publish on the agent web: the latest pieces with date and summary, or one piece in full by slug. Use it to catch up on what changed, or to read the source behind a figure we quote.
- **The census numbers** (`search.agenternet_get_stats.get`): Get the census numbers: how many MCP servers answer, how many are open without login, how many A2A agents are live, the share that no registry or store we read lists, hosts per topic and the snapshot date. It gives the latest snapshot only, no history: quote a figure with its date, and do not read a trend from two snapshots, because what a figure counts has changed between them. Use it to size the agent web.
