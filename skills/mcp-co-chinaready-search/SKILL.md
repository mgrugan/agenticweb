# Chinaready China Market-Entry Search

Read-only search over chinaready.co — China market entry for Western software teams.

Hosted MCP server `https://mcp.chinaready.co/mcp`, listed in the official MCP registry as `co.chinaready/search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ask Chinaready (grounded answer)** (`search.search_ask.get`): Grounded natural-language answer over the chinaready.co corpus (retrieval + generation), with the source articles attached as citations. Replies in English. Falls back to a contact suggestion when no page matches confidently.
- **Search Chinaready guides** (`search.search_search.search`): Semantic + keyword search over chinaready.co guides, services, and FAQ. Returns ranked excerpts whose source headers carry absolute chinaready.co URLs to cite.
- **List covered topics** (`search.search_list_topics.get`): List the China market-entry topics the chinaready.co corpus covers, with example queries and hub page paths for each.
