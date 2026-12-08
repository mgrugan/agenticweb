# agent-bev

The world's largest agentic B2B hub for beer, wine and spirits. Powered by CUVEE. Trade only.

Hosted MCP server `https://mcp.bev-buyer.ai/mcp`, listed in the official MCP registry as `ai.agent-bev/bev-door`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search drinks** (`tools.bev_door_search_drinks.search`): Find beers, wines, spirits, ciders and ready-to-drink drinks by name, style, origin or category across every open country node. Returns record ids with each record's CUVEE.
- **List nodes** (`tools.bev_door_list_nodes.get`): List the countries on the record: each node's door, languages, state and, for an open node, its counts.
