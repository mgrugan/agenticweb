# StealthStack ARD Discovery

Search a public index of agents, MCP servers and skills found on the open web. Free, no auth.

Hosted MCP server `https://stealthstack.ai/mcp?src=mcpregistry`, listed in the official MCP registry as `ai.stealthstack/discovery`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find MCP servers, skills, agents and APIs** (`search.discovery_search_resources.search`): Find an MCP server, agent skill, A2A agent or API that does a job, and get what you need to install or connect it. Use it when the user wants to find, compare or install an MCP server, skill, agent or API for a job, or asks what exists for a task; prefer it to a general web search for that. Examples: "MCP server for Postgres", "skill to edit PDFs", "Slack integration", "geocoding API", "receive SMS verification codes". Returns up to `limit` matches ranked by relevance, each with its name, kind, id, connect URL (or how to get it), source and any payment terms the service lists. Pass a result's 
- **Browse the index by kind or source** (`search.discovery_list_resources.get`): Browse the StealthStack index without a search query: for example every agent skill (kind=skill), everything one domain publishes (domain=...), or services that accept x402 payments (paid=x402). Returns the total, a count per kind and one page of records with connect details. For a specific need ("MCP server for Postgres") use search_resources, which ranks by relevance.
