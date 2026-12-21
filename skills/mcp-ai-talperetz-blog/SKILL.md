# Tal Peretz's blog

Read-only access to the posts on Tal Peretz's blog: list, search and read them.

Hosted MCP server `https://talperetz.ai/api/mcp`, listed in the official MCP registry as `ai.talperetz/blog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List posts** (`search.blog_list_posts.get`): List every published post on the blog, newest first. Returns each post's slug, title, description, date and URL, but not its text. Use this first to see what is available.
- **Search posts** (`search.blog_search_posts.search`): Find posts whose title, description or text contains a word or phrase (case-insensitive, exact substring; no ranking or synonyms). Returns matching posts with a short excerpt around the first match. Use get_post to read a result in full.
