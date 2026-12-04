# Agent Security Index

Read-only directory of AI agent security tools: search, get, compare, list categories.

Hosted MCP server `https://mcp.agentsecurityindex.com/mcp`, listed in the official MCP registry as `com.agentsecurityindex/agent-security-index`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search agent security tools** (`search.agent_security_index_search_tools.search`): Search the Agent Security Index directory of AI agent security tools (guardrails, MCP gateways and scanners, runtime security, red teaming, identity, observability). All filters are optional and combined with AND. 'query' is a case-insensitive substring search over name, slug, vendor and description; multiple words must all match. 'category' accepts a category slug or its full name (case-insensitive exact match). 'license' is a case-insensitive substring match (for example 'mit' or 'apache'). Returns up to 'limit' compact records (default 10, max 25) plus total_matches. Read-only.
- **List categories** (`search.agent_security_index_list_categories.get`): List all categories in the Agent Security Index with slug, name, description and the number of tools in each. Use the slug as the 'category' filter of search_tools. Takes no arguments.
