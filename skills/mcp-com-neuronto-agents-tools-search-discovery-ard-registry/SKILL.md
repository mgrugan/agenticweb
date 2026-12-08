# Neuronto ARD Registry: Agentic Resource Discovery (ARD) Index

Agent Resource Discovery (ARD, IETF draft) registry: search every ARD registry + verified MCP tools

Hosted MCP server `https://neuronto.com/mcp`, listed in the official MCP registry as `com.neuronto/agents-tools-search-discovery-ard-registry`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find an agentic resource** (`search.agents_tools_search_find_resource.search`): Search for an MCP server, skill, agent, API or other callable capability for a task, across this index and every other public ARD registry at once. Returns ranked matches with a relevance score, the endpoint to connect to, and which registries carry each result. The score is relevance only and is not a trust or safety rating. Filter by payment (free, payable, x402, mpp) and a maximum price per call: terms come from the publisher's manifest or the endpoint's own 402 answer, and the caller pays the provider directly. 50 free calls a day, then 0.1 USDC per call over x402 (or prepaid credits).
- **Find a specific verified tool** (`search.agents_tools_search_find_tool.search`): Search individual MCP tools by name and behaviour, not the servers that host them. Every tool returned here was read back from a live server's tools/list, so the name and input schema are what the server actually exposes rather than what its description claims. Use this when you know the shape of the call you need; use find_resource when you are looking for a service. 50 free calls a day, then 0.1 USDC per call over x402 (or prepaid credits).
- **Index statistics** (`search.agents_tools_search_registry_stats.get`): How large this index is, what it holds, how much of it has been verified by introspection, and which upstream registries are federated.
