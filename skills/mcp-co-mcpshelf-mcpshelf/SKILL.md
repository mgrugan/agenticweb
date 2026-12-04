# MCP Shelf

Search a hand-picked shelf of MCP servers, compare them and get checked install configs.

Hosted MCP server `https://mcpshelf.co/mcp`, listed in the official MCP registry as `co.mcpshelf/mcpshelf`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the shelf** (`search.mcpshelf_search_shelf.search`): Find MCP servers on MCP Shelf by what they do (e.g. "postgres", "browser", "figma") and/or category. Returns name, slug, one-line summary, whether it is a hosted URL, our install check and the page URL. Use get_server for the full entry.
- **List categories** (`search.mcpshelf_list_categories.get`): The shelves (categories) on MCP Shelf with the server slugs on each.
- **Get a setup guide** (`search.mcpshelf_get_setup_guide.get`): Step-by-step guide for adding MCP servers to an app. Guides: what-is-an-mcp-server, remote-vs-local-mcp-servers, mcp-remote, claude-code, claude-desktop, cursor, cursor-mcp-json-location, vs-code, codex, chatgpt, claude-connectors, jetbrains, docker-mcp-servers, build-an-mcp-server, test-an-mcp-server, mcp-server-errors, check-an-mcp-server.
- **Check a listing** (`search.mcpshelf_check_listing.get`): For makers: is a server on MCP Shelf? Give its GitHub repo URL, npm or PyPI package name, website or name. Returns where it is listed and the badge snippet, or how to suggest it.
