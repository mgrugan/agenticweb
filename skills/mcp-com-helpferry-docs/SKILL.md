# HelpFerry Help Center Docs

Read-only MCP server for searching and reading published HelpFerry help center articles.

Hosted MCP server `https://app.helpferry.com/mcp`, listed in the official MCP registry as `com.helpferry/docs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search published help center articles** (`developer.docs_search_articles.search`): Search the published articles of a public HelpFerry help center by keyword. Returns matching titles, slugs, collections, excerpts, public article URLs and Markdown URLs. Published articles only; drafts and archived articles are never returned.
- **List collections and published articles** (`developer.docs_list_collections.get`): List every public collection of a HelpFerry help center together with its published article titles and slugs. Useful for browsing the structure of a help center before reading individual articles.
