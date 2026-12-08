# Claude Platform Docs

Search and read the Claude Platform documentation and API reference.

Hosted MCP server `https://platform.claude.com/docs/mcp`, listed in the official MCP registry as `com.claude.platform/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search docs** (`search.docs_search_docs.search`): Search Claude documentation (the guides and the API reference together) by keyword. Put a phrase in double quotes to match it exactly (case is ignored). Returns matching pages and API endpoints ranked by relevance, with snippets showing context around matches.
- **List docs pages** (`search.docs_get_navigation.get`): Get the documentation navigation: tabs, groups of pages, and pages with their paths. Call it without arguments to see every tab and its groups, then pass `tab` and `group_path` to see the pages of a group. A group marked "(not expanded)" in the markdown, or without pages and groups in the structured result, has pages or subgroups that the result leaves out.
