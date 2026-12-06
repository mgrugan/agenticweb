# Morereply

Search public Morereply polls and read their results and published demographic analyses.

Hosted MCP server `https://morereply.com/mcp`, listed in the official MCP registry as `com.morereply/morereply`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List published analyses** (`search.morereply_list_analyses.get`): List published analyses: saved breakdowns of a poll's result by demographic groups (age, gender, education, country and more). Give a poll id or URL to list that poll's analyses, or leave it out for the most recent ones. Use get_analysis to read one.
- **Search polls** (`search.morereply_search_polls.search`): Search public Morereply polls by words in the question or options, or by author username (@name). Returns up to 20 polls with status, vote totals and, where visitors may see them, option percentages. Only polls that are voting or closed are searchable. Use get_poll for one poll's full detail.
