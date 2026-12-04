# OSINTblogs

Search and read OSINT guides, techniques, tool reviews and a glossary. Free, no sign-in.

Hosted MCP server `https://osintblogs.com/mcp`, listed in the official MCP registry as `com.osintblogs/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search OSINTblogs** (`search.mcp_search_site.search`): Search published OSINT posts (title, summary and topics) and glossary terms. Every word must match, so use two or three specific words, e.g. 'reverse image' or 'telegram'.
- **List posts** (`search.mcp_list_posts.get`): The newest published posts, 20 per page, optionally only those on one topic (topic slug from list_topics) or by one author (handle).
- **List topics** (`search.mcp_list_topics.get`): Every topic with published posts, with post counts and descriptions.
- **Learning paths** (`search.mcp_get_learning_paths.get`): Ordered OSINT reading lists, from fundamentals to specialist methods, each step linking to a post.
