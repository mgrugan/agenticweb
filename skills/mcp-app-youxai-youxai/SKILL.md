# YouxAI

Fresh roles from employers' own sites, an H-1B filing lookup, and your job search in one place.

Hosted MCP server `https://mcp.youxai.app/account`, listed in the official MCP registry as `app.youxai/youxai`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search new jobs** (`places.youxai_search_new_jobs.search`): Find job postings that went up recently, newest first. Each result is still listed on the employer's own careers site (seen by our crawler in the last 72 hours) and links to the employer's application page. Filter by words in the job title, level (intern, new_grad or any), location text and remote only. By default it looks back 7 days. If posted_within_hours is not set and fewer postings match than the limit (counting at most 10), it adds older postings from the last 30 days that match the same filters and says so in the result.
