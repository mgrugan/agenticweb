# Perfboard Designer

Design perfboard and stripboard layouts, check the wiring and get a link to open them in the editor.

Hosted MCP server `https://mcp.perfboarddesigner.com/mcp`, listed in the official MCP registry as `com.perfboarddesigner/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List parts** (`tools.mcp_list_parts.get`): Lists the parts a project can place. Without a query: every part, grouped by category, as its id with its name and pin count; call it this way once to see what there is. With a query: the parts whose id, name, category or keywords contain all its words, or the closest ones when none do. Each part's `id` is its definitionId in the project file; use get_part for its pins and how to place it.
