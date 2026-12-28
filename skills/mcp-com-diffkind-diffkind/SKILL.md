# Diffkind

Find retired API calls and AI models in code, with shutdown dates and replacements.

Hosted MCP server `https://mcp.diffkind.com/public`, listed in the official MCP registry as `com.diffkind/diffkind`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List API deprecations** (`search.diffkind_list_deprecations.get`): List known API deprecations with sunset dates and replacements, soonest first. Use before choosing a model name, SDK method or endpoint for a provider.
- **Show the docs queue** (`search.diffkind_docs_queue.get`): How many jobs are running and waiting, ahead of the pages asked for with fetch_docs.
- **How to set up Diffkind** (`search.diffkind_get_setup_guide.get`): Step-by-step instructions for setting up Diffkind: connecting a repository, choosing what reviews check, connecting a coding agent or inviting a team. Use it when someone asks to install, set up or configure Diffkind.
- **Search Diffkind's docs** (`search.diffkind_search_docs.search`): Search Diffkind's own documentation: reviews, commands, scans, issues, fixes, settings, limits and plans. Use a few words. Returns matching sections; read_docs has the whole page.
- **Read a page of Diffkind's docs** (`search.diffkind_read_docs.get`): Read one page of Diffkind's documentation in full. Without `page`, lists the pages.
