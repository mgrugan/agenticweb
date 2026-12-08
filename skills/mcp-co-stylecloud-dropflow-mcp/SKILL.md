# DropFlow

Docs, block library and changelog for DropFlow, the free-form canvas page builder for WordPress.

Hosted MCP server `https://dropflow.stylecloud.co/mcp`, listed in the official MCP registry as `co.stylecloud.dropflow/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the DropFlow docs** (`developer.mcp_search_docs.search`): Search the official DropFlow documentation. Use 1-3 keywords, for example "scroll animation" or "mobile layout". Returns matching docs with their id, section, URL and a short excerpt; read one in full with get_doc. Leave the query out to get the whole table of contents.
- **Browse the DropFlow library** (`developer.mcp_list_library.get`): List ready-made DropFlow Library blocks (sections and pages), optionally filtered by keywords and a category slug. Returns slugs, names, categories and design themes, plus every category with its count. Get one block's details and preview image with get_library_block.
- **DropFlow changelog** (`developer.mcp_get_changelog.get`): The latest DropFlow version and what changed in recent releases, newest first.
