# app.netlify.clify-dev/clify

Verified websites as JSON commands for AI agents over plain curl or MCP.

Hosted MCP server `https://bold-cloud-h4u6s.run.mcp-use.com/mcp`, listed in the official MCP registry as `app.netlify.clify-dev/clify`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a clify site** (`tools.clify_clify_sites.get`): Search the catalogue of 135 real websites clify can call (package registries, government data, science, news, jobs, weather, culture…). Pass a keyword query to get the best sites with their matching commands. Without a query it pages through the catalogue, one line per site ("name (category, commands): about"); filter with category. Start here.
- **hnsearch search** (`tools.clify_hnsearch_search.search`): hn.algolia.com: Search stories/comments by relevance Returns title, points, num_comments, author, created_at, url, objectID by default. (Same as clify_run site=hnsearch command=search.)
