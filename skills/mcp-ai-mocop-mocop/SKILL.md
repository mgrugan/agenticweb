# mocop

Search APIs, MCP servers and agents; score a website's agent-readiness. Read-only, no auth.

Hosted MCP server `https://mocop.ai/mcp`, listed in the official MCP registry as `ai.mocop/mocop`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_capabilities** (`search.mocop_search_capabilities.search`): Search everything the index knows (APIs, MCP servers, A2A agents and the operations, tools and skills they expose) for what an agent needs to do. Use this first when you do not know which kind of thing you need. Supports field filters such as api:payment or op:refund method:POST.
- **search_apis** (`search.mocop_search_apis.search`): Search REST and GraphQL APIs only. Use when you need an HTTP API to call. Supports field filters such as op:refund method:POST or auth:oauth.
- **search_mcp_servers** (`search.mocop_search_mcp_servers.search`): Search remote MCP servers only. Use when you need ready-made tools an agent can call over MCP. Supports filters such as tool:search or auth:none.
- **search_agents** (`search.mocop_search_agents.search`): Search A2A agents only. Use when you need another agent to delegate a task to. Supports filters such as skill:booking.
- **browse_organizations** (`search.mocop_browse_organizations.get`): Browse indexed organizations (sites) and what each offers to agents. Use to explore by popularity or to list every site that offers an API, MCP server or agent.
- **list_tags** (`search.mocop_list_tags.get`): List the tags (categories such as payments, maps-location, ai-llm) with how many organizations and entities carry each. Use to explore what the index covers, then pass a slug as the tag argument of browse_organizations or as tag:<slug> in a search query. Takes no arguments.
