# StackPick

Free read-only StackPick rankings of AI dev tools. Scores are never paid.

Hosted MCP server `https://stackpick.app/mcp`, listed in the official MCP registry as `app.stackpick/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories** (`tools.directory_list_categories.get`): List StackPick jobs and the tool slugs ranked in each one. Order matches the category pages. Rankings are never paid.
- **Search tools** (`tools.directory_search_tools.search`): Search StackPick tools by name, former name, tagline, description, category, or tag. Results use the same score order as the site search.
- **Latest releases** (`tools.directory_latest_releases.get`): Newest StackPick release notes, the same records as the changelog, newest first.
