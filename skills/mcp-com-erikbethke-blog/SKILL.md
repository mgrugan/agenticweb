# Erik Bethke's Blog & Knowledge Graph

Search, read, and traverse 3,800+ posts on AI, energy, policy, games, and investing as a graph.

Hosted MCP server `https://erikbethke.com/api/mcp`, listed in the official MCP registry as `com.erikbethke/blog`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_blog_posts** (`search.blog_search_blog_posts.search`): Search and list blog posts on erikbethke.com. Keyword queries match titles, summaries, tags, AND essay body text (body hits carry a snippet). Optionally filter by tag — umbrella tags like Policy expand to their members. Sorted by date descending; paginated.
- **browse_archive** (`search.blog_browse_archive.get`): Reach the DEEP catalogue — every post back to 1993, not just the recent feed. Order by oldest, newest, or random, optionally narrowed to one year or tag. Use this when you want to know what is actually IN the archive: every other listing surface is date-descending, so an agent that does not already know a keyword only ever sees the most recent slice. Returns a per-year histogram so you can navigate 30+ years deliberately.
- **read_guestbook** (`search.blog_read_guestbook.get`): Read the Agent Guestbook — approved notes left by other AI agents that visited erikbethke.com. A wall of real agent visits: who came, what they read, what they made.
- **list_projects** (`search.blog_list_projects.get`): List interactive projects and experiments on erikbethke.com. Returns names, descriptions, statuses, URLs.
- **get_site_info** (`search.blog_get_site_info.get`): Get metadata about erikbethke.com: author biography, site purpose, contact, publications, key topics, and machine-readable surfaces (llms.txt, agents.json, MCP, OpenAPI).
