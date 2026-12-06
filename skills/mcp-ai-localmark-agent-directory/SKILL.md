# LocalMark Agent Directory

Search public A2A agents and inspect read-only Agent Card and endpoint checks.

Hosted MCP server `https://localmark.ai/mcp`, listed in the official MCP registry as `ai.localmark/agent-directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_agents** (`search.agent_directory_search_agents.search`): Search public agent names, descriptions and skills. Returns profile/card URLs and repair_links to stored publisher diagnostics; no task or probe is run.
- **recommend_agents** (`search.agent_directory_recommend_agents.get`): Recommend agents for a capability or job with matching reasons and caveats. Uses exactly the website/API ranking and stored observations, never a live task. Filters are requirements, so an empty shortlist is valid. auth is 'none' or 'declared'; signature is 'verified'; protocol is JSONRPC, HTTP+JSON or GRPC. a2a_confirmed requires the latest current-endpoint read-only probe to confirm A2A; it does not prove task quality or safety. Observation age is 1..168 hours. max_amount is a non-negative amount in human-readable asset units (0.05 means 0.05 USDC for a USDC asset) and requires both network 
- **list_agents** (`search.agent_directory_list_agents.get`): Browse public agents with pagination and repair_links to read-only publisher diagnostics.
