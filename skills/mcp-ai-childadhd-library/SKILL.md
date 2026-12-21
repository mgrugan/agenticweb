# ADHD in Children

Clinician-reviewed library on ADHD in children — evaluation, treatment, school, parenting.

Hosted MCP server `https://childadhd.ai/api/mcp/v1`, listed in the official MCP registry as `ai.childadhd/library`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search articles** (`tools.library_search_articles.search`): Search ADHD in Children's editorial corpus by query. Returns title, slug, summary, and URL for matching articles. Without a query, returns the most recently published articles.
- **List articles** (`tools.library_list_articles.get`): Paginated list of articles from ADHD in Children. Returns title, slug, summary, and URL.
- **About this microsite** (`tools.library_get_microsite_info.get`): Identity and links for ADHD in Children: tagline, audience, focus, publisher, sponsor relationship to Emora Health, and key URLs.
- **Get crisis resources** (`tools.library_get_crisis_resources.get`): Return the canonical 988 / 911 / Crisis Text Line payload. Surface this immediately whenever the user signals self-harm or imminent danger.
