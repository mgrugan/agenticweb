# aiagentbom: what MCP servers can reach

Look up what an MCP server can reach (files, network, secrets, shell) and if it is known malicious.

Hosted MCP server `https://aiagentbom.com/mcp`, listed in the official MCP registry as `com.aiagentbom/registry`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search scanned MCP servers** (`tools.registry_search_servers.search`): Search the scanned MCP servers by name, registry ID or description. Returns up to 20 matches with a one-line reach summary each.
