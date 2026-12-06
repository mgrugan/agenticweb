# MintMCP Docs

Search and read the official MintMCP documentation, the enterprise MCP gateway.

Hosted MCP server `https://www.mintmcp.com/docs/mcp`, listed in the official MCP registry as `com.mintmcp/docs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Mintive docs** (`search.docs_search.search`): Search the full Mintive documentation and get back matching pages with their ids, titles, and URLs. Use this first for any Mintive question: setup, capabilities, security, or a specific connector (Snowflake, Slack, GitHub) or feature (SCIM, SIEM export, prompt security, Coworker Agents). Then pass a result id to the fetch tool to read the page. Coverage spans architecture, enterprise controls, and per-connector setup guides.
- **List Mintive docs** (`search.docs_list_docs.get`): List the Mintive documentation table of contents, grouped by category (Getting Started, Architecture, connectors, Enterprise, Agent Monitor, and more). Each entry has a page id you can pass to fetch. Use it to see what the docs cover or to browse a category before reading a page. Pass an optional category to list just that group.
