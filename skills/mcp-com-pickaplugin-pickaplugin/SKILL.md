# PickAPlugin

Search a directory of 550+ MCP servers, Codex/ChatGPT/Claude plugins and agent skills.

Hosted MCP server `https://pickaplugin.com/mcp`, listed in the official MCP registry as `com.pickaplugin/pickaplugin`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search plugins** (`search.pickaplugin_search_plugins.search`): Search the PickAPlugin catalog of ChatGPT, Codex and Claude plugins, agent skills and MCP servers by keyword (e.g. 'memory', 'postgres', 'code review', 'pdf'). Paid featured listings come first and are marked featured=true; everything else is ranked by relevance, then GitHub stars.
- **List categories** (`search.pickaplugin_list_categories.get`): All PickAPlugin categories with plugin counts and links.
- **Top plugins** (`search.pickaplugin_top_plugins.get`): Top plugins overall or in one category: paid featured listings first (marked featured=true), then editor's picks, then the most-starred maintained projects.
