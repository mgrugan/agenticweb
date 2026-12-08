# Agent Cost Hub

LLM API prices and AI agent cost estimates, verified daily. Read-only cost lookup tools.

Hosted MCP server `https://agentcosthub.com/mcp`, listed in the official MCP registry as `com.agentcosthub/agent-cost-hub`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List models** (`search.agent_cost_hub_list_models.get`): List LLMs tracked by Agent Cost Hub with API list prices per 1M tokens. Optional filter by provider or text.
