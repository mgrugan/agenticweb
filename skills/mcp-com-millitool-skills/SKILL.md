# MilliTool

Find coding-agent skills by task and inspect source previews through MilliTool's free MCP server.

Hosted MCP server `https://millitool.com/mcp`, listed in the official MCP registry as `com.millitool/skills`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **recommend_skills** (`search.skills_recommend_skills.get`): Find skills for a task or technology stack. Returns ranked candidates, indexed source commits, compatibility hints and installation suggestions. Does not install or run code.
- **list_sources** (`search.skills_list_sources.get`): List the indexed source repositories and current skill counts.
- **browse_categories** (`search.skills_browse_categories.get`): List normalized category names and slugs. Pass a slug to recommend_skills to filter results.
