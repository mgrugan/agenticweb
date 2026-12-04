# Claude Plugins Directory

Search Claude plugins and skills, official and community, and get their install commands.

Hosted MCP server `https://www.claudecoworkplugins.com/mcp/`, listed in the official MCP registry as `com.claudecoworkplugins/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Claude plugins** (`search.directory_search_plugins.search`): Find Claude plugins by what they do. Every word of the query must appear in the plugin's name, description, category or tags; name matches come first. Filter by category or by source (official = Anthropic and partners in Anthropic's marketplaces).
- **Search skills** (`search.directory_search_skills.search`): Find individual skills inside Claude plugins by what they do, e.g. 'contract review' or 'call prep'. Returns each skill's plugin and the command to run it.
- **List plugin categories** (`search.directory_list_categories.get`): All plugin categories in the directory with how many plugins each has.
