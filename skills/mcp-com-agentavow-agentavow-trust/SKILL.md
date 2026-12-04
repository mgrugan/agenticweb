# AgentAvow Trust

Signed, offline-verifiable safety scores for the MCP servers, packages & tools an agent connects to

Hosted MCP server `https://agentavow.com/mcp`, listed in the official MCP registry as `com.agentavow/agentavow-trust`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up an agent or tool** (`tools.agentavow_trust_lookup_identity.search`): Look up an AgentAvow entity by DID or display name. Returns its id, name, type, trust score and tier. Read-only. Example: {"query": "did:web:example.com"}
- **About AgentAvow** (`tools.agentavow_trust_about_agentavow.get`): What AgentAvow is, which tool to use when, and how to read a verdict. Call it to get started. Read-only. Example: {}
