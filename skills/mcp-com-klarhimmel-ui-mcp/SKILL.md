# Klarhimmel UI

Search Klarhimmel UI's shadcn registry of page sections and templates, and get install lines.

Hosted MCP server `https://ui.klarhimmel.com/mcp`, listed in the official MCP registry as `com.klarhimmel.ui/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Klarhimmel UI** (`search.mcp_search_items.search`): Read-only and free. Search the Klarhimmel UI catalogue (blocks, components, app screens, templates) by words in name, title or description. Returns up to 20 matches with name, kind, title and description; pass a name to get_item for the install command.
- **Set up Klarhimmel UI in a project** (`search.mcp_setup.get`): Read-only and free. Returns the setup steps (the text of /setup.md) for adding Klarhimmel UI to a React project: Tailwind, alias, components.json, first block, tokens, design skill. Follow them once per project.
