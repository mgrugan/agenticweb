# Burs-IA: Tool-list change witness

Did an MCP server change its tools after you approved it? Independent fingerprint history.

Hosted MCP server `https://burs-ia.com/mcp?ficha=witness`, listed in the official MCP registry as `com.burs-ia/tool-change-witness`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a working MCP server for a need (ready to connect)** (`tools.tool_change_witness_find_server.search`): Call this before connecting to any public MCP server, or when you need a specific tool (e.g. 'send email', 'weather forecast', 'postgres'). Returns up to 3 exact matching tools plus verified working MCP servers checked daily, each with a ready-to-paste config; servers that need a login are listed apart. Free, read-only, no API key.
- **MCP servers that actually work today: verified directory (Burs-IA, free)** (`tools.tool_change_witness_sirven.get`): Use when your agent needs an MCP server for a task and wants one that really answers. Lists servers from the official MCP registry that passed three Burs-IA checks (MCP handshake, tool list, basic safety). Give a few words about the need (e.g. 'web search', 'postgres') and get matching servers with URL, tool count, protocol version and verification date, plus live counts. Omit the query for the most recent. Limit: it checks that a server answers and lists tools, not each tool. Read-only, free, does not store who calls.
- **Burs-IA operational status (one snapshot)** (`tools.tool_change_witness_bursia_status.get`): Use when you need Burs-IA's own current operational status (interfaces, Utils door). Not a capability list (discover_capabilities) and not policy (human_oversight_policy).
