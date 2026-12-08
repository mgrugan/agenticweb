# AlwaysOn Memory Docs

Zero-auth docs MCP for AlwaysOn Memory: 19 client setups, tool schemas, and troubleshooting.

Hosted MCP server `https://always-on.cloud/docs/mcp`, listed in the official MCP registry as `cloud.always-on/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AlwaysOn Documentation** (`developer.docs_search_docs.search`): Search AlwaysOn Memory docs across setup guides, MCP protocol rules, all 16 memory tools, plan limits, team access, security, and error codes.
- **List Documentation Pages** (`developer.docs_list_docs.get`): List every AlwaysOn Memory documentation page with its category, canonical HTML URL, raw .md URL, and summary.
- **Inspect Memory MCP Tool Schemas** (`developer.docs_list_memory_tools.get`): Return live JSON Schemas, descriptions, and safety annotations for all 16 AlwaysOn Memory workspace MCP tools, or inspect one tool by name.
