# AssayMark

Look up evidence-weighed risk estimates for MCP, A2A and x402 servers before connecting.

Hosted MCP server `https://ai-assaymark.ai/mcp`, listed in the official MCP registry as `ai.ai-assaymark/assaymark`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search assessed servers** (`tools.assaymark_search_servers.search`): Find agent protocol servers (MCP, A2A, x402 and more) that AssayMark has assessed, by name fragment or exact repository/package URL. Returns ids to pass to get_assessment.
