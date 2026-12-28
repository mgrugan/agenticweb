# aitmpl.com (Claude Code Templates)

Search the aitmpl.com catalog of Claude Code components and get their install commands.

Hosted MCP server `https://mcp.aitmpl.com/mcp`, listed in the official MCP registry as `com.aitmpl/aitmpl`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search aitmpl components** (`shopping.aitmpl_search_components.search`): Search the aitmpl.com catalog of Claude Code components by text. Every word must appear in the name, path, keywords or description; results are ordered by how well the text matches, then by id. If no component matches every word, it returns the ones matching the most words, with match "partial". Each result has its id, a one-line description, its page, the CLI command that installs it, whether it runs code, and its SkillSpector scan.
- **List aitmpl categories** (`shopping.aitmpl_list_categories.get`): List the component types in the aitmpl.com catalog with their counts, and the categories of one type (or all types) with their counts. The category slugs are the values accepted by the category filter of search_components.
